import { ArrowRight, ChevronDown } from "lucide-react";
import { EnquirySection } from "../components/PageBlocks";
import { MediaFrame } from "../components/MediaFrame";
import { RouteLink } from "../components/RouteLink";
import { balCurriculum, parentTestimonials, tuitionSubjects } from "../data/siteContent";

const programmes = [
  {
    id: "bal-vatika",
    name: "Playgroup & Bal Vatika",
    stage: "Early years · ages 2 to 6",
    title: "A first classroom that feels safe enough to explore.",
    body: "Four years of early learning—Playgroup, Bal Vatika 1, Bal Vatika 2, and Bal Vatika 3—bring together stories, movement, making, language, numbers, and the comfort of a caring routine before Class 1.",
    details: ["Learning through play and discovery", "A warm, expressive classroom", "Regular parent partnership"],
    image: "/images/bal-vatika/activity-2.jpg",
    width: 1402,
    height: 855,
    alt: "Bal Vatika learners showing the paper crafts they made with their teacher",
    caption: "Bal Vatika · curious hands, patient guidance",
    to: "/bal-vatika/",
    cta: "Explore Playgroup & Bal Vatika",
  },
  {
    id: "tuitions",
    name: "Academic tuition",
    stage: "Classes I–XII",
    title: "Clear concepts. Small batches. No disappearing in the back row.",
    body: "Structured academic support helps learners ask better questions, understand difficult ideas, and become more independent—from primary school to senior secondary subjects.",
    details: ["Up to ten learners in a batch", "Concept-led teaching with technology", "Progress reviews and parent meetings"],
    image: "/images/tuitions/tutorials-2.jpg",
    width: 1280,
    height: 853,
    alt: "Smaartshala tutorial students celebrating a learning milestone",
    caption: "Tutorials · effort recognised, progress shared",
    to: "/tuitions/",
    cta: "View tuition support",
  },
];

const learningLoop = [
  ["Discover", "Notice strengths, interests, questions, and the places where support will matter most."],
  ["Design", "Shape the learning experience around the child instead of forcing every child through one pattern."],
  ["Engage", "Create a space where trying, asking, making, and getting something wrong all feel safe."],
  ["Evaluate", "Review progress, adapt the approach, and recognise the small wins that keep momentum alive."],
];

const proofPoints = [
  ["10", "learners at most in a tutorial batch"],
  ["I–XII", "academic support across school years"],
  [String(balCurriculum.length), "years of early learning before Class 1"],
];

// Each moment can show an Instagram reel: save it to public/videos/reels/ and set `video`.
// The photo stays as the poster frame until the video loads.
const communityMoments = [
  { src: "/images/gallery/gallery-05.jpg", video: null, width: 1000, height: 750, alt: "A child concentrating on a colourful craft activity", caption: "Making ideas tangible" },
  { src: "/images/gallery/gallery-03.jpg", video: null, width: 750, height: 1000, alt: "Smaartshala learners working together at an activity table", caption: "Learning alongside one another" },
  { src: "/images/gallery/gallery-07.jpg", video: null, width: 1000, height: 1000, alt: "Two children discovering plants outdoors", caption: "Curiosity beyond the classroom" },
  { src: "/images/gallery/gallery-06.jpg", video: null, width: 1000, height: 750, alt: "Children and teachers gathering for a Smaartshala celebration", caption: "A community that shows up" },
];

const faqs = [
  {
    question: "Which age groups do Playgroup and Bal Vatika cover?",
    answer: (
      <>
        <dl className="faq-table">
          {balCurriculum.map((stage) => <div key={stage.id}><dt>{stage.name}</dt><dd>Age {stage.age}</dd></div>)}
          <div><dt>Class 1</dt><dd>Age 6+</dd></div>
        </dl>
        <p>Age is counted as on 31 March of the admission year.</p>
      </>
    ),
  },
  {
    question: "Which classes and subjects are covered in tuition?",
    answer: (
      <dl className="faq-table">
        {tuitionSubjects.map(({ classes, subjects }) => <div key={classes}><dt>{classes}</dt><dd>{subjects.join(", ")}</dd></div>)}
      </dl>
    ),
  },
  {
    question: "Can parents visit before enrolling?",
    answer: <p>Yes. Use the enquiry form to request a visit to the centre, and our team will help you find a suitable time.</p>,
  },
  {
    question: "How does Smaartshala track progress?",
    answer: <p>Our Discover, Design, Engage, and Evaluate mechanism combines observation, regular assessment, parent communication, and recognition of achievements.</p>,
  },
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
          </div>
        </figure>
      </section>

      <section className="home-belief section-shell" aria-labelledby="home-belief-title">
        <div>
          <h2 id="home-belief-title">Every stage of learning deserves its own attention.</h2>
        </div>
        <div className="home-belief__copy">
          <p>Smaartshala is a holistic development centre that brings early-years education and academic tuition together under one roof. Each programme is planned for its age group, with its own pace, methods, and goals.</p>
          <p>Across every programme, our commitment remains the same: to understand each learner, build strong foundations, and keep families informed of their child’s progress.</p>
        </div>
      </section>

      <section className="home-programmes section-shell" id="programs" aria-labelledby="programmes-title">
        <header className="home-section-head">
          <h2 id="programmes-title">Two programmes, one standard of care.</h2>
          <p>Each programme has its own pace, purpose, and teaching approach, designed around the age and needs of the learners it serves.</p>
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
              <MediaFrame src={moment.src} video={moment.video} width={moment.width} height={moment.height} alt={moment.alt} />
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
          {faqs.map(({ question, answer }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<ChevronDown aria-hidden="true" /></summary>
              <div className="faq-answer">{answer}</div>
            </details>
          ))}
        </div>
      </section>

      <EnquirySection />
    </main>
  );
}
