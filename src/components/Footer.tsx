import { ElasticName } from './ElasticName';

const EMAIL = 'antoniofelipesilva@live.com';

const SOCIALS = [
  { name: 'LinkedIn', handle: 'felipe-fransa', url: 'https://www.linkedin.com/in/felipe-fransa/' },
  { name: 'GitHub', handle: '@felipeFransa', url: 'https://github.com/felipeFransa' },
  { name: 'Instagram', handle: '@felipefransa_', url: 'https://instagram.com/felipefransa_' },
];

export const Footer = () => {
  return (
    <footer id="contato" className="overflow-x-clip">
      <div className="container-page grid gap-11 py-[68px] lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14 lg:py-[104px]">
        <div>
          <p className="mb-4 flex items-center gap-2.5 font-semibold text-teal">
            <span className="h-[11px] w-[11px] rounded-full bg-current" />
            Aberto a novos desafios
          </p>
          <h2 className="display widen text-[clamp(32px,4vw,48px)]">Vamos construir algo juntos?</h2>
          <a
            href={`mailto:${EMAIL}`}
            data-cursor="Escrever"
            className="mt-5 inline-block py-1 text-[clamp(19px,2.6vw,32px)] font-bold text-orange-ink underline decoration-[3px] underline-offset-8 transition-[text-underline-offset] duration-300 ease-fluid [font-stretch:108%] [overflow-wrap:anywhere] hover:underline-offset-[12px]"
          >
            {EMAIL}
          </a>
        </div>
        <ul>
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-between border-t border-line py-[15px] font-semibold transition-[padding,color] duration-500 ease-fluid hover:pl-3 hover:text-orange-ink"
              >
                {social.name}
                <span className="font-normal text-muted">{social.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ElasticName />
      <p className="container-page pb-10 pt-6 text-[15px] text-muted">© {new Date().getFullYear()} Felipe França</p>
    </footer>
  );
};
