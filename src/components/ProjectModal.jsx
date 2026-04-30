import TechnologyBadge from './TechnologyBadge'

const excludedTechnologyLabels = new Set([
  'Express-Handlebars',
  'Express-Session',
  'Body-Parser',
  'MySQL2',
  'Nodemailer',
  'Moment',
  'bcryptjs',
  'React Router',
  'Axios',
  'Jest',
  'Styled Components',
  'React Navigation',
  'AsyncStorage',
  'React Hook Form',
  'Zod',
  'Expo Image Picker',
  'Expo Font',
  'ViaCEP',
  'Helmet',
  'Winston',
  'Bcrypt',
])

const technologyDirectionMap = {
  HTML: 'Frontend',
  CSS: 'Frontend',
  JavaScript: 'Frontend',
  TypeScript: 'Frontend',
  Bootstrap: 'Frontend',
  React: 'Frontend',
  'React Native': 'Mobile',
  Vite: 'Frontend',
  'Node.js': 'Backend',
  Express: 'Backend',
  Sequelize: 'Backend',
  Mongoose: 'Backend',
  JWT: 'Backend',
  Firebase: 'Cloud / Infra',
  'Firebase Cloud Firestore': 'Banco de dados',
  'Firebase Authentication': 'Backend',
  MongoDB: 'Banco de dados',
  MySQL: 'Banco de dados',
  PostgreSQL: 'Banco de dados',
  Kotlin: 'Mobile / Multiplataforma',
  KMP: 'Mobile / Multiplataforma',
  Multiplatform: 'Mobile / Multiplataforma',
  Java: 'Backend',
  Swift: 'Mobile',
}

function getTechnologyDirection(technology) {
  return technologyDirectionMap[technology] || 'Outros'
}

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) {
    return null
  }

  const visibleTechnologies = project.technologies.filter(
    (technology) => !excludedTechnologyLabels.has(technology)
  )

  const groupedTechnologies = visibleTechnologies.reduce((groups, technology) => {
    const direction = getTechnologyDirection(technology)

    if (!groups[direction]) {
      groups[direction] = []
    }

    groups[direction].push(technology)

    return groups
  }, {})

  return (
    <div
      className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal-panel-in w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.25)] max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-gray-100 max-h-[90vh] overflow-hidden">
            <img
              src={project.image}
              alt={project.name}
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          </div>

          <div className="flex max-h-[90vh] flex-col p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                  {project.semester}
                </p>
                <h3 id="project-modal-title" className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:bg-gray-900 hover:text-white hover:shadow-[0_12px_24px_rgba(15,23,42,0.18)]"
                aria-label="Fechar detalhes do projeto"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M6 6 18 18" />
                  <path d="M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="mt-6 space-y-6 overflow-y-auto pr-1">
              <section>
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
                  Descrição
                </span>
                <p className="mt-2 text-sm leading-7 text-gray-700 sm:text-base">
                  {project.description}
                </p>
              </section>

              {project.contribution && (
                <section>
                  <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
                    Contribuição
                  </span>
                  <p className="mt-2 text-sm leading-7 text-gray-700 sm:text-base">
                    {project.contribution}
                  </p>
                </section>
              )}

              <section>
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
                  Tecnologias
                </span>
                <div className="mt-3 space-y-3">
                  {Object.entries(groupedTechnologies).map(([direction, technologies]) => (
                    <div key={direction} className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
                      <span className="w-fit min-w-[140px] text-[11px] font-semibold uppercase tracking-[0.28em] text-gray-500 sm:pt-1">
                        {direction}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                          <TechnologyBadge key={technology} technology={technology} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
                  Repositórios
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.repositories.map((repository, index) => (
                    <a
                      key={index}
                      href={repository.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                        fill="currentColor"
                      >
                        <path d="M12 .5C5.649.5.5 5.65.5 12.006c0 5.085 3.292 9.395 7.863 10.926.574.106.784-.25.784-.556 0-.274-.01-1-.016-1.963-3.2.695-3.873-1.55-3.873-1.55-.523-1.327-1.276-1.68-1.276-1.68-1.043-.713.08-.7.08-.7 1.154.082 1.761 1.18 1.761 1.18 1.025 1.76 2.688 1.252 3.34.958.103-.744.402-1.252.73-1.54-2.553-.292-5.237-1.278-5.237-5.686 0-1.256.448-2.282 1.181-3.086-.12-.292-.512-1.466.112-3.057 0 0 .964-.31 3.16 1.18a10.89 10.89 0 0 1 2.877-.387c.976.005 1.958.132 2.878.387 2.195-1.49 3.158-1.18 3.158-1.18.626 1.591.233 2.765.114 3.057.734.804 1.18 1.83 1.18 3.086 0 4.42-2.689 5.39-5.25 5.676.413.357.782 1.06.782 2.137 0 1.543-.014 2.785-.014 3.162 0 .308.207.667.792.554C20.211 21.398 23.5 17.09 23.5 12.005 23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                      {repository.label}
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}