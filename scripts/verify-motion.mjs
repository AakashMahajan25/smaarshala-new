import { chromium } from "playwright-core";

const baseUrl = process.env.SMAARTSHALA_URL || "http://127.0.0.1:5173";
const routes = [
  "/", "/about/", "/our-team/", "/our-achievers/", "/gallery/", "/testimonials-parents/",
  "/testimonials-students/", "/downloads/", "/bal-vatika/", "/tuitions/", "/weekend-classes/", "/contact/",
];
const failures = [];
const results = [];

const motionContract = () => {
  const sample = (marker, stateAttribute, order) => {
    const element = document.createElement("div");
    element.setAttribute(marker, "");
    element.setAttribute(stateAttribute, "pending");
    if (order !== undefined) element.style.setProperty("--motion-order", String(order));
    document.body.append(element);
    const style = getComputedStyle(element);
    const result = {
      opacity: style.opacity,
      transform: style.transform,
      transitionDuration: style.transitionDuration,
      transitionDelay: style.transitionDelay,
    };
    element.remove();
    return result;
  };

  return {
    section: sample("data-motion-section", "data-motion-section-state"),
    item: sample("data-motion-item", "data-motion-item-state", 3),
    media: sample("data-motion-media", "data-motion-media-state"),
  };
};

const revealAll = async (page, selector, stateAttribute) => {
  const targets = page.locator(selector);
  const count = await targets.count();
  for (let index = 0; index < count; index += 1) {
    const target = targets.nth(index);
    await target.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      ({ element, attribute }) => element.dataset[attribute] === "visible",
      { element: await target.elementHandle(), attribute: stateAttribute },
    );
  }
};

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const consoleErrors = [];
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => consoleErrors.push(error.message));

