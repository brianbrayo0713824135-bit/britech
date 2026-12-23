import { pageJsonLd, useMeta } from "../lib/meta";

const title = "MikroTik & Networking Solutions in Kenya | BRITECH Technologies";
const description =
  "MikroTik configuration, hotspot and PPPoE setups, ISP networking solutions and practical network support in Kenya by BRITECH Technologies.";
const canonical = "https://britech.ispflow.co.ke/networking-solutions";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "MikroTik and networking solutions",
  serviceType: "Networking and ISP solutions",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Networking Solutions", item: canonical },
    ],
  },
});

export default function NetworkingSolutions() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 06-07 / NETWORKING & ISP</span>
          <h1>Reliable connectivity, configured and explained.</h1>
          <p className="page-hero-lead">
            MikroTik configuration, hotspot and PPPoE setups, ISP networking solutions and practical support for
            businesses and service providers that depend on a stable network.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20networking%20or%20ISP%20project." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/it-support">
              See IT support
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>MikroTik configuration and networking</h2>
          <p className="page-section-intro">
            MikroTik configuration in Kenya for router setup, network addressing, traffic management and troubleshooting
            based on the actual environment.
          </p>
          <div className="page-columns">
            <div>
              <h3>Configuration</h3>
              <p>
                Router setup, interfaces, addressing, routing and relevant traffic management configured to match the
                network requirements and the equipment in place.
              </p>
            </div>
            <div>
              <h3>Network design</h3>
              <p>
                A clear plan for how devices, segments and services fit together, so the network is easier to reason
                about and maintain.
              </p>
            </div>
            <div>
              <h3>Troubleshooting</h3>
              <p>
                Practical diagnosis of connectivity, performance and configuration issues, with the goal of a stable
                and understandable result.
              </p>
            </div>
            <div>
              <h3>Documentation</h3>
              <p>
                Where useful, a clear record of the setup and key settings so future changes are not guesswork.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>ISP solutions, hotspot &amp; PPPoE</h2>
          <p className="page-section-intro">
            ISP networking solutions in Kenya, including hotspot and PPPoE approaches suited to the service being
            offered.
          </p>
          <div className="page-columns">
            <div>
              <h3>Hotspot setups</h3>
              <p>
                Hotspot configuration and management approaches for providing access to users or customers, with the
                login and session behaviour suited to the operation.
              </p>
            </div>
            <div>
              <h3>PPPoE</h3>
              <p>
                PPPoE setups and related configuration for service access, discussed according to the existing
                infrastructure and requirements.
              </p>
            </div>
            <div>
              <h3>ISP operations</h3>
              <p>
                Practical thinking around management, user access and the workflows needed to run an internet service
                or shared access operation.
              </p>
            </div>
            <div>
              <h3>Support</h3>
              <p>
                Help with issues, changes and the practical side of keeping a network or service running.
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
                <li>Network and requirements discussion</li>
                <li>MikroTik or router configuration</li>
                <li>Hotspot and/or PPPoE setup where relevant</li>
                <li>Testing of the important connections and access flows</li>
                <li>Troubleshooting support</li>
                <li>A clear handover of the setup</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Existing equipment and constraints</li>
                <li>Security and access basics</li>
                <li>Documentation for future changes</li>
                <li>Support after handover</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do you work with our existing equipment?</h3>
              <p>
                Often yes. We will review what is in place and recommend the most practical approach, whether that means
                configuring existing gear or discussing suitable changes.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can you set up hotspot and PPPoE?</h3>
              <p>
                Yes, these are part of the networking work. The specific setup depends on the service, customers and
                existing infrastructure.
              </p>
            </div>
            <div className="faq-item">
              <h3>How do you handle troubleshooting?</h3>
              <p>
                We work through the connection and configuration step by step, identify the cause where possible and
                explain what was changed so the result is easier to understand.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you provide ongoing support?</h3>
              <p>
                Support arrangements can be discussed based on the network and how much ongoing help is needed.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Need your network sorted?</h2>
            <p>Describe the setup or the issue, and we will suggest a practical way to move forward.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20networking%20project." target="_blank" rel="noreferrer">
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