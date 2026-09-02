import { ArrowRight, MapPin, Phone } from "lucide-react";
import { RouteLink } from "./RouteLink";
import { EnquiryForm } from "./EnquiryForm";

export function PageIntro({ title, text, image, imageAlt = "", imageWidth, imageHeight, className = "" }) {
  return (
    <section className={`page-intro section-shell ${className}`.trim()}>
      <div className="page-intro__copy">
        <h1>{title}</h1>
        {text ? <p>{text}</p> : null}
      </div>
      {image ? <figure><img src={image} alt={imageAlt} width={imageWidth} height={imageHeight} /></figure> : null}
    </section>
  );
}

export function EnquirySection({ program = "", heading = "Come see how learning feels here." }) {
  return (
    <section className="contact section-shell" id="enquiry">
      <div className="contact__intro">
        <h2>{heading}</h2>
        <p>Tell us what you’re looking for. Your message will open in WhatsApp, ready to send to the Smaartshala team.</p>
        <div className="contact-details">
          <a href="tel:+917678127027"><Phone aria-hidden="true" /> +91 76781 27027</a>
          <a href="https://maps.google.com/?q=5198+Basant+Road+Connaught+Place+New+Delhi+110055" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> 5198, Basant Road, adjoining Connaught Place, New Delhi 110055</a>
        </div>
      </div>
      <EnquiryForm defaultProgram={program} />
    </section>
  );
}

export function CtaBand({ title = "Ready to visit Smaartshala?", text = "Tell us your child’s age or class and we’ll help you find the right next step.", action = "Plan a visit" }) {
  return (
    <section className="cta-band section-shell">
      <div><h2>{title}</h2><p>{text}</p></div>
      <RouteLink className="button button--sun" to="/contact/">{action}<ArrowRight aria-hidden="true" size={19} /></RouteLink>
    </section>
  );
}
