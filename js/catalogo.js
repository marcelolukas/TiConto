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
];

// O servidor local consulta os mesmos inícios usados no navegador.
if (typeof module !== "undefined") module.exports = historias;
