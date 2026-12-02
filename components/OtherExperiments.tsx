import { getExperimentProjects } from "@/data/projects";
import { TrackableLink } from "./TrackableLink";

const quietLink =
  "text-sm font-medium text-foreground underline decoration-peach decoration-2 underline-offset-4 hover:decoration-foreground";

export function OtherExperiments() {
  const projects = getExperimentProjects();

  return (
    <section
      aria-labelledby="other-experiments-heading"
      className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 md:pt-24"
    >
      <h2
        id="other-experiments-heading"
        className="text-sm font-medium text-muted"
      >
        Other experiments
      </h2>
      <ul className="mt-1 divide-y divide-foreground/10">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
          >
            <div className="min-w-0">
              <h3 className="text-base font-medium text-foreground">{project.title}</h3>
              <p className="text-sm text-muted">{project.tagline}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              {project.demoUrl ? (
                <TrackableLink
                  href={project.demoUrl}
                  event="demo_click"
                  project={project.slug}
                  placement="grid"
                  isDemo
                  className={quietLink}
                >
                  {project.ctaText}
                </TrackableLink>
              ) : null}
              <TrackableLink
                href={project.githubUrl}
                event="github_click"
                project={project.slug}
                placement="grid"
                className={quietLink}
              >
                View code →
              </TrackableLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
