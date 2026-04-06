const chatLog = document.querySelector("#chat-log");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const resetButton = document.querySelector("#reset-chat");
const triggerButtons = document.querySelectorAll(".topic-trigger");

const topicPrompts = {
  salario: "Quero saber sobre salario e holerite",
  ponto: "Tenho duvida sobre ponto e jornada",
  beneficios: "Quero entender os beneficios",
  contatos: "Como encontro pessoas e documentos?",
  carreira: "Como funciona carreira e desenvolvimento?",
  politicas: "Quais sao as politicas internas?"
};

const knowledgeBase = [
  {
    id: "salario",
    title: "Salario e pagamentos",
    keywords: ["salario", "pagamento", "recebimento", "5 dia util", "quinto dia util", "folha"],
    response:
      "O salario cai no 5o dia util de cada mes. Se estiver conferindo o fechamento da folha ou planejando contas, esse e o marco principal."
  },
  {
    id: "holerite",
    title: "Holerite e contracheque",
    keywords: ["holerite", "contracheque", "documento de pagamento", "comprovante salarial"],
    response:
      "Seu holerite fica no aplicativo PontoMais, na aba de documentos. Se nao aparecer por la, vale acionar RH para verificar a liberacao."
  },
  {
    id: "erro-pagamento",
    title: "Erro no pagamento",
    keywords: [
      "erro pagamento",
      "erro no pagamento",
      "pagaram errado",
      "pagamento errado",
      "valor errado",
      "nao caiu",
      "nao recebi",
      "deposito errado"
    ],
    response:
      "Se houve erro no pagamento, envie os detalhes para financeiro.rh@beautybrazil.com.br. Buddy pode orientar, mas a correcao precisa passar pelo Financeiro/RH."
  },
  {
    id: "pontomais",
    title: "App de ponto",
    keywords: ["pontomais", "app de ponto", "login ponto", "jornada", "registro de ponto"],
    response:
      "O app de ponto da Beauty Brazil e o PontoMais. O login chega no e-mail corporativo no primeiro dia."
  },
  {
    id: "ajuste-ponto",
    title: "Esqueci de bater o ponto",
    keywords: [
      "esqueci de bater",
      "ajuste manual",
      "corrigir ponto",
      "ajustar ponto",
      "ajusto ponto",
      "ponto esquecido",
      "nao bati o ponto",
      "bati errado",
      "esqueci o ponto"
    ],
    response:
      "Acontece. O ajuste manual deve ser solicitado diretamente no PontoMais, e o gestor faz a aprovacao."
  },
  {
    id: "almoco",
    title: "Intervalo de almoco",
    keywords: ["almoco", "intervalo", "1 hora", "horario de almoco", "pausa"],
    response:
      "O intervalo de almoco e de 1 hora, com flexibilidade. A orientacao do guia e alinhar com o squad para a operacao nao parar."
  },
  {
    id: "vr-va",
    title: "VR e VA",
    keywords: ["vr", "va", "vale refeicao", "vale alimentacao", "beneficio alimentacao", "cartao beneficio"],
    response:
      "Os creditos de VR e VA caem mensalmente. Se houver problema com o cartao ou saldo, a referencia citada no guia e Mariana Costa. O documento nao informa o e-mail dela, entao vale usar o canal interno indicado pelo RH."
  },
  {
    id: "plano-saude",
    title: "Dependentes no plano de saude",
    keywords: ["dependente", "plano de saude", "familia", "certidao", "casamento", "nascimento", "incluir no plano", "cadastro dependente"],
    response:
      "Para incluir familia no plano de saude, envie a certidao de nascimento ou casamento para Mariana Costa. Depois disso, ela encaminha os formularios da operadora. Como o guia nao traz o e-mail dela, use o canal interno ja adotado pelo RH."
  },
  {
    id: "gympass",
    title: "Gympass e academia",
    keywords: ["gympass", "academia", "wellhub", "beneficio fitness"],
    response:
      "A Beauty Brazil tem esse beneficio e orienta consultar os planos ativos no Notion, na aba Beneficios."
  },
  {
    id: "organograma",
    title: "Organograma",
    keywords: ["organograma", "estrutura", "quem responde para quem", "arvore da beleza"],
    response:
      "O organograma aparece como Arvore da Beleza no Notion, e tambem pode estar nos arquivos do canal Geral do Teams."
  },
  {
    id: "lista-contatos",
    title: "Lista de contatos",
    keywords: ["achar colega", "lista global", "contatos", "ramal", "email de alguem", "procurar pessoa"],
    response:
      "A Lista Global de Contatos fica fixada no Notion e no canal Geral do Teams. Voce pode buscar por nome ou area."
  },
  {
    id: "declaracao-vinculo",
    title: "Declaracao de vinculo",
    keywords: ["declaracao", "vinculo", "documento oficial", "comprovante de trabalho", "carta de trabalho"],
    response:
      "Declaracoes de vinculo devem ser pedidas ao time de Gente & Cultura pelo e-mail gente@beautybrazil.com.br. O prazo informado no guia e de ate 48 horas."
  },
  {
    id: "feedback",
    title: "Feedback e avaliacao",
    keywords: ["feedback", "feedbacks", "avaliacao", "desempenho", "1:1", "one on one", "quinzenal"],
    response:
      "As avaliacoes oficiais acontecem a cada 6 meses. Alem disso, o guia recomenda conversas 1:1 com o gestor a cada 15 dias."
  },
  {
    id: "educacao",
    title: "Verba educacional",
    keywords: ["curso", "educacao", "treinamento", "verba anual", "desenvolvimento", "aprovacao de curso"],
    response:
      "Existe verba anual para educacao. A proposta deve ser apresentada para Ana Silva pelo canal gente@beautybrazil.com.br para aprovacao."
  },
  {
    id: "dress-code",
    title: "Dress code",
    keywords: ["dress code", "uniforme", "roupa", "o que vestir", "vestimenta"],
    response:
      "Nao ha uniforme. A orientacao e se expressar com bom senso e aproveitar os produtos da marca quando fizer sentido."
  },
  {
    id: "desconto",
    title: "Desconto de funcionario",
    keywords: ["desconto", "funcionario", "codigo de desconto", "produtos", "50%"],
    response:
      "O desconto de funcionario e de 50% em batons, perfumes e toda a linha. O codigo e divulgado mensalmente no Teams, no canal de avisos."
  },
  {
    id: "reembolso",
    title: "Reembolso de despesas",
    keywords: ["reembolso", "despesas", "nota fiscal", "planilha de reembolso", "dia 20"],
    response:
      "Para reembolso, anexe as notas na planilha de reembolsos do Notion e envie para financeiro.rh@beautybrazil.com.br ate o dia 20 de cada mes."
  },
  {
    id: "beneficios",
    title: "Resumo de beneficios",
    keywords: ["beneficios", "beneficio", "vantagens", "mimos"],
    response:
      "Os beneficios destacados no guia incluem VR/VA com credito mensal, inclusao de dependentes no plano de saude, acesso aos planos de academia no Notion e desconto de funcionario nos produtos."
  },
  {
    id: "contatos",
    title: "Canais e contatos",
    keywords: ["contato", "rh", "gente e cultura", "quem falar", "quem procurar"],
    response:
      "Os canais mais claros do guia sao gente@beautybrazil.com.br para Gente & Cultura e financeiro.rh@beautybrazil.com.br para temas financeiros e de reembolso. Para VR/VA e plano, o nome citado e Mariana Costa."
  },
  {
    id: "carreira",
    title: "Carreira",
    keywords: ["carreira", "crescimento", "desenvolvimento", "promocao"],
    response:
      "No onboarding, a frente de carreira cobre avaliacoes semestrais, 1:1 quinzenal com lideranca e verba anual para educacao mediante aprovacao."
  },
  {
    id: "politicas",
    title: "Politicas internas",
    keywords: ["politicas", "internas", "regras", "dress", "desconto", "reembolso"],
    response:
      "As politicas internas principais no guia sao dress code sem uniforme, desconto de funcionario com codigo mensal no Teams e fluxo de reembolso via Notion + Financeiro/RH."
  }
];

