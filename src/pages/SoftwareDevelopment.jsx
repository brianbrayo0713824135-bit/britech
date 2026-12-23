import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Custom Software Development in Kenya | BRITECH Technologies";
const description =
  "Custom software development in Kenya by BRITECH Technologies. Web applications, business systems and automation built around your workflows.";
const canonical = "https://britech.ispflow.co.ke/software-development";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Custom software development",
  serviceType: "Custom software development",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Software Development", item: canonical },
    ],
  },
});

export default function SoftwareDevelopment() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 04-05 / SOFTWARE & CUSTOM APPS</span>
          <h1>Custom software for the way your business actually works.</h1>
          <p className="page-hero-lead">
            Custom web applications and software development for businesses that need a tool built around their real
            processes, rather than a generic system that forces everyone to adapt.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20custom%20software%20project." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/business-automation">
              See business automation
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>Custom web applications and software</h2>
          <p className="page-section-intro">
            Custom software development in Kenya for dashboards, internal tools, portals and applications that solve a
            specific operational problem.
          </p>
          <div className="page-columns">
            <div>
              <h3>Start from the problem</h3>
              <p>
                We look at what the business needs to do, what is manual today and what a better process would look
                like. The solution is shaped around that, not around a pre-existing product.
              </p>
            </div>
            <div>
              <h3>Build what is useful</h3>
              <p>
                The scope focuses on features that create real value, with clear priorities and room to improve after
                launch rather than trying to build everything at once.
              </p>
            </div>
            <div>
              <h3>Designed for real users</h3>
              <p>
                Screens and workflows are tested with the people who will use them, so the application is understandable
                and practical in daily use.
              </p>
            </div>
            <div>
              <h3>Built to evolve</h3>
              <p>
                Sensible structure and clear boundaries make it easier to add features, change workflows or connect other
                systems later.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Typical builds</h2>
          <p className="page-section-intro">
            Custom web applications and business systems for operations, customer management, reporting and internal
            processes.
          </p>
          <div className="page-columns">
            <div>
              <h3>Web applications</h3>
              <p>
                Dashboards, portals, request flows and internal tools where users need to view, submit or manage
                information.
              </p>
            </div>
            <div>
              <h3>Business systems</h3>
              <p>
                Tools that support records, workflows and reporting, replacing scattered spreadsheets or manual steps
                where that makes sense.
              </p>
            </div>
            <div>
              <h3>Integrations</h3>
              <p>
                Connections between services so information moves between tools without repeated manual entry, where a
                reliable integration is possible.
              </p>
            </div>
            <div>
              <h3>Automation</h3>
              <p>
                Automated workflows that handle repetitive steps and notifications, with exceptions left visible for
                people to review.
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
                <li>Requirements and workflow discussion</li>
                <li>Application or system design</li>
                <li>Custom build and testing</li>
                <li>User guidance and handover</li>
                <li>Launch support</li>
                <li>A plan for future changes</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Data handling and privacy needs</li>
                <li>Security basics appropriate to the use case</li>
                <li>Backup and recovery where relevant</li>
                <li>Integration and API requirements</li>
                <li>Performance and usability testing</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>How do you decide what to build first?</h3>
              <p>
                We prioritise based on the problem being solved, how often it happens and the impact of fixing it. A
                smaller useful release is usually better than a large delayed one.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you work with existing systems?</h3>
              <p>
                Often, yes. We can discuss connecting to or extending existing systems, though the approach depends on
                what is available and how stable it is.
              </p>
            </div>
            <div className="faq-item">
              <h3>How long does a custom build take?</h3>
              <p>
                It depends on scope, complexity and the number of stakeholders. We will agree a realistic plan after
                understanding the requirements.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can you support the system after launch?</h3>
              <p>
                Support and maintenance can be discussed as part of the project or after launch, depending on what the
                system needs.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Need a tool built for your workflow?</h2>
            <p>Describe the problem and the people involved, and we will suggest a practical way forward.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20custom%20software%20project." target="_blank" rel="noreferrer">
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