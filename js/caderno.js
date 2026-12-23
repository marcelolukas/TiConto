// O modo estrito ajuda a detectar erros como atribuir um valor a uma variável não declarada.
"use strict";

// Para acompanhar um quadro, comece em verificarPosicao, siga até animar e depois desenharCena.
// O Canvas é uma superfície de pixels. Cada quadro precisa redesenhar os objetos que devem continuar visíveis.
const canvas = document.querySelector(".caderno-ilustracao");
// O contexto 2D fornece comandos de desenho. X cresce para a direita e Y cresce para baixo.
const contexto = canvas.getContext("2d");
// Carrega as crianças e a arara como uma única imagem, sem inserir outra tag no DOM.
const ilustracao = new Image();
// A propriedade matches informa se o usuário prefere menos movimento.
const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)");

// O tempo é medido em segundos. A velocidade 1 mantém o ritmo original.
// Multiplica o tempo de toda a cena. Com 0.5, um segundo da animação leva dois segundos reais.
const velocidade = 1;
// Instante em que a capa começa a girar, contado a partir da entrada em cena.
const inicioAbertura = 0.78;
// Após o início, o relógio do livro avança 1,2 segundo por segundo da cena.
// As páginas e a costura têm tempos próprios. Para mudar o ritmo de tudo junto, ajuste velocidade.
const velocidadeAbertura = 1.2;
// A ilustração usa o tempo geral, por isso não espera a abertura terminar se ela ficar mais lenta.
const inicioPersonagens = 2;
// Largura de referência da imagem, antes da escala e do ajuste à tela.
const larguraPersonagens = 205;
// Coordenada Y de destino. Um valor menor posiciona os personagens mais acima.
const alturaFinalPersonagens = 131;
// Metade da largura lógica de 840 unidades, usada para alinhar o livro e os personagens.
const centroX = 420;
// Posição vertical de repouso da lombada, antes da flutuação.
const alturaCaderno = 325;

// Curvas de movimento e formas básicas do Canvas.
// Restringe v ao intervalo de a até b. Sem limites explícitos, 0 é o começo e 1 é o fim.
const limitar = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// Interpola entre a e b. Por exemplo, interpolar(10, 30, 0.5) resulta em 20.
const interpolar = (a, b, t) => a + (b - a) * t;
// Elevar a distância restante ao cubo faz a entrada começar rápida e frear no fim.
const desacelerar = (t) => 1 - Math.pow(1 - limitar(t), 3);
// Esta curva começa e termina devagar, com maior velocidade no meio.
const suavizar = (t) => {
  // Mantém o progresso entre 0 e 1 mesmo antes ou depois do intervalo animado.
  t = limitar(t);
  return t * t * (3 - 2 * t);
};

// Simula uma mola que passa um pouco do destino e volta até parar.
function mola(t) {
  t = limitar(t);
  // O cosseno gera a oscilação, a exponencial reduz sua amplitude e o teste final fixa o destino.
  return t === 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(9 * t);
}

// Recebe pares [x, y] em ordem, uma cor de preenchimento e uma borda opcional.
function poligono(pontos, cor, contorno, espessura = 1) {
  // Começa um caminho vazio para não repetir os traços do desenho anterior.
  contexto.beginPath();
  // p é o ponto atual e i é seu índice. No índice zero, moveTo posiciona o lápis sem riscar.
  pontos.forEach((p, i) =>
    i ? contexto.lineTo(p[0], p[1]) : contexto.moveTo(p[0], p[1]),
  );
  // Liga o último ponto ao primeiro para fechar o polígono.
  contexto.closePath();
  // Uma cor vazia permite desenhar só a borda.
  if (cor) {
    contexto.fillStyle = cor;
    // Pinta o interior do caminho com o estilo escolhido acima.
    contexto.fill();
  }
  // Só traça o contorno quando foi fornecida uma cor para ele.
  if (contorno) {
    contexto.strokeStyle = contorno;
    // A espessura usa as mesmas unidades do desenho e acompanha a escala da cena.
    contexto.lineWidth = espessura;
    contexto.stroke();
  }
}

