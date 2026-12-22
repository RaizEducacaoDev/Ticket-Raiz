(async () => {
  "use strict";

  const producao = "https://raizeducacao.zeev.it";
  const caminhoAtual = () => location.pathname.replace(/\/$/, "");
  if (location.origin !== producao) return;

  async function perfilAutorizado() {
    try {
      const resposta = await fetch("/my/profile?embed=1", { cache: "no-store" });
      const origemPerfil = new URL(resposta.url, producao);
      if (!resposta.ok || origemPerfil.origin !== producao || origemPerfil.pathname !== "/my/profile") return false;

      const perfil = new DOMParser().parseFromString(await resposta.text(), "text/html");
      const identificador = perfil.querySelector('input[type="hidden"]#userId')?.value;
      const idUsuario = Number(identificador?.match(/(?:^|\/)(\d+)$/)?.[1]);
      return Number.isSafeInteger(idUsuario) && idUsuario > 0;
    } catch {
      return false;
    }
  }

  function observarPrazosEFluxos() {
    const host = document.querySelector("#dockBodyHost") || document.body;
    if (!host) return;

    let relatorioAnterior = null;
    let carregado = false;
    const observar = new MutationObserver(carregarAbaPrazos);
    function carregarAbaPrazos() {
      if (carregado) return;
      const relatorio = caminhoAtual() === "/report/my" ? host.querySelector(".instances-report:has(#crudList)") : null;
      if (relatorioAnterior === relatorio) return;
      relatorioAnterior = relatorio;
      if (!relatorio) return;
      void perfilAutorizado().then((autorizado) => {
        if (!autorizado || carregado || relatorioAnterior !== relatorio || !relatorio.isConnected) return;
        carregado = true;
        observar.disconnect();
        window.removeEventListener("popstate", carregarAbaPrazos);
        const script = document.createElement("script");
        script.src = "https://acompanhar-workflow-piloto-prd.vercel.app/zeev-prd-flow-tab.js";
        document.head.append(script);
      });
    }
    observar.observe(host, { childList: true, subtree: true });
    window.addEventListener("popstate", carregarAbaPrazos);
    carregarAbaPrazos();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observarPrazosEFluxos, { once: true });
  } else {
    observarPrazosEFluxos();
  }

  const legado = caminhoAtual() === "/my/services-legacy";
  // O catálogo nativo legado já pertence à sessão autenticada.
  // Aguarde somente sua montagem para que os cards apareçam sem uma segunda consulta de perfil.
  if (!legado && (caminhoAtual() !== "/my/services" || !await perfilAutorizado())) return;

  // No layout legado, o catálogo pode estar no iframe do Zeev.
  const janelaDaRota = legado && window.frameElement?.id === "dockLegacyFrame" ? window.parent : window;
  const endereco = janelaDaRota.location;
  const idPainel = "raiz-catalogo-escolas";
  const prefixoRota = "#raiz-escolas/";
  const filtroCategorias = legado ? "#containerTeams" : "#teamFiltersDesktop, #teamFiltersMobile, #teamPickerList";
  const seletorBusca = legado ? "#txtSearch" : "#appSearchInput";
  const inicio = { inicio: true };

  // O nome e a versão distinguem os aplicativos nativos com títulos iguais.
  const aplicativos = {
    105: ["[Comercial] Solicitação de desconto", 1],
    106: ["[Comercial] Solicitação de promoções", 1],
    107: ["[Comercial] Viabilidade econômica: turma, projeto ou produto", 1],
    108: ["[Comercial] Criação de plano de pagamento / serviço", 1],
    109: ["[Operações] Solicitação de Uber e Onfly", 1],
    112: ["[Operações] Gestão de frota", 1],
    120: ["[Cobrança] Negociação e acordos via secretaria", 1],
    125: ["[DP] Solicitações", 1],
    126: ["[P&C] Movimentação de pessoal", 1],
    128: ["[P&C] Educação Corporativa", 1],
    129: ["[P&C] Solicitação de comunicação interna", 1],
    131: ["[Atendimento] Solicitação de treinamento (Totvs)", 1],
    140: ["[Operações] Solicitação de frete ou motoboy", 1],
    154: ["[Atendimento] Alteração de vencimento", 1],
    157: ["[Atendimento] Correção de lançamento / plano de pagamento", 1],
    163: ["[P&C] Solicitação de pagamento de premiação", 1],
    167: ["[Financeiro] Emissão de nota fiscal", 1],
    169: ["[Financeiro] Solicitação de cadastro", 1],
    173: ["[Operações] Solicitações ao almoxarifado", 1],
    200: ["[Comercial] Desabilitação de série para renovação", 1],
    203: ["[Jurídico] Solicitações", 1],
    215: ["[Operações] Solicitação de Manutenção", 2],
    216: ["[Comercial] Planejamento Comercial", 1],
    227: ["[TI] Suporte Portal de Matrículas", 1],
    234: ["[Financeiro] Baixa de pagamento e vinculação de nota de crédito", 1],
    238: ["[CMEF] Solicitações de Mídia e Eventos", 1],
    242: ["[Comercial] Solicitações Mais Raiz", 1],
    255: ["[Comercial] Solicitações Marketplace", 1],
    260: ["[P&C] Admissão, recrutamento e seleção", 2],
    266: ["[BI] Solicitações Business Intelligence", 2],
    268: ["[Processos] Solicitações Ticket Raiz", 2],
    411: ["[Tecnologia] Solicitações Sistemas", 2],
    272: ["[DP] Suporte Informe de Rendimentos", 1],
    273: ["[Performance] CRM Solicitações", 3],
    283: ["[CMEF] Experiencia da Família", 1],
    293: ["[Atendimento] Cancelamento de matrícula parcela reembolso", 2],
    299: ["[Financeiro] Solicitações Financeiras", 4],
    307: ["[Operações] Solicitações Área de Contratos", 1],
    312: ["[TRF] Solicitação de acesso ao codex", 2],
    334: ["[TRF] Suporte aos aplicativos externos", 1],
    365: ["[Operações] Solicitação de compras", 2],
    372: ["[P&C] Solicitação de desligamento de colaborador", 2],
    393: ["[Operações] Serviços Terceirizados, Assistência Técnica e Utilidades", 1],
    410: ["Raiz no Plano - Projetos e suporte", 1],
    267: ["[TI] Solicitações Infraestrutura", 1]
  };
  const categorias = {
    tecnologia: {
      nome: "Tecnologia",
      descricao: "Sistemas, internet, equipamentos e dados.",
      assuntos: [
        {
          "id": "totvs", "nome": "TOTVS", "descricao": "Pedir acesso, relatar erro ou aprender a usar o sistema.", "area": "TI · Sistemas",
          "pergunta": "O que você precisa fazer no TOTVS?",
          "aplicativos": [
            [411, "Preciso de permissão, uma tela apresenta erro ou algo que eu usava parou de funcionar.", "Pedir acesso ou resolver um erro"],
            [131, "Consigo entrar no sistema e quero orientação para realizar uma atividade, como lançar notas.", "Aprender a fazer uma atividade"]
          ]
        },
        {"id": "layers", "nome": "Layers", "descricao": "Resolver falhas de acesso ou de funcionamento na plataforma.", "area": "TI · Sistemas", "aplicativos": [[411, "Suporte técnico ao Layers. Informe que sua solicitação é sobre o Layers."]]},
        {"id": "portal", "nome": "Portal de Matrículas", "descricao": "Resolver um erro de acesso ou de envio no portal.", "area": "TI · Sistemas", "aplicativos": [[227, "Resolver um erro de acesso ou de envio no portal."]]},
        {"id": "infra", "nome": "Internet, acessos e equipamentos", "descricao": "Corrigir problemas de rede, computador, impressora ou acesso à infraestrutura.", "area": "TI · Infraestrutura", "aplicativos": [[267, "Corrigir problemas de rede, computador, impressora ou acesso à infraestrutura."]]},
        {"id": "ticket", "nome": "Ticket Raiz (Zeev)", "descricao": "Consultar um protocolo, ajustar um acesso ou resolver um problema no atendimento.", "area": "Transformação · Processos", "aplicativos": [[268, "Consultar um protocolo, ajustar um acesso ou resolver um problema no atendimento."]]},
        {"id": "bi", "nome": "Dados e relatórios (BI)", "descricao": "Pedir painel, extração, análise ou ajuste de indicador.", "area": "Transformação · BI", "aplicativos": [[266, "Pedir painel, extração, análise ou ajuste de indicador."]]},
        {"id": "codex", "nome": "Codex", "descricao": "Solicitar atendimento para acesso ao Codex corporativo.", "area": "Transformação", "aplicativos": [[312, "Solicitar atendimento para acesso ao Codex corporativo."]]},
        {"id": "raiz-no-plano", "nome": "Suporte ao Raiz no Plano", "descricao": "Solicitar o cadastro de um projeto ou relatar um problema na plataforma.", "area": "Transformação", "aplicativos": [[410, "Solicitar o cadastro de um projeto ou relatar um problema na plataforma."]]},
        {"id": "apps", "nome": "Outros sistemas e aplicativos", "descricao": "Pedir suporte a um sistema que não aparece entre as opções de Tecnologia.", "area": "TI · Sistemas", "aplicativos": [[411, "Sistema corporativo atendido por TI que não possui uma entrada própria no menu."], [334, "Suporte a um aplicativo externo atendido por Transformação. Informe o nome do aplicativo."]]}
      ]
    },
    alunos_e_familias: {
      nome: "Alunos e famílias",
      descricao: "Matrícula, mensalidades e atendimento às famílias.",
      assuntos: [
        {"id": "mens", "nome": "Mensalidades e lançamentos", "descricao": "Alterar vencimento, corrigir parcelas ou registrar um pagamento de família.", "area": "Atendimento às Secretarias", "aplicativos": [[154, "Mudança na data de vencimento de uma ou mais parcelas."], [157, "Correção de lançamento ou do plano de pagamento, inclusive ajuste de parcela após desconto."], [234, "Pagamento da família a reconhecer ou nota de crédito a vincular."]]},
        {"id": "acordo", "nome": "Negociação de débitos", "descricao": "Solicitar acordo ou parcelamento de débito de uma família.", "area": "Cobrança", "aplicativos": [[120, "Solicitar acordo ou parcelamento de débito de uma família."]]},
        {"id": "cancel", "nome": "Cancelamento e devolução", "descricao": "Cancelar matrícula ou parcela, solicitar estorno ou restituição à família.", "area": "Atendimento às Secretarias", "aplicativos": [[293, "Cancelar matrícula ou parcela, solicitar estorno ou restituição à família."]]},
        {"id": "mais", "nome": "Mais Raiz e atividades extras", "descricao": "Ajustar vagas, grade, cobranças ou matrícula de uma atividade do Mais Raiz.", "area": "Comercial · Mais Raiz", "aplicativos": [[242, "Ajustar vagas, grade, cobranças ou matrícula de uma atividade do Mais Raiz."]]},
        {"id": "market", "nome": "Marketplace escolar", "descricao": "Cadastrar produto ou atividade e ajustar a oferta no Marketplace.", "area": "Comercial · Marketplace", "aplicativos": [[255, "Cadastrar produto ou atividade e ajustar a oferta no Marketplace."]]},
        {"id": "familia", "nome": "Atendimento à família", "descricao": "Pedir apoio para conduzir um atendimento ou tratar a experiência de uma família.", "area": "Experiência da Família (CMEF)", "aplicativos": [[283, "Pedir apoio para conduzir um atendimento ou tratar a experiência de uma família."]]}
      ]
    },
    financeiro_da_unidade: {
      nome: "Financeiro da unidade",
      descricao: "Pagamentos, reembolsos, notas e fornecedores.",
      assuntos: [
        {"id": "pag", "nome": "Pagamentos e comprovantes", "descricao": "Solicitar pagamento a fornecedor ou acompanhar um comprovante.", "area": "Financeiro · Contas a Pagar", "aplicativos": [[299, "Pagamento da unidade, acompanhamento ou pedido de comprovante."]]},
        {"id": "reemb", "nome": "Reembolso, adiantamento e fundo fixo", "descricao": "Acertar despesas da unidade ou de quem trabalha nela.", "area": "Financeiro · Contas a Pagar", "aplicativos": [[299, "Reembolso de despesa da unidade, adiantamento ou reposição de fundo fixo."]]},
        {"id": "nota", "nome": "Emissão de nota fiscal", "descricao": "Solicitar a emissão de uma nota por serviço prestado ou cobrança realizada.", "area": "Fiscal", "aplicativos": [[167, "Solicitar a emissão de uma nota por serviço prestado ou cobrança realizada."]]},
        {"id": "cad", "nome": "Cadastro de fornecedor ou parceiro", "descricao": "Criar ou atualizar um cadastro financeiro.", "area": "Financeiro · Cadastro", "aplicativos": [[169, "Criar ou atualizar um cadastro financeiro."]]}
      ]
    },
    compras_e_estrutura: {
      nome: "Compras e estrutura",
      descricao: "Materiais, manutenção, transporte e viagens.",
      assuntos: [
        {"id": "compras", "nome": "Comprar materiais e serviços", "descricao": "Pedir uma aquisição, inclusive material didático ou equipamento.", "area": "Operações · Compras", "aplicativos": [[365, "Pedir uma aquisição, inclusive material didático ou equipamento."]]},
        {"id": "almox", "nome": "Retirar material do almoxarifado", "descricao": "Pedir reposição, retirada ou envio de um item de estoque.", "area": "Operações · Almoxarifado", "aplicativos": [[173, "Pedir reposição, retirada ou envio de um item de estoque."]]},
        {"id": "pred", "nome": "Manutenção da escola", "descricao": "Pedir reparo elétrico, hidráulico, civil ou de refrigeração.", "area": "Operações · Manutenção", "aplicativos": [[215, "Pedir reparo elétrico, hidráulico, civil ou de refrigeração."]]},
        {"id": "terc", "nome": "Serviços terceirizados e utilidades", "descricao": "Solicitar assistência técnica, utilidade ou atendimento de serviço contratado.", "area": "Operações · Serviços Terceirizados", "aplicativos": [[393, "Solicitar assistência técnica, utilidade ou atendimento de serviço contratado."]]},
        {"id": "frete", "nome": "Frete e motoboy", "descricao": "Pedir coleta ou entrega de um item entre endereços.", "area": "Operações · Logística", "aplicativos": [[140, "Pedir coleta ou entrega de um item entre endereços."]]},
        {"id": "viagem", "nome": "Viagem, Uber e frota", "descricao": "Solicitar deslocamento ou atendimento para um veículo da instituição.", "area": "Operações · Transportes", "aplicativos": [[109, "Uber corporativo ou viagem pelo Onfly."], [112, "Uso, manutenção ou atendimento de veículo da frota."]]}
      ]
    },
    pessoas_e_carreira: {
      nome: "Pessoas e carreira",
      descricao: "Admissão, folha, movimentações e desenvolvimento.",
      assuntos: [
        {"id": "vaga", "nome": "Vaga e admissão", "descricao": "Abrir uma vaga, acompanhar a seleção ou iniciar a admissão.", "area": "Pessoas e Cultura · Recrutamento e Seleção", "aplicativos": [[260, "Abrir uma vaga, acompanhar a seleção ou iniciar a admissão."]]},
        {"id": "mov", "nome": "Alteração de cargo, jornada ou unidade", "descricao": "Pedir promoção, transferência ou mudança de carga horária e gestor.", "area": "Pessoas e Cultura", "aplicativos": [[126, "Pedir promoção, transferência ou mudança de carga horária e gestor."]]},
        {"id": "folha", "nome": "Folha, benefícios e documentos", "descricao": "Tratar pagamento, férias, benefícios e informe de rendimentos.", "area": "Departamento Pessoal", "aplicativos": [[125, "Folha, férias, benefícios e demais documentos do colaborador."], [272, "Dúvida ou solicitação específica sobre informe de rendimentos."]]},
        {"id": "deslig", "nome": "Desligamento", "descricao": "Comunicar ou solicitar orientação sobre o desligamento de um colaborador.", "area": "Pessoas e Cultura", "aplicativos": [[372, "Comunicar ou solicitar orientação sobre o desligamento de um colaborador."]]},
        {"id": "educ", "nome": "Treinamento e desenvolvimento", "descricao": "Pedir capacitação para o time da escola.", "area": "Pessoas e Cultura · Educação Corporativa", "aplicativos": [[128, "Pedir capacitação para o time da escola."]]},
        {"id": "prem", "nome": "Pagamento de premiação", "descricao": "Solicitar o pagamento de bônus ou gratificação já identificada.", "area": "Pessoas e Cultura", "aplicativos": [[163, "Solicitar o pagamento de bônus ou gratificação já identificada."]]}
      ]
    },
    captacao_e_comunicacao: {
      nome: "Captação e comunicação",
      descricao: "Ofertas, campanhas, CRM e eventos.",
      assuntos: [
        {"id": "desc", "nome": "Descontos e promoções", "descricao": "Analisar desconto individual ou aplicar uma promoção comercial.", "area": "Comercial", "aplicativos": [[105, "Pedido de desconto individual, sujeito à análise comercial."], [106, "Aplicação de promoção ou condição de uma campanha."]]},
        {"id": "oferta", "nome": "Planos, ofertas e renovação", "descricao": "Criar plano de pagamento ou alterar a oferta de uma série na renovação.", "area": "Comercial", "aplicativos": [[108, "Criação ou personalização de plano de pagamento ou serviço."], [200, "Retirada de série da oferta de renovação."]]},
        {"id": "capt", "nome": "Planejamento de captação e novas turmas", "descricao": "Planejar captação ou avaliar se é viável abrir turma, produto ou projeto.", "area": "Comercial", "aplicativos": [[107, "Avaliação de viabilidade de turma, projeto ou produto."], [216, "Planejamento de captação, cronograma ou ação comercial."]]},
        {"id": "crm", "nome": "CRM e campanhas de captação", "descricao": "Solicitar disparos, segmentar uma base ou pedir apoio com o CRM.", "area": "Performance · CRM", "aplicativos": [[273, "Solicitar disparos, segmentar uma base ou pedir apoio com o CRM."]]},
        {"id": "midia", "nome": "Mídia e eventos", "descricao": "Pedir apoio de comunicação para uma divulgação ou evento da escola.", "area": "Comunicação e Marketing (CMEF)", "aplicativos": [[238, "Pedir apoio de comunicação para uma divulgação ou evento da escola."]]},
        {"id": "interna", "nome": "Comunicação com colaboradores", "descricao": "Solicitar a divulgação interna de um comunicado, campanha ou evento.", "area": "Pessoas e Cultura · Comunicação Interna", "aplicativos": [[129, "Solicitar a divulgação interna de um comunicado, campanha ou evento."]]}
      ]
    },
    contratos_e_juridico: {
      nome: "Contratos e jurídico",
      descricao: "Gestão de contratos, pareceres e notificações.",
      assuntos: [
        {"id": "contr", "nome": "Gestão de contratos", "descricao": "Pedir apoio para acompanhar um contrato ou tratar uma demanda com a área de Contratos.", "area": "Operações · Contratos", "aplicativos": [[307, "Pedir apoio para acompanhar um contrato ou tratar uma demanda com a área de Contratos."]]},
        {"id": "legal", "nome": "Orientação jurídica e notificações", "descricao": "Pedir parecer, análise de cláusula ou apoio com uma notificação.", "area": "Jurídico", "aplicativos": [[203, "Pedir parecer, análise de cláusula ou apoio com uma notificação."]]}
      ]
    }
  };

  const compararTitulos = new Intl.Collator("pt-BR").compare;
  const categoriasOrdenadas = Object.entries(categorias).sort(([, primeira], [, segunda]) =>
    compararTitulos(primeira.nome, segunda.nome)
  );

  const estilo = `
#raiz-catalogo-escolas,
#containerSearch[data-raiz-busca-legada],
.my-services[data-raiz-menu-filtros] #filterform {
  --raiz-texto: #253446;
  --raiz-secundario: #536477;
  --raiz-superficie: #fff;
  --raiz-superficie-suave: #f6fbf8;
  --raiz-borda: #dbe4e7;
  --raiz-destaque: #14664d;
  --raiz-destaque-suave: #e9f6ef;
  --raiz-hover: #93c2ab;
  --raiz-sombra: 0 2px 5px rgb(31 57 67 / 5%);
}
#raiz-catalogo-escolas {
  color: var(--raiz-texto);
  margin: 1.2rem 0 2rem;
}
:is([data-bs-theme="dark"], [data-theme="dark"])
  :is(#raiz-catalogo-escolas, #containerSearch[data-raiz-busca-legada], .my-services[data-raiz-menu-filtros] #filterform) {
  --raiz-texto: #e7eef4;
  --raiz-secundario: #afbeca;
  --raiz-superficie: #242e37;
  --raiz-superficie-suave: #243631;
  --raiz-borda: #3c4c57;
  --raiz-destaque: #a3e2c0;
  --raiz-destaque-suave: #29483d;
  --raiz-hover: #599b7e;
  --raiz-sombra: 0 2px 5px rgb(0 0 0 / 18%);
}
#containerSearch[data-raiz-busca-legada] {
  padding: 0 !important;
  border: 0;
  background: transparent !important;
}
#containerSearch[data-raiz-busca-legada] .input-group {
  flex-wrap: nowrap;
  gap: .25rem;
  padding: .25rem;
  background: var(--raiz-superficie);
  border: 1px solid var(--raiz-borda);
  border-radius: .8rem;
  box-shadow: var(--raiz-sombra);
}
#containerSearch[data-raiz-busca-legada] .input-group:focus-within {
  outline: 2px solid var(--raiz-destaque);
  outline-offset: 2px;
}
#containerSearch[data-raiz-busca-legada] #txtSearch {
  min-width: 0;
  height: 2.75rem;
  padding: .5rem .75rem;
  border: 0;
  border-radius: .55rem;
  background: transparent;
  color: var(--raiz-texto);
  font-size: 1rem !important;
  box-shadow: none !important;
}
#containerSearch[data-raiz-busca-legada] #txtSearch::placeholder {
  color: var(--raiz-secundario) !important;
  opacity: 1;
}
#containerSearch[data-raiz-busca-legada] .input-group-append { margin-left: 0; }
#containerSearch[data-raiz-busca-legada] #btnSearch {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: .55rem;
  background: var(--raiz-destaque-suave);
  color: var(--raiz-destaque);
}
#containerSearch[data-raiz-busca-legada] #btnSearch:hover { border-color: var(--raiz-hover); }
#containerSearch[data-raiz-busca-legada] #btnSearch:focus-visible {
  outline: 2px solid var(--raiz-destaque);
  outline-offset: -2px;
}
#raiz-catalogo-escolas[hidden],
[data-raiz-catalogo-oculto] { display: none !important; }
#raiz-catalogo-escolas .raiz-caminho {
  margin: 0 0 .45rem;
  color: var(--raiz-secundario);
  font-size: .82rem;
  font-weight: 500;
  line-height: 1.4;
}
#raiz-catalogo-escolas h2 {
  margin: 0;
  color: inherit;
  font-size: clamp(1.5rem, 1.14rem + 1vw, 2rem);
  font-weight: 700;
  letter-spacing: -.025em;
  line-height: 1.2;
}
#raiz-catalogo-escolas .raiz-intro {
  margin: .38rem 0 0;
  color: var(--raiz-secundario);
  line-height: 1.45;
}
#raiz-catalogo-escolas .raiz-aviso {
  margin: 1rem 0 0;
  padding: .8rem 1rem;
  color: var(--raiz-secundario);
  background: var(--raiz-superficie);
  border: 1px solid var(--raiz-borda);
  border-radius: .75rem;
}
#raiz-catalogo-escolas .raiz-aviso:empty { display: none; }
#raiz-catalogo-escolas .raiz-cartoes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .85rem;
  margin-top: 1rem;
}
#raiz-catalogo-escolas .raiz-cartoes:empty {
  display: none;
}
#raiz-catalogo-escolas .raiz-categorias {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
#raiz-catalogo-escolas .raiz-cartao {
  appearance: none;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: .25rem;
  width: 100%;
  padding: .95rem 1.05rem;
  text-align: left;
  font: inherit;
  color: inherit;
  background: var(--raiz-superficie);
  border: 1px solid var(--raiz-borda);
  border-radius: .8rem;
  box-shadow: var(--raiz-sombra);
  cursor: pointer;
  transition: border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}
#raiz-catalogo-escolas .raiz-categorias .raiz-cartao {
  min-height: 6.15rem;
  padding-inline-start: 1.25rem;
  background: linear-gradient(135deg, var(--raiz-superficie) 48%, var(--raiz-superficie-suave));
}
#raiz-catalogo-escolas .raiz-categorias .raiz-cartao::before {
  position: absolute;
  inset: 1.05rem auto 1.05rem 0;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: var(--raiz-hover);
  content: "";
}
@media (hover: hover) {
  #raiz-catalogo-escolas .raiz-cartao:not(:disabled):hover {
    transform: translateY(-2px);
    border-color: var(--raiz-hover);
    box-shadow: 0 6px 14px rgb(31 57 67 / 11%);
  }
  #raiz-catalogo-escolas .raiz-cartao:not(:disabled):hover .raiz-seta {
    color: var(--raiz-superficie);
    background: var(--raiz-destaque);
  }
}
#raiz-catalogo-escolas .raiz-cartao:disabled {
  color: var(--raiz-secundario);
  background: var(--raiz-superficie-suave);
  box-shadow: none;
  cursor: default;
}
#raiz-catalogo-escolas .raiz-cartao:disabled .raiz-seta { visibility: hidden; }
#raiz-catalogo-escolas .raiz-disponibilidade {
  margin-top: .25rem;
  color: var(--raiz-secundario);
  font-size: .8rem;
  font-weight: 650;
}
#raiz-catalogo-escolas :is(button, h2):focus-visible {
  outline: 2px solid var(--raiz-destaque);
  outline-offset: 3px;
}
#raiz-catalogo-escolas .raiz-titulo-cartao {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: .75rem;
  width: 100%;
  font-size: .99rem;
  line-height: 1.35;
}
#raiz-catalogo-escolas .raiz-titulo-cartao strong {
  align-self: center;
  font-weight: 700;
  overflow-wrap: anywhere;
}
#raiz-catalogo-escolas .raiz-seta {
  display: grid;
  flex: none;
  place-items: center;
  width: 1.8rem;
  height: 1.8rem;
  border-radius: .58rem;
  color: var(--raiz-destaque);
  background: var(--raiz-destaque-suave);
  font-size: .95rem;
  font-weight: 700;
}
#raiz-catalogo-escolas .raiz-descricao {
  width: 100%;
  color: var(--raiz-secundario);
  font-size: .875rem;
  line-height: 1.42;
  overflow-wrap: anywhere;
}
#raiz-catalogo-escolas .raiz-descricao:has(+ .raiz-area) {
  padding-bottom: .35rem;
}
#raiz-catalogo-escolas .raiz-area {
  display: block;
  align-self: stretch;
  margin-top: auto;
  padding-top: .57rem;
  border-top: 1px solid var(--raiz-borda);
  color: var(--raiz-secundario);
  font-size: .78rem;
  line-height: 1.35;
}
#raiz-catalogo-escolas .raiz-area strong {
  display: block;
  margin-top: .13rem;
  color: var(--raiz-destaque);
  font-weight: 650;
}
#raiz-catalogo-escolas .raiz-voltar {
  margin-top: 1.15rem;
  padding: .45rem .75rem;
  background: var(--raiz-destaque-suave);
  border: 1px solid transparent;
  border-radius: .55rem;
  color: var(--raiz-destaque);
  font: inherit;
  font-size: .875rem;
  font-weight: 650;
  cursor: pointer;
}
#raiz-catalogo-escolas .raiz-voltar:hover { border-color: var(--raiz-hover); }
@media (max-width: 900px) {
  #raiz-catalogo-escolas .raiz-categorias { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  #raiz-catalogo-escolas .raiz-cartoes {
    grid-template-columns: minmax(0, 1fr);
    gap: .65rem;
  }
  #raiz-catalogo-escolas .raiz-categorias .raiz-cartao { min-height: 0; }
}
.my-services[data-raiz-menu-filtros] .row:has(> .col-12 > .filters-nav-desktop-wrap) { display: none !important; }
.my-services[data-raiz-menu-filtros] #mobileFilterTrigger { display: inline-flex !important; }
.my-services[data-raiz-menu-filtros] #filterform {
  --bs-offcanvas-width: min(26rem, 100%);
  color: var(--raiz-texto);
  background: var(--raiz-superficie);
  border-inline-start: 1px solid var(--raiz-borda);
  box-shadow: -8px 0 28px rgb(20 40 55 / 12%);
}
.my-services[data-raiz-menu-filtros] #filterform .offcanvas-header {
  justify-content: space-between;
  gap: 1rem;
  padding: .85rem 1.15rem;
  background: var(--raiz-superficie-suave);
  border-block-end: 1px solid var(--raiz-borda);
}
.my-services[data-raiz-menu-filtros] #filterformLabel {
  color: var(--raiz-texto);
  font-size: 1.1rem;
  font-weight: 700;
}
.my-services[data-raiz-menu-filtros] #filterform .btn-close {
  flex: none;
  box-sizing: border-box;
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  margin: 0;
  border-radius: .65rem;
}
.my-services[data-raiz-menu-filtros] #filterform .btn-close:hover { background-color: var(--raiz-borda); }
.my-services[data-raiz-menu-filtros] #filterform .offcanvas-body {
  padding: 1rem 1.15rem 1.25rem;
  overscroll-behavior: contain;
  scrollbar-color: var(--raiz-borda) transparent;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: start;
  gap: .2rem .5rem;
  width: 100%;
  min-width: 0;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > * { grid-column: 1 / -1; }
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > .filter-link-item {
  display: flex;
  align-items: center;
  gap: .5rem;
  min-height: 2.75rem;
  padding: .55rem .65rem;
  color: var(--raiz-texto);
  border: 1px solid transparent;
  border-radius: .65rem;
  text-decoration: none;
  line-height: 1.35;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > .filter-link-item[hidden] { display: none; }
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > :is([data-filter="all"], [data-filter="favorites"]) {
  grid-column: auto;
  margin-block-end: .35rem;
  background: var(--raiz-superficie);
  border-color: var(--raiz-borda);
  font-weight: 600;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > .filter-link-item:hover {
  color: var(--raiz-destaque);
  background: var(--raiz-superficie-suave);
  border-color: var(--raiz-borda);
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > .filter-link-item.is-active {
  color: var(--raiz-destaque);
  background: var(--raiz-destaque-suave);
  border-color: var(--raiz-hover);
  font-weight: 650;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > .filter-link-item.is-active::after {
  content: "";
  flex: 0 0 .45rem;
  height: .7rem;
  margin-inline-start: auto;
  margin-inline-end: .2rem;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translateY(-2px);
}
.my-services[data-raiz-menu-filtros] #filterform :is(.btn-close, .filter-link-item):focus-visible {
  outline: 2px solid var(--raiz-destaque);
  outline-offset: -2px;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > h6 {
  min-height: 1.75rem;
  padding-inline: .7rem;
  color: var(--raiz-secundario) !important;
  font-size: .8rem;
  font-weight: 650;
}
.my-services[data-raiz-menu-filtros] #filterform #teamFiltersMobile > hr {
  border-color: var(--raiz-borda);
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  #raiz-catalogo-escolas .raiz-cartao { transition: none; }
  #raiz-catalogo-escolas .raiz-cartao:hover { transform: none; }
}
`;

  const normalizar = (texto) => texto
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ").trim().toLowerCase();

  function elemento(tag, classe, texto) {
    const no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto) no.textContent = texto;
    return no;
  }

  function rotuloControle(controle) {
    return controle.getAttribute("aria-label") ||
      controle.getAttribute("title") || controle.textContent || "";
  }

  function estadoDaUrl() {
    const hash = endereco.hash;
    if (!hash || hash === "#todos") return inicio;
    if (hash.startsWith(prefixoRota)) {
      const [chave, assunto, extra] = hash.slice(prefixoRota.length).split("/");
      const categoria = Object.hasOwn(categorias, chave) ? categorias[chave] : null;
      if (!categoria || extra !== undefined || (assunto && !categoria.assuntos.some((item) => item.id === assunto))) return null;
      return { chave, assunto };
    }

    // Links nativos já compartilhados, como #compras_e_estrutura, também abrem os assuntos.
    const chave = hash.slice(1);
    return Object.hasOwn(categorias, chave) ? { chave } : null;
  }

  function montar() {
    if (legado && document.getElementById("dockLegacyFrame")) return true;
    const resultados = document.querySelector(legado ? "#containerRequests" : "#appsResultsPane");
    const filtros = document.querySelector(filtroCategorias);
    if (!resultados || !filtros) return false;
    if (document.getElementById(idPainel)) return true;
    const vazioLegado = legado ? document.getElementById("containerEmpty") : null;
    const maisLegado = legado ? document.getElementById("btnShowMore") : null;
    if (legado) {
      const busca = document.getElementById("containerSearch");
      busca?.setAttribute("data-raiz-busca-legada", "");
      for (const [seletor, rotulo] of [[seletorBusca, "Buscar aplicativos"], ["#btnSearch", "Pesquisar"]]) {
        const controle = busca?.querySelector(seletor);
        if (controle && !controle.hasAttribute("aria-label") && !controle.hasAttribute("aria-labelledby")) {
          controle.setAttribute("aria-label", rotulo);
        }
      }
    }

    const css = elemento("style", null, estilo);
    document.head.append(css);

    const catalogo = resultados.closest(".my-services");
    const filtro = catalogo?.querySelector("#mobileFilterTrigger");
    const menuFiltro = catalogo?.querySelector("#filterform");
    if (filtro && menuFiltro?.querySelector("#teamFiltersMobile")) {
      catalogo.setAttribute("data-raiz-menu-filtros", "");
      if (!filtro.hasAttribute("aria-label")) filtro.setAttribute("aria-label", "Filtrar aplicativos");
      const tituloFiltro = menuFiltro.querySelector("#filterformLabel");
      if (tituloFiltro) tituloFiltro.textContent = "Filtrar aplicativos";
      menuFiltro.addEventListener("hidden.bs.offcanvas", () => {
        const foco = document.activeElement;
        if (foco === document.body || menuFiltro.contains(foco)) filtro.focus({ preventScroll: true });
      });
    }

    const painel = elemento("section");
    painel.id = idPainel;
    painel.hidden = true;
    painel.setAttribute("aria-labelledby", idPainel + "-titulo");
    resultados.before(painel);

    const rotaInicial = estadoDaUrl();
    const hashInicial = rotaInicial?.chave ? endereco.hash : "";
    let estado = null;
    let selecionandoTodos = false;
    let filtroNativoTodos = Boolean(rotaInicial);
    let filtroVisualGerenciado = false;
    let buscaLegadaPendente = false;
    let atualizarQuadro = 0;
    let aguardarCatalogo = 0;
    let abrirOpcaoUnica = false;
    let acoesAtuais = new Map();
    let assinatura = "";

    function cartao(titulo, descricao, clique, area) {
      const botao = elemento("button", "raiz-cartao");
      botao.type = "button";
      const linha = elemento("span", "raiz-titulo-cartao");
      const seta = elemento("span", "raiz-seta", "→");
      seta.setAttribute("aria-hidden", "true");
      linha.append(elemento("strong", null, titulo), seta);
      botao.append(linha, elemento("span", "raiz-descricao", descricao));
      if (area) {
        const rodape = elemento("span", "raiz-area", "Área responsável proposta");
        rodape.append(elemento("strong", null, area));
        botao.append(rodape);
      }
      botao.addEventListener("click", clique);
      return botao;
    }

    const seletoresAcao = 'button, a[href], [role="button"]';
    const seletoresTitulo = 'h2, h3, h4, h5, h6, [role="heading"]';
    const seletoresId = '[data-flow-id], [data-flowid], [data-application-id], [data-cf][data-cs="0"]';
    const sufixoVersao = /\s*[-–—·]?\s+\bv\.?\s*(\d+)\s*$/i;

    function acharAplicativosLegados() {
      const acoes = resultados.querySelectorAll('button[id^="btnRequest-"].btn-open-request[data-cf][data-cs="0"]');
      return [...acoes].filter((acao) => !acao.matches(":disabled, [aria-disabled=true]") &&
        !acao.closest('[hidden], [aria-hidden=true]')).map((acao) => {
        const id = acao.dataset.cf;
        const [nome, versao] = aplicativos[id] ?? [];
        return { id, acao, titulo: nome ?? acao.dataset.title?.trim(), versao };
      });
    }

    function acharAplicativosNativos() {
      if (legado) return acharAplicativosLegados();
      const encontrados = [];
      const solicitar = Array.from(resultados.querySelectorAll(seletoresAcao))
        .filter((no) => normalizar(rotuloControle(no)).replace(/[›→↗]\s*$/u, "").trim() === "solicitar")
        .filter((no) => !no.matches(":disabled, [aria-disabled=true]") && !no.closest('[hidden], [aria-hidden=true]'));

      const acoes = new Set(solicitar);
      for (const acao of solicitar) {
        for (let grupo = acao.parentElement; grupo && grupo !== resultados; grupo = grupo.parentElement) {
          if (Array.from(grupo.querySelectorAll(seletoresAcao)).some((no) => no !== acao && acoes.has(no))) break;
          const titulos = grupo.querySelectorAll(seletoresTitulo);
          if (!titulos.length) continue;
          if (titulos.length !== 1) break;

          const cabecalho = titulos[0];
          const texto = cabecalho.textContent.trim();
          const versao = texto.match(sufixoVersao)?.[1] ||
            grupo.textContent.match(/\bv\.?\s*(\d+)\b/i)?.[1];
          const identificado = acao.closest(seletoresId);
          const campos = identificado?.dataset;
          const valorId = campos?.flowId || campos?.flowid || campos?.applicationId || campos?.cf;
          const id = /^\d+$/.test(valorId || "") ? valorId : null;
          encontrados.push({
            id,
            acao,
            titulo: texto.replace(sufixoVersao, "").trim(),
            versao: Number(versao) || null
          });
          break;
        }
      }
      return encontrados;
    }

    function assuntoAtual() {
      return estado?.chave && categorias[estado.chave].assuntos.find((item) => item.id === estado.assunto);
    }

    function opcoesDoAssunto(assunto, lista) {
      const opcoes = new Map();
      for (const [id, descricao, rotulo] of assunto.aplicativos) {
        const [nome, versao] = aplicativos[id];
        // Sem o ID no cartão nativo, nome e versão identificam o aplicativo.
        const iguais = lista.filter((app) => app.id
          ? app.id === String(id)
          : normalizar(app.titulo) === normalizar(nome) && app.versao === versao);
        if (iguais.length === 1) {
          const app = iguais[0];
          opcoes.set(id, { ...app, descricao, rotulo: rotulo ?? app.titulo });
        }
      }
      return opcoes;
    }

    function catalogoOcupado() {
      if (legado) return resultados.classList.contains("d-none") && vazioLegado?.classList.contains("d-none");
      return resultados.matches('[aria-busy="true"]') || Boolean(resultados.querySelector('[aria-busy="true"]'));
    }

    function atualizarDisponibilidadeDosAssuntos() {
      if (!estado?.chave || estado.assunto || catalogoOcupado()) return;
      const lista = acharAplicativosNativos();
      const vazio = legado ? vazioLegado && !vazioLegado.classList.contains("d-none")
        : /\bnenhum aplicativo\b/.test(normalizar(resultados.textContent));
      if (!lista.length && !vazio) return;

      const categoria = categorias[estado.chave];
      for (const botao of painel.querySelectorAll("[data-raiz-assunto]")) {
        const assunto = categoria.assuntos.find((item) => item.id === botao.dataset.raizAssunto);
        const indisponivel = opcoesDoAssunto(assunto, lista).size === 0;
        botao.disabled = indisponivel;
        botao.querySelector(".raiz-disponibilidade").hidden = !indisponivel;
      }
    }

    function confirmarLista() {
      abrirOpcaoUnica = false;
      clearTimeout(aguardarCatalogo);
      registrarRota(estado);
    }

    function abrirAplicativo(id, direto = false) {
      const acao = acoesAtuais.get(id)?.acao;
      if (!acao?.isConnected || !resultados.contains(acao)) {
        atualizarAplicativos();
        return;
      }
      if (direto) exibir({ chave: estado.chave }, true);
      else if (abrirOpcaoUnica) confirmarLista();
      acao.click();
    }

    function mostrarAplicativos(catalogoEstavel = false) {
      const assunto = assuntoAtual();
      const grade = painel.querySelector(".raiz-cartoes");
      if (!assunto || !grade) return;

      acoesAtuais = opcoesDoAssunto(assunto, acharAplicativosNativos());
      const ocupado = catalogoOcupado();
      if (abrirOpcaoUnica) {
        if (acoesAtuais.size === 1 && !ocupado &&
            (assunto.aplicativos.length === 1 || catalogoEstavel)) {
          abrirAplicativo(acoesAtuais.keys().next().value, true);
          return;
        }
        if (acoesAtuais.size > 1 || (catalogoEstavel && !ocupado)) confirmarLista();
      }

      const assinaturaNova = JSON.stringify([
        abrirOpcaoUnica,
        [...acoesAtuais].map(([id, app]) => [id, app.titulo, app.versao])
      ]);
      if (assinatura === assinaturaNova) return;
      assinatura = assinaturaNova;

      const aviso = painel.querySelector(".raiz-aviso");
      aviso.textContent = "";
      if (!acoesAtuais.size) {
        aviso.textContent = abrirOpcaoUnica
          ? "Buscando aplicativos…"
          : "Nenhum aplicativo deste assunto está disponível no seu catálogo.";
      }
      grade.replaceChildren();
      const opcoesOrdenadas = [...acoesAtuais].sort(([, primeira], [, segunda]) =>
        compararTitulos(primeira.rotulo, segunda.rotulo)
      );
      for (const [id, app] of opcoesOrdenadas) {
        grade.append(cartao(app.rotulo, app.descricao, () => abrirAplicativo(id)));
      }
    }

    function atualizarAplicativos() {
      if (!estado?.chave) return;
      // O Zeev pode limpar o fragmento ao carregar a lista nativa pela primeira vez.
      if (hashInicial && estado === rotaInicial && !endereco.hash && !catalogoOcupado()) {
        const historico = janelaDaRota.history;
        historico.replaceState(historico.state, "", endereco.pathname + endereco.search + hashInicial);
      }
      const assunto = assuntoAtual();
      if (!assunto || abrirOpcaoUnica) {
        // O Zeev pode refazer a lista ao selecionar Todos. Reavalie após a
        // última mudança para não abrir um cartão de uma lista intermediária.
        clearTimeout(aguardarCatalogo);
        aguardarCatalogo = setTimeout(() => {
          if (assunto) mostrarAplicativos(true);
          else atualizarDisponibilidadeDosAssuntos();
        }, 250);
      }
      if (!assunto || atualizarQuadro) return;
      atualizarQuadro = requestAnimationFrame(() => {
        atualizarQuadro = 0;
        mostrarAplicativos();
      });
    }

    function exibir(proximo, focar = false, acaoDoUsuario = false) {
      clearTimeout(aguardarCatalogo);
      abrirOpcaoUnica = acaoDoUsuario && Boolean(proximo?.assunto);
      const voltandoAosAssuntos = estado?.assunto && proximo?.chave === estado.chave && !proximo.assunto;
      estado = proximo;
      refletirFiltroDoMenu();
      assinatura = "";
      acoesAtuais.clear();
      painel.hidden = !estado;
      resultados.toggleAttribute("data-raiz-catalogo-oculto", Boolean(estado));
      vazioLegado?.toggleAttribute("data-raiz-catalogo-oculto", Boolean(estado));
      maisLegado?.toggleAttribute("data-raiz-catalogo-oculto", Boolean(estado));
      if (!estado) return;

      if (estado.inicio) {
        const titulo = elemento("h2", null, "Categorias de atendimento");
        titulo.id = idPainel + "-titulo";
        titulo.tabIndex = -1;
        const grade = elemento("div", "raiz-cartoes raiz-categorias");
        for (const [chave, categoria] of categoriasOrdenadas) {
          grade.append(cartao(categoria.nome, categoria.descricao, () => navegar({ chave })));
        }
        painel.replaceChildren(titulo, grade);
        if (focar) titulo.focus({ preventScroll: true });
        return;
      }

      const categoria = categorias[estado.chave];
      const assunto = assuntoAtual();
      const caminho = elemento("p", "raiz-caminho", assunto
        ? "Iniciar aplicativos › " + categoria.nome + " › " + assunto.nome
        : "Iniciar aplicativos › " + categoria.nome);
      const titulo = elemento("h2", null, assunto?.nome || categoria.nome);
      titulo.id = idPainel + "-titulo";
      titulo.tabIndex = -1;
      const introducao = elemento("p", "raiz-intro", assunto
        ? (assunto.pergunta ?? "Escolha o aplicativo para abrir o formulário.")
        : "Escolha o assunto da sua solicitação.");
      const grade = elemento("div", "raiz-cartoes");
      const aviso = elemento("p", "raiz-aviso");
      aviso.setAttribute("role", "status");

      painel.replaceChildren(caminho, titulo, introducao, aviso, grade);
      const voltar = elemento("button", "raiz-voltar", assunto ? "← Voltar aos assuntos" : "← Voltar ao catálogo");
      voltar.type = "button";
      voltar.addEventListener("click", () => {
        if (assunto) {
          navegar({ chave: estado.chave });
        } else {
          abrirCategorias();
        }
      });
      painel.append(voltar);

      if (!assunto) {
        const assuntosOrdenados = [...categoria.assuntos].sort((primeiro, segundo) => {
          const prioridadeTotvs = Number(segundo.id === "totvs") - Number(primeiro.id === "totvs");
          return prioridadeTotvs || compararTitulos(primeiro.nome, segundo.nome);
        });
        for (const item of assuntosOrdenados) {
          const botao = cartao(item.nome, item.descricao,
            () => navegar({ chave: estado.chave, assunto: item.id }, true), item.area);
          botao.dataset.raizAssunto = item.id;
          const aviso = elemento("span", "raiz-disponibilidade", "Este aplicativo está indisponível para o seu perfil");
          aviso.hidden = true;
          botao.append(aviso);
          grade.append(botao);
        }
      }

      if (!voltandoAosAssuntos) prepararListaCompleta();
      atualizarAplicativos();
      if (focar) titulo.focus({ preventScroll: true });
    }

    function todosNativo() {
      return Array.from(document.querySelectorAll(`:is(${filtroCategorias}) :is(${seletoresAcao})`))
        .find((controle) => normalizar(rotuloControle(controle)) === "todos");
    }

    function refletirFiltroDoMenu() {
      if (!menuFiltro || (!estado && !filtroVisualGerenciado)) return;
      const nome = estado?.chave ? categorias[estado.chave].nome : null;
      for (const controle of menuFiltro.querySelectorAll("#teamFiltersMobile [data-filter]")) {
        const ativo = nome
          ? normalizar(rotuloControle(controle)) === normalizar(nome)
          : controle.dataset.filter === "all";
        controle.classList.toggle("is-active", ativo);
        if (ativo && controle.getAttribute("aria-current") !== "true") controle.setAttribute("aria-current", "true");
        if (!ativo && controle.hasAttribute("aria-current")) controle.removeAttribute("aria-current");
      }
      const label = document.getElementById("appsActiveFilterLabel");
      const texto = nome || "Todos";
      if (label && label.textContent !== texto) label.textContent = texto;
      filtroVisualGerenciado = Boolean(estado);
    }

    if (menuFiltro) {
      const observarFiltros = new MutationObserver(refletirFiltroDoMenu);
      observarFiltros.observe(menuFiltro, {
        childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-current"]
      });
      const label = document.getElementById("appsActiveFilterLabel");
      if (label) observarFiltros.observe(label, { childList: true });
    }

    function navegarPeloFiltro(controle, acao) {
      if (controle.closest("#teamFiltersMobile") && menuFiltro) {
        const seletor = window.bootstrap?.Offcanvas.getInstance(menuFiltro);
        const abrindo = menuFiltro.classList.contains("showing");
        if (menuFiltro.classList.contains("hiding")) return;
        if (seletor && (abrindo || menuFiltro.classList.contains("show"))) {
          menuFiltro.addEventListener("hidden.bs.offcanvas", acao, { once: true });
          if (abrindo) menuFiltro.addEventListener("shown.bs.offcanvas", () => seletor.hide(), { once: true });
          else seletor.hide();
          return;
        }
      } else if (controle.closest("#teamPickerList")) {
        window.bootstrap?.Dropdown.getInstance("#teamPickerToggle")?.hide();
      }
      acao();
    }

    function prepararListaCompleta() {
      selecionandoTodos = true;
      filtroNativoTodos = true;
      try {
        const urlOriginal = location.href;
        const busca = document.querySelector(seletorBusca);
        const todos = todosNativo();
        if (legado) {
          const restaurarLista = buscaLegadaPendente || Boolean(busca?.value);
          if (busca?.value) busca.value = "";
          if (!todos?.classList.contains("active")) todos?.click();
          if (maisLegado && (restaurarLista || !maisLegado.classList.contains("d-none"))) maisLegado.click();
          buscaLegadaPendente = false;
        } else {
          if (busca?.value) document.querySelector("#appSearchClear")?.click();
          todos?.click();
        }
        if (location.href !== urlOriginal) history.replaceState(history.state, "", urlOriginal);
      } finally {
        selecionandoTodos = false;
      }
    }

    function registrarRota(proximo) {
      const hash = proximo?.chave
        ? prefixoRota + proximo.chave + (proximo.assunto ? "/" + proximo.assunto : "")
        : "";
      if (endereco.hash !== hash) {
        const historico = janelaDaRota.history;
        historico.pushState(historico.state, "", endereco.pathname + endereco.search + hash);
      }
    }

    function navegar(proximo, acaoDoUsuario = false) {
      // O formulário aberto diretamente deve manter a categoria no histórico.
      if (!acaoDoUsuario) registrarRota(proximo);
      exibir(proximo, true, acaoDoUsuario);
    }

    function abrirCategorias() {
      navegar(inicio);
      prepararListaCompleta();
    }

    function voltarAoZeev() {
      if (!estado || selecionandoTodos) return;
      if (endereco.hash && (endereco.hash.startsWith(prefixoRota) || estadoDaUrl())) {
        const historico = janelaDaRota.history;
        historico.replaceState(historico.state, "", endereco.pathname + endereco.search);
      }
      exibir(null);
    }

    document.addEventListener("click", (evento) => {
      if (selecionandoTodos || evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
      const controle = evento.target.closest?.(seletoresAcao);
      if (!controle || !controle.closest(filtroCategorias)) return;
      const texto = normalizar(rotuloControle(controle));
      const chave = Object.keys(categorias).find((id) => normalizar(categorias[id].nome) === texto);
      if (chave) {
        evento.preventDefault();
        evento.stopImmediatePropagation();
        navegarPeloFiltro(controle, () => navegar({ chave }));
      } else if (texto === "todos") {
        evento.preventDefault();
        evento.stopImmediatePropagation();
        navegarPeloFiltro(controle, abrirCategorias);
      } else if (texto === "favoritos" || (legado && texto === "performance") ||
          controle.hasAttribute(legado ? "data-permalink" : "data-filter") || controle.hasAttribute("data-team-pill")) {
        filtroNativoTodos = false;
        voltarAoZeev();
      }
    }, true);

    function buscaPreenchida() {
      return Boolean(document.querySelector(seletorBusca)?.value.trim());
    }

    function atualizarVisaoBusca() {
      if (selecionandoTodos) return;
      if (buscaPreenchida()) voltarAoZeev();
      else if (filtroNativoTodos && estado !== inicio) {
        registrarRota(inicio);
        exibir(inicio);
      }
    }

    document.addEventListener("input", (evento) => {
      if (!evento.target.matches?.(seletorBusca)) return;
      if (legado && buscaPreenchida()) buscaLegadaPendente = true;
      atualizarVisaoBusca();
    }, true);

    document.addEventListener("click", (evento) => {
      if (!selecionandoTodos && evento.target.closest?.("#appSearchClear")) {
        requestAnimationFrame(atualizarVisaoBusca);
      }
    }, true);

    const observarLista = new MutationObserver(atualizarAplicativos);
    observarLista.observe(resultados, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [
        "aria-busy", "aria-disabled", "aria-hidden", "aria-label", "disabled", "hidden",
        "data-flow-id", "data-flowid", "data-application-id", "data-cf", "data-cs", "title",
        ...(legado ? ["class"] : [])
      ]
    });
    if (vazioLegado) observarLista.observe(vazioLegado, { attributes: true, attributeFilter: ["class"] });

    function sincronizarUrl(evento) {
      if (selecionandoTodos || (evento.type === "hashchange" && evento.newURL !== endereco.href)) return;
      let proximo = estadoDaUrl();
      if (proximo === inicio && (buscaPreenchida() || (evento.type === "hashchange" && !filtroNativoTodos))) proximo = null;
      if (proximo === estado || (proximo?.chave && proximo.chave === estado?.chave && proximo.assunto === estado?.assunto)) return;
      if (proximo === inicio) filtroNativoTodos = true;
      exibir(proximo);
    }

    janelaDaRota.addEventListener("popstate", sincronizarUrl);
    janelaDaRota.addEventListener("hashchange", sincronizarUrl);
    if (janelaDaRota !== window) {
      window.addEventListener("pagehide", () => {
        janelaDaRota.removeEventListener("popstate", sincronizarUrl);
        janelaDaRota.removeEventListener("hashchange", sincronizarUrl);
      });
      window.addEventListener("pageshow", (evento) => {
        if (!evento.persisted) return;
        janelaDaRota.addEventListener("popstate", sincronizarUrl);
        janelaDaRota.addEventListener("hashchange", sincronizarUrl);
        sincronizarUrl(evento);
      });
    }
    exibir(rotaInicial === inicio && buscaPreenchida() ? null : rotaInicial);
    return true;
  }

  if (janelaDaRota !== window && location.hash && location.hash === endereco.hash && estadoDaUrl()) {
    // O iframe não deve interpretar o fragmento personalizado como um filtro nativo.
    history.replaceState(history.state, "", location.pathname + location.search);
  }

  if (!montar()) {
    const aguardarTela = new MutationObserver(() => {
      if (montar()) aguardarTela.disconnect();
    });
    aguardarTela.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
