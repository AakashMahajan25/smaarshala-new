import { chromium } from "playwright-core";

const baseUrl = process.env.SMAARTSHALA_URL || "http://127.0.0.1:5173";
const routes = [
  "/", "/about/", "/our-team/", "/our-achievers/", "/gallery/", "/testimonials-parents/",
  "/testimonials-students/", "/downloads/", "/bal-vatika/", "/tuitions/", "/weekend-classes/", "/contact/",
];
const failures = [];
const results = [];

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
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

  const initial = await page.evaluate(() => ({
    mode: document.documentElement.dataset.motionMode,
    sections: document.querySelectorAll("#main > section").length,
    markedSections: document.querySelectorAll("#main > section[data-motion-section]").length,
    media: document.querySelectorAll("#main [data-motion-media]").length,
    pendingMedia: document.querySelectorAll('#main [data-motion-media-state="pending"]').length,
  }));

  const sections = page.locator("#main > section");
  for (let index = 0; index < await sections.count(); index += 1) {
    const section = sections.nth(index);
    await section.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      (element) => element.dataset.motionSectionState === "visible",
      await section.elementHandle(),
    );
  }

  const media = page.locator("#main [data-motion-media]");
  for (let index = 0; index < await media.count(); index += 1) {
    const element = media.nth(index);
    await element.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      (target) => target.dataset.motionMediaState === "visible",
      await element.elementHandle(),
    );
  }

  const footer = page.locator(".site-footer[data-motion-section]");
  await footer.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    (element) => element.dataset.motionSectionState === "visible",
    await footer.elementHandle(),
  );

  const final = await page.evaluate(() => ({
    pendingSections: document.querySelectorAll('#main > section[data-motion-section-state="pending"]').length,
    pendingMedia: document.querySelectorAll('#main [data-motion-media-state="pending"]').length,
    footerState: document.querySelector(".site-footer")?.dataset.motionSectionState,
    cueAnimation: getComputedStyle(document.querySelector("#main > section"), "::before").animationName,
  }));

  const routeFailures = [];
  if (initial.mode !== "enhanced") routeFailures.push(`mode=${initial.mode}`);
  if (initial.sections === 0 || initial.markedSections !== initial.sections) routeFailures.push("unmarked-sections");
  if (final.pendingSections || final.pendingMedia) routeFailures.push("pending-after-scroll");
  if (final.footerState !== "visible") routeFailures.push(`footer=${final.footerState}`);
  if (final.cueAnimation !== "section-cue") routeFailures.push(`cue=${final.cueAnimation}`);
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
await page.waitForTimeout(500);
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
const reducedState = await reducedPage.evaluate(() => ({
  mode: document.documentElement.dataset.motionMode,
  pending: document.querySelectorAll('[data-motion-section-state="pending"], [data-motion-media-state="pending"]').length,
}));
if (reducedState.mode !== "reduced" || reducedState.pending) failures.push({ route: "reduced-motion", ...reducedState });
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
const mobileState = await mobilePage.evaluate(() => ({
  mode: document.documentElement.dataset.motionMode,
  pending: document.querySelectorAll('[data-motion-section-state="pending"], [data-motion-media-state="pending"]').length,
}));
if (mobileState.mode !== "compact" || mobileState.pending) failures.push({ route: "compact-motion", ...mobileState });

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
