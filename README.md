# TiConto

O TiConto convida crianças a inventar histórias sozinhas ou em dupla. A página inicial apresenta a proposta nos cartões **Imagine**, **Crie** e **Compartilhe**.

O projeto é uma página estática em HTML e CSS. Ainda não há editor de histórias, autenticação ou serviço de compartilhamento.

## Como abrir a página

Abra o arquivo `index.html` no navegador. Para testar por HTTP, use o Python 3 na pasta que contém o arquivo.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:5500](http://127.0.0.1:5500). Para encerrar o servidor, pressione `Ctrl+C` no terminal.

A página dispensa instalação de pacotes e etapa de compilação. A fonte Schoolbell é carregada pelo Google Fonts e depende de conexão com a internet. Sem ela, o navegador usa a fonte cursiva padrão.

## Navegação

| Ação | Destino |
| --- | --- |
| Selecionar **Início** ou o logotipo | Volta à apresentação (`#inicio`). |
| Selecionar **Como funciona**, **Criar minha aventura!** ou **Quero descobrir** | Exibe os três passos (`#como-funciona`). |
| Selecionar **Sobre**, **Contato** ou **Login** | Aponta para `sobre.html`, `contato.html` ou `login.html`. Esses arquivos ainda não existem. |

## Onde fazer alterações

- **`index.html`** contém os textos, os links do cabeçalho, a apresentação e os cartões da seção “Como funciona”.
- **`style.css`** define a paleta em `:root`, a tipografia, o layout, as animações e os estados de foco.
- **`assets/logo-nova.png`** é o logotipo exibido no centro do cabeçalho.
- **`assets/hero.mp4`** é o vídeo de fundo da apresentação. O HTML solicita reprodução automática, sem som e em repetição contínua.

## Como ajustar a apresentação

A seção `.hero` ocupa pelo menos a altura da tela (`100svh`), com mínimo de 620 px. O vídeo preenche toda essa área com `object-fit: fill`, o que pode alterar as proporções da imagem em telas estreitas.

A apresentação e a seção “Como funciona” usam a mesma cor de fundo, definida por `--verde` em `:root`. O vídeo termina sem fade. Ao trocar o arquivo, confira se as cores na borda inferior combinam com o fundo da seção seguinte durante todo o vídeo.

Para ajustar o espaço acima e abaixo dos cartões e do título, edite o `padding` de `.como-funciona` em `style.css`. A altura da seção acompanha o conteúdo.

## Verificação manual

1. Abra a página e confira se o logotipo aparece e se o vídeo se repete sem som. Role até “Como funciona” e observe a passagem entre as seções.
2. Redimensione a janela acima e abaixo de 900 px e 680 px. Confira se o menu, os botões e os cartões continuam legíveis sem rolagem horizontal.
3. Use `Tab` para percorrer os links e verificar o foco visível. Pressione `Enter` para testar os destinos internos da tabela.
4. Ative a preferência de redução de movimento no sistema e confira se as animações e transições do CSS ficam reduzidas. Com `prefers-reduced-motion: reduce`, o CSS também oculta o vídeo de fundo.
