# TiConto

O TiConto convida crianças a explorar culturas afro-brasileiras e indígenas e a inventar histórias sozinhas, com amigos ou em família.

A página inicial apresenta três passos — **Escolha uma história**, **Crie** e **Compartilhe**. O botão **Criar uma história!** leva a essa explicação. A página é estática, feita em HTML e CSS. Ainda não há editor de histórias, autenticação ou serviço de compartilhamento.

## Como executar localmente

Na pasta que contém o `index.html`, inicie um servidor local com Python 3. O primeiro cartão usa o caminho absoluto `/icon-pensar.png`, por isso é importante servir essa pasta como raiz do site.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:5500](http://127.0.0.1:5500). Para encerrar o servidor, pressione `Ctrl+C` no terminal.

A página dispensa instalação de pacotes e etapa de compilação. A fonte Schoolbell é carregada pelo Google Fonts e depende de conexão com a internet. Sem ela, o navegador usa a fonte cursiva padrão.

## Navegação

| Ação | Destino |
| --- | --- |
| Selecionar **Início** ou o logotipo | Volta à apresentação (`#inicio`). |
| Selecionar **Como funciona** ou **Criar uma história!** | Exibe os três passos (`#como-funciona`). |
| Selecionar **Sobre**, **Contato** ou **Login** | Aponta para `sobre.html`, `contato.html` ou `login.html`. Esses arquivos ainda não existem. |

## Onde fazer alterações

- **`index.html`** contém os textos, os links do cabeçalho, a apresentação e os cartões da seção “Como funciona”.
- **`style.css`** define a paleta em `:root`, a tipografia, o layout, as animações e os estados de foco.
- **`assets/logo-nova.png`** é o logotipo exibido no centro do cabeçalho.
- **`assets/hero.mp4`** é o vídeo de fundo da apresentação. O HTML solicita reprodução automática, sem som e em repetição contínua.
- **`assets/hero-baixo.png`** é a imagem de fundo da seção “Como funciona”.
- **`icon-pensar.png`** fica na raiz do projeto e ilustra o primeiro cartão.

## Como ajustar o layout

### Transição entre as seções

A imagem de fundo de “Como funciona” dá continuidade ao vídeo da apresentação. Ao trocar um desses arquivos, confira o alinhamento das bordas em telas largas e estreitas.

Em `style.css`, a regra `main` reúne as variáveis que controlam essa transição. Use `--extensao` para ajustar a altura adicional da apresentação, `--sobreposicao` para regular quanto a seção seguinte sobe e `--inicio-fundo` para deslocar a imagem verticalmente. A margem superior de `.como-funciona` é calculada em `--margem-secao`.

### Cartões dos passos

- Em `.passos`, ajuste o espaço entre os cartões com `gap`. A grade tem três colunas e passa para uma em telas de até 680 px.
- Em `.passo`, ajuste o espaçamento interno, a borda e a sombra. A regra `.passo:hover` controla o movimento ao passar o mouse.
- As classes `.passo--amarelo`, `.passo--verde` e `.passo--vermelho` definem os fundos dos cartões. Apesar do nome, `.passo--amarelo` usa vermelho (`#E63946`).
- Em `.icon-pensar`, ajuste a largura máxima e a posição do ícone do primeiro cartão.

## Verificação manual

1. Abra a página e confira se o logotipo aparece e se o vídeo se repete sem som. Role até “Como funciona” e confira a continuidade do fundo e o ícone do primeiro cartão.
2. Redimensione a janela acima e abaixo de 900 px e 680 px. Confira se o menu, os botões e os cartões continuam legíveis sem rolagem horizontal.
3. Use `Tab` para percorrer os links e verificar o foco visível. Pressione `Enter` para testar os destinos internos da tabela.
4. Ative a preferência de redução de movimento no sistema e confira se as animações e transições do CSS ficam reduzidas. Com `prefers-reduced-motion: reduce`, o CSS também oculta o vídeo de fundo.
