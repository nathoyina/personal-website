import { getLearningProjects, type Project } from "@/data/projects";
import { Carousel } from "./Carousel";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { TrackableLink } from "./TrackableLink";

const ctaClass =
  "inline-flex items-center rounded-full bg-peach px-5 py-2.5 text-sm font-medium text-foreground shadow-soft transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const codeLinkClass =
  "text-sm font-medium text-foreground underline decoration-peach decoration-2 underline-offset-4 hover:decoration-foreground";

function LearningSlide({
  project,
  preload,
}: {
  project: Project;
  preload?: boolean;
}) {
  return (
    <article
      data-project={project.slug}
      className="rounded-card border border-foreground/10 bg-background p-3 sm:p-4 md:p-5"
    >
      <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] md:gap-8">
        <ProjectThumbnail
          project={project}
          preload={preload}
          loading={preload ? undefined : "eager"}
          sizes="(min-width: 768px) 34rem, 100vw"
          className="aspect-[16/10] w-full"
        />
        <div className="min-w-0">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-sage px-3 py-1 text-xs font-medium text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
          <h3 className="card-heading mt-3 text-2xl text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
            {project.personalNote}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {project.demoUrl ? (
              <TrackableLink
                href={project.demoUrl}
                event="demo_click"
                project={project.slug}
                placement="featured"
                isDemo
                className={ctaClass}
              >
                {project.ctaText}
              </TrackableLink>
            ) : null}
            <TrackableLink
              href={project.githubUrl}
              event="github_click"
              project={project.slug}
              placement="featured"
              className={codeLinkClass}
            >
              View code →
            </TrackableLink>
          </div>
        </div>
      </div>
    </article>
  );
}

export function LearningTools() {
  const projects = getLearningProjects();

  return (
    <section
      id="projects"
      aria-labelledby="learning-tools-heading"
      className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-24"
    >
      <h2 id="learning-tools-heading" className="section-heading text-foreground">
        Learning tools from real tutoring
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-snug text-foreground">
        It started with a kid I tutor at a volunteering centre in Singapore.
      </p>
      <div className="mt-8 md:mt-10">
        <Carousel label="Learning tools from real tutoring">
          {projects.map((project, index) => (
            <LearningSlide key={project.slug} project={project} preload={index === 0} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