for (const route of routes) {
  consoleErrors.length = 0;
  await page.goto(`${baseUrl}${route}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(80);

  const initial = await page.evaluate((getContract) => ({
    mode: document.documentElement.dataset.motionMode,
    sections: document.querySelectorAll("#main > section").length,
    markedSections: document.querySelectorAll("#main > section[data-motion-section]").length,
    items: document.querySelectorAll("#main [data-motion-item]").length,
    media: document.querySelectorAll("#main [data-motion-media]").length,
    motionContract: Function(`return (${getContract})`)()(),
  }), motionContract.toString());

  await revealAll(page, "#main > section[data-motion-section]", "motionSectionState");
  await revealAll(page, "#main [data-motion-item]", "motionItemState");
  await revealAll(page, "#main [data-motion-media]", "motionMediaState");

  const footer = page.locator(".site-footer[data-motion-section]");
  await footer.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    (element) => element.dataset.motionSectionState === "visible",
    await footer.elementHandle(),
  );
  await page.waitForTimeout(650);

  const final = await page.evaluate(() => ({
    pendingSections: document.querySelectorAll('[data-motion-section-state="pending"]').length,
    pendingItems: document.querySelectorAll('[data-motion-item-state="pending"]').length,
    pendingMedia: document.querySelectorAll('[data-motion-media-state="pending"]').length,
    footerState: document.querySelector(".site-footer")?.dataset.motionSectionState,
    visibleOpacityFailures: [...document.querySelectorAll(
      '[data-motion-section-state="visible"], [data-motion-item-state="visible"], [data-motion-media-state="visible"]',
    )].filter((element) => Number.parseFloat(getComputedStyle(element).opacity) < 0.99).length,
  }));

  const routeFailures = [];
  const { section, item, media } = initial.motionContract;
  if (initial.mode !== "enhanced") routeFailures.push(`mode=${initial.mode}`);
  if (initial.sections === 0 || initial.markedSections !== initial.sections) routeFailures.push("unmarked-sections");
  if (section.opacity !== "0" || section.transform === "none") routeFailures.push("section-pose-too-subtle");
  if (item.opacity !== "0" || item.transform === "none" || item.transitionDelay !== "0.3s") {
    routeFailures.push("item-stagger-missing");
  }
  if (media.opacity !== "0" || media.transform === "none" || media.transitionDelay !== "0.12s") {
    routeFailures.push("media-settle-missing");
  }
  if (!section.transitionDuration.includes("0.5s") || !item.transitionDuration.includes("0.5s")) {
    routeFailures.push("reveal-duration-missing");
  }
  if (final.pendingSections || final.pendingItems || final.pendingMedia) routeFailures.push("pending-after-scroll");
  if (final.footerState !== "visible") routeFailures.push(`footer=${final.footerState}`);
  if (final.visibleOpacityFailures) routeFailures.push(`unfinished-opacity=${final.visibleOpacityFailures}`);
  if (consoleErrors.length) routeFailures.push("console-errors");
  if (routeFailures.length) failures.push({ route, routeFailures, consoleErrors: [...consoleErrors] });

  results.push({ route, ...initial, ...final });
}

await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
const supportsViewTransitions = await page.evaluate(() => {
  if (!document.startViewTransition) return false;
  const original = document.startViewTransition.bind(document);
  window.__viewTransitionCalls = 0;
  document.startViewTransition = (callback) => {
    window.__viewTransitionCalls += 1;
    return original(callback);
  };
  return true;
});
await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
await page.locator(".site-footer").getByRole("link", { name: "About us", exact: true }).click();
await page.waitForURL(`${baseUrl}/about/`);
const viewTransitionCalls = await page.evaluate(() => window.__viewTransitionCalls || 0);
await page.waitForTimeout(600);
const routeScrollY = await page.evaluate(() => window.scrollY);
if (supportsViewTransitions && viewTransitionCalls !== 1) failures.push({ route: "route-transition", viewTransitionCalls });
if (routeScrollY !== 0) failures.push({ route: "route-scroll-reset", routeScrollY });

const reducedContext = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
});
const reducedPage = await reducedContext.newPage();
await reducedPage.goto(`${baseUrl}/gallery/`, { waitUntil: "domcontentloaded" });
await reducedPage.evaluate(() => {
  if (!document.startViewTransition) return;
  const original = document.startViewTransition.bind(document);
  window.__reducedViewTransitionCalls = 0;
  document.startViewTransition = (callback) => {
    window.__reducedViewTransitionCalls += 1;
    return original(callback);
  };
});
const reducedState = await reducedPage.evaluate((getContract) => ({
  mode: document.documentElement.dataset.motionMode,
  pending: document.querySelectorAll(
    '[data-motion-section-state="pending"], [data-motion-item-state="pending"], [data-motion-media-state="pending"]',
  ).length,
  motionContract: Function(`return (${getContract})`)()(),
}), motionContract.toString());
if (
  reducedState.mode !== "reduced" ||
  reducedState.pending ||
  Object.values(reducedState.motionContract).some(({ opacity, transform }) => opacity !== "1" || transform !== "none")
) failures.push({ route: "reduced-motion", ...reducedState });
const reducedButton = reducedPage.locator(".desktop-cta");
await reducedButton.hover();
const reducedButtonTransform = await reducedButton.evaluate((element) => getComputedStyle(element).transform);
if (reducedButtonTransform !== "none") failures.push({ route: "reduced-hover-motion", reducedButtonTransform });
await reducedPage.getByRole("link", { name: "About", exact: true }).click();
await reducedPage.waitForURL(`${baseUrl}/about/`);
const reducedViewTransitionCalls = await reducedPage.evaluate(() => window.__reducedViewTransitionCalls || 0);
if (reducedViewTransitionCalls) failures.push({ route: "reduced-route-transition", reducedViewTransitionCalls });
await reducedContext.close();

const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } });
await mobilePage.goto(`${baseUrl}/gallery/`, { waitUntil: "domcontentloaded" });
await mobilePage.waitForTimeout(80);
const mobileState = await mobilePage.evaluate((getContract) => ({
  mode: document.documentElement.dataset.motionMode,
  pending: document.querySelectorAll(
    '[data-motion-section-state="pending"], [data-motion-item-state="pending"], [data-motion-media-state="pending"]',
  ).length,
  motionContract: Function(`return (${getContract})`)()(),
}), motionContract.toString());
if (
  mobileState.mode !== "enhanced" ||
  !mobileState.pending ||
  mobileState.motionContract.section.opacity !== "0" ||
  mobileState.motionContract.section.transform === "none"
) failures.push({ route: "mobile-motion", ...mobileState });
await revealAll(mobilePage, "#main > section[data-motion-section]", "motionSectionState");
await revealAll(mobilePage, "#main [data-motion-item]", "motionItemState");
await revealAll(mobilePage, "#main [data-motion-media]", "motionMediaState");
await mobilePage.locator(".site-footer[data-motion-section]").scrollIntoViewIfNeeded();
await mobilePage.waitForFunction(
  () => !document.querySelector(
    '[data-motion-section-state="pending"], [data-motion-item-state="pending"], [data-motion-media-state="pending"]',
  ),
);

await browser.close();

console.log(JSON.stringify({
  checkedRoutes: routes.length,
  failures,
  supportsViewTransitions,
  viewTransitionCalls,
  routeScrollY,
  reducedState,
  reducedButtonTransform,
  reducedViewTransitionCalls,
  mobileState,
  results,
}, null, 2));

if (failures.length) process.exitCode = 1;
