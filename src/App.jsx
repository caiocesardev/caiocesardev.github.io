import { useEffect, useState } from 'react'
import ProjectCard from './components/ProjectCard'
import ProjectModal from './components/ProjectModal'
import './App.css'
import caioPerfil from './assets/caioperfil.jpeg'
import whiteBeltSigma from './assets/certifications/white-belt-six-sigma.png.jfif'
import machineLearningMs from './assets/certifications/machine-learning-microsoft.png.jfif'
import gestaoProjetos from './assets/certifications/gestao-projetos-bradesco.png.jfif'
import linuxUnhatched from './assets/certifications/linux-unhatched-cisco.png'
import streetwiseLogo from './assets/logos/logo-streetwise.png'
import recicleAquiLogo from './assets/logos/logo-recicle-aqui.png'
import academiTrackLogo from './assets/logos/academitrack-logo.png'
import doeFoodLogo from './assets/logos/doefood-logo.png'
import gatekeeperLogo from './assets/logos/gatekeeper-logo (1).png'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const certifications = [
    {
      type: 'badge',
      name: 'Google Cloud Computing Foundations Certificate',
      issuer: 'Google Cloud',
      date: '17 de nov. de 2025',
      badgeUrl: 'https://images.credly.com/images/4dda8ae4-99ee-476c-bca3-6f0adbab42fe/image.png',
      credentialUrl: 'https://www.credly.com/users/caio-cesar-pena/badges',
    },
    {
      type: 'badge',
      name: 'IBM Cloud Technical Advocate Concepts',
      issuer: 'IBM',
      date: '14 de out. de 2023',
      badgeUrl: 'https://images.credly.com/images/6b74b8eb-c5af-43ec-bc8c-b144235806af/image.png',
      credentialUrl: 'https://www.credly.com/users/caio-cesar-pena/badges',
    },
    {
      type: 'badge',
      name: 'IBM Cloud Technical Advocate Foundations',
      issuer: 'IBM',
      date: '14 de out. de 2023',
      badgeUrl: 'https://images.credly.com/images/f81d7136-226c-4d74-8bb7-46be6b6e3c01/image.png',
      credentialUrl: 'https://www.credly.com/users/caio-cesar-pena/badges',
    },
    {
      type: 'certificate',
      name: 'Formação White Belt Six Sigma',
      issuer: 'RL&Associados',
      date: 'março de 2025',
      image: whiteBeltSigma,
    },
    {
      type: 'certificate',
      name: 'Criar modelos de machine learning',
      issuer: 'Microsoft',
      date: 'outubro de 2024',
      image: machineLearningMs,
    },
    {
      type: 'certificate',
      name: 'Introdução a Gestão de Projetos',
      issuer: 'Fundação Bradesco',
      date: 'fevereiro de 2024',
      image: gestaoProjetos,
    },
    {
      type: 'certificate',
      name: 'NDG Linux Unhatched',
      issuer: 'Cisco Networking Academy',
      date: 'outubro de 2023',
      image: linuxUnhatched,
    },
  ]

  const projects = [
    {
      semester: '1º Semestre',
      name: 'Streetwise',
      logo: streetwiseLogo,
      description: 'Site institucional do estúdio Streetwise Tattoo, com foco em identidade visual, apresentação dos serviços e presença online.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      contribution: 'Atuação em todas as etapas do projeto, do levantamento inicial à implementação visual, com ajustes de layout, tipografia, responsividade e refinamento de componentes.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=Streetwise',
      repositories: [
        { label: 'Web', url: 'https://github.com/WebCrafters-ZL/streetwise-web' },
        { label: 'CRUD', url: 'https://github.com/WebCrafters-ZL/streetwise-crud' },
        { label: 'Java', url: 'https://github.com/WebCrafters-ZL/streetwise-java' },
      ],
    },
    {
      semester: '2º Semestre',
      name: 'RecicleAqui V1',
      logo: recicleAquiLogo,
      logoClassName: 'scale-265 translate-y-8',
      description: 'Sistema web para gerenciamento de clientes, usuários e processos de reciclagem, com foco em operações e administração.',
      technologies: ['Node.js', 'Express', 'Express-Handlebars', 'Express-Session', 'Body-Parser', 'MySQL2', 'Sequelize', 'Nodemailer', 'Moment'],
      contribution: 'Participação em todas as etapas da solução, incluindo definição das rotas, estrutura das views, refinamentos de autenticação, ajustes na área administrativa e estabilização da base do projeto.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=RecicleAqui+V1',
      repositories: [
        { label: 'Repositório', url: 'https://github.com/WebCrafters-ZL/recicleaqui' },
      ],
    },
    {
      semester: '3º Semestre',
      name: 'AcademiTrack',
      logo: academiTrackLogo,
      logoClassName: 'scale-145',
      description: 'Aplicação acadêmica com API para autenticação, cadastro de alunos e relatórios, acompanhada de interface web para consulta e acompanhamento.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcryptjs', 'React', 'React Router', 'Axios', 'Bootstrap', 'Jest'],
      contribution: 'Atuação no planejamento, estruturação da API, organização de modelos e rotas, além de apoio à interface web com foco em responsividade e acessibilidade.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=AcademiTrack',
      repositories: [
        { label: 'Backend', url: 'https://github.com/WebCrafters-ZL/academitrack-back' },
        { label: 'Frontend', url: 'https://github.com/WebCrafters-ZL/academitrack-front' },
      ],
    },
    {
      semester: '4º Semestre',
      name: 'DoeFood',
      logo: doeFoodLogo,
      description: 'Plataforma para conectar doadores e organizações no combate à insegurança alimentar, com backend e interface web modernos.',
      technologies: ['Node.js', 'Express', 'Firebase Cloud Firestore', 'Firebase Authentication', 'React', 'TypeScript', 'Vite', 'Axios', 'Styled Components'],
      contribution: 'Participação em todas as etapas do projeto, com refinamento da arquitetura, integração com Firebase, regras de autenticação, validações e evolução da experiência do usuário.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=DoeFood',
      repositories: [
        { label: 'Backend', url: 'https://github.com/WebCrafters-ZL/doefood-back' },
        { label: 'Frontend', url: 'https://github.com/WebCrafters-ZL/doefood-front' },
      ],
    },
    {
      semester: '5º Semestre',
      name: 'RecicleAqui 2.0',
      logo: recicleAquiLogo,
      logoClassName: 'scale-265 translate-y-8',
      description: 'Evolução da plataforma com backend, app cliente e painel administrativo, cobrindo operação, usuários e histórico da solução.',
      technologies: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'JWT', 'Bcrypt', 'Nodemailer', 'Helmet', 'Winston', 'React Native', 'Expo', 'TypeScript', 'React Router Dom', 'CSS Modules', 'Prettier'],
      contribution: 'Atuação em todas as etapas da evolução da plataforma, com ajustes na API, recursos do app cliente, painel administrativo e melhorias de operação, segurança e navegação.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=RecicleAqui+2.0',
      repositories: [
        { label: 'Backend', url: 'https://github.com/WebCrafters-ZL/recicleaqui-20-back' },
        { label: 'Client', url: 'https://github.com/WebCrafters-ZL/recicleaqui-20-client' },
        { label: 'Admin', url: 'https://github.com/WebCrafters-ZL/recicleaqui-20-admin' },
      ],
    },
    {
      semester: '6º Semestre',
      name: 'Gatekeeper',
      logo: gatekeeperLogo,
      description: 'Projeto em fase inicial de desenvolvimento com Kotlin Multiplatform (KMP) e Firebase, voltado para integração entre múltiplas plataformas.',
      technologies: ['Kotlin', 'KMP', 'Firebase', 'Multiplatform'],
      contribution: 'Atuação na etapa inicial do projeto, com apoio na definição da arquitetura multiplataforma, organização da base técnica e integração inicial com Firebase.',
      image: 'https://placehold.co/400x250/f5f5f5/999999?text=Gatekeeper',
      repositories: [
        { label: 'KMP', url: 'https://github.com/WebCrafters-ZL/gatekeeper-kmp' },
      ],
    },
  ]

  useEffect(() => {
    if (!selectedProject && !selectedCertificate) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setSelectedCertificate(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject, selectedCertificate])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#ffffff,_#f5f5f2_72%)] text-gray-900">
      <header className="border-b border-gray-200/80 bg-white/75 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-16">
          <div className="rounded-[2rem] border border-gray-200/70 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:p-10">
            <div className="grid gap-8 md:gap-12 md:grid-cols-[160px_1fr] lg:grid-cols-[200px_minmax(0,1fr)_300px] lg:items-center">
              <div className="flex justify-center md:justify-start">
                <img
                  src={caioPerfil}
                  alt="Caio Cesar Silva Pena"
                  className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-[0_18px_40px_rgba(0,0,0,0.12)] md:h-48 md:w-48 lg:h-56 lg:w-56"
                />
              </div>

              <div className="text-center md:text-left">
                <h1 className="mb-4 text-3xl font-semibold tracking-tight text-gray-900 whitespace-nowrap md:text-4xl lg:text-5xl">
                  Caio Cesar Silva Pena
                </h1>
                <p className="mb-4 text-sm leading-6 text-gray-600 md:text-base md:max-w-xl">
                  Desenvolvedor de Software Full Stack com atuação em todas as etapas dos projetos, da concepção à entrega, unindo visão de produto, implementação técnica e refinamento de experiência.
                </p>

                <div className="mb-5 flex flex-wrap justify-center gap-1.5 md:justify-start md:gap-2">
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gray-700">
                    Visão de produto
                  </span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gray-700">
                    Execução full stack
                  </span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gray-700">
                    Interfaces
                  </span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gray-700">
                    Entrega ponta a ponta
                  </span>
                </div>

                <div className="grid gap-3 text-sm text-gray-600 grid-cols-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">Curso</span>
                    <span className="mt-1 block text-xs md:text-sm font-medium text-gray-900">Desenvolvimento de Software Multiplataforma</span>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">Faculdade</span>
                    <span className="mt-1 block text-xs md:text-sm font-medium text-gray-900">FATEC ZL</span>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">Período</span>
                    <span className="mt-1 block text-xs md:text-sm font-medium text-gray-900">6 semestres • 2026</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-center gap-3 md:flex-row md:justify-start">
                  <a
                    href="https://github.com/caiocesardev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs md:text-sm font-semibold text-gray-800 transition-colors hover:border-gray-300 hover:bg-gray-100"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4"
                      fill="currentColor"
                    >
                      <path d="M12 .5C5.649.5.5 5.65.5 12.006c0 5.085 3.292 9.395 7.863 10.926.574.106.784-.25.784-.556 0-.274-.01-1-.016-1.963-3.2.695-3.873-1.55-3.873-1.55-.523-1.327-1.276-1.68-1.276-1.68-1.043-.713.08-.7.08-.7 1.154.082 1.761 1.18 1.761 1.18 1.025 1.76 2.688 1.252 3.34.958.103-.744.402-1.252.73-1.54-2.553-.292-5.237-1.278-5.237-5.686 0-1.256.448-2.282 1.181-3.086-.12-.292-.512-1.466.112-3.057 0 0 .964-.31 3.16 1.18a10.89 10.89 0 0 1 2.877-.387c.976.005 1.958.132 2.878.387 2.195-1.49 3.158-1.18 3.158-1.18.626 1.591.233 2.765.114 3.057.734.804 1.18 1.83 1.18 3.086 0 4.42-2.689 5.39-5.25 5.676.413.357.782 1.06.782 2.137 0 1.543-.014 2.785-.014 3.162 0 .308.207.667.792.554C20.211 21.398 23.5 17.09 23.5 12.005 23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/caio-cesarr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-xs md:text-sm font-semibold text-gray-800 transition-colors hover:border-gray-300 hover:bg-gray-100"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-4 w-4"
                      fill="currentColor"
                    >
                      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM.18 8.06H4.8V23.5H.18V8.06ZM8.45 8.06h4.42v2.11h.06c.62-1.18 2.13-2.42 4.39-2.42 4.7 0 5.57 3.09 5.57 7.11V23.5h-4.62v-6.89c0-1.64-.03-3.75-2.28-3.75-2.28 0-2.63 1.78-2.63 3.63v7.01H8.45V8.06Z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>

                <div className="mt-4 flex justify-center md:justify-start">
                  <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                    <span className="font-semibold text-gray-900">Idiomas:</span>
                    <span className="inline-flex items-center gap-1">
                      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 rounded-sm overflow-hidden shadow-sm">
                        <rect width="24" height="16" fill="#009b3a" />
                        <path d="M12 1.4 21 8 12 14.6 3 8Z" fill="#ffdf00" />
                        <circle cx="12" cy="8" r="3.2" fill="#002776" />
                      </svg>
                      <span>Português</span>
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 rounded-sm overflow-hidden shadow-sm">
                        <rect width="24" height="16" fill="#fff" />
                        <path d="M0 1h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0z" fill="#b22234" />
                        <rect width="10.2" height="8.6" fill="#3c3b6e" />
                      </svg>
                      <span>Inglês</span>
                    </span>
                  </span>
                </div>
              </div>

              <aside className="rounded-[1.75rem] border border-gray-200 bg-gray-50 p-6 text-center shadow-[0_10px_30px_rgba(15,23,42,0.04)] md:hidden lg:block lg:text-left">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
                  Resumo profissional
                </p>
                <p className="text-sm leading-6 text-gray-700">
                  Atuação consistente em projetos acadêmicos completos, foco em organização técnica, solução de problemas e entrega de interfaces funcionais.
                </p>
                <div className="mt-6 space-y-3">
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">Contribuição</span>
                    <span className="mt-1 block text-xs font-medium text-gray-900">Do planejamento à implementação</span>
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-gray-500">Foco</span>
                    <span className="mt-1 block text-xs font-medium text-gray-900">Produto, arquitetura e experiência</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            Seleção de trabalhos
          </p>
          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
            Meus Projetos
          </h2>
          <p className="text-base leading-7 text-gray-600">
            Confira os principais projetos que desenvolvei durante meu curso na FATEC
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </main>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-500">
            Desenvolvimento contínuo
          </p>
          <h2 className="mb-3 text-3xl font-semibold tracking-tight text-gray-900 md:text-4xl">
            Formação Complementar
          </h2>
          <p className="text-base leading-7 text-gray-600">
            Certificações e qualificações complementares
          </p>
        </div>

        <div className="mb-12">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-gray-600">
            Badges & Certificações Digitais
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {certifications
              .filter((cert) => cert.type === 'badge')
              .map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center rounded-[1.5rem] border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
                >
                  <img
                    src={cert.badgeUrl}
                    alt={cert.name}
                    className="h-24 w-24 object-contain transition-transform group-hover:scale-110"
                  />
                  <p className="mt-3 text-center text-xs font-semibold text-gray-700">{cert.issuer}</p>
                  <p className="mt-1 text-center text-xs text-gray-500">{cert.date}</p>
                </a>
              ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-gray-600">
            Certificados Profissionais
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications
              .filter((cert) => cert.type === 'certificate')
              .map((cert, idx) => (
                <div
                  key={idx}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedCertificate(cert)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelectedCertificate(cert)
                    }
                  }}
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-gray-200 bg-white p-4 transition-all hover:border-gray-300 hover:shadow-[0_12px_24px_rgba(15,23,42,0.08)]"
                >
                  <div className="relative mb-3 h-32 w-full overflow-hidden rounded-lg bg-gray-100">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <p className="text-center text-xs font-semibold text-gray-900 leading-tight">{cert.name}</p>
                  <p className="mt-2 text-center text-xs text-gray-600">{cert.issuer}</p>
                  <p className="mt-1 text-center text-xs text-gray-500">{cert.date}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {selectedCertificate && (
        <div
          className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
          role="presentation"
        >
          <div
            className="modal-panel-in w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.25)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-5 sm:px-8">
              <div>
                <h3 id="certificate-modal-title" className="text-xl font-semibold text-gray-900 sm:text-2xl">
                  {selectedCertificate.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {selectedCertificate.issuer} • {selectedCertificate.date}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-300 hover:bg-gray-900 hover:text-white"
                aria-label="Fechar certificado"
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

            <div className="max-h-[75vh] overflow-auto bg-gray-50 p-4 sm:p-6">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.name}
                className="mx-auto h-auto w-full rounded-xl border border-gray-200 bg-white object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-100 border-t border-gray-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-600 text-sm">
          <p>© 2026 Caio Cesar Silva Pena</p>
        </div>
      </footer>
    </div>
  )
}

export default App
