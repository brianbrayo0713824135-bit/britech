import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Business Automation & Integrations in Kenya | BRITECH Technologies";
const description =
  "Business automation and integrations in Kenya by BRITECH Technologies. Workflows, forms and system connections that reduce repetitive manual work.";
const canonical = "https://britech.ispflow.co.ke/business-automation";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Business automation and integrations",
  serviceType: "Business automation",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Business Automation", item: canonical },
    ],
  },
});

export default function BusinessAutomation() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 08 / BUSINESS AUTOMATION</span>
          <h1>Automate the repetitive work, not the thinking.</h1>
          <p className="page-hero-lead">
            Business automation and integrations that connect tools and handle routine steps, so your team can spend
            more time on work that actually needs a person.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20business%20automation." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/software-development">
              See custom software
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>Where automation helps</h2>
          <p className="page-section-intro">
            Business automation in Kenya for processes that repeat every day: forms, notifications, records, follow-ups
            and information moving between tools.
          </p>
          <div className="page-columns">
            <div>
              <h3>Reduce manual repetition</h3>
              <p>
                Identify steps that are done the same way every time and automate the routine parts, while keeping
                exceptions visible for people to review.
              </p>
            </div>
            <div>
              <h3>Connect separate tools</h3>
              <p>
                Integrations can move information between services so the same data does not have to be re-entered in
                multiple places.
              </p>
            </div>
            <div>
              <h3>Make processes clearer</h3>
              <p>
                A workflow that is explicit about triggers, steps and notifications is easier to maintain than a
                collection of manual habits.
              </p>
            </div>
            <div>
              <h3>Keep people informed</h3>
              <p>
                Notifications and records can help the right people know what has happened, without adding noise to
                their day.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Typical automation work</h2>
          <p className="page-section-intro">
            Business automation and integrations built around forms, workflows, communications and system connections.
          </p>
          <div className="page-columns">
            <div>
              <h3>Forms and lead handling</h3>
              <p>
                Capture requests and route or notify the right people, with clear confirmation and a record of what
                happened.
              </p>
            </div>
            <div>
              <h3>Workflow steps</h3>
              <p>
                Sequential or conditional steps that move a request, application or task through the agreed process.
              </p>
            </div>
            <div>
              <h3>System connections</h3>
              <p>
                Links between tools so data and updates flow where they are needed, subject to what the systems support.
              </p>
            </div>
            <div>
              <h3>Reports and follow-ups</h3>
              <p>
                Routine reporting or reminders that reduce chasing and manual administration.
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
                <li>Process review and automation opportunities</li>
                <li>Workflow design and build</li>
                <li>Form or trigger setup where relevant</li>
                <li>Testing with real or realistic data</li>
                <li>Documentation and handover</li>
                <li>A plan for monitoring and changes</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Permissions and access needs</li>
                <li>Error handling and visible failures</li>
                <li>Data privacy and retention considerations</li>
                <li>Existing tool constraints</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do you integrate with the tools we already use?</h3>
              <p>
                Often yes, depending on what the tools support and how they expose data. We will review the specific
                setup before promising a connection.
              </p>
            </div>
            <div className="faq-item">
              <h3>How much of a process can you automate?</h3>
              <p>
                It depends on the process and where human judgment is needed. Good automation handles the routine parts
                and leaves decisions or exceptions with people.
              </p>
            </div>
            <div className="faq-item">
              <h3>What happens if a workflow fails?</h3>
              <p>
                We aim to make failures visible rather than silent, so the right people can review and fix the issue.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can automation change later?</h3>
              <p>
                Yes. Workflows should be designed with future changes in mind, and updates can be planned as needs
                evolve.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Find the repetitive parts of your business</h2>
            <p>Tell us what you do manually every day, and we will suggest where automation can help.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20business%20automation." target="_blank" rel="noreferrer">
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