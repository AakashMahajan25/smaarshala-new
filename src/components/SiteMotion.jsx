import { useLayoutEffect } from "react";

const SECTION_SELECTOR = "#main > section";
const ITEM_SELECTOR = [
  "#main .home-programme",
  "#main .home-method__steps > li",
  "#main .home-proof > div",
  "#main .home-community__grid > figure",
  "#main .principle-grid > article",
  "#main .reason-list > article",
  "#main .belief-document__body > article",
  "#main .team-card",
  "#main .achiever-group",
  "#main .gallery-item",
  "#main .testimonial-story",
  "#main .resource-card",
  "#main .contact-directory > article",
  "#main .weekend-story",
  "#main .bal-feature-grid > article",
  "#main .value-list > article",
  "#main .daily-list > article",
  "#main .curriculum-age",
  "#main .offering-stack > article",
  "#main .tutorial-principles > article",
  "#main .benefit-strip li",
  "#main .class-index > a",
].join(", ");
const MEDIA_SELECTOR = [
  "#main figure",
  "#main .program-hero__collage",
  "#main .daily-section__title img",
  "#main .map-frame",
  "#main .anthem-poster",
].join(", ");

const motionAttributes = {
  section: ["motionSection", "motionSectionState"],
  item: ["motionItem", "motionItemState"],
  media: ["motionMedia", "motionMediaState"],
};
const motionAttributeGroups = Object.values(motionAttributes);

const setMotionState = (element, kind, state) => {
  const [marker, stateAttribute] = motionAttributes[kind];
  element.dataset[marker] = "";
  element.dataset[stateAttribute] = state;
};

const reveal = (element) => {
  motionAttributeGroups.forEach(([marker, stateAttribute]) => {
    if (marker in element.dataset) element.dataset[stateAttribute] = "visible";
  });
};

const clearMotionState = (element, kind) => {
  const [marker, stateAttribute] = motionAttributes[kind];
  delete element.dataset[marker];
  delete element.dataset[stateAttribute];
};

export function SiteMotion({ routeKey }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = [...document.querySelectorAll(SECTION_SELECTOR), document.querySelector(".site-footer")]
      .filter(Boolean);
    const items = [...document.querySelectorAll(ITEM_SELECTOR)];
    const media = [...new Set(
      [...document.querySelectorAll(MEDIA_SELECTOR)]
        .map((element) => element.matches(".home-photo-hero__frame") ? element.querySelector("picture") : element)
        .filter(Boolean),
    )].filter((element) => !items.some((item) => item.contains(element)));
    const initialState = reducedMotion ? "visible" : "pending";

    root.dataset.motionMode = reducedMotion ? "reduced" : "enhanced";

    sections.forEach((section) => setMotionState(section, "section", initialState));
    items.forEach((item, index) => {
      setMotionState(item, "item", initialState);
      item.style.setProperty("--motion-order", String(index % 4));
    });
    media.forEach((element) => setMotionState(element, "media", initialState));

    const targets = [...sections, ...items, ...media];
    let revealFrame = 0;
    let revealObserver;

    if (!reducedMotion && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          reveal(entry.target);
          revealObserver.unobserve(entry.target);
        });
      }, {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      });

      // Hold the pending pose for one painted frame so above-the-fold entrances read clearly.
      revealFrame = window.requestAnimationFrame(() => {
        targets.forEach((target) => revealObserver.observe(target));
      });
    } else {
      targets.forEach(reveal);
    }

    return () => {
      window.cancelAnimationFrame(revealFrame);
      revealObserver?.disconnect();
      sections.forEach((section) => clearMotionState(section, "section"));
      items.forEach((item) => {
        clearMotionState(item, "item");
        item.style.removeProperty("--motion-order");
      });
      media.forEach((element) => clearMotionState(element, "media"));
      delete root.dataset.motionMode;
    };
  }, [routeKey]);

  return null;
}
