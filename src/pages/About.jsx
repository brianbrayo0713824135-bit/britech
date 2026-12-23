import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHero, PageSection, IncludeList, CtaBanner } from "../components/Page";
import { pageJsonLd, useMeta } from "../lib/meta";

const title = "About BRITECH Technologies | Websites, Software & Networking in Kenya";
const description =
  "BRITECH Technologies is an independent technology studio built by Brian. We design and develop websites, e-commerce platforms, custom software, business automation and networking solutions in Kenya.";
const canonical = "https://britech.ispflow.co.ke/about";

const jsonLd = pageJsonLd({
  "@type": "AboutPage",
  name: "About BRITECH Technologies",
  url: canonical,
  description,
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://britech.ispflow.co.ke/" },
      { "@type": "ListItem", position: 2, name: "About BRITECH Technologies", item: canonical },
    ],
  },
});

export default function About() {
  useMeta({ title, description, canonical, jsonLd });
  return (
    <>
      <PageHero
        kicker="ABOUT BRITECH TECHNOLOGIES"
        title="Practical technology, built with intent."
        lead="BRITECH Technologies is an independent technology studio that helps businesses look credible online and run more efficiently. We combine design, development and technical support under one clear point of contact."
        primaryLabel="Start a project"
        primaryTo="/contact"
        secondaryLabel="About Brian"
        secondaryTo="/about-brian"
      />

      <div className="page-content">
        <div className="founder-card founder-card-inline">
          <div className="founder-photo-wrap">
            <div className="founder-photo-ring" />
            <img
              src="/images/brian-founder.jpg"
              alt="Brian — Founder and Technology Developer at BRITECH Technologies"
              className="founder-photo"
              loading="lazy"
            />
          </div>
          <div className="founder-copy">
            <p className="founder-tagline">We Build. We Connect. We Innovate.</p>
            <h2>Brian</h2>
            <p className="founder-role">Founder &amp; Technology Developer</p>
            <p>
              I started BRITECH Technologies to bring creative thinking, software development, networking and
              digital innovation together under one direct working relationship. My vision is to help businesses
              adopt technology that is reliable, clear and built to move them forward.
            </p>
            <Link className="text-link" to="/about-brian">
              Read full profile <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <PageSection
          title="Who we are"
          intro="BRITECH Technologies is built around one simple idea: technology should make work easier, not more complicated."
        >
          <div className="page-columns">
            <div>
              <h3>A studio, not a package</h3>
              <p>
                Every project starts with your business, your audience and the problem you are trying to solve. That
                means the work is shaped around real needs rather than a generic template. Whether you need a website,
                an online store, a custom tool or a more reliable network, the approach stays focused on clarity,
                usability and long-term value.
              </p>
            </div>
            <div>
              <h3>One point of contact</h3>
              <p>
                You work directly with Brian from first conversation to launch. That keeps decisions simple, feedback
                easy to give and the process transparent. You always know what is happening, what comes next and what
                it means for your business.
              </p>
            </div>
          </div>
        </PageSection>

        <PageSection
          title="What we help with"
          intro="Our work covers the full path from an idea to a finished, usable product."
        >
          <div className="page-columns">
            <div>
              <h3>Websites and online stores</h3>
              <p>
                Professional website design, development, e-commerce platforms and the kind of clear user journeys that
                help visitors understand your offer and get in touch.
              </p>
              <Link className="text-link" to="/web-design">
                Website design services <ArrowUpRight size={15} />
              </Link>
            </div>
            <div>
              <h3>Software and automation</h3>
              <p>
                Custom web applications, business systems, integrations and automation that remove repetitive work and
                connect the tools you already use.
              </p>
              <Link className="text-link" to="/business-automation">
                Business automation services <ArrowUpRight size={15} />
              </Link>
            </div>
            <div>
              <h3>Networking and connectivity</h3>
              <p>
                MikroTik configuration, hotspot and PPPoE setups, network design and practical support for businesses
                that depend on a stable connection.
              </p>
              <Link className="text-link" to="/networking-solutions">
                Networking services <ArrowUpRight size={15} />
              </Link>
            </div>
            <div>
              <h3>Support and brand</h3>
              <p>
                Technical IT support, troubleshooting, digital branding and graphic design that keep your business
                consistent across every surface it appears on.
              </p>
              <Link className="text-link" to="/branding">
                Digital branding services <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </PageSection>

        <PageSection
          title="How we work"
          intro="A straightforward process keeps the work focused and the communication clear."
        >
          <div className="include-grid">
            <IncludeList
              title="Discover"
              items={["Understand your goals, audience and constraints", "Define what success looks like", "Agree a practical scope"]}
            />
            <IncludeList
              title="Shape"
              items={["Plan the experience and visual direction", "Choose the right technical approach", "Review early and often"]}
            />
            <IncludeList
              title="Build"
              items={["Develop and refine across devices", "Test the important journeys", "Keep you informed as work progresses"]}
            />
            <IncludeList
              title="Launch"
              items={["Go live with a clear handover", "Support after launch", "Plan sensible next steps"]}
            />
          </div>
        </PageSection>

        <PageSection title="Who we work with" intro="We work with businesses, startups, service providers and individuals who need a dependable digital or technical solution.">
          <div className="page-columns">
            <div>
              <h3>Good fit when you need:</h3>
              <ul>
                <li>A professional website or online store that works hard for your business</li>
                <li>A custom application or automation that solves a specific operational problem</li>
                <li>Help with MikroTik configuration, hotspot or PPPoE and network reliability</li>
                <li>A single point of contact for design, development and technical advice</li>
              </ul>
            </div>
            <div>
              <h3>What you can expect:</h3>
              <ul>
                <li>Clear communication in plain language</li>
                <li>Practical recommendations, not unnecessary complexity</li>
                <li>Work that is responsive, usable and built to evolve</li>
                <li>Honest guidance about scope, timing and what is involved</li>
              </ul>
            </div>
          </div>
        </PageSection>
      </div>

      <CtaBanner
        title="Have a project in mind?"
        text="Tell us what you need and we will work out the right next step together."
        buttonLabel="Start a project"
        buttonTo="/contact"
      />
    </>
  );
}