const defaultSuggestions = [
  "Quando cai o salario?",
  "Onde vejo meu holerite?",
  "Como ajusto um ponto esquecido?",
  "Quero saber sobre beneficios",
  "Como pedir declaracao de vinculo?"
];

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s:@.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findAnswer(userText) {
  const normalized = normalize(userText);
  if (!normalized) {
    return {
      title: "Boas-vindas",
      response:
        "Pode mandar a pergunta do jeito que for mais natural. Eu consigo ajudar com salario, ponto, beneficios, contatos, carreira e politicas internas."
    };
  }

  let bestMatch = null;

  for (const item of knowledgeBase) {
    let score = 0;

    for (const keyword of item.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.split(" ").length > 1 ? 3 : 2;
      }
    }

    if (score > 0 && (!bestMatch || score > bestMatch.score)) {
      bestMatch = { ...item, score };
    }
  }

  if (bestMatch) {
    return bestMatch;
  }

  if (normalized.includes("oi") || normalized.includes("ola") || normalized.includes("bom dia")) {
    return {
      title: "Apresentacao",
      response:
        "Oi! Eu sou o Buddy. Posso te orientar sobre onboarding, pagamento, PontoMais, beneficios, contatos internos, desenvolvimento e politicas da Beauty Brazil."
    };
  }

  return {
    title: "Escalonamento",
    response:
      "Ainda nao achei uma resposta exata para isso no guia que recebi. Se for um tema de Gente & Cultura, use gente@beautybrazil.com.br. Se for financeiro, pagamento ou reembolso, use financeiro.rh@beautybrazil.com.br. Se quiser, tente reformular com palavras como salario, ponto, beneficios, declaracao, desconto ou reembolso."
  };
}

