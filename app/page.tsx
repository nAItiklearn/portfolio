import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { GithubActivity } from "@/components/interactive";
import { experience, projects, site } from "@/lib/data";

const featuredProjects = projects.filter((project) => project.featured);

export default function HomePage() {
  return (
    <div className="portfolio-home">
      <section className="portfolio-hero" id="top" aria-labelledby="intro-title">
        <div className="portfolio-wrap portfolio-hero__inner">
          <div className="portfolio-hero__intro">
            <p className="portfolio-eyebrow">India</p>
            <h1 id="intro-title">Naitik Sahu</h1>
            <p className="portfolio-hero__role">Open-source developer.</p>
            <p className="portfolio-hero__lead">
              I build open-source Windows apps, contribute to Hack Club, and recently hosted a
              Boba Bash event. I&apos;m currently learning Rust.
            </p>
          </div>
          <div className="portfolio-hero__highlights">
            <article className="portfolio-hero__highlight">
              <p className="portfolio-eyebrow">01 / BUILT</p>
              <h2>dotDock</h2>
              <p className="portfolio-hero__highlight-tagline">16 GitHub stars</p>
              <p>A Nothing-inspired Windows launcher with a custom home screen.</p>
            </article>
            <article className="portfolio-hero__highlight">
              <p className="portfolio-eyebrow">02 / COMMUNITY</p>
              <h2>Hack Club</h2>
              <p className="portfolio-hero__highlight-tagline">Boba Bash · Hack Club</p>
              <p>Hosted a Boba Bash event and shipped projects with Hack Club.</p>
            </article>
            <article className="portfolio-hero__highlight">
              <p className="portfolio-eyebrow">03 / LEARNING</p>
              <h2>Rust</h2>
              <p className="portfolio-hero__highlight-tagline">Current focus</p>
              <p>Exploring systems programming through Windows apps.</p>
            </article>
          </div>
          <div className="portfolio-hero__actions">
            <Link className="portfolio-text-link" href="/projects">Explore my work</Link>
            <Link className="portfolio-text-link" href="/contact">Get in touch</Link>
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="work" aria-labelledby="work-title">
        <div className="portfolio-wrap">
          <div className="portfolio-section__heading">
            <div>
              <h2 id="work-title">Selected work</h2>
            </div>
            <Link className="portfolio-text-link" href="/projects">
              All work <ArrowUpRight aria-hidden size={16} />
            </Link>
          </div>

          <div className="portfolio-projects">
            {featuredProjects.map((project, index) => {
              const projectUrl = project.website ?? project.repo ?? "/projects";

              return (
                <article
                  className={`portfolio-project portfolio-project--${project.slug}`}
                  key={project.slug}
                >
                  <div className="portfolio-project__copy">
                    <p className="portfolio-eyebrow">
                      0{index + 1} / {project.tags.slice(0, 2).join(" · ")}
                    </p>
                    <h3>{project.name}</h3>
                    <p className="portfolio-project__tagline">{project.tagline}</p>
                    <p className="portfolio-project__description">{project.description}</p>

                    {project.slug === "dotdock" && (
                      <div className="portfolio-proof">
                        <a
                          className="portfolio-proof__image"
                          href="https://www.reddit.com/r/NothingTech/s/hKYocVpGk6"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Open the Reddit discussion about dotDock"
                        >
                          <Image
                            src="/projects/dotdock-reddit.png"
                            alt='Reddit comment: "It feels illegal to use for free, really great work OP :)"'
                            width={520}
                            height={197}
                            sizes="(max-width: 720px) 80vw, 290px"
                          />
                        </a>
                        <a
                          className="portfolio-proof__link"
                          href="https://www.reddit.com/r/NothingTech/s/hKYocVpGk6"
                          target="_blank"
                          rel="noreferrer"
                        >
                          Read the Reddit thread <ArrowUpRight aria-hidden size={15} />
                        </a>
                      </div>
                    )}

                    <div className="portfolio-project__links">
                      <a href={projectUrl} target="_blank" rel="noreferrer">
                        Visit {project.name} <ArrowUpRight aria-hidden size={16} />
                      </a>
                      {project.repo && (
                        <a href={project.repo} target="_blank" rel="noreferrer">
                          Source code <Github aria-hidden size={15} />
                        </a>
                      )}
                      {project.slug === "dotdock" && (
                        <span className="portfolio-project__stars">16 GitHub stars</span>
                      )}
                    </div>
                  </div>

                  <a
                    className="portfolio-project__media"
                    href={projectUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name}`}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.name} on Windows`}
                      fill
                      sizes="(max-width: 720px) 100vw, 58vw"
                      priority={index === 0}
                    />
                    <span className="portfolio-project__media-arrow" aria-hidden="true">
                      <ArrowUpRight size={20} />
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="portfolio-section portfolio-section--about"
        id="krovi-redesign"
        aria-labelledby="krovi-title"
      >
        <div className="portfolio-wrap">
          <div className="portfolio-section__heading">
            <div>
              <p className="portfolio-eyebrow">02 / Krovi</p>
              <h2 id="krovi-title">Productivity tools should be free.</h2>
              <p className="portfolio-krovi__intro">
                I believe Windows productivity apps should be free and open source. That&apos;s
                why I made Krovi: a collection of everyday tools in one small desktop pill.
              </p>
            </div>
            <a className="portfolio-text-link" href="https://krovi.tech/" target="_blank" rel="noreferrer">
              Visit Krovi <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
          <a
            className="portfolio-krovi"
            href="https://krovi.tech/"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit the redesigned Krovi website"
          >
            <span className="portfolio-krovi__media">
              <Image
                src="/projects/krovi-redesign.png"
                alt="The redesigned Krovi website"
                fill
                sizes="(max-width: 720px) 100vw, 1200px"
              />
              <span className="portfolio-project__media-arrow" aria-hidden="true">
                <ArrowUpRight size={20} />
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
        <div className="portfolio-wrap">
          <div className="portfolio-section__heading">
            <div>
              <p className="portfolio-eyebrow">03 / Community</p>
              <h2 id="experience-title">Hack Club, in person and online</h2>
            </div>
          </div>

          <div className="portfolio-experience">
            {experience.map((item) => (
              <article className="portfolio-experience__item" key={`${item.org}-${item.role}`}>
                <p className="portfolio-eyebrow">{item.context ?? item.period}</p>
                <div>
                  <h3>
                    {item.role}{" "}
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.org} <ArrowUpRight aria-hidden size={16} />
                      </a>
                    ) : (
                      item.org
                    )}
                  </h3>
                  {item.points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="github-activity" aria-labelledby="github-title">
        <div className="portfolio-wrap">
          <div className="portfolio-section__heading">
            <div>
              <p className="portfolio-eyebrow">04 / GitHub</p>
              <h2 id="github-title">GitHub activity</h2>
            </div>
          </div>
          <GithubActivity username={site.githubUser} />
        </div>
      </section>

      <section className="portfolio-contact" aria-labelledby="contact-title">
        <div className="portfolio-wrap portfolio-contact__inner">
          <div>
            <p className="portfolio-eyebrow">05 / Contact</p>
            <h2 id="contact-title">Let&apos;s make something useful.</h2>
          </div>
          <div className="portfolio-contact__links">
            <Link className="portfolio-button portfolio-button--light" href="/contact">
              Get in touch <ArrowUpRight aria-hidden size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
