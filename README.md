# TiConto

> Landing page institucional do TiConto, desenvolvida com HTML e CSS puros.

## Visão geral

A página inicial apresenta o TiConto como um universo infantil de criação de histórias. O redesign combina fundo em degradê azul-claro e creme, navegação arredondada, tipografia Schoolbell, CTA com efeito Bounce & Lift, elementos decorativos e uma cena ilustrada de crianças criando uma aventura.

O projeto é estático e não possui backend, JavaScript, gerenciador de dependências ou etapa de build.

## Tecnologias

- HTML5 semântico
- CSS3
- CSS Grid e Flexbox
- SVG inline para a composição de personagens e livro
- Google Fonts: `Schoolbell, cursive`
- Animações CSS com suporte a `prefers-reduced-motion`
- Git para versionamento

## Estrutura do projeto

```text
TiConto/
├── assets/
│   ├── logo-do-site.png
│   └── nuvens-animado.gif
├── index.html
├── style.css
└── README.md
```

### Responsabilidade dos arquivos

- `index.html`: estrutura semântica da página, navegação, conteúdo do hero, ilustração SVG inline e seção “Como funciona”.
- `style.css`: reset visual, identidade de cores, tipografia, layout responsivo, animações e estados de interação.
- `assets/`: logo e nuvens animadas reaproveitadas na interface.
- `README.md`: documentação técnica e orientações de manutenção.

## Identidade visual

A interface utiliza a paleta principal do TiConto:

- Vermelho: `#E63946`
- Verde: `#2EAD68`
- Amarelo: `#FFD166`
- Creme: `#F7E8CE`
- Verde-escuro: `#28332C`

A fonte principal do site é `Schoolbell, cursive`, aplicada à navegação, títulos, textos, botões e cards.

## Como executar localmente

Como o projeto é estático, basta servi-lo por um servidor HTTP local. Na raiz do projeto, execute:

```powershell
python -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

Também é possível abrir o `index.html` diretamente no navegador, mas um servidor local é preferível para reproduzir o comportamento de um ambiente web e evitar problemas com caminhos relativos.

## Navegação atual

A página inicial contém os seguintes destinos:

- `#inicio`: retorna ao hero.
- `sobre.html`: página Sobre, ainda não criada no projeto.
- `#como-funciona`: seção com os três passos da criação de uma aventura.
- `contato.html`: página Contato, ainda não criada no projeto.
- `login.html`: página Login, ainda não criada no projeto.

Os links para Sobre, Contato e Login foram mantidos como parte da estrutura prevista do site e passam a funcionar quando os respectivos arquivos forem adicionados.

## Responsividade e acessibilidade

- O cabeçalho se reorganiza em telas menores sem criar rolagem horizontal.
- O hero e a ilustração são redimensionados para desktop, tablet e smartphone.
- A ilustração possui título e descrição acessíveis via SVG.
- As imagens decorativas possuem `alt` vazio e `aria-hidden`.
- A preferência `prefers-reduced-motion: reduce` reduz as animações e transições.
- Estados de foco visível foram definidos para links e botões de ação.

## Convenções de manutenção

- Preserve a separação entre estrutura (`index.html`), apresentação (`style.css`) e mídia (`assets/`).
- Mantenha os arquivos salvos em UTF-8 para preservar acentos em português.
- Reutilize os tokens de cor definidos em `:root` antes de adicionar novas cores.
- Prefira classes específicas de componente em vez de seletores genéricos.
- Valide a página em viewport desktop e mobile após alterações no hero ou no cabeçalho.
- Mantenha a ilustração inline caso ela continue sendo parte estrutural do hero; adicione novos arquivos apenas quando um asset externo for realmente necessário.

## Versionamento

O projeto está associado ao repositório remoto:

```text
https://github.com/marcelolukas/TiConto.git
```

Fluxo básico para registrar e publicar alterações:

```powershell
git status
git add .
git commit -m "tipo: descreve a alteração"
git push -u origin main
```

Prefira mensagens de commit objetivas e no imperativo. Exemplos:

```text
feat: adiciona seção como funciona
fix: corrige responsividade do hero
docs: atualiza documentação
```

## Próximos passos sugeridos

1. Criar as páginas `sobre.html`, `contato.html` e `login.html`.
2. Conectar o CTA a um fluxo real de criação de aventuras.
3. Adicionar validação automatizada de HTML e uma rotina simples de verificação visual.
4. Definir licença e estratégia de publicação.