// Aqui o formato vem de uma função recebida em fn. Isso permite desenhar curvas além de segmentos retos.
function forma(cor, fn, contorno = "", espessura = 1) {
  contexto.beginPath();
  // Executa os comandos que definem o caminho antes de pintá-lo.
  fn();
  if (cor) {
    contexto.fillStyle = cor;
    contexto.fill();
  }
  // A borda vem depois do preenchimento para ficar visível sobre ele.
  if (contorno) {
    contexto.strokeStyle = contorno;
    contexto.lineWidth = espessura;
    contexto.stroke();
  }
}

// Traça o caminho definido por fn, sem preencher seu interior.
function linha(cor, espessura, fn) {
  contexto.beginPath();
  fn();
  contexto.strokeStyle = cor;
  contexto.lineWidth = espessura;
  // Arredonda as pontas de cada traço aberto.
  contexto.lineCap = "round";
  // Suaviza a união entre os pequenos segmentos das pautas.
  contexto.lineJoin = "round";
  contexto.stroke();
}

// x e y localizam o centro. rx e ry controlam os raios horizontal e vertical.
function elipse(x, y, rx, ry, cor) {
  contexto.beginPath();
  // Rotação zero e um arco de 0 até 2π radianos desenham a elipse completa.
  contexto.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  contexto.fillStyle = cor;
  contexto.fill();
}

// Cada folha gira em torno da lombada. A projeção transforma a distância
// até a lombada e a profundidade em coordenadas na tela.
// Medidas locais de uma folha. A origem fica na lombada, entre o topo negativo e a base positiva.
const larguraFolha = 168,
  topo = -83,
  base = 98;

// Cria uma função que converte pontos da folha em pontos do Canvas para um dado ângulo em radianos.
function criarProjecao(angulo, z = 0, curvatura = 0, largura = larguraFolha) {
  // O cosseno determina o lado e a largura aparente. O seno determina quanto a folha se levanta.
  const cosseno = Math.cos(angulo),
    seno = Math.sin(angulo);
  // A função retornada lembra os valores acima. u mede a distância da lombada e v segue a página de cima a baixo.
  return (u, v) => {
    // z é a altura da camada. A parcela u × seno levanta mais a ponta livre que a lombada.
    // O último seno vale zero nas extremidades e chega a 1 no meio, criando uma barriga no papel.
    const elevacao =
      z + u * seno + curvatura * Math.sin(Math.PI * limitar(u / largura));
    return [
      // A pequena parcela de v inclina a folha na horizontal.
      u * cosseno + 0.045 * v,
      // O sinal negativo faz os pontos altos subirem na tela. O fator 0.79 simula uma visão inclinada.
      0.79 * v - 0.79 * elevacao + 0.035 * u * cosseno,
    ];
  };
}
// Amostramos as duas bordas para acompanhar a curvatura do papel.

// projetar já contém o ângulo e a curvatura. superior e inferior delimitam a área a preencher.
function superficie(
  projetar,
  largura,
  superior,
  inferior,
  cor,
  contorno = "",
  espessura = 1,
) {
  const pontos = [];
  // Percorre a borda superior em 20 intervalos, da lombada até a ponta.
  for (let i = 0; i <= 20; i++)
    pontos.push(projetar((largura * i) / 20, superior));
  // Volta pela borda inferior em sentido contrário para fechar a folha sem cruzar o contorno.
  for (let i = 20; i >= 0; i--)
    pontos.push(projetar((largura * i) / 20, inferior));
  poligono(pontos, cor, contorno, espessura);
}

// Usa a mesma projeção do papel para que as pautas se curvem junto com ele.
function linhaProjetada(projetar, pontos, cor, espessura) {
  linha(cor, espessura, () =>
    // A desestruturação separa cada par em u e v antes da conversão.
    pontos.forEach(([u, v], i) => {
      const a = projetar(u, v);
      // Os três pontos espalham o par [x, y] como dois argumentos do comando de desenho.
      i ? contexto.lineTo(...a) : contexto.moveTo(...a);
    }),
  );
}

// Converte todos os vértices de uma região antes de preencher o polígono.
function formaProjetada(projetar, pontos, cor, contorno = "", espessura = 1) {
  poligono(
    // map devolve uma nova lista de coordenadas e preserva os pontos originais.
    pontos.map(([u, v]) => projetar(u, v)),
    cor,
    contorno,
    espessura,
  );
}

