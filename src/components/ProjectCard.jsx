export default function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
      {/* Imagem do projeto */}
      <div className="mb-5 h-40 overflow-hidden rounded-xl bg-gray-100">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Semestre */}
      <span className="inline-block mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
        {project.semester}
      </span>

      {/* Nome do projeto */}
      <h3 className="mb-2 text-xl font-semibold tracking-tight text-gray-900">
        {project.name}
      </h3>

      {/* Descrição */}
      <p className="mb-5 text-[15px] leading-6 text-gray-600 line-clamp-3">
        {project.description}
      </p>

      {/* Tecnologias */}
      <div className="mb-5 flex flex-wrap gap-2">
        {project.technologies.map((tech, idx) => (
          <span
            key={idx}
            className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Repositórios */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
          Repositórios
        </span>
        <div className="flex flex-wrap gap-2">
          {project.repositories.map((repository, idx) => (
            <a
              key={idx}
              href={repository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-100"
              aria-label={`Abrir repositório ${repository.label} de ${project.name}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                fill="currentColor"
              >
                <path d="M12 0.5C5.65 0.5.5 5.67.5 12.06c0 5.1 3.29 9.42 7.86 10.95.58.11.79-.26.79-.58 0-.29-.01-1.05-.02-2.06-3.2.7-3.87-1.58-3.87-1.58-.52-1.35-1.27-1.71-1.27-1.71-1.04-.73.08-.71.08-.71 1.15.08 1.75 1.19 1.75 1.19 1.02 1.76 2.68 1.25 3.33.96.1-.75.4-1.25.73-1.54-2.55-.3-5.23-1.28-5.23-5.7 0-1.26.44-2.29 1.16-3.1-.12-.3-.5-1.5.11-3.12 0 0 .95-.31 3.12 1.18a10.66 10.66 0 0 1 2.84-.39c.96 0 1.94.13 2.85.39 2.17-1.49 3.12-1.18 3.12-1.18.61 1.62.23 2.82.11 3.12.72.81 1.16 1.84 1.16 3.1 0 4.43-2.68 5.39-5.24 5.68.41.36.77 1.07.77 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.2.69.8.57A10.58 10.58 0 0 0 23.5 12.06C23.5 5.67 18.35.5 12 .5Z" />
              </svg>
              {repository.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
