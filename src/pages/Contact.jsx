import { ArrowUpRight, Globe2, MessageCircle } from "lucide-react";
import { PageHero, CtaBanner } from "../components/Page";
import { Wizard, WHATSAPP_DISPLAY, buildWhatsappUrl } from "../components/Wizard";
import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Contact BRITECH Technologies | Web, Software & Networking Projects";
const description =
  "Contact BRITECH Technologies in Kenya for website design, development, e-commerce, software, automation, networking and IT support. Start a project on WhatsApp.";
const canonical = "https://britech.ispflow.co.ke/contact";

const jsonLd = pageJsonLd({
  "@type": "ContactPage",
  name: "Contact BRITECH Technologies",
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Contact", item: canonical },
    ],
  },
});

export default function Contact() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <PageHero
        kicker="CONTACT / START A PROJECT"
        title="Let's turn your idea into reality."
        lead="Tell us what you need. Use the guided request form to prepare a WhatsApp message, or chat directly with BRITECH Technologies."
        primaryLabel="Chat on WhatsApp"
        primaryTo="/contact"
        secondaryLabel="See services"
        secondaryTo="/#services"
      />

      <div className="page-content">
        <section className="contact-panel" id="contact">
          <div className="contact-copy">
            <div className="section-kicker">06 / START YOUR PROJECT</div>
            <h2>
              Let's turn your
              <br />
              <span className="gradient-text">idea into reality.</span>
            </h2>
            <p>
              Use the guided request form and tell us what you need. Your project brief will be prepared and sent
              straight to BRITECH on WhatsApp.
            </p>
            <a
              className="contact-direct"
              href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={19} /> Chat directly on WhatsApp <ArrowUpRight size={16} />
            </a>
            <div className="contact-note">
              <Globe2 size={15} /> Kenya · Available for projects beyond borders
            </div>
            <div className="contact-number">
              WHATSAPP / CALL <strong>{WHATSAPP_DISPLAY}</strong>
            </div>
            <div className="contact-orb">
              <div className="contact-orb-inner">
                BR<span>.</span>
              </div>
            </div>
          </div>
          <Wizard />
        </section>

        <section className="page-section">
          <h2>Before you send your request</h2>
          <div className="page-columns">
            <div>
              <h3>Help us understand the project</h3>
              <ul>
                <li>Choose the service that best matches what you need</li>
                <li>Add a realistic budget range and timeline</li>
                <li>Describe the goal, audience and any must-have features</li>
                <li>Include your name and a phone number where we can reach you</li>
              </ul>
            </div>
            <div>
              <h3>What happens next</h3>
              <ul>
                <li>WhatsApp opens with your request pre-filled</li>
                <li>You review the message and press Send in WhatsApp</li>
                <li>We can then discuss scope, timing and next steps</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do I need to create an account or pay anything to start?</h3>
              <p>
                No. The request form simply prepares a message for WhatsApp. Nothing is sent until you review it and
                press Send in WhatsApp.
              </p>
            </div>
            <div className="faq-item">
              <h3>Is my email address required?</h3>
              <p>No. Email is optional, but it can be useful if you want a written record or follow-up by email.</p>
            </div>
            <div className="faq-item">
              <h3>Can I change my request after sending it?</h3>
              <p>
                Yes. If you need to update anything, send a follow-up message on WhatsApp and we can work from there.
              </p>
            </div>
            <div className="faq-item">
              <h3>Which services can I request?</h3>
              <p>
                You can request website design, development, e-commerce, custom software, automation, networking, IT
                support or branding. If you are not sure, choose “Other / not sure yet” and explain.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Other ways to reach us</h2>
          <div className="page-columns">
            <div>
              <h3>WhatsApp</h3>
              <p>
                The fastest way to discuss a project. Message us on WhatsApp with your name, what you need and the
                best way to reach you.
              </p>
              <a
                className="text-link"
                href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} /> Chat on WhatsApp <ArrowUpRight size={15} />
              </a>
            </div>
            <div>
              <h3>Phone / WhatsApp</h3>
              <p>
                You can also reach us on <strong>{WHATSAPP_DISPLAY}</strong>. Please include a short message so we know
                what you need.
              </p>
            </div>
            <div>
              <h3>Location and coverage</h3>
              <p>
                Based in Kenya and available for projects beyond borders. We will confirm any practical arrangements
                when we discuss your project.
              </p>
            </div>
          </div>
        </section>
      </div>

      <CtaBanner title="Ready to start?" text="Send your request and we will take it from there." buttonLabel="Start a project" buttonTo="/contact" />
    </>
  );
}