function getSuggestions(answerId) {
  const map = {
    salario: ["Onde vejo meu holerite?", "Tive erro no pagamento"],
    holerite: ["Quando cai o salario?", "Tive erro no pagamento"],
    "erro-pagamento": ["Quando cai o salario?", "Como pedir reembolso?"],
    pontomais: ["Esqueci de bater o ponto", "Quanto tempo de almoco eu tenho?"],
    "ajuste-ponto": ["Qual e o app de ponto?", "Quanto tempo de almoco eu tenho?"],
    almoco: ["Esqueci de bater o ponto", "Qual e o app de ponto?"],
    "vr-va": ["Como incluir dependente no plano?", "Tem Gympass?"],
    "plano-saude": ["Quero saber sobre beneficios", "Tem Gympass?"],
    gympass: ["Quero saber sobre beneficios", "Como encontro o organograma?"],
    organograma: ["Como achar um colega?", "Como pedir declaracao de vinculo?"],
    "lista-contatos": ["Como encontro o organograma?", "Como pedir declaracao de vinculo?"],
    "declaracao-vinculo": ["Como achar um colega?", "Quero saber sobre carreira"],
    feedback: ["A empresa paga meu curso?", "Quero saber sobre carreira"],
    educacao: ["Como funcionam os feedbacks?", "Quero saber sobre carreira"],
    "dress-code": ["Como funciona o desconto de funcionario?", "Como pedir reembolso?"],
    desconto: ["Qual e o dress code?", "Como pedir reembolso?"],
    reembolso: ["Tive erro no pagamento", "Qual e o dress code?"],
    beneficios: ["Como incluir dependente no plano?", "Tem Gympass?"],
    contatos: ["Como pedir declaracao de vinculo?", "Como achar um colega?"],
    carreira: ["Como funcionam os feedbacks?", "A empresa paga meu curso?"],
    politicas: ["Qual e o dress code?", "Como funciona o desconto de funcionario?"]
  };

  return map[answerId] || defaultSuggestions.slice(0, 2);
}

function createMessageElement(role, text, options = {}) {
  const wrapper = document.createElement("article");
  wrapper.className = `message ${role}`;

  const meta = document.createElement("div");
  meta.className = "message-meta";
  meta.textContent = role === "assistant" ? options.title || "Buddy" : "Voce";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  wrapper.append(meta, bubble);

  if (role === "assistant" && options.suggestions?.length) {
    const suggestionRow = document.createElement("div");
    suggestionRow.className = "suggestions";

    for (const suggestion of options.suggestions) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "suggestion-button";
      button.textContent = suggestion;
      button.addEventListener("click", () => handleUserMessage(suggestion));
      suggestionRow.appendChild(button);
    }

    wrapper.appendChild(suggestionRow);
  }

  return wrapper;
}

function appendMessage(role, text, options = {}) {
  const element = createMessageElement(role, text, options);
  chatLog.appendChild(element);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function bootConversation() {
  chatLog.innerHTML = "";
  appendMessage(
    "assistant",
    "Oi! Eu sou o Buddy, o guia de onboarding da Beauty Brazil.\n\nPosso responder sobre salario, holerite, PontoMais, beneficios, contatos internos, carreira e politicas. Se voce preferir, clique em um tema acima ou pergunte com suas palavras.",
    {
      title: "Buddy",
      suggestions: defaultSuggestions.slice(0, 3)
    }
  );
}

function handleUserMessage(rawText) {
  const userText = rawText.trim();
  if (!userText) {
    return;
  }

  appendMessage("user", userText);

  const answer = findAnswer(userText);
  window.setTimeout(() => {
    appendMessage("assistant", answer.response, {
      title: answer.title,
      suggestions: getSuggestions(answer.id)
    });
  }, 180);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  handleUserMessage(chatInput.value);
  chatInput.value = "";
  chatInput.focus();
});

resetButton.addEventListener("click", bootConversation);

triggerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const query = button.dataset.query || topicPrompts[button.dataset.topic] || button.textContent;
    handleUserMessage(query);
  });
});

bootConversation();
