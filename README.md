# TiConto

> Site institucional estático do TiConto, desenvolvido com HTML e CSS puros.

## Visão geral

O projeto contém a página inicial do TiConto e sua estrutura visual base. O cabeçalho foi organizado em três blocos independentes — navegação esquerda, logo central e navegação direita — usando CSS Grid para preservar o alinhamento mesmo quando os conteúdos laterais possuem larguras diferentes.

Atualmente, o projeto não possui backend, JavaScript, gerenciador de dependências ou etapa de build.

## Tecnologias

- HTML5 semântico
- CSS3
- CSS Grid e Flexbox
- Google Fonts: Inter, Poppins, Roboto e Sora
- Git para versionamento

## Estrutura do projeto

```text
TiConto/
├── assets/
│   ├── logo-do-site.png
│   └── uvens-animado.gif
├── index.html
├── style.css
└── README.md
```

### Responsabilidade dos arquivos

- `index.html`: documento principal, navegação e conteúdo estrutural da página inicial.
- `style.css`: reset visual, tipografia, cores, layout do cabeçalho e estados de interação.
- `assets/`: imagens utilizadas ou reservadas para a interface.
- `README.md`: documentação técnica e orientações de manutenção.

## Como executar localmente

Como o projeto é estático, basta servi-lo por um servidor HTTP local. Na raiz do projeto, execute:

```powershell
py -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

Também é possível abrir o `index.html` diretamente no navegador, mas um servidor local é preferível para reproduzir o comportamento de um ambiente web e evitar problemas com caminhos relativos ou políticas do navegador.

## Organização do cabeçalho

O `<header>` possui três filhos diretos:

```html
<header class="cabecalho">
  <nav class="cabecalho-esquerda">...</nav>
  <a class="logo cabecalho-centro">...</a>
  <nav class="cabecalho-direita">...</nav>
</header>
```

O posicionamento é controlado por:

```css
grid-template-columns: 1fr auto 1fr;
```

Essa configuração mantém a logo no centro do cabeçalho, enquanto os grupos de navegação ficam nas extremidades. Para alterar o layout, ajuste as propriedades de `.cabecalho`, `.cabecalho-esquerda`, `.cabecalho-centro` e `.cabecalho-direita` em `style.css`.

## Navegação atual

A página inicial aponta para as seguintes páginas:

- `index.html`
- `sobre.html`
- `contato.html`
- `login.html`

No estado atual, apenas `index.html` está presente no diretório. As demais páginas devem ser criadas antes de serem consideradas entregas concluídas; caso contrário, os links correspondentes resultarão em erro 404.

## Convenções de manutenção

- Preserve a separação entre estrutura (`index.html`), apresentação (`style.css`) e mídia (`assets/`).
- Mantenha o `alt` das imagens descritivo e atualize-o quando a finalidade da imagem mudar.
- Prefira classes específicas do componente, como `cabecalho-esquerda`, em vez de seletores genéricos.
- Valide a página em viewport desktop e mobile após alterações no cabeçalho.
- Evite adicionar dependências ou JavaScript enquanto a necessidade não estiver definida.
- Mantenha os arquivos salvos em UTF-8 para preservar acentos em português.

## Versionamento

O projeto está associado ao repositório remoto:

```text
https://github.com/marcelolukas/TiConto.git
```

O remoto local é chamado `origin`. Fluxo básico para registrar e publicar alterações:

```powershell
git status
git add .
git commit -m "tipo: descreve a alteração"
git push -u origin main
```

Use mensagens de commit objetivas e prefira verbos no imperativo. Exemplos:

```text
feat: adiciona página sobre
fix: corrige alinhamento do cabeçalho
docs: atualiza documentação
```

## Próximos passos sugeridos

1. Criar as páginas `sobre.html`, `contato.html` e `login.html`.
2. Garantir o comportamento responsivo do cabeçalho em telas estreitas.
3. Adicionar validação de HTML e uma rotina simples de verificação visual.
4. Definir identidade visual, licença e estratégia de publicação.
