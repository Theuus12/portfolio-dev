import indieImg from '../assets/jogo-indie.png'
import origensImg from '../assets/origens.png'
import olhaImg from '../assets/olhaoproduto.png'
import verticeImg from '../assets/vertice-preview.png'
import raposinhaLinksImg from '../assets/raposinha-links-card.svg'
import bomMotoristaImg from '../assets/bom-motorista-banner.png'

export default function Projects() {
  const projects = [
    {
      title: 'Jogo Indie',
      current: true,
      tech: 'Godot 4 • GDScript • Gameplay 3D',
      description: 'Beta 0.3.0: sobrevivência 3D com mapa ampliado, minimapa, colinas e totens de buffs. Salvas de flechas, escudo, pulos extras, cristais e hordas de até 100 inimigos. Um altar invoca o boss caveira e libera novos monstros após sua derrota. Desenvolvido em Godot com apoio de IA.',
      image: indieImg,
      link: 'https://github.com/Theuus12/chaosboundprototipe',
      download: {
        url: 'https://github.com/Theuus12/chaosboundprototipe/releases/download/v0.3.0-beta/Chaosbound-Beta-0.3.0-Windows-x64.zip',
        label: 'Baixar beta · Windows 64 bits',
        note: 'Extraia o ZIP e abra o executável. Versão experimental 0.3.0.',
      },
    },
    {
      title: 'Bom Motorista',
      tech: 'React Native • Expo • TypeScript • SQLite',
      description: 'Diário de bordo offline para motoristas de caminhão, com gráficos interativos de condução, histórico de turnos e abastecimentos, relatórios e alertas de pausas e descansos.',
      image: bomMotoristaImg,
      imageAlt: 'Banner ilustrativo do Bom Motorista com o logotipo e a tela de carregamento',
      link: null,
      download: {
        url: 'https://github.com/Theuus12/portfolio-dev/releases/download/bom-motorista-v0.4.1/Bom-Motorista-0.4.1.apk',
        label: 'Baixar APK · Android',
        note: 'Versão de teste 0.4.1 · Android 7.0+ (ARM). Abra o APK no celular para instalar ou atualizar.',
      },
    },
    {
      title: 'Origens Tale',
      tech: 'C# • SQL • IA/Codex • Texturas 3D',
      description: 'Projeto MMORPG já encerrado, que me proporcionou experiência prática com IA e Codex, C#, SQL e criação e integração de texturas 3D.',
      image: origensImg,
      link: null,
    },
    {
      title: 'Avaliador de Produtos',
      tech: 'React \u2022 TypeScript \u2022 API',
      description: 'Projeto-base de demonstra\u00e7\u00e3o de cat\u00e1logo e avalia\u00e7\u00e3o de produtos, com busca e filtros.',
      image: olhaImg,
      link: 'https://olhaoproduto.vercel.app/',
    },
    {
      title: 'Stand Online',
      tech: 'HTML \u2022 CSS \u2022 JavaScript',
      description: 'Projeto-base de demonstra\u00e7\u00e3o de cat\u00e1logo de viaturas, com pesquisa, filtros e favoritos. Inclui uma \u00e1rea administrativa para adicionar e remover viaturas e fazer a manuten\u00e7\u00e3o do site.',
      image: verticeImg,
      link: 'https://theuus12.github.io/site-stand-viaturas/',
    },
    {
      title: 'Link Hub',
      tech: 'Links • Conteúdo • Presença digital',
      description: 'Uma página central para criadores de conteúdo e empresas reunirem seus principais links, canais e formas de contato em um só lugar.',
      image: raposinhaLinksImg,
      link: 'https://www.raposinhalive.com',
    },
  ]

  return (
    <section id="projects" className="mt-12">
      <h2 className="mb-6 text-3xl font-bold">Projetos em Destaque</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {projects.map((project) => {
          const cardContent = (
            <>
            {project.image ? (
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                className={`h-40 w-full sm:h-48 lg:h-56 ${project.download ? "object-contain bg-[#182438]" : "object-cover"}`}
              />
            ) : (
              <div className="h-40 bg-gradient-to-br from-purple-600 to-blue-600 sm:h-48 lg:h-56" />
            )}

            {project.current && <span className="current-project-badge">Projeto atual</span>}
            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-bold sm:text-xl">{project.title}</h3>
              <p className="mt-2 text-xs text-gray-400 sm:text-sm">{project.tech}</p>
              <p className="mt-3 text-sm text-gray-500">{project.description}</p>
              {project.link && !project.current && (
                <span className="mt-4 inline-block text-purple-400">
                  {project.link.startsWith('https://github.com/') ? 'Ver reposit\u00f3rio' : 'Ver Projeto'}
                </span>
              )}
            </div>
            </>
          )
          const cardClassName = `${project.current ? "current-project-card" : ""} relative block w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-inherit no-underline ${project.link ? 'transition-all duration-300 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.35)]' : ''}`

          return project.download ? (
            <article key={project.title} className={cardClassName}>
              {cardContent}
              <div className="flex flex-wrap gap-3 px-4 pb-5 sm:px-5">
                <a
                  href={project.download.url}
                  className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
                  aria-label={`${project.download.label} — ${project.title}`}
                >
                  {project.download.label}
                </a>
                {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="rounded-lg border border-white/20 px-4 py-2 text-sm text-gray-200 hover:border-amber-300">
                  Ver código
                </a>}
              </div>
              <p className="px-4 pb-5 text-xs text-gray-400 sm:px-5">{project.download.note}</p>
            </article>
          ) : project.link ? (
            <a key={project.title} href={project.link} target="_blank" rel="noreferrer" aria-label={`Abrir projeto ${project.title}`} className={cardClassName}>
              {cardContent}
            </a>
          ) : (
            <article key={project.title} className={cardClassName}>
              {cardContent}
            </article>
          )
        })}
      </div>
    </section>
  )
}
