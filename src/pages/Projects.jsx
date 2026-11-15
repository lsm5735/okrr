import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <div className="bg-gradient-to-br from-okrr-mint-light via-okrr-mint-light via-75% to-okrr-butter dark:from-dark-surface dark:to-dark-bg">
      <section className="section-y border-b border-okrr-mint-dark/15 dark:border-dark-border">
        <div className="mx-auto max-w-container section-x">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-okrr-mint-dark uppercase">
            Projects
          </p>
          <h1 className="text-5xl font-black text-neutral-900 dark:text-okrr-cloud md:text-6xl">
            Upcoming Project
          </h1>
        </div>
      </section>
      <section className="section-y">
        <div className="mx-auto max-w-container section-x flex flex-col gap-8">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} as="h2" showBadge />
          ))}
        </div>
      </section>
    </div>
  )
}
