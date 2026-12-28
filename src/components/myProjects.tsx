import Image from 'next/image';
import eloDark from '@/assets/elo-gestor-escuro.jpg';
import eloLight from '@/assets/elo-gestor-claro.jpg';
import eloPurple from '@/assets/elo-gestor-roxo.jpg';
import driverForza from '@/assets/driverforza.jpg';
import imcCalculator from '@/assets/calculadora-imc.jpg';

const ELO_STORES = [
  { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=br.com.elo.manager' },
  { label: 'App Store', url: 'https://apps.apple.com/br/app/elo-gestor/id6761785683' },
];

const WEB_PROJECTS = [
  {
    title: 'DriverForza',
    description:
      'Catálogo e simulação interativa para quem gosta de carros e automobilismo. Feito com React e CSS Modules.',
    image: driverForza,
    alt: 'Página inicial do DriverForza',
    url: 'https://site-versao-um.vercel.app/',
    linkLabel: 'Abrir o DriverForza',
  },
  {
    title: 'Calculadora de IMC',
    description:
      'Calcula o índice de massa corporal e mostra a classificação na hora. Feita com React, TypeScript e Tailwind CSS.',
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
      <div className="container-page pb-7 pt-16 lg:pb-10 lg:pt-[88px]">
        <h2 className="display widen text-[clamp(32px,4vw,48px)]">Projetos</h2>
      </div>

      {/* Cena fixa: a rolagem levanta o celular e abre os outros dois em leque */}
      <div className="scene">
        <div className="scene-stage bg-orange text-black">
          <div className="container-page flex h-full flex-col gap-8 pt-12 lg:grid lg:grid-cols-2 lg:gap-6 lg:pt-0">
            <div className="lg:self-center">
              <h3 className="display widen whitespace-nowrap text-[clamp(44px,7vw,92px)] !font-extrabold ![font-stretch:125%]">
                <span className="lg:block">Elo</span> <span className="lg:block">Gestor</span>
              </h3>
              <p className="mb-3.5 mt-5 max-w-[29em] lg:text-[19px]">
                Aplicativo de gestão comunitária: controla cobranças por setor, emite recibos e imprime em mini
                impressoras térmicas por Bluetooth.
              </p>
              <p className="mb-8 text-base font-semibold">Feito com Flutter, Dart e Firebase</p>
              <div className="flex flex-wrap gap-3">
                {ELO_STORES.map((store) => (
                  <a
                    key={store.label}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    className="btn bg-black text-white hover:bg-neutral-800 focus-visible:outline-black"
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
              className="mt-3.5 inline-block font-semibold text-orange-ink underline decoration-2 underline-offset-[5px] transition-[text-underline-offset] duration-300 ease-fluid after:absolute after:inset-0 group-hover:underline-offset-[9px]"
            >
              {project.linkLabel}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};
