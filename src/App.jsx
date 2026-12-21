import { useEffect, useLayoutEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { SiteMotion } from "./components/SiteMotion";
import { HomePage } from "./pages/HomePage";
import { AboutPage, AchieversPage, GalleryPage, TeamPage } from "./pages/CommunityPages";
import { BalVatikaPage, TuitionsPage, WeekendClassesPage } from "./pages/ProgramPages";
import { ParentTestimonialsPage, StudentTestimonialsPage } from "./pages/StoryPages";
import { ContactPage, DownloadsPage, NotFoundPage } from "./pages/UtilityPages";

const routes = {
  "/": { component: HomePage, title: "Smaartshala — Play, Explore, Learn", description: "Smaartshala is a holistic development centre in New Delhi offering Playgroup, Bal Vatika, and tuition for Classes I–XII." },
  "/about/": { component: AboutPage, title: "About Smaartshala", description: "Learn about Smaartshala’s philosophy, vision, founder, teaching principles, and holistic approach to education." },
  "/our-team/": { component: TeamPage, title: "Our Team — Smaartshala", description: "Meet the mentors and leaders who guide the Smaartshala learning community." },
  "/our-achievers/": { component: AchieversPage, title: "Our Achievers — Smaartshala", description: "Celebrate academic and personal achievements across Smaartshala Tutorials and Bal Vatika." },
  "/gallery/": { component: GalleryPage, title: "Gallery — Smaartshala", description: "See joyful learning, activities, celebrations, and community moments at Smaartshala." },
  "/testimonials-parents/": { component: ParentTestimonialsPage, title: "Parent Stories — Smaartshala", description: "Read honest experiences shared by parents in the Smaartshala community." },
  "/testimonials-students/": { component: StudentTestimonialsPage, title: "Student Stories — Smaartshala", description: "Read how Smaartshala students describe their academic and personal growth." },
  "/downloads/": { component: DownloadsPage, title: "Downloads — Smaartshala", description: "Download the Smaartshala Annual Magazine or request activity calendars and the school brochure." },
  "/bal-vatika/": { component: BalVatikaPage, title: "Playgroup & Bal Vatika — Smaartshala", description: "Explore Smaartshala Playgroup and Bal Vatika: early learning for ages 2 to 6, from settling in to readiness for Class 1." },
  "/home/": { component: BalVatikaPage, title: "Playgroup & Bal Vatika — Smaartshala", description: "Explore Smaartshala Playgroup and Bal Vatika: early learning for ages 2 to 6, from settling in to readiness for Class 1." },
  "/tuitions/": { component: TuitionsPage, title: "Academic Tuition — Smaartshala", description: "Academic guidance, smart classes, crash courses, test series, and holistic development for Classes I–XII." },
  "/weekend-classes/": { component: WeekendClassesPage, title: "Weekend Classes — Smaartshala", description: "Explore Smaartshala weekend classes in yoga, chess, dance, and abacus for all age groups." },
  "/contact/": { component: ContactPage, title: "Contact Smaartshala", description: "Call, email, visit, or send a WhatsApp enquiry to Smaartshala in New Delhi." },
  "/contact-2/": { component: ContactPage, title: "Contact Smaartshala", description: "Call, email, visit, or send a WhatsApp enquiry to Smaartshala in New Delhi." },
};

const normalisePath = (path) => path === "/" ? path : `${path.replace(/\/+$/, "")}/`;

function App() {
  const [path, setPath] = useState(() => normalisePath(window.location.pathname));
  const route = routes[path];
  const Page = route?.component || NotFoundPage;

  useEffect(() => {
    const handleNavigation = () => setPath(normalisePath(window.location.pathname));
    window.addEventListener("popstate", handleNavigation);
    return () => window.removeEventListener("popstate", handleNavigation);
  }, []);

  useEffect(() => {
    document.title = route?.title || "Page not found — Smaartshala";
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", route?.description || "Explore Smaartshala in New Delhi.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://www.smaartshala.co.in${path}`);
  }, [path, route]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, behavior: "auto" });
    root.style.scrollBehavior = previousScrollBehavior;
  }, [path]);

  return (
    <>
      <SiteHeader />
      <Page key={path} />
      <SiteFooter />
      <SiteMotion routeKey={path} />
    </>
  );
}

export default App;
