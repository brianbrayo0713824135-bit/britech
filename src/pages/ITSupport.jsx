import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Technical IT Support in Kenya | BRITECH Technologies";
const description =
  "Practical technical IT support in Kenya by BRITECH Technologies. Troubleshooting, software setup and practical help for individuals and small businesses.";
const canonical = "https://britech.ispflow.co.ke/it-support";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Technical IT support",
  serviceType: "IT support",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "IT Support", item: canonical },
    ],
  },
});

export default function ITSupport() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 09 / IT SUPPORT</span>
          <h1>Practical technical help when something is not working.</h1>
          <p className="page-hero-lead">
            Technical IT support for individuals and small businesses: troubleshooting, software setup and practical
            advice to get you back to work.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20need%20IT%20support%20with%20a%20technical%20issue." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/networking-solutions">
              See networking support
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>What IT support covers</h2>
          <p className="page-section-intro">
            Technical IT support in Kenya for the everyday problems that interrupt work, plus setup help where needed.
          </p>
          <div className="page-columns">
            <div>
              <h3>Troubleshooting</h3>
              <p>
                Working through the symptom, narrowing down the cause and applying a sensible fix, with an explanation
                of what was done.
              </p>
            </div>
            <div>
              <h3>Software and device setup</h3>
              <p>
                Installing, configuring or getting started with software and devices so they are ready to use.
              </p>
            </div>
            <div>
              <h3>Practical advice</h3>
              <p>
                Clear recommendations about what to do next, including whether a change is worthwhile or a professional
                escalation is more appropriate.
              </p>
            </div>
            <div>
              <h3>Small business needs</h3>
              <p>
                Help with the tools and setup that keep a small team working, within the scope agreed at the start.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>How we approach support</h2>
          <p className="page-section-intro">
            A practical process: understand the problem, investigate, resolve what can be resolved, and explain the
            result.
          </p>
          <div className="include-grid">
            <div className="include-card">
              <h3>Understand</h3>
              <ul>
                <li>What is happening and when</li>
                <li>What has changed recently</li>
                <li>What you have already tried</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Investigate</h3>
              <ul>
                <li>Check the relevant layers or settings</li>
                <li>Reproduce the issue where possible</li>
                <li>Narrow down the likely cause</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Resolve and explain</h3>
              <ul>
                <li>Apply the appropriate fix</li>
                <li>Test the result</li>
                <li>Explain what was done and what to watch for</li>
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
                <li>Discussion of the issue or need</li>
                <li>Diagnosis and troubleshooting</li>
                <li>Software or device setup where agreed</li>
                <li>Testing after changes</li>
                <li>A clear explanation of the outcome</li>
                <li>Handover or next-step guidance</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Data safety before changes</li>
                <li>Backup or recovery where relevant</li>
                <li>Clear scope for any follow-up work</li>
                <li>Escalation advice when the issue is beyond the agreed scope</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do you work remotely or in person?</h3>
              <p>
                The arrangement depends on the issue and location. We will discuss what is most practical for your
                situation.
              </p>
            </div>
            <div className="faq-item">
              <h3>What if the problem needs specialist equipment or a different service?</h3>
              <p>
                We will tell you honestly if the work is beyond the agreed scope and suggest a sensible next step.
              </p>
            </div>
            <div className="faq-item">
              <h3>How is the scope agreed?</h3>
              <p>
                The issue or task is discussed first, then the work and any relevant terms are agreed before starting.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can you help with a network issue?</h3>
              <p>
                Yes, where the issue relates to connectivity or network configuration. Complex ISP or MikroTik work may
                be better suited to a dedicated networking engagement.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Describe the problem</h2>
            <p>Share what is not working and any relevant details, and we will suggest the next step.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20need%20IT%20support%20with%20a%20technical%20issue." target="_blank" rel="noreferrer">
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