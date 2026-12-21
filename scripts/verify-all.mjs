import { chromium } from "playwright-core";

const baseUrl = process.env.SMAARTSHALA_URL || "http://127.0.0.1:5173";
const widths = [320, 375, 414, 768, 1440];
const routes = [
  "/", "/about/", "/our-team/", "/our-achievers/", "/gallery/", "/testimonials-parents/",
  "/testimonials-students/", "/downloads/", "/bal-vatika/", "/tuitions/", "/weekend-classes/", "/contact/",
];
const screenshotRoutes = new Set(routes);
const results = [];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  for (const route of routes) {
    consoleErrors.length = 0;
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(160);
    const slug = route === "/" ? "home" : route.replaceAll("/", "");
    if ((width === 320 || width === 1440) && screenshotRoutes.has(route)) {
      await page.evaluate(async () => {
        for (const image of document.images) {
          image.scrollIntoView({ block: "center" });
          await new Promise((resolve) => setTimeout(resolve, 60));
          await Promise.race([
            image.decode().catch(() => undefined),
            new Promise((resolve) => setTimeout(resolve, 800)),
          ]);
        }
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        const stickyHeader = document.querySelector(".site-header");
        if (stickyHeader) {
          stickyHeader.style.position = "relative";
          stickyHeader.style.insetBlockStart = "0";
        }
        const skipLink = document.querySelector(".skip-link");
        if (skipLink) skipLink.style.display = "none";
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      await page.waitForTimeout(240);
      await page.screenshot({ path: `/tmp/smaartshala-${slug}-${width}.png`, fullPage: true });
    }

    const pageState = await page.evaluate(() => {
      const clickableSelector = "a.button, nav a, nav summary, .text-link, .resource-card > a";
      const toLinear = (value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      const parseColor = (value) => {
        const parts = value.match(/[\d.]+/g)?.map(Number) || [];
        if (value.startsWith("oklch")) {
          const [lightness = 0, chroma = 0, hue = 0, alpha = 1] = parts;
          const angle = hue * Math.PI / 180;
          const a = chroma * Math.cos(angle);
          const b = chroma * Math.sin(angle);
          const lPrime = lightness + 0.3963377774 * a + 0.2158037573 * b;
          const mPrime = lightness - 0.1055613458 * a - 0.0638541728 * b;
          const sPrime = lightness - 0.0894841775 * a - 1.291485548 * b;
          const l = lPrime ** 3;
          const m = mPrime ** 3;
          const s = sPrime ** 3;
          return {
            r: Math.max(0, Math.min(1, 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s)),
            g: Math.max(0, Math.min(1, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s)),
            b: Math.max(0, Math.min(1, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)),
            a: alpha,
          };
        }
        return { r: toLinear((parts[0] || 0) / 255), g: toLinear((parts[1] || 0) / 255), b: toLinear((parts[2] || 0) / 255), a: parts[3] ?? 1 };
      };
      const luminance = ({ r, g, b }) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const contrast = (foreground, background) => {
        const light = Math.max(luminance(foreground), luminance(background));
        const dark = Math.min(luminance(foreground), luminance(background));
        return (light + 0.05) / (dark + 0.05);
      };
      const solidBackground = (element) => {
        let current = element;
        while (current) {
          const background = parseColor(getComputedStyle(current).backgroundColor);
          if (background.a >= 0.95) return background;
          current = current.parentElement;
        }
        return { r: 1, g: 1, b: 1, a: 1 };
      };
      const lowContrastText = [...document.querySelectorAll("body *")]
        .filter((element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          const ownsText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
          return ownsText && style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
        })
        .map((element) => {
          const style = getComputedStyle(element);
          const foreground = parseColor(style.color);
          const background = solidBackground(element);
          const ratio = contrast(foreground, background);
          const size = Number.parseFloat(style.fontSize);
          const weight = Number.parseInt(style.fontWeight, 10) || 400;
          const minimum = size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;
          return { text: element.textContent.trim().slice(0, 80), ratio: Number(ratio.toFixed(2)), minimum };
        })
        .filter(({ ratio, minimum }) => ratio < minimum);
      return {
        title: document.title,
        canonical: document.querySelector('link[rel="canonical"]')?.href,
        textLength: document.body.innerText.trim().length,
        hasOverlay: Boolean(document.querySelector("vite-error-overlay, .vite-error-overlay, #webpack-dev-server-client-overlay")),
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        h1: document.querySelector("h1")?.innerText,
        brokenImages: [...document.images]
          .filter((image) => image.complete && image.currentSrc && image.naturalWidth === 0)
          .map((image) => image.currentSrc),
        lowContrastText,
        wrappedClickableText: [...document.querySelectorAll(clickableSelector)]
          .filter((element) => {
            const style = getComputedStyle(element);
            return style.display !== "none" && element.getBoundingClientRect().width > 0 && element.scrollHeight > element.clientHeight + 2;
          })
          .map((element) => element.textContent.trim()),
      };
    });

    let mobileMenu = null;
    if (width === 320 && route === "/") {
      await page.getByRole("button", { name: "Open navigation" }).click();
      mobileMenu = await page.locator("#mobile-menu").evaluate((menu) => ({
        open: menu.classList.contains("is-open"),
        links: [...menu.querySelectorAll("a")].map((link) => ({
          text: link.textContent.trim(),
          wraps: link.scrollHeight > link.clientHeight + 2,
        })),
      }));
      await page.getByRole("button", { name: "Close navigation" }).click();
    }

    results.push({ width, route, status: response?.status(), ...pageState, mobileMenu, consoleErrors: [...consoleErrors] });
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
await page.locator(".desktop-nav summary", { hasText: "Programs" }).click();
const desktopProgramsOpen = await page.locator(".nav-group").first().getAttribute("open") !== null;
await Promise.all([
  page.waitForURL(`${baseUrl}/bal-vatika/`),
  page.getByRole("link", { name: "Playgroup & Bal Vatika", exact: true }).first().click(),
]);
const normaliseText = (text) => text.replace(/\s+/g, " ").trim();
const desktopProgramsRoute = normaliseText(await page.locator("h1").innerText());

await page.goto(`${baseUrl}/contact/`, { waitUntil: "domcontentloaded" });
await page.locator("#enquiry").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Send on WhatsApp" }).click();
const invalidFields = await page.locator('[aria-invalid="true"]').count();

await page.getByLabel("Parent or guardian name *").fill("Test Parent");
await page.getByLabel("Phone number *").fill("9876543210");
await page.getByLabel("Interested in *").selectOption({ label: "Visit the centre" });
await page.evaluate(() => {
  window.__openedUrl = "";
  window.open = (url) => {
    window.__openedUrl = url;
    return null;
  };
});
await page.getByRole("button", { name: "Send on WhatsApp" }).click();
const formResult = await page.evaluate(() => ({
  openedUrl: window.__openedUrl,
  successText: document.querySelector(".form-status")?.textContent.trim(),
}));

await page.goto(`${baseUrl}/bal-vatika/`, { waitUntil: "domcontentloaded" });
await page.getByRole("tab", { name: /Bal Vatika 2/ }).click();
await page.keyboard.press("ArrowRight");
const curriculumToggled = await page.getByRole("tab", { name: /Bal Vatika 3/ }).getAttribute("aria-selected") === "true"
  && await page.getByRole("tabpanel", { name: /Bal Vatika 3/ }).isVisible()
  && !(await page.getByRole("tabpanel", { name: /Playgroup/, includeHidden: true }).isVisible());

await page.goto(`${baseUrl}/home/`, { waitUntil: "domcontentloaded" });
const legacyBalVatika = normaliseText(await page.locator("h1").innerText());
await page.goto(`${baseUrl}/contact-2/`, { waitUntil: "domcontentloaded" });
const legacyContact = await page.locator("h1").innerText();

const magazineResponse = await page.request.get(`${baseUrl}/downloads/smaartshala-annual-magazine.pdf`);
const magazine = {
  status: magazineResponse.status(),
  contentType: magazineResponse.headers()["content-type"],
};
const robotsResponse = await page.request.get(`${baseUrl}/robots.txt`);
const sitemapResponse = await page.request.get(`${baseUrl}/sitemap.xml`);
const robotsText = await robotsResponse.text();
const sitemapText = await sitemapResponse.text();
const seoFiles = {
  robotsStatus: robotsResponse.status(),
  sitemapStatus: sitemapResponse.status(),
  sitemapUrls: (sitemapText.match(/<loc>/g) || []).length,
  robotsLinksSitemap: robotsText.includes("https://www.smaartshala.co.in/sitemap.xml"),
};

await browser.close();

const failures = results.filter((result) =>
  result.status !== 200 ||
  result.canonical !== `https://www.smaartshala.co.in${result.route}` ||
  result.textLength < 350 ||
  result.hasOverlay ||
  result.horizontalOverflow ||
  result.consoleErrors.length ||
  result.brokenImages.length ||
  result.lowContrastText.length ||
  result.wrappedClickableText.length ||
  (result.mobileMenu && (result.mobileMenu.open !== true || result.mobileMenu.links.some((link) => link.wraps)))
);

const summary = {
  checked: results.length,
  routes: routes.length,
  widths,
  failures,
  desktopNavigation: { open: desktopProgramsOpen, target: desktopProgramsRoute },
  form: { invalidFields, ...formResult },
  curriculumToggled,
  legacyBalVatika,
  legacyContact,
  magazine,
  seoFiles,
};

console.log(JSON.stringify(summary, null, 2));

if (
  failures.length ||
  invalidFields < 3 ||
  !desktopProgramsOpen ||
  desktopProgramsRoute !== "Playgroup & Bal Vatika" ||
  !formResult.openedUrl?.startsWith("https://wa.me/918810289734") ||
  !formResult.successText ||
  !curriculumToggled ||
  legacyBalVatika !== "Playgroup & Bal Vatika" ||
  legacyContact !== "Have a question? Let’s talk." ||
  magazine.status !== 200 ||
  !magazine.contentType?.includes("application/pdf") ||
  seoFiles.robotsStatus !== 200 ||
  seoFiles.sitemapStatus !== 200 ||
  seoFiles.sitemapUrls !== routes.length ||
  !seoFiles.robotsLinksSitemap
) process.exitCode = 1;
