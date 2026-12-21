import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function EnquiryForm({ defaultProgram = "" }) {
  const [form, setForm] = useState({ name: "", phone: "", program: defaultProgram, note: "" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = {};
  if (!form.name.trim()) errors.name = "Add your name so our team knows who to speak with.";
  if (!/^\+?[0-9\s-]{8,15}$/.test(form.phone.trim())) errors.phone = "Add a valid phone number with 8–15 digits.";
  if (!form.program) errors.program = "Choose the program you’re interested in.";

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSent(false);
  };

  const submit = (event) => {
    event.preventDefault();
    setTouched({ name: true, phone: true, program: true });
    if (Object.keys(errors).length) return;
    const message = [
      "Hello Smaartshala, I’d like to make an enquiry.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Program: ${form.program}`,
      form.note.trim() ? `Message: ${form.note.trim()}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/918810289734?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form className="enquiry-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="enquiry-name">Parent or guardian name <span aria-hidden="true">*</span></label>
        <input id="enquiry-name" name="name" type="text" autoComplete="name" value={form.name} onChange={updateField} onBlur={() => setTouched((value) => ({ ...value, name: true }))} aria-required="true" aria-invalid={Boolean(touched.name && errors.name)} aria-describedby="enquiry-name-help" />
        <p className="field__help" id="enquiry-name-help">{touched.name && errors.name ? errors.name : "Who should our team ask for?"}</p>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="enquiry-phone">Phone number <span aria-hidden="true">*</span></label>
          <input id="enquiry-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={form.phone} onChange={updateField} onBlur={() => setTouched((value) => ({ ...value, phone: true }))} aria-required="true" aria-invalid={Boolean(touched.phone && errors.phone)} aria-describedby="enquiry-phone-help" />
          <p className="field__help" id="enquiry-phone-help">{touched.phone && errors.phone ? errors.phone : "Include your area or country code if needed."}</p>
        </div>
        <div className="field">
          <label htmlFor="enquiry-program">Interested in <span aria-hidden="true">*</span></label>
          <select id="enquiry-program" name="program" value={form.program} onChange={updateField} onBlur={() => setTouched((value) => ({ ...value, program: true }))} aria-required="true" aria-invalid={Boolean(touched.program && errors.program)} aria-describedby="enquiry-program-help">
            <option value="">Choose a program</option>
            <option>Playgroup &amp; Bal Vatika</option>
            <option>Tuition · Classes I–V</option>
            <option>Tuition · Classes VI–X</option>
            <option>Tuition · Classes XI–XII</option>
            <option>Weekend classes</option>
            <option>Visit the centre</option>
          </select>
          <p className="field__help" id="enquiry-program-help">{touched.program && errors.program ? errors.program : "We’ll direct your enquiry to the right person."}</p>
        </div>
      </div>
      <div className="field">
        <label htmlFor="enquiry-note">Anything you’d like us to know?</label>
        <textarea id="enquiry-note" name="note" value={form.note} onChange={updateField} placeholder="Child’s class, preferred visit time, or a question" />
        <p className="field__help">Optional</p>
      </div>
      <button className="button button--sun" type="submit" data-state={sent ? "success" : "default"}>
        {sent ? <><Check aria-hidden="true" size={20} /> WhatsApp opened</> : <>Send on WhatsApp <ArrowRight aria-hidden="true" size={20} /></>}
      </button>
      <p className="form-status" aria-live="polite">{sent ? "Your message is ready in WhatsApp. Review it, then tap send." : ""}</p>
    </form>
  );
}
