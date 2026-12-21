# TiConto

O TiConto convida crianças a inventar histórias inspiradas nas culturas afro-brasileiras e indígenas, sozinhas, com amigos ou em família.

A versão atual é uma página estática em HTML e CSS. Ela apresenta a proposta e explica como criar uma aventura em três passos. A seleção de histórias, a geração de ilustrações, o compartilhamento e o login ainda não estão disponíveis.

## Como executar localmente

Abra [index.html](index.html) no navegador. O projeto dispensa instalação de pacotes e compilação. A fonte Schoolbell vem do Google Fonts e depende de conexão com a internet.

Para servir a página localmente com Python 3, execute na raiz do projeto

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Acesse [http://127.0.0.1:5500](http://127.0.0.1:5500). Para encerrar o servidor, pressione `Ctrl+C`.

## Navegação

| Seção | Como acessar | Conteúdo |
| --- | --- | --- |
| Início (`#inicio`) | Logotipo ou **Início** | Apresentação com vídeo de fundo e botão **Criar uma história!** |
| Como funciona (`#como-funciona`) | **Como funciona** ou **Criar uma história!** | Três cartões explicam como escolher, imaginar e contar a aventura. |
| Escolha da história (`#escolha-historia`) | Role a página até a última seção. | A pergunta “Com quem vamos criar a sua aventura?” aparece sobre uma ilustração. |

Os links **Sobre**, **Contato** e **Login** apontam para `sobre.html`, `contato.html` e `login.html`. Esses arquivos ainda não existem.

## Onde fazer alterações

Edite os textos e a estrutura em [index.html](index.html). O arquivo [style.css](style.css) importa a fonte e as cinco folhas de estilo na ordem abaixo.

| Arquivo | Responsabilidade | Imagem ou vídeo |
| --- | --- | --- |
| [css/base.css](css/base.css) | Cores, tipografia, estilos globais e redução de movimento | — |
| [css/cabecalho.css](css/cabecalho.css) | Logotipo e navegação | [logo-site.png](assets/logo-site.png) |
| [css/hero.css](css/hero.css) | Apresentação, botões e animação de entrada | [hero.mp4](assets/hero.mp4) |
| [css/como-funciona.css](css/como-funciona.css) | Formigueiro e cartões dos três passos | [1.png](assets/1.png) |
| [css/escolha-historia.css](css/escolha-historia.css) | Fundo, título e descrição da última seção | [hero-escolha-historia.png](assets/hero-escolha-historia.png) |

O HTML usa caminhos relativos à raiz do projeto, como `assets/logo-site.png`. Nos arquivos da pasta `css/`, use `../assets/` para acessar a mesma pasta de mídia.

## Como ajustar o layout

### Como funciona

A seção usa consultas de contêiner (`@container`). A disposição dos cartões depende da largura da seção. Cada `1cqw` equivale a 1% dessa largura.

| Largura da seção | Disposição dos cartões |
| --- | --- |
| Abaixo de `48rem` | Uma coluna, com os cartões empilhados. |
| De `48rem` até antes de `68rem` | Três colunas abaixo da descrição. |
| A partir de `68rem` | Três cartões sobre as câmaras do formigueiro. |

- **Altura do fundo.** A variável `--altura-extra` acrescenta de 48 a 128 px à altura calculada da ilustração. Abaixo de `68rem`, ela também controla o espaço abaixo dos cartões.
- **Posição dos cartões.** O `translateY` de `.passos` sobe o grupo de 8 a 20 px sem deslocar a imagem. Em telas largas, `top: 70.7%` define a posição de referência antes desse ajuste.

### Escolha da história

A seção usa a proporção `2 / 1`. O fundo ocupa 100% da largura e da altura. Isso mantém a imagem inteira, mas pode alterar suas proporções.

A variável `--recuo-fundo` controla a sobreposição com a seção anterior, entre 15 e 40 px. A margem negativa sobe o fundo e o preenchimento superior compensa o deslocamento do texto.

## Verificação manual

1. Confira o logotipo, o vídeo sem som e as duas ilustrações. Use **Criar uma história!** para ir até os cartões.
2. Com a fonte raiz em 16 px, compare larguras de 767, 768, 1087 e 1088 px para verificar as mudanças de layout.
3. Em 320 e 390 px, confira a leitura dos cartões e do título da última seção. Em telas largas, verifique o alinhamento dos cartões com as câmaras do formigueiro.
4. Use `Tab` e `Enter` para testar o foco e os links internos. Ative a redução de movimento no sistema e confirme que o vídeo fica oculto.