// Desenha a espessura da folha unindo duas superfícies de mesma curvatura.
function bordaFolha(angulo, z, curvatura, largura, cor) {
  const a = criarProjecao(angulo, z, curvatura, largura),
    // A segunda superfície fica 2,5 unidades abaixo da primeira.
    b = criarProjecao(angulo, z - 2.5, curvatura, largura);
  const pontos = [];
  // Percorre a face de cima na ida e a de baixo na volta para formar uma faixa estreita.
  for (let i = 0; i <= 14; i++) pontos.push(a((largura * i) / 14, base - 4));
  for (let i = 14; i >= 0; i--) pontos.push(b((largura * i) / 14, base - 4));
  poligono(pontos, cor);
  // Estes quatro cantos fecham a borda na ponta livre da folha.
  poligono(
    [
      a(largura, topo + 4),
      a(largura, base - 4),
      b(largura, base - 4),
      b(largura, topo + 4),
    ],
    cor,
  );
}

// frente indica qual face da capa está voltada para quem vê o caderno.
function desenharCapa(angulo, z, frente) {
  // A capa é rígida, por isso sua curvatura é zero. Ela passa 8 unidades da largura do papel.
  const projetar = criarProjecao(angulo, z, 0, larguraFolha + 8);
  // A distância de 5 unidades entre as faces dá à capa mais espessura que às folhas.
  const fundo = criarProjecao(angulo, z - 5, 0, larguraFolha + 8);

  // Os quatro vértices deixam margens acima e abaixo das folhas.
  formaProjetada(
    projetar,
    [
      [0, topo - 5],
      [larguraFolha + 8, topo - 5],
      [larguraFolha + 8, base + 7],
      [0, base + 7],
    ],
    "#3b6327",
  );
  // Une os cantos inferiores das duas faces para mostrar a espessura da base.
  poligono(
    [
      projetar(0, base + 7),
      projetar(larguraFolha + 8, base + 7),
      fundo(larguraFolha + 8, base + 7),
      fundo(0, base + 7),
    ],
    "#24482b",
  );
  // Repete a ligação na lateral externa, que gira com a capa.
  poligono(
    [
      projetar(larguraFolha + 8, topo - 5),
      projetar(larguraFolha + 8, base + 7),
      fundo(larguraFolha + 8, base + 7),
      fundo(larguraFolha + 8, topo - 5),
    ],
    "#24482b",
  );
  // Pinta a superfície sobre as bordas e escolhe o tom de verde conforme a face visível.
  superficie(
    projetar,
    larguraFolha + 8,
    topo - 5,
    base + 7,
    frente ? "#4f811c" : "#395e2b",
  );
  // Esta faixa de 12 unidades marca a lombada.
  formaProjetada(
    projetar,
    [
      [0, topo - 5],
      [12, topo - 5],
      [12, base + 7],
      [0, base + 7],
    ],
    "#345f22",
  );
  // Na face interna, pinta o forro e encerra a função antes de desenhar o detalhe da frente.
  if (!frente) {
    formaProjetada(
      projetar,
      [
        [13, topo + 2],
        [larguraFolha, topo + 2],
        [larguraFolha, base],
        [13, base],
      ],
      "#d0bc80",
    );
    return;
  }

  // A linha próxima à lombada destaca a dobra externa da capa.
  linhaProjetada(
    projetar,
    [
      [13, topo + 1],
      [13, base + 1],
    ],
    "#688c38",
    1.5,
  );
}

// Cada folha recebe posição, formato e aparência. Se a cor for omitida, usa o tom claro do papel.
function desenharFolha(
  angulo,
  z,
  curvatura,
  largura,
  pautada,
  cor = "#fff6d7",
) {
  // Reutiliza a mesma projeção para o preenchimento e as linhas.
  const projetar = criarProjecao(angulo, z, curvatura, largura);
  // Desenha primeiro a espessura para que o papel cubra a junção das bordas.
  bordaFolha(angulo, z, curvatura, largura, "#cbb178");
  superficie(projetar, largura, topo + 4, base - 4, cor, "#d8c18c", 0.7);
  // Evita pautas nas folhas lisas ou quase de perfil, quando as linhas ficariam espremidas.
  if (!pautada || Math.abs(Math.cos(angulo)) < 0.15) return;

  // Aumenta v de 15 em 15 para separar as pautas.
  for (let v = -54; v <= 72; v += 15) {
    // Cada pauta tem 24 pontos e 23 intervalos. O índice i seleciona a posição de cada ponto.
    const pontos = Array.from({ length: 24 }, (_, i) => [
      // O traço começa a 15 unidades da lombada e termina 13 antes da borda.
      15 + (i * (largura - 28)) / 23,
      v,
    ]);
    linhaProjetada(projetar, pontos, "#a9bbb7", 1.35);
  }
}

