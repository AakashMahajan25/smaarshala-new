import { chromium } from "playwright-core";

const slugs = [
  "about",
  "contact-2",
  "downloads",
  "gallery",
  "home",
  "our-achievers",
  "our-team",
  "testimonials-parents",
  "testimonials-students",
  "tuitions",
  "weekend-classes",
];

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

const inventory = [];

for (const slug of slugs) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const source = process.env.SMAART_LIVE
    ? `https://www.smaartshala.co.in/${slug}/`
    : `file:///tmp/smaart-${slug}.html`;
  await page.goto(source, { waitUntil: process.env.SMAART_LIVE ? "networkidle" : "domcontentloaded", timeout: 60000 });

  const data = await page.evaluate(() => {
    const clean = (value = "") => value.replace(/\s+/g, " ").trim();
    const text = document.body.innerText
      .split("\n")
      .map(clean)
      .filter(Boolean)
      .filter((line, index, lines) => line !== lines[index - 1]);

    const images = [...document.querySelectorAll("img")]
      .map((image) => ({
        src: image.currentSrc || image.src,
        alt: clean(image.alt),
        width: Number(image.getAttribute("width")) || 0,
        height: Number(image.getAttribute("height")) || 0,
      }))
      .filter((image) => image.src.includes("wp-content/uploads"));

    const links = [...document.querySelectorAll("a[href]")]
      .map((link) => ({ href: link.href, text: clean(link.textContent) }))
      .filter(({ href }) => href.includes("smaartshala.co.in") || /\.(pdf|docx?|xlsx?)($|\?)/i.test(href));

    const backgrounds = [...document.querySelectorAll("body *")]
      .map((element) => getComputedStyle(element).backgroundImage)
      .flatMap((background) => [...background.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]))
      .filter((src) => src.includes("wp-content/uploads"));

    return {
      title: clean(document.title),
      headings: [...document.querySelectorAll("h1, h2, h3, h4")].map((heading) => clean(heading.textContent)).filter(Boolean),
      text,
      images,
      backgrounds: [...new Set(backgrounds)],
      links,
    };
  });

  inventory.push({ slug, ...data });
  await page.close();
}

await browser.close();
console.log(JSON.stringify(inventory, null, 2));
