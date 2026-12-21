import { ArrowDownToLine, ArrowRight, Camera, Heart, PlayCircle, Sparkles } from "lucide-react";
import { MediaFrame } from "../components/MediaFrame";
import { PageIntro, CtaBand } from "../components/PageBlocks";
import { RouteLink } from "../components/RouteLink";
import { aboutReasons, achieverGroups, galleryImages, galleryReels, principles, team } from "../data/siteContent";

const instagramUrl = "https://www.instagram.com/smartshalaa/";

export function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        title="We grow happy hearts and healthy minds."
        text="Your success is our commitment. Collaborative teaching and thoughtful technology help us ignite young minds, support growth, and pursue excellence together."
        image="/images/about/founder-mother.jpg"
        imageAlt="A young learner exploring a creative activity at Smaartshala"
        imageWidth="960"
        imageHeight="1073"
        className="page-intro--about"
      />

      <section className="founder-tribute section-shell">
        <figure><img src="/images/about/community.png" width="320" height="440" alt="Late Smt. Ritu Bansal, Smaartshala’s Founder Mother" /></figure>
        <div>
          <Heart aria-hidden="true" />
          <blockquote>“Ignite young minds, to make the country shine.”</blockquote>
          <p><strong>Late Smt. Ritu Bansal</strong><span>23 March 1974 – 9 February 2015</span><span>Our Founder Mother</span></p>
        </div>
      </section>

      <section className="principle-band section-shell">
        <header className="section-heading"><h2>Four principles guide the way.</h2></header>
        <div className="principle-grid">
          {principles.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}
        </div>
      </section>

      <section className="belief-document section-shell">
        <div className="belief-document__lead">
          {/* Placeholder: the rising-star figure from the logo, until the new mascot artwork is ready. */}
          <figure className="rising-star"><img src="/images/rising-star.png" width="222" height="322" alt="The Smaartshala rising star" loading="lazy" /></figure>
          <h2>A rising star is more than a logo.</h2>
        </div>
        <div className="belief-document__body">
          <article>
            <h3>Our philosophy</h3>
            <p>The institute’s rising-star identity expresses a cherished philosophy of unlocking potential. It reflects a commitment to helping students cross obstacles and achieve their goals.</p>
          </article>
          <article>
            <h3>Our vision</h3>
            <p>We envision a new generation of conscious young leaders, shaped by enlightening learning experiences in day-to-day life. Our multi-dimensional curriculum brings knowledge and ability together to groom confident, enlightened individuals.</p>
          </article>
          <article>
            <h3>Enrolment criterion</h3>
            <p>Education is a fundamental right. Admission is open to all, regardless of gender, caste, or creed, and rests on a learner’s willingness to learn and dedication to success. Students receive an enrolment card and a SWOT analysis that focuses attention on areas for improvement.</p>
          </article>
        </div>
      </section>

      <section className="why-us section-shell">
        <header className="section-heading"><h2>Why families choose Smaartshala.</h2></header>
        <div className="reason-list">
          {aboutReasons.map((reason, index) => <article key={reason.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{reason.title}</h3><p>{reason.body}</p></article>)}
        </div>
      </section>

      <section className="missionary-note section-shell">
        <div className="missionary-note__copy">
          <h2>Education should extend beyond bookish knowledge.</h2>
          <p>There is no better way to give back to society than by providing the most desired and important infrastructure in the form of modern education. Its purpose is not restricted to bookish knowledge; it should cultivate wisdom, compassion, courage, humility, integrity, and reliability.</p>
          <p>Like our parent community, we believe in holistic education encompassing academics, co-curricular activity, sport, and life skills. Our endeavour is to balance thoughtful infrastructure with education of an internationally acceptable standard, fulfil families’ expectations, and set a benchmark for quality.</p>
          <p className="signature"><strong>Maanav Bansal</strong><span>Chief Missionary</span></p>
        </div>
        <figure><img src="/images/about/chief-missionary.jpg" width="970" height="1143" alt="Maanav Bansal, Chief Missionary of Smaartshala" loading="lazy" /></figure>
      </section>

      <section className="anthem section-shell">
        <div><h2>The Smaartshala anthem: a shared voice for the community.</h2><a className="text-link" href="https://youtu.be/S5SVsrGPJrg" target="_blank" rel="noreferrer">Watch on YouTube <PlayCircle aria-hidden="true" size={20} /></a></div>
        <a className="anthem-poster" href="https://youtu.be/S5SVsrGPJrg" target="_blank" rel="noreferrer" aria-label="Play the Smaartshala anthem on YouTube"><img src="/images/learning-1.webp" width="1286" height="642" alt="Smaartshala learners performing together" loading="lazy" /><span><PlayCircle aria-hidden="true" /> Play the anthem</span></a>
      </section>

      <CtaBand />
    </main>
  );
}

