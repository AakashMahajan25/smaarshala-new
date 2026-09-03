export function RouteLink({ to, onNavigate, children, ...props }) {
  const handleClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    event.preventDefault();
    if (window.location.pathname !== to) {
      const navigate = () => {
        window.history.pushState({}, "", to);
        window.dispatchEvent(new PopStateEvent("popstate"));
        onNavigate?.();
      };
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (document.startViewTransition && !reducedMotion) {
        document.startViewTransition(() => new Promise((resolve) => {
          navigate();
          window.requestAnimationFrame(resolve);
        }));
        return;
      }

      navigate();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      onNavigate?.();
    }
  };

  return <a href={to} onClick={handleClick} {...props}>{children}</a>;
}
