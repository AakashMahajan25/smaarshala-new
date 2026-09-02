import { ArrowRight, Quote } from "lucide-react";
import { CtaBand, PageIntro } from "../components/PageBlocks";
import { RouteLink } from "../components/RouteLink";
import { parentTestimonials, studentTestimonials } from "../data/siteContent";

function StoryCollection({ kind, stories }) {
  const isParent = kind === "Parents";
  return (
    <main id="main">
      <PageIntro
        title={`What ${kind.toLowerCase()} say.`}
        text={isParent
          ? "The clearest account of Smaartshala comes from families who have watched confidence, independence, and curiosity grow over time."
          : "Students describe academic progress, greater self-belief, stage confidence, discipline, and the mentors who helped them discover what they could do."}
        className="page-intro--stories"
      />

      <section className="story-feature section-shell">
        <figure><img src={stories[0].image} width={stories[0].width} height={stories[0].height} alt={stories[0].name} /></figure>
        <div><Quote aria-hidden="true" /><blockquote>{stories[0].quote}</blockquote><p><strong>{stories[0].name}</strong><span>{stories[0].detail}</span></p></div>
      </section>

      <section className="testimonial-wall section-shell" aria-label={`${kind} testimonials`}>
        {stories.slice(1).map((story, index) => (
          <article className={`testimonial-story testimonial-story--${(index % 3) + 1}`} key={story.name}>
            <header><img src={story.image} width={story.width} height={story.height} alt={story.name} loading="lazy" /><div><h2>{story.name}</h2><p>{story.detail}</p></div></header>
            <blockquote>“{story.quote}”</blockquote>
          </article>
        ))}
      </section>

      <section className="stories-switch section-shell">
        <p>{isParent ? "Want to hear directly from the learners?" : "Want the family perspective too?"}</p>
        <RouteLink to={isParent ? "/testimonials-students/" : "/testimonials-parents/"}>{isParent ? "Read student stories" : "Read parent stories"} <ArrowRight aria-hidden="true" size={18} /></RouteLink>
      </section>
      <CtaBand title="Your child’s story starts with a conversation." text="Share the class, subject, or early-learning stage you’re considering. The Smaartshala team will help with the next step." action="Start an enquiry" />
    </main>
  );
}

export function ParentTestimonialsPage() {
  return <StoryCollection kind="Parents" stories={parentTestimonials} />;
}

export function StudentTestimonialsPage() {
  return <StoryCollection kind="Students" stories={studentTestimonials} />;
}
