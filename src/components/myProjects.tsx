import Image from 'next/image';
import eloDark from '@/assets/elo-gestor-escuro.jpg';
import eloLight from '@/assets/elo-gestor-claro.jpg';
import eloPurple from '@/assets/elo-gestor-roxo.jpg';
import driverForza from '@/assets/driverforza.jpg';
import imcCalculator from '@/assets/calculadora-imc.jpg';
import artemisHome from '@/assets/artemis-inicio.jpg';
import artemisMidnight from '@/assets/artemis-meia-noite.jpg';
import { FeliviumConsole } from './FeliviumConsole';

const ELO_STORES = [
  { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.elo.manager' },
  { label: 'App Store', url: 'https://apps.apple.com/br/app/elo-gestor/id6761785683' },
];

const WEB_PROJECTS = [
  {
    title: 'Drive Forza',
    description:
      'Gerencia campeonatos de corrida entre amigos: pilotos, chegadas e classificação, com um teste de largada. Feito com HTML, CSS e JavaScript.',
    image: driverForza,
    alt: 'Página inicial do Drive Forza',
    url: 'https://site-versao-um.vercel.app/',
    linkLabel: 'Abrir o Drive Forza',
  },
  {
    title: 'Calculadora de IMC',
    description:
      'Você arrasta a fita métrica e a página inteira muda de cor com o resultado. Feita com React, TypeScript e Vite.',
    image: imcCalculator,
    alt: 'Tela da Calculadora de IMC',
    url: 'https://app-calc-imc.vercel.app/',
    linkLabel: 'Abrir a calculadora',
  },
];

const ELO_SCREENS = [
  { image: eloLight, alt: 'Elo Gestor no tema claro', position: 'phone-left' },
  { image: eloPurple, alt: 'Elo Gestor no tema roxo', position: 'phone-right' },
  { image: eloDark, alt: 'Painel do Elo Gestor no tema escuro, com a cobrança de cada setor', position: 'phone-front' },
];

export const MyProjects = () => {
  return (
    <section id="projetos" className="scroll-mt-4">
      <div className="container-page pb-6 pt-14 lg:pb-10 lg:pt-[88px]">
        <h2 className="display widen text-[clamp(32px,4vw,48px)]">Projetos</h2>
      </div>

      {/* Cena fixa: a rolagem levanta o celular e abre os outros dois em leque */}
      <div className="scene">
        <div className="scene-stage bg-orange text-black">
          <div className="container-page flex h-full flex-col gap-9 pt-11 lg:grid lg:grid-cols-2 lg:gap-6 lg:pt-0">
            <div className="lg:self-center">
              <h3 className="display widen whitespace-nowrap text-[clamp(44px,7vw,92px)] !font-extrabold ![font-stretch:125%]">
                <span className="lg:block">Elo</span> <span className="lg:block">Gestor</span>
              </h3>
              <p className="mb-3.5 mt-5 max-w-[29em] lg:text-[19px]">
                Aplicativo de gestão comunitária: controla cobranças por setor, emite recibos e imprime em mini
                impressoras térmicas por Bluetooth.
              </p>
              <p className="mb-6 text-base font-semibold lg:mb-8">Feito com Flutter, Dart e Firebase</p>
              <div className="grid grid-cols-2 gap-3 sm:flex">
                {ELO_STORES.map((store) => (
                  <a
                    key={store.label}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="btn justify-center bg-black text-white hover:bg-neutral-800 focus-visible:outline-black"
                  >
                    {store.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="phones">
              {ELO_SCREENS.map((screen) => (
                <Image
                  key={screen.position}
                  src={screen.image}
                  alt={screen.alt}
                  sizes="300px"
                  className={`phone ${screen.position}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-5 pt-5 lg:grid-cols-[5fr_7fr] lg:gap-6 lg:pt-6">
        <article className="os-card">
          <h3 className="display text-[clamp(32px,3.6vw,46px)]">Ártemis OS</h3>
          <p className="mb-2.5 mt-3 max-w-[30em] text-muted">
            Organizador pessoal para iPhone e Mac. Junta tarefas, finanças, treinos e alimentação, com tudo sincronizado
            na nuvem.
          </p>
          <p className="text-base font-semibold">Em teste no TestFlight, com Flutter, Dart e Firebase</p>
          <div className="duo">
            <Image src={artemisMidnight} alt="Ártemis OS no tema Meia-noite, com saldo, treino e nutrição" sizes="230px" />
            <Image src={artemisHome} alt="Tela inicial do Ártemis OS no tema claro, com a semana e as tarefas" sizes="230px" />
          </div>
        </article>

        <article className="os-card">
          <h3 className="display text-[clamp(32px,3.6vw,46px)]">Felivium OS</h3>
          <p className="mb-2.5 mt-3 max-w-[36em] text-muted">
            Sistema para consoles portáteis Linux, todo navegado pelo controle: biblioteca de jogos, música e menu de
            pausa próprio. O primeiro aparelho é o R36H Pro Max.
          </p>
          <p className="text-base font-semibold">Em fase beta, com Rust e SDL2</p>
          <a
            href="https://github.com/felipeFransa/felivium-os"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block self-start py-1 font-semibold text-orange-ink underline decoration-2 underline-offset-[5px]"
          >
            Ver o código do Felivium
          </a>
          <FeliviumConsole />
        </article>
      </div>

      <div className="container-page grid gap-11 pb-[68px] pt-[52px] md:grid-cols-2 md:gap-10 lg:pb-[104px] lg:pt-[72px]">
        {WEB_PROJECTS.map((project) => (
          <article key={project.title} data-cursor="Abrir" data-tilt className="tilt-host group relative">
            <div className="unveil">
              <div className="tilt aspect-[16/10] overflow-hidden rounded-xl bg-surface ring-1 ring-line">
                <Image
                  src={project.image}
                  alt={project.alt}
                  sizes="(max-width: 767px) 100vw, 580px"
                  className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-fluid group-hover:scale-[1.05]"
                />
              </div>
            </div>
            <h3 className="display mb-2 mt-6 text-[27px]">{project.title}</h3>
            <p className="max-w-[32em] text-muted">{project.description}</p>
            {/* O ::after estende o clique para o projeto inteiro */}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-block py-1 font-semibold text-orange-ink underline decoration-2 underline-offset-[5px] transition-[text-underline-offset] duration-300 ease-fluid after:absolute after:inset-0 group-hover:underline-offset-[9px]"
            >
              {project.linkLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
