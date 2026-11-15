function InfoRow({ label, value }) {
  if (!value) return null
  return (
    <div className="flex gap-4 text-sm">
      <dt className="w-16 shrink-0 font-semibold text-okrr-mint-dark">{label}</dt>
      <dd className="text-neutral-600 dark:text-dark-muted">{value}</dd>
    </div>
  )
}

export default function ProjectCard({ project, as: Heading = 'h3', showBadge = false, reveal = false }) {
  return (
    <div className="card-base overflow-hidden md:flex" {...(reveal ? { 'data-reveal': true } : {})}>
      <div className="relative md:w-1/2 md:shrink-0">
        {project.image && (
          <img src={project.image} alt={`${project.title} 포스터`} className="block h-auto w-full" />
        )}
        {showBadge && project.upcoming && (
          <span className="absolute top-4 left-4 rounded-full bg-okrr-mint-dark px-3 py-1 text-xs font-semibold text-white">
            Upcoming
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-5 p-6 sm:p-8 md:p-12">
        <Heading className="whitespace-nowrap text-base font-black leading-tight text-neutral-900 dark:text-okrr-cloud sm:text-2xl md:text-base lg:text-xl xl:text-2xl 2xl:text-3xl">
          {project.title}
        </Heading>
        {project.subtitle && <p className="text-base text-neutral-500 dark:text-dark-muted">{project.subtitle}</p>}
        <dl className="flex flex-col gap-2">
          <InfoRow label="참여 작가" value={project.artists} />
          <InfoRow label="전시 기간" value={project.period} />
          <InfoRow label="관람 시간" value={project.hours} />
          <InfoRow label="전시 장소" value={project.venue} />
        </dl>
        {project.description && (
          <p className="text-sm leading-7 text-neutral-600 dark:text-dark-muted">{project.description}</p>
        )}
        {project.link && (
          <div className="mt-2">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-outline border-okrr-mint-dark bg-okrr-mint-light text-okrr-mint-dark hover:bg-okrr-mint-dark hover:text-white">
              {project.linkLabel || '자세히 보기 →'}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