// tempo já inclui o ajuste de velocidade exclusivo do livro feito em desenharCena.
function desenharCaderno(tempo) {
  // A capa percorre a curva em 1,34 segundo do livro, cerca de 1,12 segundo da cena com fator 1.2.
  const abertura = suavizar((tempo - inicioAbertura) / 1.34);
  // O giro vai de quase zero a quase π radianos, ou seja, aproximadamente meia volta.
  const anguloCapa = interpolar(0.014, Math.PI - 0.015, abertura);
  // Quantidade de folhas móveis. A pilha fixa da direita é desenhada separadamente.
  const totalFolhas = 6;

  // A contracapa fica na base e permanece deitada à direita.
  desenharCapa(0, 0, false);
  // Quatro folhas lisas, com alturas e curvaturas crescentes, dão volume à pilha.
  for (let i = 0; i < 4; i++)
    desenharFolha(
      0,
      3 + i * 1.55,
      3 + i * 0.7,
      larguraFolha - 3,
      false,
      "#ead7a8",
    );
  // A folha pautada cobre a pilha e continua visível quando o caderno abre.
  desenharFolha(0, 9.3, 10, larguraFolha - 3, true);

  // Cada folha começa um pouco depois da anterior.
  // Calcula as posições antes de pintar, pois a ordem de sobreposição muda durante o giro.
  const folhas = [];
  for (let i = 0; i < totalFolhas; i++) {
    // A folha de índice i começa 0,083 segundo depois da anterior e leva 0,037 segundo a menos.
    // O numerador mede o tempo desde a partida e o denominador é a duração dessa folha.
    const t = limitar((tempo - (0.92 + i * 0.083)) / (1.31 - i * 0.037));
    // Converte o progresso em quase meia volta, freando a página ao pousar.
    const a = suavizar(t) * (Math.PI - 0.035) + 0.005;
    // As alturas inicial e final variam com o índice para trocar a ordem das camadas.
    const z = interpolar(13.5 - i * 0.62, 5 + i * 0.65, suavizar(t));
    // O seno atinge o máximo no meio do giro, quando a folha se curva mais.
    const curvatura = 4 + 6 * suavizar(t) + 19 * Math.sin(Math.PI * t);
    // Guarda os dados deste quadro para desenhar a folha no lado correto.
    folhas.push({
      angulo: a,
      z,
      curvatura,
      // Uma pequena diferença de largura deixa aparecer a borda da folha seguinte.
      largura: larguraFolha - 2 - i * 0.45,
      i,
    });
  }
  // Depois de 90 graus, a capa fica atrás das folhas. Por isso ela é pintada primeiro.
  if (anguloCapa >= Math.PI / 2)
    desenharCapa(anguloCapa, interpolar(19, 0, abertura), false);
  // Converte o objeto de cada folha nos parâmetros da função de desenho.
  const pintarFolha = (folha) =>
    desenharFolha(
      folha.angulo,
      folha.z,
      folha.curvatura,
      folha.largura,
      true,
      // O último índice recebe a cor mais clara, identificando a página de cima no lado esquerdo.
      folha.i === totalFolhas - 1 ? "#fff6d7" : "#f3e6bc",
    );

  // Ao cruzar a lombada, a ordem de desenho das folhas se inverte.
  // Pinta as folhas que já passaram da vertical na ordem em que foram calculadas.
  folhas.filter((folha) => folha.angulo >= Math.PI / 2).forEach(pintarFolha);
  folhas
    .filter((folha) => folha.angulo < Math.PI / 2)
    // Inverte só a lista filtrada da direita para que a folha mais próxima cubra as outras.
    .reverse()
    .forEach(pintarFolha);
  // Antes de chegar à vertical, a capa da frente ainda deve cobrir as páginas.
  if (anguloCapa < Math.PI / 2)
    desenharCapa(anguloCapa, interpolar(19, 0, abertura), true);

  // A costura aparece aos poucos durante 0,6 segundo, a partir de 1,52 no relógio do livro.
  const costura = suavizar((tempo - 1.52) / 0.6);
  if (costura > 0) {
    // Guarda as configurações de desenho para limitar a transparência à costura.
    contexto.save();
    // globalAlpha vai de 0, invisível, até 1, opaco.
    contexto.globalAlpha = costura;
    linha("#a88f58", 2.2, () => {
      contexto.moveTo(-4, -67);
      // O primeiro par orienta a curva e o segundo indica onde ela termina.
      contexto.quadraticCurveTo(0, 2, 4, 72);
    });
    // Recupera as configurações anteriores sem apagar o traço.
    contexto.restore();
  }
}

