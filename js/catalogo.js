const historias = [
  {
    id: "receitas",
    inicio: "Na cozinha de Vó Benedita, Dandara abriu um caderno salpicado de farinha. Na receita do bolinho de chuva, a última linha dizia “uma colher de…” e depois vinha um borrão. Vovó deu uma piscadinha.",
    titulo: "As receitas de Vó Benedita",
    capa: "assets/capas/as-receitas-de-vo-benedita.png",
    resumo:
      "Dandara encontra um antigo caderno de receitas. Que histórias ele guarda?",
    descricao:
      "Em uma manhã de domingo, Dandara descobre que as receitas de sua avó guardam lembranças de muitas gerações. Entre sabores, temperos e histórias, uma nova aventura está prestes a começar.",
    tematicaCultural: "Ancestralidade, memória afro-brasileira, culinária e transmissão de saberes entre gerações.",
    objetivoPedagogico: "Valorizar memórias de família, escuta entre gerações e a diversidade das tradições culinárias afro-brasileiras, sem apresentar ficção como fato histórico.",
    personagens: ["Dandara", "Vó Benedita"],
    perguntaInicial: "Que lembrança ou ingrediente você acha que Vó Benedita vai contar para Dandara?",
    maxInteracoes: 5,
  },
  {
    id: "boto",
    inicio: "Na curva do rio, um focinho cor-de-rosa apareceu ao lado da canoa de Iara. O boto soprou três bolhas. Dentro de cada uma brilhava uma luzinha. Quando Iara chegou mais perto, ouviu seu nome.",
    titulo: "O segredo do boto",
    capa: "assets/capas/boto.png",
    resumo:
      "Um boto cor-de-rosa chama Iara para um passeio. Aonde ele vai levá-la?",
  },
  {
    id: "estrela",
    inicio: "Plim! Alguma coisa caiu no quintal de Bento. Era uma estrela do tamanho de uma jabuticaba. Ela pulou para dentro do bolso dele e cochichou que precisava voltar para casa antes do amanhecer.",
    titulo: "Uma estrela no bolso",
    capa: "assets/capas/estrela.png",
    resumo:
      "Uma estrelinha caiu no quintal de Bento. Como levá-la de volta ao céu?",
  },
  {
    id: "arara",
    inicio: "Uma arara vermelha pousou na janela de Nina e Caio. Trazia no bico uma carta sem nome. Dentro havia um mapa com duas pistas desenhadas em tinta azul. Uma pena e uma pegada enorme.",
    titulo: "A carta da arara",
    capa: "assets/capas/arara.png",
    resumo:
      "A arara trouxe uma carta sem nome. Dentro dela, um mapa de quê?",
  },
  {
    id: "tambor",
    inicio: "Lia bateu no tambor. Tum, tum, tá! Do alto da ladeira veio uma resposta. Tá, tum, tum! Ela tentou outra vez. Quem estava lá em cima sabia tocar tudo de trás para a frente.",
    titulo: "O chamado do tambor",
    capa: "assets/capas/tambor.png",
    resumo:
      "A cada batida de Lia no tambor, outro tambor responde do alto da ladeira. Quem está tocando com ela?",
  },
  {
    id: "trancas",
    titulo: "O mapa das tranças",
    capa: "assets/capas/mapa-das-trancas.png",
    resumo: "Malu descobre um mapa escondido no penteado de três meninas de uma foto antiga. Aonde será que ele leva?",
    descricao: "Enquanto Vó Celina trança os cabelos de Malu, uma fotografia revela o esconderijo de um tesouro de família. Aventura inspirada no livro Betina, de Nilma Lino Gomes.",
    inspiracao: "Inspirada em Betina, de Nilma Lino Gomes. Ilustrações do livro original de Denise Nascimento.",
    inicio: `Tec, tec! As miçangas batiam nas tranças de Malu. Enquanto Vó Celina enfeitava a última ponta, a menina achou uma foto na caixa de fitas.

— Vó, qual dessas três meninas é você?
— A banguela do meio!

Malu virou a foto. Atrás, três linhas davam uma volta e meia e terminavam num X.

— Ué, vó! É o desenho das minhas tranças!

— É o mapa do nosso tesouro! Minhas irmãs e eu inventamos o caminho. Minha mãe, sua bisa, inventou um jeito de guardar o mapa no nosso cabelo crespo.

De mãos dadas, as duas deram uma volta e meia na mangueira. Bem no oco do tronco, Malu encontrou uma lata. Lá dentro havia três fitas e um bilhete.

“Agora é sua vez de ensinar.”

Vó Celina sentou no banquinho e soltou o coque. Malu separou três mechas prateadas.

— Vó, hoje o mapa vai ser outro!

A primeira trança ficou frouxa. Na segunda, os dedos se atrapalharam. Na terceira, foi a vez de Vó Celina perguntar:

— E agora, Malu, onde é que a gente vai cavar?`,
  },
];

// O servidor local consulta os mesmos inícios usados no navegador.
if (typeof module !== "undefined") module.exports = historias;