export function TeamPage() {
  return (
    <main id="main">
      <PageIntro title="Guiding lights for every learner." text="Care, subject knowledge, dedication, and a belief that education should help students move beyond limits." />
      <section className="team-stage section-shell">
        {team.map((member, index) => (
          <article className={`team-card team-card--${index + 1}`} key={member.name}>
            <figure><img src={member.image} width={member.width} height={member.height} alt={member.name} /></figure>
            <div><span>{String(index + 1).padStart(2, "0")}</span><h2>{member.name}</h2>{member.roles.map((role) => <p key={role}>{role}</p>)}</div>
          </article>
        ))}
      </section>
      <section className="team-quote section-shell"><Sparkles aria-hidden="true" /><p>Teachers here are not simply instructors. They are observers, listeners, motivators, and partners in every child’s progress.</p></section>
      <CtaBand title="Meet the people behind the learning." text="Visit the centre, share what your child needs, and start a conversation with our team." action="Arrange a visit" />
    </main>
  );
}

export function AchieversPage() {
  return (
    <main id="main">
      <PageIntro title="Every name tells a story of effort." text="Recognising the learners whose progress, contribution, and achievement make the whole Smaartshala community proud." />
      <section className="achievers-board section-shell">
        {achieverGroups.map((group) => (
          <article className={`achiever-group${group.tone ? ` achiever-group--${group.tone}` : ""}`} key={group.title}>
            <header><h2>{group.title}</h2><span>{group.learners.length} {group.learners.length === 1 ? "learner" : "learners"}</span></header>
            <div className="achiever-names">
              {group.learners.map((learner) => <div key={`${group.title}-${learner.name}`}><h3>{learner.name}</h3><p>{learner.className}</p></div>)}
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="Celebrate the work, then keep going." text="Explore how Smaartshala supports academic confidence and the person behind every result." action="Ask about tuition" />
      <div className="inline-route-link section-shell"><RouteLink to="/tuitions/">View academic tuition <ArrowRight aria-hidden="true" size={18} /></RouteLink></div>
    </main>
  );
}

export function GalleryPage() {
  return (
    <main id="main">
      <PageIntro title="Little moments. Lasting memories." text="Joyful learning, shared celebrations, stage confidence, friendship, and the everyday life of the Smaartshala community." />
      {galleryReels.length ? (
        <section className="reel-wall section-shell" aria-label="Smaartshala reels">
          {galleryReels.map((reel) => (
            <figure key={reel.src}>
              <MediaFrame src={reel.poster} video={reel.src} width={1080} height={1920} alt={reel.title} />
              <figcaption>{reel.title}</figcaption>
            </figure>
          ))}
        </section>
      ) : null}
      <section className="gallery-wall section-shell" aria-label="Smaartshala photo gallery">
        {galleryImages.map((image, index) => (
          <figure className={`gallery-item gallery-item--${(index % 5) + 1}`} key={image.src}>
            <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading={index < 3 ? "eager" : "lazy"} decoding="async" />
            <figcaption><span>{String(index + 1).padStart(2, "0")}</span> Smaartshala moments</figcaption>
          </figure>
        ))}
      </section>
      <section className="gallery-note section-shell"><h2>“Where little smiles shine bright.”</h2><div className="gallery-note__actions"><a className="button" href={instagramUrl} target="_blank" rel="noreferrer"><Camera aria-hidden="true" size={18} /> Watch on Instagram</a><RouteLink className="button button--outline" to="/contact/">Visit the centre <ArrowRight aria-hidden="true" size={18} /></RouteLink></div></section>
      <div className="download-nudge section-shell"><ArrowDownToLine aria-hidden="true" /><p>Looking for school publications and activity calendars?</p><RouteLink to="/downloads/">Open downloads</RouteLink></div>
    </main>
  );
}