// posicaoLivro acompanha o caderno e define de onde a imagem começa a subir.
function desenharPersonagens(tempo, posicaoLivro) {
  // Transforma 0,95 segundo da cena em progresso de 0 a 1.
  const progresso = limitar((tempo - inicioPersonagens) / 0.95);
  // Sai antes de desenhar se a subida não começou ou a imagem ainda não tem largura disponível.
  if (!progresso || !ilustracao.naturalWidth) return;
  // Usa a mesma mola para sincronizar o crescimento e a subida.
  const subida = mola(progresso);
  // Após 3,25 segundos, introduz gradualmente uma oscilação de até 4 unidades para cima ou para baixo.
  const oscilacao =
    Math.sin((tempo - 3.6) * 1.65 + 1.4) * 4 * suavizar((tempo - 3.25) / 0.7);
  // A razão entre altura e largura originais preserva as proporções da imagem.
  const altura =
    (larguraPersonagens * ilustracao.naturalHeight) / ilustracao.naturalWidth;
  // A imagem começa com 4,5% do tamanho, cresce além do destino e volta à escala 1.
  const escala = interpolar(0.045, 1, subida);
  // Isola posição, rotação, escala e transparência dos personagens.
  contexto.save();
  // O fator 2.1 faz a imagem ficar opaca antes do fim da subida.
  contexto.globalAlpha = desacelerar(progresso * 2.1);
  // Move a origem do desenho até o centro desejado da imagem.
  contexto.translate(
    centroX,
    // Parte de perto da lombada, aproxima-se da altura final e soma a flutuação.
    interpolar(posicaoLivro - 8, alturaFinalPersonagens, subida) + oscilacao,
  );
  // Inclina suavemente a imagem para os dois lados. O ângulo máximo é de 0,012 radiano.
  contexto.rotate(Math.sin(tempo * 1.18 + 1.4) * 0.012 * suavizar(progresso));
  // Usar o mesmo fator nos dois eixos evita deformar as crianças e a arara.
  contexto.scale(escala, escala);
  // drawImage usa o canto superior esquerdo. Subtrair metade de cada dimensão centraliza a figura na origem.
  contexto.drawImage(
    ilustracao,
    -larguraPersonagens / 2,
    -altura / 2,
    larguraPersonagens,
    altura,
  );
  // Desfaz as transformações para que o caderno não herde o movimento dos personagens.
  contexto.restore();
}

// t é o tempo geral da cena em segundos.
function desenharLuz(t) {
  // A luz começa em 1,75 segundo e ganha intensidade durante os 0,95 seguintes.
  const luz = suavizar((t - 1.75) / 0.95);
  if (luz > 0) {
    contexto.save();
    // Limita a opacidade para que o brilho não esconda o fundo.
    contexto.globalAlpha = luz * 0.62;
    // O gradiente segue uma linha vertical de y = 55 até y = 332.
    const gradiente = contexto.createLinearGradient(0, 55, 0, 332);
    // As posições de 0 a 1 controlam onde a luz passa de transparente a dourada.
    gradiente.addColorStop(0, "rgba(255,219,95,0)");
    gradiente.addColorStop(0.7, "rgba(255,222,103,.30)");
    gradiente.addColorStop(1, "rgba(255,203,49,.75)");
    // O caminho delimita a região iluminada. As três curvas saem do livro e retornam à lombada.
    forma(gradiente, () => {
      contexto.moveTo(centroX, 343);
      contexto.quadraticCurveTo(360, 275, 211, 117);
      contexto.quadraticCurveTo(centroX, -16, 661, 119);
      contexto.quadraticCurveTo(504, 263, centroX, 343);
      contexto.closePath();
    });
    contexto.restore();
  }
}
// A sombra e a luz ficam atrás da ilustração. As folhas cobrem sua base.

