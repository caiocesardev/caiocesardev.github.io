export default function ProjectCard({ project, onOpenDetails }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
      {/* Imagem do projeto */}
      <div className="mb-5 h-40 overflow-hidden rounded-xl bg-gray-100">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col">
        {/* Semestre */}
        <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">
          {project.semester}
        </span>

        {/* Nome do projeto */}
        <h3 className="mb-2 text-xl font-semibold tracking-tight text-gray-900">
          {project.name}
        </h3>

        {/* Descrição */}
        <p className="mb-5 min-h-[120px] text-[15px] leading-6 text-gray-600 line-clamp-4">
          {project.description}
        </p>

        <button
          type="button"
          onClick={onOpenDetails}
          className="mx-auto mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-700"
        >
          Ver detalhes
        </button>
      </div>
    </div>
  );
}
