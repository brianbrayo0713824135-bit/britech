import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Website Design Services in Kenya | BRITECH Technologies";
const description =
  "Professional website design in Kenya by BRITECH Technologies. Clear, responsive interfaces that present your brand and guide visitors to get in touch.";
const canonical = "https://britech.ispflow.co.ke/web-design";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Professional website design",
  serviceType: "Website design",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Website Design", item: canonical },
    ],
  },
});

export default function WebDesign() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 01 / WEB DESIGN</span>
          <h1>Professional website design that makes your business clear.</h1>
          <p className="page-hero-lead">
            A website is often the first impression your business receives. We design interfaces that are easy to
            understand, visually deliberate and built to guide visitors toward contact or purchase.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20website%20design%20project." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/#services">
              View all services
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>Why design matters</h2>
          <p className="page-section-intro">
            Good design is not decoration. It is the way a visitor understands what you do, whether they trust you and
            what to do next.
          </p>
          <div className="page-columns">
            <div>
              <h3>First impressions</h3>
              <p>
                Visitors decide quickly whether a site feels relevant and credible. A clear layout, consistent visual
                language and readable content help them feel confident before they read a single paragraph.
              </p>
            </div>
            <div>
              <h3>Clarity and navigation</h3>
              <p>
                Every page should answer the questions visitors actually have. We structure content and navigation so
                the next step is obvious, whether that is contacting you, browsing products or completing a form.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>What we design</h2>
          <p className="page-section-intro">
            Website design services in Kenya for business sites, landing pages, online presence and the pages that
            support them.
          </p>
          <div className="page-columns">
            <div>
              <h3>Homepages and business sites</h3>
              <p>
                A focused homepage, clear services, a strong call to action and supporting pages that give visitors
                the confidence to get in touch.
              </p>
            </div>
            <div>
              <h3>Page layouts and user journeys</h3>
              <p>
                Interior pages, forms, contact flows and the connections between them, designed around how your
                customers actually make decisions.
              </p>
            </div>
            <div>
              <h3>Brand-consistent visuals</h3>
              <p>
                Typography, colour, spacing and imagery that reflect your brand and stay consistent across every
                page and device.
              </p>
            </div>
            <div>
              <h3>Responsive design</h3>
              <p>
                Layouts that work properly on phones, tablets and desktops, with touch-friendly controls and readable
                content at every size.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Our design approach</h2>
          <p className="page-section-intro">
            We start with the goal, then design the simplest experience that gets you there.
          </p>
          <div className="include-grid">
            <div className="include-card">
              <h3>Understand</h3>
              <ul>
                <li>What the business is trying to achieve</li>
                <li>Who the audience is and what they need</li>
                <li>What content and pages are required</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Shape</h3>
              <ul>
                <li>Structure and page flow</li>
                <li>Visual direction and hierarchy</li>
                <li>Clear calls to action</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Refine</h3>
              <ul>
                <li>Review against the goal</li>
                <li>Fix confusion and friction</li>
                <li>Confirm it works on real devices</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>What is included</h2>
          <div className="include-grid">
            <div className="include-card">
              <h3>Core deliverables</h3>
              <ul>
                <li>Discovery and content planning</li>
                <li>Wireframes and visual direction</li>
                <li>Responsive desktop and mobile design</li>
                <li>Brand-consistent typography and colour</li>
                <li>Design review and refinement</li>
                <li>Handover for development</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Accessibility and readability</li>
                <li>Performance-friendly assets</li>
                <li>Clear contact and conversion paths</li>
                <li>A structure that is easy to maintain</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do I need to provide all the content first?</h3>
              <p>
                Not necessarily. We can work with the content you have and help plan what is missing. Clear content
                usually makes the design stronger, so we will flag what would help most early on.
              </p>
            </div>
            <div className="faq-item">
              <h3>How long does website design take?</h3>
              <p>
                It depends on the number of pages, the amount of content and the number of review rounds. We will
                discuss a realistic timeline after understanding the scope.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can you work with an existing brand?</h3>
              <p>
                Yes. We can work within an existing identity or recommend updates where the current brand assets make
                the site harder to use or less consistent.
              </p>
            </div>
            <div className="faq-item">
              <h3>Will the design work well on mobile?</h3>
              <p>
                Yes. Mobile layout is part of the design from the beginning, not an afterthought, and we test the
                important interactions on small screens.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Ready for a clearer website?</h2>
            <p>Tell us what you need and we will suggest the right design approach and next step.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20website%20design%20project." target="_blank" rel="noreferrer">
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