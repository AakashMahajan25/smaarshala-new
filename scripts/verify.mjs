import { chromium } from "playwright-core";

const baseUrl = process.env.SMAARTSHALA_URL || "http://127.0.0.1:5173";
const widths = [320, 375, 414, 768, 1440];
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

  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: `/tmp/smaartshala-${width}.png`, fullPage: width === 320 || width === 1440 });

  const pageState = await page.evaluate(() => ({
    title: document.title,
    textLength: document.body.innerText.trim().length,
    hasOverlay: Boolean(document.querySelector("vite-error-overlay, .vite-error-overlay, #webpack-dev-server-client-overlay")),
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    h1: document.querySelector("h1")?.innerText,
    navLabel: document.querySelector("nav")?.getAttribute("aria-label"),
    narrowLayout: window.innerWidth <= 320
      ? [".contact", ".enquiry-form", ".field", ".field input", ".field select", ".field textarea"].map((selector) => {
          const element = document.querySelector(selector);
          const box = element?.getBoundingClientRect();
          return { selector, left: box?.left, right: box?.right, width: box?.width };
        })
      : null,
  }));

  let mobileMenu = null;
  if (width === 320) {
    await page.getByRole("button", { name: "Open navigation" }).click();
    mobileMenu = await page.locator("#mobile-menu").evaluate((menu) => ({
      open: menu.classList.contains("is-open"),
      links: [...menu.querySelectorAll("a")].map((link) => ({
        text: link.textContent.trim(),
        wraps: link.scrollHeight > link.clientHeight + 1,
      })),
    }));
    await page.getByRole("button", { name: "Close navigation" }).click();
  }

  results.push({
    width,
    status: response?.status(),
    ...pageState,
    mobileMenu,
    consoleErrors,
  });
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(baseUrl, { waitUntil: "networkidle" });
await page.locator("#contact").scrollIntoViewIfNeeded();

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

const firstFaq = page.locator(".faq-list details").first();
await firstFaq.locator("summary").click();
const faqToggled = !(await firstFaq.getAttribute("open"));

await browser.close();

console.log(JSON.stringify({ results, form: { invalidFields, ...formResult }, faqToggled }, null, 2));

const failed = results.some(
  (result) =>
    result.status !== 200 ||
    result.textLength < 500 ||
    result.hasOverlay ||
    result.horizontalOverflow ||
    result.consoleErrors.length ||
    result.mobileMenu?.open !== true ||
    result.mobileMenu?.links.some((link) => link.wraps),
);

if (
  failed ||
  invalidFields < 3 ||
  !formResult.openedUrl?.startsWith("https://wa.me/918810289734") ||
  !formResult.successText ||
  !faqToggled
) {
  process.exitCode = 1;
}
