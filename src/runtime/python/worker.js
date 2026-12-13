const runtimeBase = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
let bundledAssets

function getBundledAssets() {
  if (bundledAssets) return bundledAssets
  const element = document.getElementById("python-runtime")
  if (!element) return {}
  const assets = JSON.parse(element.textContent)
  bundledAssets = Object.fromEntries(Object.entries(assets).map(([name, data]) => {
    const bytes = Uint8Array.fromBase64
      ? Uint8Array.fromBase64(data)
      : Uint8Array.from(atob(data), (char) => char.charCodeAt(0))
    return [name, bytes]
  }))
  return bundledAssets
}

function workerMain() {
  self.onmessage = async ({ data }) => {
    const { runtimeBase, assets, source, filename, input = "", argv = [], files = [], pytest, grading } = data
    const post = (type, details = {}) => self.postMessage({ type, ...details })
    const maxBytes = 28_000
    const segments = []
    let currentSegment
    let bytesSeen = 0
    let lastPost = 0
    let started = false

    function flush() {
      if (segments.length) post("output", { chunks: segments.splice(0) })
      lastPost = performance.now()
    }

    function flushSegment(force = false) {
      if (!currentSegment) return
      const { stream, decoder, bytes } = currentSegment
      const text = decoder.decode(Uint8Array.from(bytes), { stream: !force })
      bytes.length = 0
      if (text) segments.push({ stream, text })
      if (force) currentSegment = undefined
      if (performance.now() - lastPost > 75) flush()
    }

    function writer(stream) {
      return (value) => {
        if (bytesSeen >= maxBytes) return
        if (currentSegment?.stream !== stream) {
          flushSegment(true)
          currentSegment = { stream, decoder: new TextDecoder(), bytes: [] }
        }
        currentSegment.bytes.push(value)
        bytesSeen += 1
        if (value === 10 || currentSegment.bytes.length >= 512) flushSegment()
        if (bytesSeen === maxBytes) {
          flushSegment(true)
          segments.push({ stream: "note", text: "\n[بخش باقی‌ماندهٔ خروجی به‌دلیل طول زیاد نمایش داده نشد.]\n" })
          flush()
        }
      }
    }

    try {
      if (assets["pyodide.asm.wasm"]) {
        const originalFetch = self.fetch.bind(self)
        self.fetch = (resource, options) => {
          const address = typeof resource === "string" ? resource : resource?.url ?? String(resource)
          const name = address.startsWith(runtimeBase) && address.slice(runtimeBase.length)
          if (!name || !Object.hasOwn(assets, name)) return originalFetch(resource, options)
          const type = name.endsWith(".wasm") ? "application/wasm" : name.endsWith(".json") ? "application/json" : "application/zip"
          return Promise.resolve(new Response(assets[name], { headers: { "Content-Type": type } }))
        }
      } else {
        self.importScripts(runtimeBase + "pyodide.js")
      }

      const python = await self.loadPyodide({ indexURL: runtimeBase })
      const lines = input === "" ? [] : input.replace(/\r\n?/g, "\n").split("\n")
      let line = 0
      python.setStdin({ stdin: () => lines[line++] })
      python.setStdout({ raw: writer("stdout") })
      python.setStderr({ raw: writer("stderr") })

      const folder = "/workspace"
      python.FS.mkdir(folder)
      python.FS.chdir(folder)
      for (const file of files) python.FS.writeFile(file.name, file.content, { encoding: "utf8" })
      python.FS.writeFile(filename, source, { encoding: "utf8" })

      const packageOptions = { messageCallback: () => {}, errorCallback: () => {} }
      const combined = [source, ...files.filter((file) => file.name.endsWith(".py")).map((file) => file.content)].join("\n\n")
      try {
        await python.loadPackagesFromImports(combined, packageOptions)
      } catch (error) {
        if (!String(error).includes("SyntaxError")) throw error
      }
      if (pytest) await python.loadPackage("pytest", packageOptions)

      started = true
      post("running")
      const values = python.toPy(grading ? { source, filename, test: grading.test } : { source, filename, argv, pytest })
      const globals = python.toPy({})
      try {
        globals.set("_run_config", values)
        if (grading) {
          const outcome = await python.runPythonAsync(grading.program, { globals })
          post("grade", { outcome: JSON.parse(outcome) })
          return
        }
        const error = await python.runPythonAsync(
          'import sys, traceback, linecache\n' +
          'def _run(config):\n' +
          '    filename = config["filename"]\n' +
          '    sys.argv = [filename, *config["argv"]]\n' +
          '    sys.path.insert(0, "/workspace")\n' +
          '    try:\n' +
          '        if config["pytest"]:\n' +
          '            import pytest\n' +
          '            status = pytest.main(["-q", filename, *config["argv"]])\n' +
          '            return None if status == 0 else f"pytest exited with status {status}"\n' +
          '        source = config["source"]\n' +
          '        linecache.cache[filename] = (len(source), None, source.splitlines(True), filename)\n' +
          '        namespace = {"__name__": "__main__", "__file__": filename}\n' +
          '        exec(compile(source, filename, "exec"), namespace)\n' +
          '    except SystemExit as error:\n' +
          '        if error.code not in (0, None):\n' +
          '            return str(error)\n' +
          '    except BaseException as error:\n' +
          '        return "".join(traceback.format_exception(type(error), error, error.__traceback__.tb_next))\n' +
          '    finally:\n' +
          '        sys.stdout.flush()\n' +
          '        sys.stderr.flush()\n' +
          '_run(_run_config)\n',
          { globals },
        )
        flushSegment(true)
        flush()
        if (error) post("output", { chunks: [{ stream: "stderr", text: String(error).slice(0, 12_000) }] })
        post("done", { success: !error })
      } finally {
        values.destroy()
        globals.destroy()
      }
    } catch (error) {
      flushSegment(true)
      flush()
      post("failure", { message: String(error?.message ?? error).slice(0, 4_000), started })
    }
  }
}

export function createPythonWorker() {
  const { "pyodide.js": loader, "pyodide.asm.js": assembly, ...assets } = getBundledAssets()
  const script = loader ? [loader, "\n;\n", assembly, "\n;\n"] : []
  script.push("(", workerMain.toString(), ")()")
  const url = URL.createObjectURL(new Blob(script, { type: "text/javascript" }))
  try {
    const worker = new Worker(url, { name: "pylearn-python" })
    return {
      worker,
      start: (data) => worker.postMessage({ ...data, runtimeBase, assets }),
      stop: () => { worker.terminate(); URL.revokeObjectURL(url) },
    }
  } catch (error) {
    URL.revokeObjectURL(url)
    throw error
  }
}
