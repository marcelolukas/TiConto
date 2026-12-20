# TiConto

O TiConto convida crianças a explorar culturas afro-brasileiras e indígenas e a inventar histórias sozinhas, com amigos ou em família.

A página inicial apresenta três passos — **Escolha uma história!**, **Solte a imaginação!** e **Conte sua aventura!**. O botão **Criar uma história!** leva a essa explicação. A página é estática, feita em HTML e CSS. Ainda não há editor de histórias, autenticação ou serviço de compartilhamento.

## Como executar localmente

Abra o `index.html` diretamente no navegador ou inicie um servidor local com Python 3 na raiz do projeto.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:5500](http://127.0.0.1:5500). Para encerrar o servidor, pressione `Ctrl+C` no terminal.

A página dispensa instalação de pacotes e etapa de compilação. A fonte Schoolbell é carregada pelo Google Fonts e depende de conexão com a internet. Para conferir o layout responsivo, use um navegador com suporte a consultas de contêiner (`@container`) e unidades `cqw`.

## Navegação

| Ação | Destino |
| --- | --- |
| Selecionar **Início** ou o logotipo | Volta à apresentação (`#inicio`). |
| Selecionar **Como funciona** ou **Criar uma história!** | Exibe os três passos (`#como-funciona`). |
| Selecionar **Sobre**, **Contato** ou **Login** | Aponta para `sobre.html`, `contato.html` ou `login.html`. Esses arquivos ainda não existem. |

## Onde fazer alterações

- **`index.html`** contém os textos, os links do cabeçalho, a apresentação e os cartões da seção “Como funciona”.
- **`style.css`** define a paleta em `:root`, a tipografia, o layout, as animações e os estados de foco.
- **`assets/logo-site.png`** é o logotipo exibido no centro do cabeçalho.
- **`assets/hero.mp4`** é o vídeo de fundo da apresentação. O HTML solicita reprodução automática, sem som e em repetição contínua.
- **`assets/1.png`** é a imagem do formigueiro usada em “Como funciona”. Ela mede 1947 × 808 px.

## Como funciona o layout do formigueiro

O fundo fica em `.como-funciona::before`. A regra `aspect-ratio: 1947 / 808` reserva o espaço da imagem e `background-size: contain` mantém a ilustração inteira. A margem superior negativa de `.como-funciona` sobrepõe a borda transparente à grama do vídeo.

A seção usa a própria largura como referência. Cada `1cqw` equivale a 1% dessa largura. Com a fonte raiz de 16 px, os limites de `48rem` e `64rem` correspondem a 768 e 1024 px.

| Largura da seção | Disposição dos passos |
| --- | --- |
| Abaixo de `48rem` | Os números permanecem nas câmaras. A descrição e os três cartões de texto ficam abaixo da imagem. |
| De `48rem` até antes de `64rem` | Cada câmara recebe um cartão completo, com números e espaçamentos menores. |
| A partir de `64rem` | Os cartões ocupam as três câmaras. A tipografia dos títulos e das descrições acompanha a largura da seção. |

### Como manter os números alinhados

A partir de `48rem`, a grade `.passos` tem três colunas de 18% e intervalos de 6%. Isso posiciona os centros dos cartões em 26%, 50% e 74% da largura. A linha fica centralizada a 70,7% da altura da imagem. O alinhamento pelo topo em `.passo` mantém **01**, **02** e **03** na mesma altura mesmo quando um texto ocupa mais linhas.

Em telas menores, `.passo-icone` usa `--centro` para a posição horizontal e `top: 29.34cqw` para a vertical. Ao trocar a ilustração, confira tanto a grade quanto essas coordenadas.

**Limitação conhecida em celulares** — Os cartões de texto ficam lado a lado. Em testes no Chrome com larguras de 320 e 390 px, parte do terceiro cartão ficou fora da tela.

## Verificação manual

1. Abra a página e confira o logotipo e a reprodução do vídeo sem som. Selecione **Criar uma história!** e verifique se a borda do formigueiro encontra a grama sem deixar uma faixa vazia.
2. Compare as larguras de 767, 768, 1023 e 1024 px. Com o ponteiro fora dos cartões, confira se os três números ficam na mesma linha e se os túneis continuam visíveis.
3. Em 320 e 390 px, confira o limite direito do terceiro cartão. Em 1366 e 1920 px, verifique se os textos cabem nas câmaras e se a animação funciona ao passar o mouse.
4. Use `Tab` para percorrer os links e verificar o foco visível. Pressione `Enter` para testar os destinos internos da tabela de navegação.
5. Ative a preferência de redução de movimento no sistema. Com `prefers-reduced-motion: reduce`, o CSS oculta o vídeo e reduz a duração das animações e transições.
