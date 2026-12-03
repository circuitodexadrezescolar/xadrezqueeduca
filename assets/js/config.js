/* ==========================================================================
   XADREZ QUE EDUCA — ARQUIVO CENTRAL DE CONFIGURAÇÃO
   --------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Altere os valores entre aspas / números e publique novamente.

   • Valores monetários: use número sem pontos de milhar (ex.: 461437.50).
   • Datas: formato "AAAA-MM-DD".
   • Campos com null = dado ainda não confirmado → o site esconde o bloco.
   • NUNCA coloque senhas, tokens ou dados confidenciais aqui:
     este arquivo é público em hospedagem estática.
   ========================================================================== */

window.XQE_CONFIG = {

  /* ------------------------------------------------------------------ */
  /* 1. SITE                                                             */
  /* ------------------------------------------------------------------ */
  site: {
    // Endereço final do site (usado no compartilhamento e no QR Code de divulgação).
    // PENDENTE: substituir pelo domínio/URL do GitHub Pages definitivo.
    url: "https://SEU-USUARIO.github.io/xadrez-que-educa/",
    title: "Xadrez que Educa | Uma jogada que transforma vidas",
    description: "Conheça o Xadrez que Educa e descubra como destinar parte do seu Imposto de Renda para apoiar a educação e transformar vidas por meio do esporte.",
    shareText: "Conheça o Xadrez que Educa: você pode destinar parte do seu Imposto de Renda para levar xadrez e educação a cerca de 1.200 estudantes."
  },

  // Informações extras exibidas no rodapé (uma etiqueta por item).
  footer: {
    extra: ["Circuito de Xadrez Escolar"]
  },

  /* ------------------------------------------------------------------ */
  /* 2. DADOS OFICIAIS DO PROJETO (conforme publicação no DOU)           */
  /* ------------------------------------------------------------------ */
  project: {
    name: "Xadrez que Educa",
    proponent: "Clube de Xadrez de Goiás",
    cnpj: "26.337.309/0001-65",
    students: 1200,                 // alunos atendidos (aproximadamente)
    studentsApprox: true,           // exibe "aprox." / "cerca de"
    school: "Escola Municipal Caraíbas",
    city: "Goianira/GO",            // cidade do proponente conforme o DOU
    registry: "2501604",
    process: "71000.066738/2025-44",
    category: "Desporto Educacional",
    deliberation: "nº 1.762, de 23 de setembro de 2025",
    deliberationShort: "1.762",
    douDate: "2025-09-24",          // publicação no Diário Oficial da União
    approvedBy: "Ministério do Esporte"
  },

  /* ------------------------------------------------------------------ */
  /* 3. CAPTAÇÃO                                                         */
  /* ------------------------------------------------------------------ */
  funding: {
    goal: 461437.50,                // valor autorizado para captação
    deadline: "2027-09-15",         // prazo de captação publicado no DOU
    // Preencha APENAS com dados reais e confirmados. Enquanto "raised" for null,
    // o site mostra somente a meta oficial e o prazo (sem barra de progresso).
    raised: null,                   // ex.: 125000.00
    contributors: null,             // ex.: 87  (opcional)
    lastUpdate: null                // ex.: "2026-12-01"
  },

  /* ------------------------------------------------------------------ */
  /* 4. CONTATO / WHATSAPP                                               */
  /* ------------------------------------------------------------------ */
  contact: {
    whatsappDisplay: "(62) 98477-4698",
    whatsappNumber: "5562984774698", // somente dígitos, com DDI 55 + DDD
    email: null,                     // ex.: "contato@xadrezqueeduca.org.br"
    instagram: null                  // ex.: "https://instagram.com/..."
  },

  // Mensagens automáticas por origem do visitante.
  // {valor} é substituído pelo valor simulado na calculadora.
  whatsappMessages: {
    pf:        "Olá! Conheci o projeto Xadrez que Educa pelo site e gostaria de receber orientações para contribuir como pessoa física por meio da Lei de Incentivo ao Esporte.",
    simulacao: "Olá! Conheci o projeto Xadrez que Educa e utilizei o simulador de contribuição. Gostaria de receber orientações para destinar aproximadamente {valor} por meio da Lei de Incentivo ao Esporte.",
    empresa:   "Olá! Represento uma empresa e tenho interesse em apoiar o projeto Xadrez que Educa por meio da Lei de Incentivo ao Esporte. Podem me enviar as orientações?",
    contador:  "Olá! Sou contador(a) e gostaria de receber materiais e orientações sobre o projeto Xadrez que Educa para apresentar aos meus clientes.",
    geral:     "Olá! Gostaria de receber mais informações sobre o projeto Xadrez que Educa."
  },

  /* ------------------------------------------------------------------ */
  /* 5. DADOS BANCÁRIOS (publicados no DOU)                              */
  /* ------------------------------------------------------------------ */
  bank: {
    // Mantenha false até a instituição confirmar a divulgação pública.
    // Com false, o site orienta o visitante a solicitar os dados pelo WhatsApp.
    showPublicly: false,
    bank: "Banco do Brasil",
    agency: "1841-4",
    account: "72855-1",
    accountType: "Conta-corrente de captação",
    holderCnpj: "26.337.309/0001-65"
  },

  /* ------------------------------------------------------------------ */
  /* 6. INCENTIVO FISCAL                                                 */
  /* ------------------------------------------------------------------ */
  tax: {
    pfRate: 0.07,  // 7% do imposto devido (LC nº 222/2025, art. 9º, §1º, II)
    // Quando true, a calculadora desconta as "outras destinações" informadas
    // do limite de 7% (leitura literal do art. 9º, §1º, II da LC 222/2025,
    // que fala em limite "conjuntamente" com o art. 12, I a III, da Lei 9.250/95).
    sharedLimit: true,
    declarationForm: "Doações Efetuadas",
    declarationCode: "43",
    legalBasis: "Lei Complementar nº 222/2025 e Decreto nº 12.861/2026",
    reviewedAt: "2026-12-03"         // data da última revisão dos textos fiscais
  },

  /* ------------------------------------------------------------------ */
  /* 7. LINKS OFICIAIS                                                   */
  /* ------------------------------------------------------------------ */
  links: {
    lc222:        "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp222.htm",
    decreto:      "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d12861.htm",
    ministerio:   "https://www.gov.br/esporte/pt-br/acoes-e-programas/lei-de-incentivo-ao-esporte",
    simuladorRF:  "https://www27.receita.fazenda.gov.br/simulador-irpf/",
    autenticidade:"https://www.in.gov.br/autenticidade.html",
    douConsulta:  "https://www.in.gov.br/consulta"
  },

  /* ------------------------------------------------------------------ */
  /* 8. DOCUMENTOS                                                       */
  /* ------------------------------------------------------------------ */
  documents: {
    dou: {
      // PDF ORIGINAL do DOU (enviado pela equipe). Não substituir por versões recriadas.
      file: "assets/docs/dou-2025-09-24.pdf",
      fileSizeLabel: "PDF · 333 KB",
      page: 2,                       // página do PDF onde está o projeto
      pageImage: "assets/docs/dou-pagina-26.webp",   // página renderizada do PDF original
      // Área do projeto na página (frações da largura/altura) → usada no destaque
      highlight: { x: 0.5084, y: 0.1445, w: 0.43, h: 0.0958 },
      // Faixa dos dados bancários dentro do recorte (ocultada se bank.showPublicly = false)
      bankBand: { y: 0.698, h: 0.153 },
      // Mesma faixa, em frações da página inteira (visualizador)
      bankBandPage: { x: 0.5084, y: 0.2113, w: 0.43, h: 0.0146 },
      excerptImage: "assets/docs/dou-trecho-projeto.png", // recorte do PDF original
      authCode: "05152025092400026", // código de autenticidade impresso no rodapé da página
      edition: "Seção 1 · Nº 182 · 24/09/2025 · Página 26",
      item: "Anexo I, item 31",
      city: "Goianira/GO",
      available: true
    },
    // Materiais da campanha para contadores e divulgadores.
    materials: [
      // { title: "Guia rápido para contadores (PDF)", file: "assets/materiais/guia-contadores.pdf" },
      // { title: "Arte para Instagram (JPG)",        file: "assets/materiais/arte-feed.jpg" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 9. FOTOGRAFIAS OFICIAIS                                             */
  /* ------------------------------------------------------------------ */
  // Use SOMENTE fotografias originais do projeto (pasta assets/img/fotos/).
  // "focus" ajusta o enquadramento do recorte (object-position), sem alterar a foto.
  photos: {
    hero: { src: "assets/img/fotos/foto-05.webp", alt: "Estudante pensativa, com a mão na cabeça, analisa a partida", focus: "50% 35%" },
    heroSecondary: [
      { src: "assets/img/fotos/foto-02-thumb.webp", alt: "Estudante sorri enquanto movimenta peças no tabuleiro", focus: "40% 50%" },
      { src: "assets/img/fotos/foto-09-thumb.webp", alt: "Estudante sorri segurando uma peça de xadrez", focus: "50% 45%" }
    ],
    about: [
      { src: "assets/img/fotos/foto-10.webp", alt: "Visão ampla da sala com várias partidas acontecendo ao mesmo tempo", focus: "50% 50%" },
      { src: "assets/img/fotos/foto-04-thumb.webp", alt: "Estudantes jogam xadrez lado a lado; uma delas sorri ao analisar o tabuleiro", focus: "60% 45%" },
      { src: "assets/img/fotos/foto-16-thumb.webp", alt: "Dois meninos sorriem durante uma partida de xadrez", focus: "50% 50%" }
    ],
    final: { src: "assets/img/fotos/foto-14.webp", alt: "Dois estudantes concentrados em uma partida, um deles com a mão no queixo", focus: "40% 40%" },
    gallery: [
      { src: "assets/img/fotos/foto-05.webp", thumb: "assets/img/fotos/foto-05-thumb.webp", w: 899, h: 1599, alt: "Estudante pensativa, com a mão na cabeça, analisa a partida" },
      { src: "assets/img/fotos/foto-10.webp", thumb: "assets/img/fotos/foto-10-thumb.webp", w: 1599, h: 899, alt: "Visão ampla da sala com várias partidas acontecendo ao mesmo tempo" },
      { src: "assets/img/fotos/foto-02.webp", thumb: "assets/img/fotos/foto-02-thumb.webp", w: 899, h: 1599, alt: "Estudante sorri enquanto movimenta peças no tabuleiro" },
      { src: "assets/img/fotos/foto-14.webp", thumb: "assets/img/fotos/foto-14-thumb.webp", w: 1599, h: 899, alt: "Dois estudantes concentrados em uma partida, um deles com a mão no queixo" },
      { src: "assets/img/fotos/foto-04.webp", thumb: "assets/img/fotos/foto-04-thumb.webp", w: 899, h: 1599, alt: "Estudantes jogam xadrez lado a lado; uma delas sorri ao analisar o tabuleiro" },
      { src: "assets/img/fotos/foto-12.webp", thumb: "assets/img/fotos/foto-12-thumb.webp", w: 1599, h: 899, alt: "Dois estudantes disputam uma partida de xadrez" },
      { src: "assets/img/fotos/foto-09.webp", thumb: "assets/img/fotos/foto-09-thumb.webp", w: 899, h: 1599, alt: "Estudante sorri segurando uma peça de xadrez" },
      { src: "assets/img/fotos/foto-01.webp", thumb: "assets/img/fotos/foto-01-thumb.webp", w: 899, h: 1599, alt: "Sala de aula com vários estudantes jogando xadrez em duplas" },
      { src: "assets/img/fotos/foto-07.webp", thumb: "assets/img/fotos/foto-07-thumb.webp", w: 720, h: 1280, alt: "Estudante estende o braço para mover uma peça durante a partida" },
      { src: "assets/img/fotos/foto-13.webp", thumb: "assets/img/fotos/foto-13-thumb.webp", w: 1599, h: 899, alt: "Estudantes de diferentes idades jogando xadrez em sala de aula" },
      { src: "assets/img/fotos/foto-16.webp", thumb: "assets/img/fotos/foto-16-thumb.webp", w: 899, h: 1599, alt: "Dois meninos sorriem durante uma partida de xadrez" },
      { src: "assets/img/fotos/foto-06.webp", thumb: "assets/img/fotos/foto-06-thumb.webp", w: 899, h: 1599, alt: "Estudantes concentrados em partidas de xadrez na sala de aula" },
      { src: "assets/img/fotos/foto-11.webp", thumb: "assets/img/fotos/foto-11-thumb.webp", w: 1599, h: 899, alt: "Estudantes jogam xadrez em diversas mesas da sala de aula" },
      { src: "assets/img/fotos/foto-03.webp", thumb: "assets/img/fotos/foto-03-thumb.webp", w: 899, h: 1599, alt: "Turma reunida em sala de aula durante a atividade de xadrez" },
      { src: "assets/img/fotos/foto-15.webp", thumb: "assets/img/fotos/foto-15-thumb.webp", w: 1599, h: 899, alt: "Crianças dos anos iniciais jogando xadrez em sala de aula" },
      { src: "assets/img/fotos/foto-08.webp", thumb: "assets/img/fotos/foto-08-thumb.webp", w: 899, h: 1599, alt: "Estudante observa o tabuleiro com atenção antes de jogar" },
      { src: "assets/img/fotos/foto-17.webp", thumb: "assets/img/fotos/foto-17-thumb.webp", w: 1599, h: 899, alt: "Estudantes jogam xadrez em duplas na sala de aula" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 10. LOGOMARCAS                                                      */
  /* ------------------------------------------------------------------ */
  // Somente arquivos oficiais fornecidos ou obtidos de fontes governamentais.
  logos: {
    project: "assets/img/logos/xadrez-que-educa.png",
    proponent: null,     // ex.: "assets/img/logos/clube-xadrez-goias.png"
    institutional: [
      // { src: "assets/img/logos/lei-incentivo-esporte.png", alt: "Lei de Incentivo ao Esporte" },
      // { src: "assets/img/logos/ministerio-do-esporte.png", alt: "Ministério do Esporte" },
      // { src: "assets/img/logos/governo-federal.png",       alt: "Governo Federal" }
    ]
  },

  /* ------------------------------------------------------------------ */
  /* 11. PERGUNTAS FREQUENTES                                            */
  /* ------------------------------------------------------------------ */
  // Respostas revisadas em 03/12/2026 com base na LC 222/2025, no Decreto
  // 12.861/2026 e em orientações do Ministério do Esporte. Revise anualmente.
  faq: [
    {
      q: "Quem pode contribuir?",
      a: "Pessoas físicas que entregam a Declaração de Imposto de Renda pelo modelo completo (com deduções legais) e que têm imposto devido. Empresas tributadas pelo lucro real também podem apoiar, com regras próprias. Não podem deduzir a contribuição pessoas vinculadas ao proponente — por exemplo, dirigentes da entidade e seus cônjuges ou parentes, nas hipóteses do art. 5º da Lei Complementar nº 222/2025."
    },
    {
      q: "Preciso utilizar a declaração completa?",
      a: "Sim. A dedução só é aproveitada por quem declara pelo modelo completo. Quem opta pelo desconto simplificado não utiliza deduções de incentivo. Na dúvida, compare os dois modelos no programa da Receita Federal ou com seu contador antes de decidir."
    },
    {
      q: "Como calculo o valor disponível?",
      a: "Parta do imposto devido estimado para o ano e aplique 7%. Desse limite, desconte outras destinações incentivadas que o compartilham — contribuições aos Fundos dos Direitos da Criança e do Adolescente, projetos culturais e audiovisuais (art. 12, I a III, da Lei nº 9.250/1995, conforme o art. 9º da LC nº 222/2025). O simulador deste site faz a estimativa; o valor final deve ser confirmado por você ou pelo seu contador."
    },
    {
      q: "O que significa imposto devido?",
      a: "É o valor total do imposto calculado na declaração anual, antes de descontar o que já foi retido na fonte ou pago ao longo do ano (carnê-leão, por exemplo). Não é o “saldo a pagar” nem o valor da restituição. Na declaração, ele aparece no resumo como “Imposto devido”."
    },
    {
      q: "Posso contribuir se tiver imposto a restituir?",
      a: "Sim, desde que exista imposto devido. Ter restituição significa apenas que você pagou mais do que devia ao longo do ano. Nesse caso, a contribuição declarada corretamente tende a aumentar o valor da restituição, dentro do limite legal."
    },
    {
      q: "A contribuição representa um custo adicional?",
      a: "Dentro do limite e cumpridas as condições legais, o valor contribuído é deduzido do imposto devido: você recupera esse valor como restituição maior ou saldo a pagar menor. Atenção a dois pontos: o desembolso acontece antes, no momento da doação; e qualquer valor que ultrapasse o limite não é deduzido."
    },
    {
      q: "Posso contribuir com qualquer valor?",
      a: "Sim. Não há valor mínimo para contribuir. Para fins de dedução, porém, vale o limite de 7% do imposto devido (compartilhado com outros incentivos). Valores acima disso são bem-vindos, mas o excedente não é abatido do imposto."
    },
    {
      q: "Quando devo realizar a contribuição?",
      a: "A contribuição é deduzida na declaração referente ao ano-calendário em que foi feita: uma contribuição realizada em 2026 entra na declaração entregue em 2027. Por isso, para aproveitar a dedução de um ano, faça o depósito até o fim daquele ano — de preferência sem deixar para os últimos dias de dezembro, por causa de compensação bancária e emissão do recibo. Não confunda com o prazo do projeto: 15/09/2027 é a data-limite para o projeto receber recursos, não o prazo da sua declaração."
    },
    {
      q: "Como recebo o comprovante?",
      a: "Após o depósito na conta específica do projeto, envie o comprovante e seus dados (nome completo e CPF) à equipe pelo WhatsApp oficial. O Clube de Xadrez de Goiás, proponente do projeto, emite o recibo oficial da contribuição, que você deve guardar junto com a declaração."
    },
    {
      q: "Como declaro a contribuição?",
      a: "Na declaração do ano seguinte, informe a contribuição na ficha “Doações Efetuadas”, com o código 43 (Incentivo ao Desporto), o CNPJ do proponente (26.337.309/0001-65) e o valor. Confira sempre o código vigente no programa da Receita Federal daquele ano. O Ministério do Esporte também informa as doações à Receita Federal."
    },
    {
      q: "Posso apoiar outros projetos incentivados?",
      a: "Sim. Você pode distribuir sua contribuição entre vários projetos, desde que a soma respeite o limite legal e os limites compartilhados com outros incentivos."
    },
    {
      q: "Empresas também podem contribuir?",
      a: "Sim. Empresas tributadas pelo lucro real podem deduzir contribuições a projetos esportivos aprovados: até 2% do IRPJ devido até o ano-calendário de 2027 e 3% a partir de 2028, conforme a LC nº 222/2025. Fale com a equipe pelo canal empresarial para receber as orientações específicas."
    },
    {
      q: "Como verificar se o projeto está aprovado?",
      a: "A aprovação foi publicada no Diário Oficial da União de 24/09/2025 (Deliberação nº 1.762), com o processo nº 71000.066738/2025-44. Você pode consultar a publicação no portal da Imprensa Nacional e verificar a autenticidade do documento oficial. Na seção “Transparência” deste site estão os dados e os links de verificação."
    },
    {
      q: "Qual é o prazo de captação?",
      a: "O prazo de captação publicado no Diário Oficial da União vai até 15/09/2027. Esse é o período em que o projeto pode receber contribuições. Para a sua dedução, o que importa é o ano-calendário em que a contribuição for feita."
    }
  ]
};
