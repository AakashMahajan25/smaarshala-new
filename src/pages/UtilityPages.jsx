import { ArrowDownToLine, ArrowRight, Camera, Clock, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { EnquirySection, PageIntro } from "../components/PageBlocks";
import { RouteLink } from "../components/RouteLink";
import { downloads } from "../data/siteContent";

const requestLink = (title) => `https://wa.me/918810289734?text=${encodeURIComponent(`Hello Smaartshala, I’d like to request the ${title}.`)}`;

export function DownloadsPage() {
  return (
    <main id="main">
      <PageIntro title="Keep the important things close." text="The annual magazine, activity calendars, and an introduction to Smaartshala—organised in one clear place." className="page-intro--downloads" />
      <section className="resource-index section-shell">
        {downloads.map((item, index) => (
          <article className={`resource-card${index === 0 ? " resource-card--featured" : ""}`} key={item.title}>
            <span className="resource-card__number">{String(index + 1).padStart(2, "0")}</span>
            <div><h2>{item.title}</h2><p>{item.description}</p></div>
            {item.request ? (
              <a href={requestLink(item.title)} target="_blank" rel="noreferrer">Request a copy <MessageCircle aria-hidden="true" size={19} /></a>
            ) : (
              <a href={item.href} download>Download magazine <ArrowDownToLine aria-hidden="true" size={19} /></a>
            )}
          </article>
        ))}
      </section>
      <section className="resource-note section-shell"><p>Only the Annual Magazine currently has a public file on the existing Smaartshala website. The calendars and brochure can be requested directly from the team.</p><RouteLink to="/contact/">Contact Smaartshala <ArrowRight aria-hidden="true" size={18} /></RouteLink></section>
    </main>
  );
}

export function ContactPage() {
  return (
    <main id="main">
      <PageIntro title="Have a question? Let’s talk." text="Visit the centre, call during working hours, email the team, or send a structured WhatsApp enquiry." className="page-intro--contact" />
      <section className="contact-directory section-shell">
        <article><MapPin aria-hidden="true" /><h2>Visit</h2><p>5198, Basant Road, adjoining Connaught Place, New Delhi – 110055</p><a href="https://www.google.com/maps/place/5165,+Basant+Rd,+Sidarth+Basti,+Kaseru+Walan,+Paharganj,+New+Delhi,+Delhi+110055/@28.6393597,77.2133642,17z" target="_blank" rel="noreferrer">Get directions <ArrowRight aria-hidden="true" size={18} /></a></article>
        <article><Clock aria-hidden="true" /><h2>Working hours</h2><p>Monday–Saturday<br />8:00 AM–8:00 PM</p><p>Sunday<br />Closed</p></article>
        <article><Phone aria-hidden="true" /><h2>Call</h2><p>Speak with the Smaartshala team about programs, classes, and visits.</p><a href="tel:+917678127027">+91 76781 27027</a></article>
        <article><Mail aria-hidden="true" /><h2>Email</h2><p>General and parent enquiries are welcome.</p><a href="mailto:smartshalaofficial@gmail.com">smartshalaofficial@gmail.com</a></article>
      </section>

      <section className="social-strip section-shell"><div><h2>Keep in touch</h2><p>Learning, celebrations, and news from the Smaartshala community.</p></div><div><a href="https://www.facebook.com/SMAARTshalaa/" target="_blank" rel="noreferrer"><Share2 aria-hidden="true" /> Facebook</a><a href="https://www.instagram.com/smartshalaa/" target="_blank" rel="noreferrer"><Camera aria-hidden="true" /> Instagram</a><a href="https://wa.me/918810289734" target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> WhatsApp</a></div></section>

      <section className="map-section section-shell"><div><h2>Find our Head Office.</h2><p>5198, Basant Road, adjoining Connaught Place.</p></div><div className="map-frame"><iframe title="Map showing Smaartshala near Basant Road, New Delhi" src="https://www.google.com/maps?q=5198%20Basant%20Road%20New%20Delhi%20110055&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href="https://www.google.com/maps/place/5165,+Basant+Rd,+Sidarth+Basti,+Kaseru+Walan,+Paharganj,+New+Delhi,+Delhi+110055/@28.6393597,77.2133642,17z" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Basant Road · New Delhi</a></div></section>
      <EnquirySection />
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main id="main" className="not-found section-shell">
      <p className="page-label">Page not found</p>
      <h1>This path doesn’t lead to a classroom.</h1>
      <p>The page may have moved. Start again from Smaartshala’s main site index.</p>
      <RouteLink className="button" to="/">Return home <ArrowRight aria-hidden="true" size={18} /></RouteLink>
    </main>
  );
}
