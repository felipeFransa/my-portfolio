# Design do portfolio

## Cores
Definidas em `src/app/globals.css` e expostas como classes em `tailwind.config.js`.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `page` | `#FFFFFF` | `#000000` | fundo |
| `surface` | `#F5F5F5` | `#141414` | seção de competências |
| `ink` / `muted` | `#000000` / `#525252` | `#FFFFFF` / `#A3A3A3` | textos |
| `line` | `#DEDEDE` | `#2A2A2A` | divisórias |
| `orange` | `#FF7A00` | `#FF7A00` | botões e bloco do Elo Gestor |
| `orange-ink` | `#B84A00` | `#FF7A00` | laranja em textos |
| `amber` | `#FFB347` | `#FFB347` | hover dos botões |
| `teal` | `#0F766E` | `#2EC4B6` | disponibilidade |

Sobre laranja, o texto é sempre preto: branco não tem contraste suficiente.

## Tipografia
Archivo variável. Títulos na largura expandida (classe `display`), textos na largura normal.

## Animações
- **Fluido da abertura** (`FluidCanvas`): shader WebGL que reage ao cursor. Roda na metade da resolução e só enquanto está na tela. A máscara mantém livre a área do texto.
- **Elo Gestor** (`.scene`): a seção fica fixa e a rolagem levanta o celular e abre o leque. CSS puro (`view-timeline`); em telas com menos de 700px de altura ou sem suporte, aparece no estado final.
- **Mouse** (`PointerEffects`): `data-magnetic`, `data-tilt` e `data-cursor="texto"`. A rolagem com inércia é da biblioteca Lenis.
- **Nome do rodapé** (`ElasticName`): largura e peso da fonte variável mudam perto do cursor; no celular, uma onda percorre o nome.
- **Tema:** o novo tema se abre em círculo a partir do botão (View Transitions).
- `prefers-reduced-motion` desliga tudo, inclusive o Lenis, e o fluido vira uma imagem parada.
