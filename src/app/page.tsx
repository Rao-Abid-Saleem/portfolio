import RequestTrace from "@/components/RequestTrace";
import ThemeToggle from "@/components/ThemeToggle";
import { marquee, nav, process, profile, projects, services, stack } from "@/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <a className="nav-name" href="#main">{profile.name}</a>
        <nav aria-label="Main">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <main id="main">
        <section className="hero shell">
          <div>
            <h1>{profile.name}</h1>
            <p className="hero-lede">
              I build multi-tenant SaaS products across the whole stack, from the database schema to
              the dashboard.
            </p>
            <p className="muted">
              {profile.role} at {profile.company} in {profile.city}, working mostly in TypeScript with
              NestJS, Express and React.
            </p>
            <div className="actions">
              <a className="button primary" href={`mailto:${profile.email}`}>Email me</a>
              <a className="button" href="#work">See my work</a>
            </div>
          </div>
          <RequestTrace />
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...marquee, ...marquee].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>

        <section id="work" className="shell">
          <h2>Selected work</h2>
          <p className="intro">
            Most of this is client work in private repositories, so products are described without
            names or links.
          </p>
          <div className="projects">
            {projects.map((project) => (
              <article key={project.title}>
                <div>
                  <h3>{project.title}</h3>
                  <p className="muted">{project.summary}</p>
                </div>
                <div>
                  <ul className="built">
                    {project.built.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="project-stack">{project.stack.join(", ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="shell">
          <h2>What I can build for you</h2>
          <div className="services">
            {services.map((service) => (
              <div key={service.title}>
                <h3>{service.title}</h3>
                <p className="muted">{service.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="shell">
          <h2>Tools I work with</h2>
          <dl className="stack">
            {stack.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="shell about">
          <h2>About me</h2>
          <div>
            <p>
              I&apos;ve shipped auth and tenancy, Stripe billing, invoicing engines, PDF documents and
              realtime chat into products that real teams use every day.
            </p>
            <p>
              I care about tenant isolation that holds up, endpoints that validate their input and fail
              clearly, and features that keep working after the next release.
            </p>
            <p>
              I&apos;m also finishing a BS in Computer Science at Virtual University of Pakistan, and
              going deeper on PostgreSQL, realtime systems and secure API design.
            </p>
          </div>
        </section>

        <section className="shell">
          <h2>How a feature gets built</h2>
          <ol className="process">
            {process.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p className="muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="shell">
          <div className="contact">
            <h2>Have a SaaS product to build or an API to harden?</h2>
            <p>I&apos;m open to well-scoped full-stack and SaaS work. Tell me what you need.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </section>
      </main>

      <footer className="shell">
        <span>{profile.name}, {profile.city}</span>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </footer>
    </>
  );
}
