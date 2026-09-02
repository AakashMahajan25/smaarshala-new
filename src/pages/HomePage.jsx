import { ArrowRight, ChevronDown } from "lucide-react";
import { EnquirySection } from "../components/PageBlocks";
import { RouteLink } from "../components/RouteLink";
import { parentTestimonials } from "../data/siteContent";

const programmes = [
  {
    id: "bal-vatika",
    name: "Bal Vatika",
    stage: "Early years · from age two",
    title: "A first classroom that feels safe enough to explore.",
    body: "Play Group, Pre-Nursery, Nursery, and kindergarten pathways bring together stories, movement, making, language, numbers, and the comfort of a caring routine.",
    details: ["Learning through play and discovery", "A warm, expressive classroom", "Regular parent partnership"],
    image: "/images/bal-vatika/hero.jpg",
    width: 1046,
    height: 723,
    alt: "A Bal Vatika learner exploring activities with her teacher",
    caption: "Bal Vatika · curious hands, patient guidance",
    to: "/bal-vatika/",
    cta: "Explore Bal Vatika",
  },
  {
    id: "tuitions",
    name: "Academic tuition",
    stage: "Classes I–XII",
    title: "Clear concepts. Small batches. No disappearing in the back row.",
    body: "Structured academic support helps learners ask better questions, understand difficult ideas, and become more independent—from primary school to senior secondary subjects.",
    details: ["Up to eight learners in a batch", "Concept-led teaching with technology", "Progress reviews and parent meetings"],
    image: "/images/tuitions/tutorials-2.jpg",
    width: 1280,
    height: 853,
    alt: "Smaartshala tutorial students celebrating a learning milestone",
    caption: "Tutorials · effort recognised, progress shared",
    to: "/tuitions/",
    cta: "View tuition support",
  },
  {
    id: "weekend",
    name: "Weekend classes",
    stage: "Yoga · chess · dance · abacus",
    title: "A weekend can reveal a completely different strength.",
    body: "Children and adults can build focus, expression, movement, and mental agility through four disciplines taught with patience and room to enjoy the process.",
    details: ["Open to different ages and abilities", "Practice that builds confidence", "A joyful break from the weekday routine"],
    image: "/images/weekend/chess.jpg",
    width: 1024,
    height: 1024,
    alt: "Two Smaartshala learners concentrating over a chess game",
    caption: "Weekend chess · thinking before moving",
    to: "/weekend-classes/",
    cta: "See weekend classes",
  },
];

const learningLoop = [
  ["Discover", "Notice strengths, interests, questions, and the places where support will matter most."],
  ["Design", "Shape the learning experience around the child instead of forcing every child through one pattern."],
  ["Engage", "Create a space where trying, asking, making, and getting something wrong all feel safe."],
  ["Evaluate", "Review progress, adapt the approach, and recognise the small wins that keep momentum alive."],
];

const proofPoints = [
  ["8", "learners at most in a tutorial batch"],
  ["I–XII", "academic support across school years"],
  ["4", "weekend disciplines to explore"],
  ["2+", "an early-years pathway from age two"],
];

const communityMoments = [
  { src: "/images/gallery/gallery-05.jpg", width: 1000, height: 750, alt: "A child concentrating on a colourful craft activity", caption: "Making ideas tangible" },
  { src: "/images/gallery/gallery-03.jpg", width: 750, height: 1000, alt: "Smaartshala learners working together at an activity table", caption: "Learning alongside one another" },
  { src: "/images/gallery/gallery-07.jpg", width: 1000, height: 1000, alt: "Two children discovering plants outdoors", caption: "Curiosity beyond the classroom" },
  { src: "/images/gallery/gallery-06.jpg", width: 1000, height: 750, alt: "Children and teachers gathering for a Smaartshala celebration", caption: "A community that shows up" },
];

const faqs = [
  ["What age group is Bal Vatika for?", "Bal Vatika supports early learners through Play Group, Pre-Nursery, Nursery, and kindergarten stages, with detailed curriculum pathways from age two onward."],
  ["Which classes and subjects are covered in tuition?", "We support all subjects for Classes I–V; English, Mathematics, and Science for Classes VI–X; and English, Mathematics, Accountancy, Economics, Business Studies, and Psychology for Classes XI–XII."],
  ["Can parents visit before enrolling?", "Yes. Use the enquiry form to request a campus visit and our team will help you find a suitable time."],
  ["How does Smaartshala track progress?", "Our Discover, Design, Engage, and Evaluate mechanism combines observation, regular assessment, parent communication, and recognition of achievements."],
];

