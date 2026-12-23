import { useState } from 'react'
import listaImg from '../assets/poe-na-lista.svg'
import origensImg from '../assets/origens.png'
import olhaImg from '../assets/olhaoproduto.png'
import verticeImg from '../assets/vertice-preview.png'
import raposinhaLinksImg from '../assets/raposinha-links-card.svg'
import bomMotoristaImg from '../assets/bom-motorista-banner.png'

export default function Projects() {
  const [showIos, setShowIos] = useState(false)
  const projects = [
    {
      title: 'Põe na Lista',
      tech: 'HTML • CSS • JavaScript • Firebase Firestore',
      description: 'App em desenvolvimento para organizar as compras do mês. Convide outras pessoas para compartilhar listas, acompanhe as alterações em tempo real e acompanhe seus gastos pessoais.',
      image: listaImg,
      link: null,
      installation: true,
    },
    {
      title: 'Bom Motorista',
      tech: 'React Native • Expo • TypeScript • SQLite',
      description: 'Diário de bordo offline para motoristas de caminhão, com gráficos interativos de condução, histórico de turnos e abastecimentos, relatórios e alertas de pausas e descansos.',
      image: bomMotoristaImg,
      imageAlt: 'Banner ilustrativo do Bom Motorista com o logotipo e a tela de carregamento',
      link: null,
      download: {
        url: 'https://github.com/Theuus12/portfolio-dev/releases/download/bom-motorista-v0.4.2/Bom-Motorista-0.4.2.apk',
        label: 'Baixar APK · Android',
        note: 'Versão de teste 0.4.2 · Android 7.0+ (ARM). Inclui relógio e cartões de turno reorganizados.',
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

            <div className="p-4 sm:p-5">
              <h3 className="text-lg font-bold sm:text-xl">{project.title}</h3>
              <p className="mt-2 text-xs text-gray-400 sm:text-sm">{project.tech}</p>
              <p className="mt-3 text-sm text-gray-500">{project.description}</p>
              {project.link && (
                <span className="mt-4 inline-block text-purple-400">
                  {project.link.startsWith('https://github.com/') ? 'Ver reposit\u00f3rio' : 'Ver Projeto'}
                </span>
              )}
            </div>
            </>
          )
          const cardClassName = `relative block w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-inherit no-underline ${project.link ? 'transition-all duration-300 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.35)]' : ''}`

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
              {project.installation && (
                <div className="px-4 pb-5 sm:px-5">
                  <div className="flex flex-wrap gap-3 text-sm font-bold">
                    <a href="/downloads/Poe-na-Lista-0.1.0.apk" download className="rounded-lg bg-amber-300 px-4 py-2 text-slate-950 hover:bg-amber-200">
                      Android · Baixar APK
                    </a>
                    <button
                      type="button"
                      aria-expanded={showIos}
                      aria-controls="lista-ios"
                      onClick={() => setShowIos(!showIos)}
                      className="cursor-pointer rounded-lg bg-amber-300 px-4 py-2 text-slate-950 hover:bg-amber-200"
                    >
                      iOS · Instalação e uso
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-gray-300">Versão de teste 0.1.0 · Android 8 ou superior. No iPhone, use a versão web pelo Safari.</p>
                  <div id="lista-ios" hidden={!showIos} className="mt-4 text-sm text-gray-300">
                    <p>No Safari, adicione o app web à Tela de Início.</p>
                    <ol className="mt-2 list-decimal space-y-1 pl-5">
                      <li><a className="underline text-amber-300" href="/poe-na-lista/">Abrir o Põe na Lista no Safari</a></li>
                      <li>Toque em Compartilhar ou abra o menu da página e escolha Compartilhar.</li>
                      <li>Escolha Adicionar à Tela de Início. Se necessário, procure em Editar Ações.</li>
                      <li>Ative Abrir como App da Web, se aparecer, e toque em Adicionar.</li>
                    </ol>
                    <p className="mt-3">Na primeira vez, abra o app pelo ícone com internet. Entre na sua conta ou continue como visitante. Escolha a data e adicione os produtos com as quantidades.</p>
                    <p className="mt-2">Para compartilhar uma lista, entre na sua conta e escolha Criar grupo. Se recebeu um convite, toque em Entrar com código.</p>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