// Esta função monta um quadro completo. A ordem das chamadas determina o que aparece na frente.
function desenharCena(t) {
  // Reserve espaço acima da cena para o ponto mais alto da subida.
  // Substitui a transformação anterior. As divisões convertem a grade lógica de 840 × 528 em pixels reais.
  contexto.setTransform(canvas.width / 840, 0, 0, canvas.height / 528, 0, 0);
  // Limpa o quadro anterior antes de aplicar qualquer deslocamento.
  contexto.clearRect(0, 0, 840, 528);
  // Desce a origem 48 unidades para a ilustração não sair do Canvas durante o salto.
  contexto.translate(0, 48);
  contexto.lineJoin = "round";
  contexto.lineCap = "round";
  // O caderno entra ao longo dos primeiros 0,65 segundo.
  const entrada = desacelerar(t / 0.65);
  // Até o início da abertura os relógios coincidem. Depois, só o tempo excedente é multiplicado.
  // Assim, mudar a velocidade da abertura não adianta a chegada do caderno.
  const tempoLivro =
    t <= inicioAbertura
      ? t
      : inicioAbertura + (t - inicioAbertura) * velocidadeAbertura;
  // Esta curva coordena a sombra, o balanço e a centralização durante a abertura.
  const progressoAbertura = suavizar((tempoLivro - inicioAbertura) / 1.52);
  // Após 3,1 segundos, o livro flutua em torno da posição de repouso.
  const flutuacao = t > 3.1 ? Math.sin((t - 3.1) * 1.6) * 4 : 0;
  // No início a posição fica 70 unidades abaixo do destino. O deslocamento desaparece com a entrada.
  const posicaoLivro = alturaCaderno + (1 - entrada) * 70 + flutuacao;
  // O balanço cresce com a entrada e se anula quando a abertura termina.
  const balanco = entrada * (1 - progressoAbertura) * Math.sin(t * 5.6) * 9;
  // A sombra se alarga conforme o livro ocupa os dois lados da lombada.
  const larguraSombra = interpolar(110, 185, progressoAbertura);
  // Uma elipse larga e outra menor sobrepostas deixam o centro da sombra mais escuro.
  elipse(
    centroX,
    439,
    larguraSombra * (0.95 + 0.05 * entrada),
    12,
    "rgba(54,62,35,.095)",
  );
  elipse(centroX, 439, larguraSombra * 0.7, 7, "rgba(54,62,35,.07)");

  // A luz vem primeiro, depois os personagens e por último o livro, que cobre a base da ilustração.
  desenharLuz(t);
  desenharPersonagens(t, posicaoLivro);
  contexto.save();
  // A origem local do livro acompanha a subida e o balanço da cena.
  contexto.translate(centroX, posicaoLivro + balanco);
  // A entrada controla também a opacidade do caderno.
  contexto.globalAlpha = entrada;
  // O fator que multiplica o seno zera a inclinação ao final da abertura.
  contexto.rotate((1 - progressoAbertura) * Math.sin(t * 4.8) * 0.06);
  // Fechado, o livro ocupa só a direita da lombada. O recuo inicial compensa essa assimetria.
  contexto.translate(-86 * (1 - progressoAbertura), 0);
  desenharCaderno(tempoLivro);
  contexto.restore();
}

// Instante de início em milissegundos, usado como referência para o relógio.
let inicio = 0;
// Tempo em segundos do último quadro, reaproveitado quando a tela muda de tamanho.
let tempoAtual = 0;
// Identificador devolvido pelo navegador para cancelar a próxima atualização.
let quadro = 0;
// Guarda se a cena já atingiu o limite de entrada e ainda está em exibição.
let visivel = false;

// O CSS define o tamanho na página. A resolução interna evita borrões.