export function HomePage() {
  const featuredParent = parentTestimonials[0];

  return (
    <main className="home-page" id="main">
      <section className="home-photo-hero" id="top" aria-labelledby="home-title">
        <figure className="home-photo-hero__frame">
          <picture>
            <source media="(max-width: 39.999rem)" srcSet="/images/gallery/gallery-03.jpg" width="750" height="1000" />
            <img
              src="/images/learning-1.webp"
              width="1286"
              height="642"
              alt="Smaartshala learners taking part in creative and stage activities"
              fetchPriority="high"
            />
          </picture>
          <figcaption className="home-photo-hero__caption">Smaartshala in action · learning together</figcaption>
          <div className="home-photo-hero__panel">
            <h1 id="home-title">Schoolwork is only part of growing.</h1>
            <p>At Smaartshala, children learn, make, perform, question, and discover what they can do—inside the classroom and beyond it.</p>
            <div className="home-photo-hero__actions">
              <RouteLink className="button button--sun" to="/contact/">Book a visit <ArrowRight aria-hidden="true" size={20} /></RouteLink>
              <RouteLink className="home-photo-hero__link" to="/about/">Meet Smaartshala <ArrowRight aria-hidden="true" size={18} /></RouteLink>
            </div>
          </div>
        </figure>
      </section>

      <section className="home-belief section-shell" aria-labelledby="home-belief-title">
        <div>
          <h2 id="home-belief-title">Different ages need different kinds of attention.</h2>
        </div>
        <div className="home-belief__copy">
          <p>That is why Smaartshala brings early learning, school tuition, and weekend enrichment together under one roof—without treating them as the same thing.</p>
          <p>The common thread is simple: know the learner, build the foundation, and make progress visible to the child and the family.</p>
        </div>
      </section>

      <section className="home-programmes section-shell" id="programs" aria-labelledby="programmes-title">
        <header className="home-section-head">
          <h2 id="programmes-title">Three ways to grow here.</h2>
          <p>Choose the stage that fits now. Each programme has its own pace, purpose, and teaching rhythm.</p>
        </header>

        <div className="home-programmes__list">
          {programmes.map((programme) => (
            <article className={`home-programme home-programme--${programme.id}`} key={programme.id}>
              <figure className="home-programme__media">
                <img src={programme.image} width={programme.width} height={programme.height} alt={programme.alt} loading="lazy" />
                <figcaption>{programme.caption}</figcaption>
              </figure>
              <div className="home-programme__copy">
                <p className="home-programme__stage"><strong>{programme.name}</strong><span>{programme.stage}</span></p>
                <h3>{programme.title}</h3>
                <p>{programme.body}</p>
                <ul>
                  {programme.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <RouteLink className="text-link" to={programme.to}>{programme.cta} <ArrowRight aria-hidden="true" size={18} /></RouteLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-method" aria-labelledby="method-title">
        <div className="home-method__inner section-shell">
          <header className="home-method__intro">
            <h2 id="method-title">We do not teach every child in the same way.</h2>
            <p>Learning works better when the approach changes with the learner. Our four-part loop keeps that attention practical and consistent.</p>
          </header>

          <ol className="home-method__steps">
            {learningLoop.map(([title, body], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>

          <div className="home-proof" aria-label="Smaartshala at a glance">
            {proofPoints.map(([number, label]) => (
              <div key={label}><strong>{number}</strong><span>{label}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-parent section-shell" aria-labelledby="parent-story-title">
        <figure className="home-parent__portrait">
          <img src={featuredParent.image} width={featuredParent.width} height={featuredParent.height} alt={featuredParent.name} loading="lazy" />
          <figcaption>{featuredParent.name}<span>{featuredParent.detail}</span></figcaption>
        </figure>
        <div className="home-parent__story">
          <h2 id="parent-story-title">What progress feels like at home.</h2>
          <blockquote>“{featuredParent.quote}”</blockquote>
          <RouteLink className="text-link" to="/testimonials-parents/">Read more parent stories <ArrowRight aria-hidden="true" size={18} /></RouteLink>
        </div>
      </section>

      <section className="home-community section-shell" aria-labelledby="community-title">
        <header className="home-section-head home-section-head--community">
          <h2 id="community-title">The moments between the lessons matter too.</h2>
          <RouteLink className="text-link" to="/gallery/">Open the full gallery <ArrowRight aria-hidden="true" size={18} /></RouteLink>
        </header>
        <div className="home-community__grid">
          {communityMoments.map((moment) => (
            <figure key={moment.src}>
              <img src={moment.src} width={moment.width} height={moment.height} alt={moment.alt} loading="lazy" />
              <figcaption>{moment.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="home-faq section-shell" aria-labelledby="faq-title">
        <header className="home-section-head">
          <h2 id="faq-title">Useful answers before you visit.</h2>
          <p>If you still have a question, send it with the enquiry form below and the team will help.</p>
        </header>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<ChevronDown aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <EnquirySection />
    </main>
  );
}
