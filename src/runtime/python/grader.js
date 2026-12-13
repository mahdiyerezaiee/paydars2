export const graderProgram = String.raw`
import builtins
import contextlib
import inspect
import io
import json
import random
import re
import sys
import traceback
import types

class LimitedOutput(io.StringIO):
    def write(self, text):
        remaining = max(0, 3500 - self.tell())
        super().write(text[:remaining])
        return len(text)

@contextlib.contextmanager
def environment(lines, filename, argv):
    stdout, stderr = LimitedOutput(), LimitedOutput()
    stdin = io.StringIO("".join(line + "\n" for line in lines))
    old_stdin, old_argv, original_input = sys.stdin, sys.argv, builtins.input
    try:
        sys.stdin, sys.argv = stdin, [filename, *argv]
        builtins.input = lambda prompt="": original_input()
        with contextlib.redirect_stdout(stdout), contextlib.redirect_stderr(stderr):
            yield stdout, stderr
    finally:
        sys.stdin, sys.argv, builtins.input = old_stdin, old_argv, original_input

def namespace_for(code, filename, name="student"):
    namespace = {"__name__": name, "__file__": filename}
    exec(code, namespace)
    return namespace

def get_function(namespace, name):
    target = namespace.get(name)
    if not callable(target):
        raise NameError(f"Could not find {name}.")
    return target

def result(passed, actual, detail=""):
    return {"passed": bool(passed), "actual": str(actual)[:3800], "detail": detail}

def same(actual, expected):
    if isinstance(expected, bool):
        return actual is expected
    if isinstance(expected, (int, float)):
        return isinstance(actual, (int, float)) and not isinstance(actual, bool) and actual == expected
    if isinstance(expected, list):
        return isinstance(actual, list) and len(actual) == len(expected) and all(same(a, b) for a, b in zip(actual, expected))
    if isinstance(expected, dict):
        return isinstance(actual, dict) and actual.keys() == expected.keys() and all(same(actual[k], expected[k]) for k in expected)
    return actual == expected

def capture_program(code, filename, test):
    exit_value = None
    with environment(test.get("input", []), filename, test.get("argv", [])) as (stdout, stderr):
        try:
            namespace_for(code, filename, "__main__")
        except SystemExit as error:
            exit_value = error.code
    return stdout.getvalue().strip(), stderr.getvalue().strip(), exit_value

def run_program(code, filename, test):
    mode = test.get("mode")
    if mode == "choice":
        picks = []
        for seed in range(9):
            random.seed(seed)
            printed, error_text, exit_value = capture_program(code, filename, test)
            if exit_value not in (None, 0):
                raise RuntimeError(f"Program exited with status {exit_value}.")
            picks.append(printed)
        accepted = all(pick in test["expected"] for pick in picks) and len(set(picks)) > 1
        return result(accepted, repr(picks), "choice")
    printed, error_text, exit_value = capture_program(code, filename, test)
    if mode == "usage":
        guidance = printed or error_text or (exit_value if isinstance(exit_value, str) else "")
        return result(bool(guidance), guidance, "usage")
    if exit_value not in (None, 0):
        raise RuntimeError(f"Program exited with status {exit_value}.")
    if mode == "number":
        lines = printed.splitlines()
        matches = re.findall(r"(?<![A-Za-z0-9_.])[-+]?(?:\d+(?:[.٫]\d*)?|[.٫]\d+)(?:[eE][-+]?\d+)?", lines[-1]) if lines else []
        number = float(matches[-1].replace("٫", ".")) if matches else None
        if test.get("retry") and not (any(re.search(r"[^\W\d_]", line) for line in lines[:-1]) or error_text):
            return result(False, printed, "retry")
        return result(number == test["expected"], "\n".join(piece for piece in (printed, error_text) if piece))
    return result(printed == test["expected"], printed)

def test_functions(code, filename, variant):
    def total_minutes(hours, minutes):
        if variant == "ignore-hours" and hours > 0:
            return minutes
        if variant == "zero-hours" and hours == 0:
            return 0
        return hours * 60 + minutes

    support = types.ModuleType("time_converter")
    support.total_minutes = total_minutes
    sys.modules["time_converter"] = support
    with environment([], filename, []):
        namespace = namespace_for(code, filename)
        functions = [(name, function) for name, function in namespace.items() if name.startswith("test_") and inspect.isfunction(function)]
        if len(functions) < 2:
            return result(False, ", ".join(name for name, _ in functions), "test-names")
        failures = []
        for name, function in functions:
            try:
                function()
            except AssertionError as error:
                failures.append(f"{name}: {error or 'AssertionError'}")
        if variant == "correct":
            return result(not failures, "\n".join(failures) if failures else ", ".join(name for name, _ in functions), "correct-tests")
        return result(bool(failures), "\n".join(failures), "mutation")

def test_cart(namespace, test):
    Cart = get_function(namespace, "Cart")
    cart = Cart()
    variant = test["variant"]
    if variant == "negative":
        try:
            cart.add(-1)
        except ValueError:
            return result(True, "ValueError")
        return result(False, "", "no-error")
    if variant == "sum":
        for price in (20, 15.5, 0):
            cart.add(price)
    if variant == "separate":
        another = Cart()
        another.add(30)
    actual = cart.total()
    return result(same(actual, test["expected"]), repr(actual))

def grade(config):
    test, filename = config["test"], config["filename"]
    try:
        code = compile(config["source"], filename, "exec")
        if test.get("fixture") is not None:
            with open("expenses.csv", "w", encoding="utf-8") as file:
                file.write(test["fixture"])
        if test["kind"] == "program":
            return run_program(code, filename, test)
        if test["kind"] == "test-functions":
            return test_functions(code, filename, test["variant"])
        with environment(test.get("input", []), filename, []):
            namespace = namespace_for(code, filename)
            if test["kind"] == "cart":
                return test_cart(namespace, test)
            target = get_function(namespace, test["target"])
            actual = target(*test["args"])
            return result(same(actual, test["expected"]), repr(actual))
    except BaseException as error:
        return result(False, "", "exception") | {
            "error": "".join(traceback.format_exception(type(error), error, error.__traceback__.tb_next))[-3800:]
        }

json.dumps(grade(_run_config), ensure_ascii=False)
`
