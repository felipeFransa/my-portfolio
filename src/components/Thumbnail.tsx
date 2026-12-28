import type { CSSProperties } from 'react';
import Image from 'next/image';
import avatarImg from '@/assets/felipe-profile.jpg';
import { FluidCanvas } from './FluidCanvas';

const HEADLINE = 'Crio aplicativos e sites, do primeiro código à loja.';

const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;

export const Thumbnail = () => {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-page">
      <FluidCanvas />

      <div className="container-page relative flex flex-col gap-7 pb-6 pt-[84px] lg:min-h-[min(100svh,820px)] lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-12 lg:pb-16 lg:pt-28">
        <div className="hero-photo w-[128px] shrink-0 lg:mr-16 lg:w-[280px]">
          <div data-tilt className="tilt aspect-[4/5] overflow-hidden rounded-2xl lg:rounded-3xl">
            <Image
              src={avatarImg}
              alt="Foto de Felipe França"
              fill
              priority
              sizes="(max-width: 1023px) 128px, 280px"
              className="object-cover object-[52%_40%]"
            />
          </div>
        </div>

        <div className="lg:max-w-[600px]">
          <h1 className="display text-[clamp(34px,10.2vw,58px)] max-lg:![font-stretch:104%] lg:text-[clamp(38px,5vw,66px)]">
            {HEADLINE.split(' ').map((word, i) => (
              <span key={i}>
                <span className="word">
                  <span style={cssVars({ '--i': i })}>{word}</span>
                </span>{' '}
              </span>
            ))}
          </h1>
          <p
            className="hero-rise my-5 max-w-[31em] text-muted lg:mb-9 lg:text-[19px]"
            style={cssVars({ '--delay': '0.65s' })}
          >
            Sou Felipe França, estudante de Engenharia de Software com conclusão prevista em junho de 2027. Trabalho com
            Flutter, React e Firebase, e integro agentes de IA aos projetos.
          </p>
          <div className="hero-rise grid grid-cols-2 gap-3 sm:flex" style={cssVars({ '--delay': '0.8s' })}>
            <a href="#projetos" data-magnetic className="btn justify-center bg-orange text-black hover:bg-amber">
              Ver projetos
            </a>
            <a
              href="https://github.com/felipeFransa"
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="btn justify-center bg-page ring-2 ring-inset ring-ink hover:bg-ink hover:text-page"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
