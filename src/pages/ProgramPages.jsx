import { ArrowRight, BookOpenCheck, Brain, Check, ChevronDown, HeartHandshake, ShieldCheck } from "lucide-react";
import { CtaBand, EnquirySection, PageIntro } from "../components/PageBlocks";
import { RouteLink } from "../components/RouteLink";
import { balCurriculum, balDailyActivities, balFeatures, balValues, tuitionBenefits, tuitionOfferings, weekendClasses } from "../data/siteContent";

export function BalVatikaPage() {
  return (
    <main id="main">
      <section className="program-hero program-hero--bal section-shell">
        <div className="program-hero__copy">
          <h1>Bal Vatika</h1>
          <p>A safe and joyful place for lovely children, where curiosity is welcomed and little minds blossom.</p>
          <div><a className="button" href="#curriculum">Explore the curriculum <ArrowRight aria-hidden="true" size={19} /></a><a className="text-link" href="#enquiry">Ask about enrolment</a></div>
        </div>
        <figure><img src="/images/bal-vatika/hero.jpg" width="1046" height="723" alt="Young Smaartshala learners enjoying an activity together" fetchPriority="high" /></figure>
      </section>

      <section className="principal-letter section-shell">
        <figure><img src="/images/bal-vatika/pooja-bansal.png" width="433" height="576" alt="Mrs. Pooja Bansal, Principal of Smaartshala" /></figure>
        <div>
          <h2>Learning is a shared adventure.</h2>
          <p>We feel grateful to the parents who trust us to educate their child and introduce them to the wonderful world around them. Our school prepares children for future challenges through a well-balanced curriculum.</p>
          <p>Alongside education that responds to advances in technology and globalisation, we carry children forward with moral values and principles. We believe in joyful, experiential learning where each child is encouraged to participate wholeheartedly and make the most of every opportunity.</p>
          <p className="signature"><strong>Mrs. Pooja Bansal</strong><span>Principal, Smaartshala</span></p>
        </div>
      </section>

      <section className="bal-feature-section section-shell">
        <header className="section-heading"><h2>Features of Smaartshala Pre-School.</h2></header>
        <div className="bal-feature-grid">
          {balFeatures.map((feature, index) => <article key={feature.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{feature.title}</h3><p>{feature.body}</p></article>)}
        </div>
      </section>

      <section className="bal-photo-band">
        <figure><img src="/images/bal-vatika/play.jpg" width="900" height="1174" alt="A young child learning through guided play" loading="lazy" /></figure>
        <div><h2>The best early-learning experience is attentive, active, and kind.</h2><ul><li><Check aria-hidden="true" /> Holistic approach</li><li><Check aria-hidden="true" /> Passionate teachers</li><li><Check aria-hidden="true" /> Thoughtful supervision</li></ul></div>
        <figure><img src="/images/bal-vatika/clay.jpg" width="900" height="1362" alt="A Bal Vatika learner exploring clay and sensory play" loading="lazy" /></figure>
      </section>

      <section className="values-section section-shell">
        <header className="section-heading"><h2>Four qualities, woven into every day.</h2></header>
        <div className="value-list">
          {balValues.map((value, index) => <article key={value.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{value.title}</h3><p>{value.body}</p></article>)}
        </div>
      </section>

      <section className="daily-section section-shell">
        <div className="daily-section__title"><h2>Daily activities designed to reveal each child’s potential.</h2><img src="/images/bal-vatika/environment.jpg" width="5608" height="3420" alt="Children making art together in the Bal Vatika classroom" loading="lazy" /></div>
        <div className="daily-list">
          {balDailyActivities.map((activity, index) => <article key={activity.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{activity.title}</h3><p>{activity.body}</p></div></article>)}
        </div>
      </section>

      <section className="curriculum-section section-shell" id="curriculum">
        <header className="section-heading"><h2>An age-aware curriculum, with room to move.</h2></header>
        {balCurriculum.map((group) => (
          <article className="curriculum-age" key={group.age}>
            <header><h3>{group.age}</h3><p>{group.intro}</p></header>
            <div className="curriculum-pillars">
              {group.pillars.map((pillar, index) => (
                <details key={pillar.title} open={index === 0}>
                  <summary><span>{pillar.title}</span><ChevronDown aria-hidden="true" /></summary>
                  <div><p>{pillar.body}</p><ul>{pillar.items.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </details>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="bal-parent-quote section-shell"><HeartHandshake aria-hidden="true" /><blockquote>“Choosing Smaartshala was the best decision for our child. The caring educators, enriching programs, and safe environment create a foundation for lifelong learning.”</blockquote><p>— Nayra ki Mummy</p><RouteLink to="/testimonials-parents/">Read more parent stories <ArrowRight aria-hidden="true" size={18} /></RouteLink></section>
      <EnquirySection program="Bal Vatika" heading="Come experience Bal Vatika together." />
    </main>
  );
}

export function TuitionsPage() {
  return (
    <main id="main">
      <section className="program-hero program-hero--tuition section-shell">
        <div className="program-hero__copy">
          <h1>Smaartshala Tutorials</h1>
          <p>A nurturing, focused environment for students who need sound explanations, personal attention, and confidence that lasts beyond one test.</p>
          <a className="button" href="#enquiry">Ask about tuition <ArrowRight aria-hidden="true" size={19} /></a>
        </div>
        <div className="program-hero__collage"><img src="/images/tuitions/tutorials-1.jpg" width="729" height="1049" alt="A Smaartshala learner presenting with confidence" fetchPriority="high" /><img src="/images/tuitions/tutorials-2.jpg" width="1280" height="853" alt="Students studying together at Smaartshala Tutorials" /></div>
      </section>

      <section className="benefit-strip section-shell">
        <header><h2>Guidance for the result—and the learner.</h2><p>Tailored programs support progress, confidence, and a lasting approach to learning.</p></header>
        <ol>{tuitionBenefits.map((benefit, index) => <li key={benefit}><span>{String(index + 1).padStart(2, "0")}</span>{benefit}</li>)}</ol>
      </section>

      <section className="tuition-offerings section-shell">
        <header className="section-heading"><h2>From daily subjects to decisive exam seasons.</h2></header>
        <div className="offering-stack">
          {tuitionOfferings.map((offering, index) => (
            <article key={offering.title}>
              <div><span>{String(index + 1).padStart(2, "0")}</span><h3>{offering.title}</h3></div>
              <ul>{offering.items.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="tutorial-principles section-shell">
        <article><BookOpenCheck aria-hidden="true" /><h2>Understand, don’t memorise.</h2><p>Smaart Classes use videos and animations to make difficult concepts clearer and more memorable.</p></article>
        <article><Brain aria-hidden="true" /><h2>Build independent learners.</h2><p>Small tutorial batches, doubt sessions, and consistent guidance help students take ownership of progress.</p></article>
        <article><ShieldCheck aria-hidden="true" /><h2>Keep families informed.</h2><p>Regular interaction with parents creates a shared view of strengths, challenges, and next steps.</p></article>
      </section>

      <section className="anthem anthem--compact section-shell"><div><h2>The Smaartshala anthem: a shared voice for the community.</h2></div><a className="button button--outline" href="https://youtu.be/S5SVsrGPJrg" target="_blank" rel="noreferrer">Watch the anthem <ArrowRight aria-hidden="true" size={18} /></a></section>
      <EnquirySection program="Tuition · Classes VI–X" heading="Tell us the class and subject." />
    </main>
  );
}

export function WeekendClassesPage() {
  return (
    <main id="main">
      <PageIntro title="A different kind of weekend." text="Open to all age groups, yoga, chess, dance, and abacus turn free time into calm focus, creative movement, strategic thinking, and mental agility." className="page-intro--weekend" />
      <nav className="class-index section-shell" aria-label="Weekend class index">
        {weekendClasses.map((item, index) => <a href={`#${item.title.toLowerCase()}`} key={item.title}><span>{String(index + 1).padStart(2, "0")}</span>{item.title}</a>)}
      </nav>
      <section className="weekend-stories section-shell">
        {weekendClasses.map((item, index) => (
          <article id={item.title.toLowerCase()} className={`weekend-story${index % 2 ? " weekend-story--reverse" : ""}`} key={item.title}>
            <figure><img src={item.image} width={item.width} height={item.height} alt={`Students enjoying ${item.title.toLowerCase()} at Smaartshala`} loading={index === 0 ? "eager" : "lazy"} decoding="async" /></figure>
            <div><span>{String(index + 1).padStart(2, "0")}</span><h2>{item.title}</h2><p>{item.body}</p><a className="text-link" href="#enquiry">Ask about {item.title.toLowerCase()} <ArrowRight aria-hidden="true" size={18} /></a></div>
          </article>
        ))}
      </section>
      <CtaBand title="Let the weekend reveal another strength." text="Weekend classes are open to all age groups. Ask the team about the current schedule and the right starting level." action="Ask for timings" />
      <EnquirySection program="Weekend classes" heading="Find the right weekend class." />
    </main>
  );
}
