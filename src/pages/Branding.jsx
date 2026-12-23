import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Digital Branding & Graphic Design in Kenya | BRITECH Technologies";
const description =
  "Digital branding and graphic design in Kenya by BRITECH Technologies. Consistent visual identities, brand assets and graphics for your business.";
const canonical = "https://britech.ispflow.co.ke/branding";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Digital branding and graphic design",
  serviceType: "Brand and graphic design",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Digital Branding", item: canonical },
    ],
  },
});

export default function Branding() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 10 / DIGITAL BRANDING</span>
          <h1>A consistent digital presence that feels deliberate.</h1>
          <p className="page-hero-lead">
            Digital branding and graphic design for businesses that want their visual identity to be clear,
            consistent and recognisable across their website and online presence.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20branding%20or%20graphic%20design." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/web-design">
              See website design
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>Brand and visual design</h2>
          <p className="page-section-intro">
            Digital branding in Kenya for businesses that need a coherent look across their website, social presence
            and everyday materials.
          </p>
          <div className="page-columns">
            <div>
              <h3>Clear brand direction</h3>
              <p>
                Understanding what the business stands for and how it should appear, so visual choices support the
                message rather than compete with it.
              </p>
            </div>
            <div>
              <h3>Consistent visual system</h3>
              <p>
                Typography, colour and layout choices that can be reused across pages and materials without becoming
                inconsistent.
              </p>
            </div>
            <div>
              <h3>Practical digital assets</h3>
              <p>
                Graphics and assets designed for digital use, with an eye on how they will look on screens at real
                sizes.
              </p>
            </div>
            <div>
              <h3>Cohesive online presence</h3>
              <p>
                Branding that connects with the website and other digital touchpoints so the business feels recognised
                wherever someone encounters it.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>What we can design</h2>
          <p className="page-section-intro">
            Digital branding and graphic design work shaped around the assets and surfaces your business actually uses.
          </p>
          <div className="page-columns">
            <div>
              <h3>Brand assets</h3>
              <p>
                Logos or logo adjustments, colour and typography guidance, and simple usage notes where helpful.
              </p>
            </div>
            <div>
              <h3>Graphics and visuals</h3>
              <p>
                Social or promotional graphics, banners and other visual assets created for digital use.
              </p>
            </div>
            <div>
              <h3>Website visual design</h3>
              <p>
                Visual direction for a website that fits the brand and supports clear navigation and conversion.
              </p>
            </div>
            <div>
              <h3>Consistency review</h3>
              <p>
                A review of existing assets to identify inconsistencies and recommend a more coherent approach.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>What is included</h2>
          <div className="include-grid">
            <div className="include-card">
              <h3>Core deliverables</h3>
              <ul>
                <li>Discussion of brand and visual goals</li>
                <li>Concept or direction work where required</li>
                <li>Design of requested assets</li>
                <li>Review and refinement</li>
                <li>Digital-format handover</li>
                <li>Clear usage guidance where relevant</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Existing brand assets and constraints</li>
                <li>Legibility at real digital sizes</li>
                <li>Consistency across pages and platforms</li>
                <li>A simple structure for future assets</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Can you work with an existing logo or brand?</h3>
              <p>
                Yes. We can work within an existing identity or recommend focused updates where it would improve
                clarity, consistency or digital use.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you provide print design?</h3>
              <p>
                The scope is focused on digital branding and graphic design. Print work can be discussed separately if
                needed.
              </p>
            </div>
            <div className="faq-item">
              <h3>How many concepts or revision rounds are included?</h3>
              <p>
                It depends on the specific project. The scope should be agreed so expectations about concepts and
                revisions are clear.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can the branding be applied to a website?</h3>
              <p>
                Yes. Branding work can connect with website design or development so the visual identity carries through
                consistently.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Make your brand clearer online</h2>
            <p>Tell us what you need and we will suggest a practical branding or design approach.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20branding%20or%20graphic%20design." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/contact">
              Use the request form
            </a>
          </div>
        </div>
      </section>
    </>
  );
}