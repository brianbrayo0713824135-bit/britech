import { pageJsonLd, useMeta } from "../lib/meta";

const title = "E-commerce Website Development in Kenya | BRITECH Technologies";
const description =
  "E-commerce website development in Kenya by BRITECH Technologies. Product catalogs, clear shopping journeys and checkout-focused builds for online stores.";
const canonical = "https://britech.ispflow.co.ke/ecommerce-development";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "E-commerce website development",
  serviceType: "E-commerce development",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "E-commerce Development", item: canonical },
    ],
  },
});

export default function EcommerceDevelopment() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 03 / E-COMMERCE</span>
          <h1>E-commerce websites built around the customer journey.</h1>
          <p className="page-hero-lead">
            An online store should make products easy to discover, comparisons simple and checkout clear. We build
            e-commerce experiences that focus on the path from interest to purchase.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20an%20e-commerce%20website." target="_blank" rel="noreferrer">
              Start a project
            </a>
            <a className="button button-quiet" href="/web-development">
              See web development
            </a>
          </div>
        </div>
      </section>

      <div className="page-content">
        <section className="page-section">
          <h2>Building a store that sells</h2>
          <p className="page-section-intro">
            E-commerce website development in Kenya for businesses that need a professional online store, not a
            complicated one.
          </p>
          <div className="page-columns">
            <div>
              <h3>Product discovery</h3>
              <p>
                Clear categories, useful filters where needed, strong product pages and imagery that helps customers
                understand what they are buying.
              </p>
            </div>
            <div>
              <h3>Simple shopping flow</h3>
              <p>
                A cart and checkout experience with as few unnecessary steps as possible, clear pricing and a familiar
                structure for shoppers.
              </p>
            </div>
            <div>
              <h3>Trust and clarity</h3>
              <p>
                Contact details, delivery and payment information, policies and clear next steps help reduce uncertainty
                before a purchase.
              </p>
            </div>
            <div>
              <h3>Mobile shopping</h3>
              <p>
                Most shopping happens on phones, so the product browse, cart and checkout experience is designed for
                small screens first.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>What we can build</h2>
          <p className="page-section-intro">
            The right approach depends on your product range, volume, payment setup and how you want to manage orders.
          </p>
          <div className="page-columns">
            <div>
              <h3>Storefronts and catalogs</h3>
              <p>
                Product listings, categories, product detail pages and search or filtering where the catalogue needs it.
              </p>
            </div>
            <div>
              <h3>Checkout and payments</h3>
              <p>
                A checkout flow that fits the way customers pay, with clear confirmation and order information.
              </p>
            </div>
            <div>
              <h3>Admin and order management</h3>
              <p>
                Practical ways to add or update products and review orders, keeping day-to-day management simple.
              </p>
            </div>
            <div>
              <h3>Integrations</h3>
              <p>
                Connections to payment providers, shipping, inventory or other tools where required, discussed based on
                your actual setup.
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
                <li>Online store design and development</li>
                <li>Product catalog and category structure</li>
                <li>Cart and checkout build</li>
                <li>Responsive shopping experience</li>
                <li>Basic store testing and launch support</li>
                <li>Handover and documentation</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Payment provider requirements</li>
                <li>Shipping and tax configuration where applicable</li>
                <li>Performance for product images and listings</li>
                <li>Accessibility and readable checkout steps</li>
                <li>A plan for adding products over time</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Do you build the store from scratch or use an existing platform?</h3>
              <p>
                The approach depends on your needs, budget and how you want to manage the store. We will discuss the
                options honestly and recommend what fits best.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can you connect payments?</h3>
              <p>
                Payment integration depends on the providers available to you and the requirements of the checkout. We
                will confirm the specific setup during planning.
              </p>
            </div>
            <div className="faq-item">
              <h3>How long does an online store take?</h3>
              <p>
                Timelines depend on the number of products, pages, payment setup and integrations. A clear scope helps
                produce a realistic schedule.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can I add products myself later?</h3>
              <p>
                Where the platform allows it, we aim to make product management understandable. If ongoing management
                is needed, we can discuss support options.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Ready to launch your online store?</h2>
            <p>Tell us what you sell and how customers should buy, and we will suggest the right approach.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20an%20e-commerce%20website." target="_blank" rel="noreferrer">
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