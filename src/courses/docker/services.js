const composeExample = `services:
  web:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:80"
  probe:
    image: busybox:1.37
    command: ["wget", "-qO-", "http://web/"]
`

export const services = [
  {
    id: "storage",
    title: "ذخیره‌سازی و ماندگاری داده",
    en: "Docker Storage",
    icon: "folder",
    color: "yellow",
    minutes: 45,
    description: "داده را بین دو کانتینر نگه دار و تفاوت volume و bind mount را ببین.",
    lessons: [
      {
        id: "writable-layer",
        title: "چرا لایهٔ نوشتنی کانتینر کافی نیست؟",
        text: "فایل‌های جدید یا تغییرکرده داخل لایهٔ نوشتنی کانتینر می‌مانند. با توقف و شروع همان کانتینر این لایه باقی است. بعد از حذف کانتینر دیگر به آن لایه دسترسی نداری. برای داده‌ای که باید بین کانتینرها بماند از volume یا bind mount استفاده کن.",
      },
      {
        id: "volume",
        title: "ماندگاری با volume نام‌دار",
        text: "Docker مدیریت پشتیبان volume را برعهده دارد و آن را در مسیر انتخابی داخل کانتینر متصل می‌کند. اجرای اول یک فایل در volume می‌نویسد. با --rm کانتینر اول حذف می‌شود، اما اجرای دوم همان فایل را از volume نام‌دار می‌خواند.",
        code: "docker volume create docker-lab-notes\ndocker run --rm -v docker-lab-notes:/notes alpine:3.22 sh -c 'echo saved-data > /notes/example.txt'\ndocker run --rm -v docker-lab-notes:/notes alpine:3.22 cat /notes/example.txt",
        reference: { url: "https://docs.docker.com/engine/storage/volumes/", label: "مستندات رسمی volume" },
      },
      {
        id: "bind-mount",
        title: "دسترسی به فایل پروژه از میزبان",
        text: "در bind mount، کانتینر به مسیر مشخصی روی میزبان متصل می‌شود. مثال زیر برای compose.yaml است. پوشهٔ site و index.html را کنار فایل Compose بساز. Nginx فایل‌ها را از همان پوشه می‌خواند و پسوند ro اتصال را فقط‌خواندنی می‌کند.",
        code: 'services:\n  web:\n    image: nginx:alpine\n    ports:\n      - "127.0.0.1:8080:80"\n    volumes:\n      - ./site:/usr/share/nginx/html:ro',
        reference: { url: "https://docs.docker.com/engine/storage/bind-mounts/", label: "مستندات رسمی bind mount" },
      },
    ],
    exercise: {
      title: "پس از خروج کانتینر، گزارش را دوباره بخوان",
      task: "یک volume به نام docker-lab-reports بساز. با کانتینر موقت در آن فایلی با محتوای round-one ذخیره کن و با کانتینر دیگری همان فایل را بخوان.",
      hint: "در هر دو دستور، نام volume در سمت چپ نشانهٔ : باید یکسان باشد.",
      file: { filename: "docker-volume.sh", starter: "# Create a named volume, write a file, then read it from a new container.\n" },
      solution: "docker volume create docker-lab-reports\ndocker run --rm -v docker-lab-reports:/reports alpine:3.22 sh -c 'echo round-one > /reports/check.txt'\ndocker run --rm -v docker-lab-reports:/reports alpine:3.22 cat /reports/check.txt",
    },
    quiz: [
      ["با حذف کانتینری که از volume نام‌دار استفاده کرده، در حالت معمول چه می‌شود؟", ["volume می‌ماند", "همهٔ imageها حذف می‌شوند", "volume قطعاً حذف می‌شود"], 0, "چرخهٔ عمر volume نام‌دار به کانتینر خاصی محدود نیست."],
      ["برای خواندن فایل از یک پوشهٔ مشخص میزبان کدام گزینه مناسب است؟", ["image tag", "bind mount", "گزینهٔ -d"], 1, "bind mount یک مسیر مشخص میزبان را به مسیری در کانتینر وصل می‌کند."],
    ],
  },
  {
    id: "networking",
    title: "شبکه و ارتباط کانتینرها",
    en: "Docker Networking",
    icon: "branch",
    color: "mint",
    minutes: 45,
    description: "یک شبکهٔ bridge بساز و با نام کانتینر به سرویس داخل شبکه وصل شو.",
    lessons: [
      {
        id: "bridge",
        title: "شبکهٔ bridge سفارشی بساز",
        text: "با docker network create یک شبکهٔ bridge نام‌دار می‌سازی. کانتینرهایی که با --network به آن متصل شوند می‌توانند یکدیگر را با نام پیدا کنند. در این مثال، وب‌سرور به شبکه وصل است و پورت روی میزبان منتشر نشده است.",
        code: "docker network create docker-lab-net\ndocker run -d --name docker-lab-net-web --network docker-lab-net nginx:alpine",
        reference: { url: "https://docs.docker.com/engine/network/drivers/bridge/", label: "شبکهٔ bridge در مستندات Docker" },
      },
      {
        id: "resolve-name",
        title: "بررسی ارتباط به کمک نام کانتینر",
        text: "از یک کانتینر دیگر در همین شبکه، نام docker-lab-net-web مقصد درخواست است. localhost در کانتینرِ درخواست‌کننده به همان کانتینر اشاره می‌کند. از پورت داخلی سرویس استفاده کن و برای این ارتباط نیازی به نگاشت پورت میزبان نداری.",
        code: "docker run --rm --network docker-lab-net busybox:1.37 wget -qO- http://docker-lab-net-web/\ndocker network inspect docker-lab-net",
      },
      {
        id: "network-cleanup",
        title: "پایان تمرین شبکه",
        text: "قبل از حذف شبکه، کانتینر آزمایشی متصل را متوقف و حذف کن. با نام‌های اختصاصی، پاک‌سازی محدود به منابع همین تمرین می‌ماند.",
        code: "docker stop docker-lab-net-web\ndocker rm docker-lab-net-web\ndocker network rm docker-lab-net",
      },
    ],
    exercise: {
      title: "وب‌سرور داخلی با دو کانتینر",
      task: "شبکه‌ای به نام docker-lab-private بساز. Nginx را با نام docker-lab-internal و بدون انتشار پورت اجرا کن. سپس از BusyBox روی همان شبکه صفحهٔ پیش‌فرض را بخوان.",
      hint: "برای درخواست HTTP نام کانتینر وب را در URL بگذار و در هر دو اجرا یک --network یکسان بده.",
      file: { filename: "docker-network.sh", starter: "# Create a network and fetch the web page from a second container.\n" },
      solution: "docker network create docker-lab-private\ndocker run -d --name docker-lab-internal --network docker-lab-private nginx:alpine\ndocker run --rm --network docker-lab-private busybox:1.37 wget -qO- http://docker-lab-internal/\ndocker stop docker-lab-internal\ndocker rm docker-lab-internal\ndocker network rm docker-lab-private",
    },
    quiz: [
      ["برای رسیدن به سرویس داخل شبکهٔ bridge سفارشی از چه نشانی می‌توان استفاده کرد؟", ["نام کانتینر در همان شبکه", "همیشه localhost", "نام فایل Dockerfile"], 0, "Docker برای کانتینرهای شبکهٔ bridge سفارشی امکان پیدا کردن همدیگر با نام را فراهم می‌کند."],
      ["آیا دو کانتینر روی همان شبکه برای ارتباط داخلی به -p نیاز دارند؟", ["بله، همیشه", "خیر، از پورت داخل کانتینر استفاده می‌کنند", "فقط برای کانتینر درخواست‌کننده"], 1, "گزینهٔ -p برای انتشار پورت به میزبان است."],
    ],
  },
  {
    id: "compose",
    title: "مدیریت چند سرویس با Compose",
    en: "Docker Compose",
    icon: "layers",
    color: "lavender",
    minutes: 55,
    description: "وب‌سرور و بررسی‌کننده را در یک فایل تعریف کن و آن‌ها را روی شبکهٔ مشترک اجرا کن.",
    lessons: [
      {
        id: "compose-file",
        title: "تعریف سرویس‌ها در compose.yaml",
        text: "Compose تنظیمات سرویس‌ها را از فایل YAML می‌خواند. در نمونه، web وب‌سرور است و probe با نام web به آن درخواست می‌فرستد. تنها سرویس web پورت میزبان دارد. فاصله‌گذاری YAML را حفظ کن.",
        code: composeExample,
      },
      {
        id: "compose-lifecycle",
        title: "اعتبارسنجی، اجرا و بررسی",
        text: "docker compose config شکل نهایی تنظیمات را نمایش می‌دهد و خطاهای فایل را مشخص می‌کند. ابتدا فقط سرویس web را در پس‌زمینه بالا بیاور. پس از آماده شدن وب‌سرور، بررسی‌کننده را به‌صورت یک کانتینر موقت اجرا کن. docker compose down کانتینرها و شبکهٔ ساخته‌شده برای پروژه را جمع می‌کند.",
        code: "docker compose config\ndocker compose up -d web\ndocker compose ps\ndocker compose logs web\ndocker compose run --rm probe\ndocker compose down",
        reference: { url: "https://docs.docker.com/reference/cli/docker/compose/", label: "مرجع دستورهای Docker Compose" },
      },
      {
        id: "service-dns",
        title: "نام سرویس و شبکهٔ پیش‌فرض Compose",
        text: "Compose به‌طور پیش‌فرض سرویس‌های پروژه را به شبکهٔ مشترک می‌برد. برای ارتباط داخلی از نام سرویس مانند web و پورت داخل کانتینر استفاده کن. در مثال، مرورگر میزبان از http://localhost:8080 استفاده می‌کند و probe از http://web/.",
        reference: { url: "https://docs.docker.com/compose/how-tos/networking/", label: "نام سرویس‌ها در شبکهٔ Compose" },
      },
    ],
    exercise: {
      title: "فایل یک پروژهٔ دوسرویسی را تکمیل کن",
      task: "فایل Compose را با سرویس probe تکمیل کن. web باید از میزبان روی ۸۰۹۱ در دسترس باشد و probe صفحهٔ web را از شبکهٔ داخلی بخواند. با docker compose config ساختار را بررسی کن و سپس web را راه بینداز.",
      hint: "برای probe از busybox:1.37 و فرمان wget استفاده کن. از داخل probe آدرس web به پورت میزبان وابسته نیست.",
      file: { filename: "compose.yaml", starter: 'services:\n  web:\n    image: nginx:alpine\n    ports:\n      - "127.0.0.1:8091:80"\n  # Add the probe service here.\n' },
      solution: composeExample.replace("8080", "8091"),
    },
    quiz: [
      ["سرویس probe برای دسترسی به سرویس web در شبکهٔ Compose چه آدرسی دارد؟", ["http://localhost:8080", "http://web/", "http://probe/"], 1, "نام سرویس web در شبکهٔ پیش‌فرض پروژه قابل استفاده است."],
      ["کدام دستور فایل Compose را بدون راه‌اندازی سرویس‌ها بررسی می‌کند؟", ["docker compose up", "docker compose logs", "docker compose config"], 2, "config پیکربندی را تحلیل و شکل نهایی آن را نمایش می‌دهد."],
    ],
  },
  {
    id: "registry",
    title: "برچسب‌گذاری و رجیستری image",
    en: "Docker Registry",
    icon: "package",
    color: "peach",
    minutes: 40,
    description: "نام مقصد را برای image تعیین کن و مسیر انتشار و دریافت نسخه را بشناس.",
    lessons: [
      {
        id: "registry-parts",
        title: "رجیستری، مخزن و برچسب",
        text: "رجیستری سرویس میزبانی image است و هر مخزن می‌تواند چند برچسب داشته باشد. در این نمونه، YOUR_DOCKERHUB_USER نام کاربری حساب Docker Hub و 1.0 برچسب نسخه است. نام نمونه را با نام مخزن خودت جایگزین کن. این فرمان فقط یک نام محلی دیگر به image ساخته‌شده می‌دهد.",
        code: "docker image tag docker-lab-note:1.0 YOUR_DOCKERHUB_USER/docker-lab-note:1.0\ndocker image ls docker-lab-note",
        reference: { url: "https://docs.docker.com/reference/cli/docker/image/tag/", label: "نام‌گذاری image برای رجیستری" },
      },
      {
        id: "publish-pull",
        title: "انتشار اختیاری در مخزن خودت",
        text: "این تمرین به ساخت یا انتشار در رجیستری نیاز ندارد. اگر می‌خواهی نسخه را بیرون از سیستم خودت امتحان کنی، یک مخزن آزمایشی در حساب خودت بساز و پس از وارد شدن، نام مقصد را در دستور push و pull جایگزین کن. محتوای image را پیش از انتشار بررسی کن.",
        code: "docker login\ndocker push YOUR_DOCKERHUB_USER/docker-lab-note:1.0\ndocker pull YOUR_DOCKERHUB_USER/docker-lab-note:1.0",
      },
      {
        id: "image-digest",
        title: "فرق برچسب نسخه و digest",
        text: "برچسب نام قابل‌تغییر یک نسخه است. digest به محتوای مشخصی در رجیستری اشاره می‌کند. برای image دریافت‌شده از رجیستری می‌توانی ارجاع‌های ثبت‌شده را بررسی کنی. image صرفاً محلی ممکن است هنوز RepoDigests نداشته باشد.",
        code: 'docker image inspect --format "{{json .RepoDigests}}" alpine:3.22',
      },
    ],
    exercise: {
      title: "آماده‌کردن یک نسخه برای انتشار",
      task: "image docker-lab-note:1.0 را با یک نام رجیستری و برچسب 1.0 نام‌گذاری کن. سپس شناسهٔ image محلی را با شناسهٔ برچسب جدید مقایسه کن. نیازی به ارسال به Docker Hub نیست.",
      hint: "نام حساب را با یک نام محلی کوچک و معتبر مثل docker-student جایگزین کن. image tag به‌خودی‌خود چیزی در شبکه منتشر نمی‌کند.",
      file: { filename: "docker-tag.sh", starter: "# Add a second tag and compare the two image IDs.\n" },
      solution: 'docker image tag docker-lab-note:1.0 docker-student/docker-lab-note:1.0\ndocker image inspect --format "{{.Id}}" docker-lab-note:1.0\ndocker image inspect --format "{{.Id}}" docker-student/docker-lab-note:1.0',
    },
    quiz: [
      ["آیا docker image tag به‌تنهایی image را به رجیستری می‌فرستد؟", ["بله", "خیر، فقط یک نام محلی اضافه می‌کند", "فقط اگر کانتینر روشن باشد"], 1, "ارسال به رجیستری با docker push انجام می‌شود."],
      ["برای اشاره به محتوای یک نسخه به شکلی که با جابه‌جایی برچسب عوض نشود، از چه چیزی استفاده می‌کنی؟", ["digest", "نام کانتینر", "شمارهٔ پورت"], 0, "digest به محتوای مشخصی اشاره می‌کند و برچسب می‌تواند به نسخه‌ای دیگر منتقل شود."],
    ],
  },
]
