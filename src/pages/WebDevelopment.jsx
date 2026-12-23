import { pageJsonLd, useMeta } from "../lib/meta";

const title = "Website Development in Kenya | BRITECH Technologies";
const description =
  "Professional website development in Kenya by BRITECH Technologies. Fast, responsive, accessible websites built with clean code and a focus on results.";
const canonical = "https://britech.ispflow.co.ke/web-development";

const jsonLd = pageJsonLd({
  "@type": "Service",
  name: "Website development",
  serviceType: "Website development",
  provider: { "@type": "Organization", name: "BRITECH Technologies" },
  areaServed: { "@type": "Country", name: "Kenya" },
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "Website Development", item: canonical },
    ],
  },
});

export default function WebDevelopment() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <section className="page-hero section">
        <div className="page-hero-inner">
          <span className="section-kicker">SERVICE 02 / WEB DEVELOPMENT</span>
          <h1>Website development that works as hard as it looks.</h1>
          <p className="page-hero-lead">
            We build responsive, accessible websites with clean structure and sensible performance. From the design
            handoff to the final launch, the aim is a site that is quick to use, easy to maintain and built for real
            visitors.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20website%20development%20project." target="_blank" rel="noreferrer">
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
          <h2>What professional website development involves</h2>
          <p className="page-section-intro">
            Good development turns a clear design into a reliable experience across devices and connection speeds.
          </p>
          <div className="page-columns">
            <div>
              <h3>Clean, structured code</h3>
              <p>
                Semantic markup, sensible component structure and maintainable styles make the site easier to update
                and less likely to break as it grows.
              </p>
            </div>
            <div>
              <h3>Responsive by default</h3>
              <p>
                Layouts and interactions are designed for mobile first, then refined for larger screens, with touch
                targets and readable typography throughout.
              </p>
            </div>
            <div>
              <h3>Performance and accessibility</h3>
              <p>
                Optimized images, sensible asset use and accessible markup help the site load quickly and work for a
                wider range of users and assistive technology.
              </p>
            </div>
            <div>
              <h3>Clear conversion paths</h3>
              <p>
                Contact forms, call-to-action placement and page flow are tested so visitors can take the next step
                without confusion.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Who it is for</h2>
          <p className="page-section-intro">
            Website development in Kenya for businesses that need a dependable online presence, whether starting fresh
            or improving an existing site.
          </p>
          <div className="page-columns">
            <div>
              <h3>Good fit when you need:</h3>
              <ul>
                <li>A new website built from a clear brief</li>
                <li>A redesign that fixes usability or performance problems</li>
                <li>A site that works consistently on phones and desktops</li>
                <li>A maintainable structure for future content updates</li>
              </ul>
            </div>
            <div>
              <h3>What you can expect:</h3>
              <ul>
                <li>A clear scope and build plan before work begins</li>
                <li>Regular updates and a simple review process</li>
                <li>Testing across the important devices and browsers</li>
                <li>A handover that explains how to use and maintain the site</li>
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
                <li>Front-end development from approved design</li>
                <li>Responsive layouts across screen sizes</li>
                <li>Form and contact flow setup</li>
                <li>Basic on-page SEO structure</li>
                <li>Cross-browser and device testing</li>
                <li>Launch and handover support</li>
              </ul>
            </div>
            <div className="include-card">
              <h3>Also considered</h3>
              <ul>
                <li>Performance-friendly images and assets</li>
                <li>Accessible labels, focus states and contrast</li>
                <li>Clear content management where needed</li>
                <li>A plan for future updates</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section">
          <h2>Common questions</h2>
          <div className="faq-list">
            <div className="faq-item">
              <h3>Can you develop an existing design?</h3>
              <p>
                Yes. We can work from a design you already have or recommend improvements where the layout, responsiveness
                or structure needs attention.
              </p>
            </div>
            <div className="faq-item">
              <h3>How do you keep the site fast?</h3>
              <p>
                We focus on sensible image sizes, efficient assets, clean code and realistic features. Performance is
                treated as part of the design and build, not an optional extra.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you provide the hosting and domain?</h3>
              <p>
                Hosting and domain arrangements can be discussed as part of the project. We will confirm what is included
                and what needs to be set up separately.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can the site be updated after launch?</h3>
              <p>
                Yes. We aim to leave a structure that is understandable for future updates, and support can be arranged
                where required.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="page-cta section">
        <div className="page-cta-inner">
          <div>
            <h2>Have a website to build or improve?</h2>
            <p>Share your requirements and we will recommend a practical development approach.</p>
          </div>
          <div className="page-cta-actions">
            <a className="button button-primary" href="https://wa.me/254181314971?text=Hello%20BRITECH%20Technologies%2C%20I%20would%20like%20to%20discuss%20website%20development." target="_blank" rel="noreferrer">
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