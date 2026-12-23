import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "254181314971";
export const WHATSAPP_DISPLAY = "0181 314 971";

export function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const services = [
  "Website design & development",
  "E-commerce website development",
  "Custom web application",
  "Software development",
  "MikroTik / networking / ISP solution",
  "Business automation / integrations",
  "IT support / troubleshooting",
  "Branding / graphic design",
  "Other / not sure yet",
];

const budgets = [
  "Not sure yet",
  "Below KSh 10,000",
  "KSh 10,000 - 30,000",
  "KSh 30,000 - 75,000",
  "KSh 75,000 - 150,000",
  "Above KSh 150,000",
];

const timelines = ["As soon as possible", "Within 1-2 weeks", "Within a month", "Flexible / planning ahead"];

const blankForm = {
  service: services[0],
  budget: "Not sure yet",
  timeline: "As soon as possible",
  description: "",
  features: "",
  name: "",
  phone: "",
  email: "",
};

export const REQUESTS_STORAGE_KEY = "britech_service_requests";

export function saveServiceRequest(entry) {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.unshift({
      id: `BR-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "New",
      ...entry,
    });
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function Wizard({ id = "request-wizard" }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(blankForm);
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState(null);

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function buildMessage() {
    return [
      "Hello BRITECH Technologies, I would like to request a service.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Service: ${form.service}`,
      `Estimated budget: ${form.budget}`,
      `Preferred timeline: ${form.timeline}`,
      "",
      "Project description:",
      form.description.trim() || "Not provided",
      "",
      "Desired features and requirements:",
      form.features.trim() || "Not specified yet",
    ].join("\n");
  }

  function openWhatsapp() {
    window.open(buildWhatsappUrl(buildMessage()), "_blank", "noopener,noreferrer");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please add your name and phone number before sending.");
      return;
    }
    const refId = `BR-${Date.now().toString(36).toUpperCase()}`;
    saveServiceRequest({
      id: refId,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service,
      budget: form.budget,
      timeline: form.timeline,
      description: form.description.trim(),
      features: form.features.trim(),
    });
    setSubmittedRef(refId);
    setStep(4);
    openWhatsapp();
  }

  function startNew() {
    setForm(blankForm);
    setSubmittedRef(null);
    setError("");
    setStep(1);
  }

  function next() {
    if (step === 2 && form.description.trim().length < 10) {
      setError("Please add a short description of your project (at least 10 characters).");
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, 3));
  }

  function back() {
    setError("");
    setStep((current) => Math.max(current - 1, 1));
  }

  const progress = step === 4 ? 100 : (step / 3) * 100;

  return (
    <form className="contact-form wizard glass-panel" onSubmit={handleSubmit} aria-label="Service request wizard">
      <div className="wizard-top">
        <div>
          <span className="wizard-label">{step === 4 ? "REQUEST SUMMARY" : "SERVICE REQUEST WIZARD"}</span>
          <h3>
            {step === 1
              ? "What can we build for you?"
              : step === 2
              ? "A few project details"
              : step === 3
              ? "Where can we reach you?"
              : "Your request is ready to send"}
          </h3>
        </div>
        <span className="wizard-count">{step === 4 ? "DONE" : `0${step} / 03`}</span>
      </div>
      <div className="wizard-progress">
        <span style={{ width: `${progress}%` }} />
      </div>

      {step === 1 && (
        <div className="wizard-step">
          <label>
            Choose a service
            <select value={form.service} onChange={(event) => update("service", event.target.value)}>
              {services.map((choice) => (
                <option key={choice}>{choice}</option>
              ))}
            </select>
          </label>
          <label>
            Estimated budget
            <select value={form.budget} onChange={(event) => update("budget", event.target.value)}>
              {budgets.map((choice) => (
                <option key={choice}>{choice}</option>
              ))}
            </select>
          </label>
          <label>
            When do you need it?
            <select value={form.timeline} onChange={(event) => update("timeline", event.target.value)}>
              {timelines.map((choice) => (
                <option key={choice}>{choice}</option>
              ))}
            </select>
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="wizard-step">
          <label>
            Describe what you need
            <textarea
              rows="5"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              placeholder="Tell us about your idea, business, goals or the result you want..."
              aria-describedby="wizard-description-help"
            />
          </label>
          <p className="wizard-hint" id="wizard-description-help">
            A few details help us understand the scope. Minimum 10 characters.
          </p>
          <label>
            Desired features and requirements
            <textarea
              rows="4"
              value={form.features}
              onChange={(event) => update("features", event.target.value)}
              placeholder="Features, integrations, pages, or challenges you want us to solve..."
            />
          </label>
          <p className="wizard-hint">Optional for now, but helpful. You can explain more on WhatsApp.</p>
        </div>
      )}

      {step === 3 && (
        <div className="wizard-step">
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="Your full name"
            />
          </label>
          <label>
            Your phone number
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder="e.g. 07xx xxx xxx"
            />
          </label>
          <label>
            Email address <span className="optional">(optional)</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <div className="wizard-summary">
            <strong>YOUR REQUEST</strong>
            <span>{form.service}</span>
            <small>
              {form.budget} &middot; {form.timeline}
            </small>
            <p>
              {form.description.trim() || "No description provided."}
              {form.features.trim() ? ` Features: ${form.features.trim()}` : ""}
            </p>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="wizard-step wizard-complete">
          <div className="wizard-summary wizard-summary-full">
            <strong>REQUEST SAVED &middot; {submittedRef}</strong>
            <span>{form.service}</span>
            <small>
              {form.budget} &middot; {form.timeline}
            </small>
            <p>
              <strong>From:</strong> {form.name} ({form.phone})
              {form.email ? ` · ${form.email}` : ""}
            </p>
            <p>
              <strong>What you requested:</strong> {form.description.trim() || "No description provided."}
            </p>
            {form.features.trim() && (
              <p>
                <strong>Features &amp; requirements:</strong> {form.features.trim()}
              </p>
            )}
          </div>
          <p className="wizard-hint">
            WhatsApp has been opened with your complete request pre-filled. Simply review the message and press{" "}
            <strong>Send</strong> in WhatsApp so Brian can respond immediately.
          </p>
        </div>
      )}

      {error && <p className="wizard-error" role="alert">{error}</p>}

      <div className="wizard-actions">
        {step > 1 && step < 4 && (
          <button type="button" className="button button-quiet wizard-back" onClick={back}>
            Back
          </button>
        )}
        {step < 3 && (
          <button type="button" className="button button-primary submit-button" onClick={next}>
            Continue <ArrowUpRight size={17} />
          </button>
        )}
        {step === 3 && (
          <button type="submit" className="button button-primary submit-button">
            Save &amp; Send on WhatsApp <MessageCircle size={17} />
          </button>
        )}
        {step === 4 && (
          <>
            <button type="button" className="button button-primary submit-button" onClick={openWhatsapp}>
              Open WhatsApp &amp; Press Send <MessageCircle size={17} />
            </button>
            <button type="button" className="button button-quiet wizard-back" onClick={startNew}>
              New Request
            </button>
          </>
        )}
      </div>

      <small className="form-note">
        No account or payment is required. WhatsApp opens with your request pre-filled; review it and press Send in
        WhatsApp. Nothing is sent to us until you do.
      </small>

      <a className="wizard-direct" href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")} target="_blank" rel="noreferrer">
        <MessageCircle size={15} /> Chat directly on WhatsApp <ArrowUpRight size={14} />
      </a>
    </form>
  );
}