// Esta função é chamada quando a caixa do Canvas muda de tamanho na página.
function redimensionar() {
  // Lê largura e altura visuais em pixels CSS, já ajustadas pelas regras responsivas.
  const tamanho = canvas.getBoundingClientRect();
  // A densidade indica quantos pixels usar por pixel CSS. O teto de 2,5 limita memória e trabalho.
  const densidade = Math.min(devicePixelRatio, 2.5);
  // Por exemplo, 400 pixels CSS com densidade 2 pedem uma largura interna de 800 pixels.
  canvas.width = Math.round(tamanho.width * densidade);
  // O arredondamento mantém as duas dimensões internas inteiras.
  canvas.height = Math.round(tamanho.height * densidade);
  // Mudar width ou height limpa o Canvas. Redesenhar no mesmo instante evita reiniciar a cena.
  desenharCena(tempoAtual);
}

// O navegador fornece agora em milissegundos antes de atualizar a tela.
function animar(agora) {
  // Evita tempo negativo, converte milissegundos para segundos e aplica a velocidade geral.
  // Medir tempo em vez de contar quadros mantém o ritmo em telas com frequências diferentes.
  tempoAtual = (Math.max(0, agora - inicio) / 1000) * velocidade;
  desenharCena(tempoAtual);
  // Agenda uma única chamada futura. Cada chamada agenda a próxima para manter a flutuação.
  quadro = requestAnimationFrame(animar);
}

// Reinicia o estado visual quando a visibilidade, a preferência de movimento ou a imagem muda.
function atualizarAnimacao() {
  // Cancela o pedido anterior para evitar duas sequências de quadros simultâneas.
  cancelAnimationFrame(quadro);
  quadro = 0;
  // Quem prefere menos movimento vê a cena já aberta.
  // O instante 4.3 mostra a cena pronta. No modo normal, o instante zero prepara uma nova entrada.
  tempoAtual = movimentoReduzido.matches ? 4.3 : 0;
  desenharCena(tempoAtual);
  // Só inicia o ciclo se a cena estiver visível, o movimento for permitido e a imagem estiver pronta.
  if (visivel && !movimentoReduzido.matches && ilustracao.naturalWidth) {
    // Registra a partida usando um relógio de alta precisão do navegador.
    inicio = performance.now();
    quadro = requestAnimationFrame(animar);
  }
}

// Aguarde 80% da cena para que a abertura aconteça dentro da tela.
// Em celulares altos, parte do desenho pode continuar visível no topo.
// A rolagem decide quando iniciar ou parar. A velocidade do gesto não altera o ritmo do livro.
function verificarPosicao() {
  // top e bottom medem as bordas do Canvas em relação ao topo da janela.
  const area = canvas.getBoundingClientRect();
  // Limita a borda inferior ao fim da janela e a superior ao início dela.
  // A diferença é a altura visível. Um resultado negativo indica que a cena está fora da tela.
  const alturaVisivel =
    Math.min(area.bottom, window.innerHeight) - Math.max(area.top, 0);
  const deveAnimar =
    // Evita iniciar no topo da página, mesmo se parte do Canvas já estiver aparecendo.
    window.scrollY > 0 &&
    // Ao sair completamente da tela, a cena deixa de estar ativa.
    alturaVisivel > 0 &&
    // Para iniciar, exige 80% da altura. Depois de iniciada, continua enquanto houver parte visível.
    (visivel || alturaVisivel >= area.height * 0.8);

  // Ignora eventos que não mudaram o estado para não reiniciar o relógio a cada rolagem.
  if (deveAnimar === visivel) return;
  // Guarda a decisão antes de atualizarAnimacao consultar a variável visivel.
  visivel = deveAnimar;
  atualizarAnimacao();
}

// Observa o tamanho do elemento, inclusive quando uma mudança de layout altera a caixa do Canvas.
new ResizeObserver(redimensionar).observe(canvas);
// passive informa que a função apenas acompanha a rolagem e não vai bloqueá-la.
window.addEventListener("scroll", verificarPosicao, { passive: true });
// Ao redimensionar a janela, recalcula quanto da cena permanece visível.
window.addEventListener("resize", verificarPosicao);
// Responde às mudanças na preferência do sistema sem exigir recarregar a página.
movimentoReduzido.addEventListener("change", atualizarAnimacao);
// Registra o evento antes de atribuir src para também tratar imagens carregadas rapidamente.
ilustracao.addEventListener("load", atualizarAnimacao);
// Inicia a leitura do WebP. O endereço é relativo ao documento HTML.
ilustracao.src = "assets/criancas-e-arara.webp";
// Faz a primeira verificação mesmo quando o navegador restaura uma posição anterior de rolagem.
verificarPosicao();
