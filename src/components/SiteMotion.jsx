import { useLayoutEffect } from "react";

const SECTION_SELECTOR = "#main > section";
const MEDIA_SELECTOR = [
  "#main figure",
  "#main .program-hero__collage",
  "#main .map-frame",
  "#main .anthem-poster",
].join(", ");

const markVisible = (element, attribute) => {
  element.setAttribute(attribute, "visible");
};

export function SiteMotion({ routeKey }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactViewport = window.matchMedia("(max-width: 39.999rem)").matches;
    const sections = [...document.querySelectorAll(SECTION_SELECTOR), document.querySelector(".site-footer")]
      .filter(Boolean);
    const media = [...document.querySelectorAll(MEDIA_SELECTOR)]
      .map((element) => element.matches(".home-photo-hero__frame") ? element.querySelector("picture") : element)
      .filter(Boolean);

    root.dataset.motionMode = reducedMotion ? "reduced" : compactViewport ? "compact" : "enhanced";

    sections.forEach((section) => {
      section.dataset.motionSection = "";
      section.dataset.motionSectionState = reducedMotion || compactViewport ? "visible" : "pending";
    });

    media.forEach((element) => {
      element.dataset.motionMedia = "";
      element.dataset.motionMediaState = reducedMotion || compactViewport ? "visible" : "pending";
    });

    if (reducedMotion || compactViewport || !("IntersectionObserver" in window)) {
      sections.forEach((section) => markVisible(section, "data-motion-section-state"));
      media.forEach((element) => markVisible(element, "data-motion-media-state"));

      return () => {
        delete root.dataset.motionMode;
      };
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        if (entry.target.hasAttribute("data-motion-section")) {
          markVisible(entry.target, "data-motion-section-state");
        }

        if (entry.target.hasAttribute("data-motion-media")) {
          markVisible(entry.target, "data-motion-media-state");
        }

        revealObserver.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12,
    });

    sections.forEach((section) => revealObserver.observe(section));
    media.forEach((element) => revealObserver.observe(element));

    return () => {
      revealObserver.disconnect();
      sections.forEach((section) => {
        delete section.dataset.motionSection;
        delete section.dataset.motionSectionState;
      });
      media.forEach((element) => {
        delete element.dataset.motionMedia;
        delete element.dataset.motionMediaState;
      });
      delete root.dataset.motionMode;
    };
  }, [routeKey]);

  return null;
}
