import { Link } from "react-router-dom";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "./Wizard";

export function PageHero({ kicker, title, lead, primaryLabel = "Start a project", primaryTo = "/contact", secondaryLabel = "See selected work", secondaryTo = "/portfolio" }) {
  return (
    <section className="page-hero section">
      <div className="page-hero-inner">
        <span className="section-kicker">{kicker}</span>
        <h1>{title}</h1>
        <p className="page-hero-lead">{lead}</p>
        <div className="hero-actions">
          <Link className="button button-primary" to={primaryTo}>
            {primaryLabel} <ArrowUpRight size={17} />
          </Link>
          <Link className="button button-quiet" to={secondaryTo}>
            {secondaryLabel} <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ArrowRightIcon() {
  return <span aria-hidden="true">→</span>;
}

export function PageSection({ title, children, className = "", intro }) {
  return (
    <section className={`page-section ${className}`}>
      {intro && <p className="page-section-intro">{intro}</p>}
      {title && (
        <h2>
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

export function IncludeList({ items, title }) {
  return (
    <div className="include-card">
      {title && <h3>{title}</h3>}
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Check size={15} /> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicePage({ kicker, title, lead, includes, sections, faqs }) {
  return (
    <>
      <PageHero kicker={kicker} title={title} lead={lead} />
      <div className="page-content">
        {sections.map((section) => (
          <PageSection key={section.title} title={section.title} intro={section.intro}>
            <div className="page-columns">
              {section.columns.map((column) => (
                <div key={column.h3}>
                  <h3>{column.h3}</h3>
                  <p>{column.p}</p>
                  {column.link && (
                    <Link className="text-link" to={column.link.to}>
                      {column.link.label} <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </PageSection>
        ))}

        <PageSection title="What is included" intro="The exact scope depends on your project, but a typical engagement covers the following.">
          <IncludeList items={includes} title="Core deliverables" />
        </PageSection>

        <PageSection title="Common questions" intro="A few things clients often ask before starting.">
          <div className="faq-list">
            {faqs.map((faq) => (
              <div className="faq-item" key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </PageSection>
      </div>
      <CtaBanner title="Let's talk about your project." text="Share your requirements and we will suggest the right approach, scope and next step." />
    </>
  );
}

export function CtaBanner({ title, text, buttonLabel = "Start a project", buttonTo = "/contact" }) {
  return (
    <section className="page-cta section">
      <div className="page-cta-inner">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="page-cta-actions">
          <Link className="button button-primary" to={buttonTo}>
            {buttonLabel} <ArrowUpRight size={17} />
          </Link>
          <a
            className="button button-quiet"
            href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}