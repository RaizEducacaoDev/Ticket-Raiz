# Registro de Alterações

## 07/12/2026 — Assuntos no catálogo Zeev de homologação

**Problema**. Em Iniciar aplicativos, a categoria exibia todos os aplicativos associados, sem uma escolha intermediária por assunto.

**Correção**. `src/js/catalogo-ticket-raiz-zeev.js` acrescenta a etapa de assuntos na tela `/my/services` do HML. A escolha do assunto filtra os aplicativos disponíveis na sessão pelo ID ou pela combinação de nome e versão. A abertura usa a ação Solicitar original do Zeev.

**Antes**. Categoria → aplicativos.

**Depois**. Categoria → assuntos → aplicativos do assunto → formulário do Zeev.

```js
if (location.origin !== homologacao || location.pathname.replace(/\/$/, "") !== caminhoCatalogo) return;
```

**Validação**. Sintaxe do JavaScript e teste no Chrome em desktop e celular com uma página controlada baseada nos elementos do catálogo. Foram conferidos os vínculos de Compras e estrutura e de TOTVS, o respeito aos cartões disponíveis na sessão, a ação nativa de abertura, a busca, os favoritos e a restrição ao HML.

## 07/12/2026 — Abertura direta quando há um único aplicativo disponível

**Problema**. A seleção de um assunto exigia um segundo clique mesmo quando a sessão tinha acesso a um único aplicativo relacionado.

**Correção**. O clique no assunto abre a opção única pela ação Solicitar nativa. Quando existem vários aplicativos mapeados, o script aguarda a atualização do catálogo antes de decidir. O fluxo continua exibindo uma lista com duas ou mais opções. Abertura por link direto, recarga e histórico apenas mostram o assunto.

**Antes**. Categoria → assunto → único cartão → formulário.

**Depois**. Categoria → assunto → formulário, quando há uma única opção disponível para o perfil.

```js
if (abrirOpcaoUnica && acoesAtuais.size === 1 && !catalogoOcupado &&
    (assunto.aplicativos.length === 1 || catalogoEstavel)) {
  abrirAplicativo(acoesAtuais.keys().next().value);
}
```

**Validação**. Teste no Chrome para Vaga e admissão, perfil com acesso a apenas uma opção de assunto com múltiplos vínculos, carregamento de uma segunda opção, assunto indisponível, clique manual, retorno e recarga.

## 07/12/2026 — Retorno à categoria ao fechar um formulário aberto diretamente

**Problema**. Após abrir o único aplicativo de um assunto, o catálogo deixava a lista de aplicativos aberta atrás do formulário. Ao fechá-lo, aparecia a etapa intermediária que deveria ter sido pulada.

**Correção**. O clique no assunto só registra a lista de aplicativos no histórico quando ela precisa ser exibida. Na abertura direta, o catálogo repõe a lista de assuntos antes de chamar a ação Solicitar do Zeev. Se o usuário escolher manualmente entre vários aplicativos, o retorno continua na lista do assunto.

**Antes**. Fechar o formulário aberto diretamente → lista de aplicativos.

**Depois**. Fechar o formulário aberto diretamente → lista de assuntos da categoria.

```js
if (direto) exibir({ chave: estado.chave }, true);
else if (abrirOpcaoUnica) confirmarLista();
acao.click();
```

**Validação**. Teste no Chrome com o formulário em modal, fechamento da abertura direta de Vaga e admissão, fechamento após seleção manual, múltiplos aplicativos, histórico e recarga.

## 07/12/2026 — Cartões de categorias na entrada do catálogo Zeev HML

**Problema**. Ao entrar em Iniciar aplicativos ou voltar para Todos, a tela mostrava o catálogo inteiro antes da escolha de uma categoria.

**Correção**. A tela inicial e a opção Todos agora mostram os cartões das sete categorias de atendimento. Cada cartão abre a lista de assuntos. Quando se busca um termo ou se abre Favoritos, a interface apresenta os resultados nativos do Zeev. Limpar a busca enquanto Todos está selecionado retorna às categorias.

**Antes**. Todos → aplicativos.

**Depois**. Todos → categorias → assuntos.

```js
if (texto === "todos") {
  evento.preventDefault();
  evento.stopImmediatePropagation();
  abrirCategorias();
}
```

**Validação**. Testes no Chrome em desktop e celular para entrada inicial, Todos, navegação a partir dos cartões, busca, limpeza, Favoritos, histórico e retorno após fechar formulário.

## 07/12/2026 — Cartão de treinamento TOTVS para as escolas

**Problema**. No assunto Tecnologia → TOTVS, o cartão de treinamento exibia o nome cadastrado do aplicativo, com o prefixo da equipe.

**Correção**. O aplicativo 131 exibe o título específico **Treinamento totvs para as escolas** nesse assunto. A escolha continua acionando Solicitar do aplicativo **[Atendimento] Solicitação de treinamento (Totvs)** na sessão do Zeev.

**Antes**. Tecnologia → TOTVS → [Atendimento] Solicitação de treinamento (Totvs).

**Depois**. Tecnologia → TOTVS → Treinamento totvs para as escolas → formulário de treinamento.

```js
[131, "Treinamento da secretaria ou dúvida sobre como executar um procedimento no TOTVS.",
  "Treinamento totvs para as escolas"]
```

**Validação**. O teste no Chrome percorreu o caminho pelos cartões, encontrou as duas opções em TOTVS e conferiu a ação de abertura do aplicativo nativo de treinamento.

## 07/12/2026 — Solicitações Infraestrutura v.3 no catálogo HML

**Problema**. Tecnologia → Internet, acessos e equipamentos procurava a v.1 de Solicitações Infraestrutura, de ID 267. Essa versão está sem publicação em homologação.

**Correção**. O assunto passa a abrir Solicitações Infraestrutura v.3, aplicativo 410, pela ação Solicitar do próprio Zeev.

**Antes**. `267: ["[TI] Solicitações Infraestrutura", 1]`

**Depois**. `410: ["[TI] Solicitações Infraestrutura", 3]`

**Validação**. A API de HML confirmou o aplicativo 410 publicado e disponível. O teste no Chrome verificou a abertura da v.3 por ID e por nome e versão, inclusive quando a v.1 também aparece no catálogo nativo.

## 07/12/2026 — Refinamento visual do catálogo Zeev HML

**Problema**. As categorias, os assuntos e os aplicativos usavam cartões muito parecidos, com pouca diferença entre títulos, descrições e ações.

**Correção**. O catálogo mantém a tipografia do Zeev e usa títulos mais definidos, cartões com bordas arredondadas e sombras discretas e setas de navegação com fundo suave. As categorias têm um destaque lateral, as áreas responsáveis ficam alinhadas e os espaços se ajustam ao celular. Os estilos incluem foco por teclado, tema escuro e movimento reduzido.

**Antes**. Cartões com fundo do painel e seta sem destaque.

**Depois**. Cartões com superfície própria e seta de ação em destaque.

```css
#raiz-catalogo-escolas .raiz-seta {
  color: var(--raiz-destaque);
  background: var(--raiz-destaque-suave);
}
```

**Validação**. Inspeção visual em desktop e celular. Testes da grade, do foco e dos estilos em tema escuro e movimento reduzido. Testes de regressão para Todos, busca, favoritos e abertura de Infraestrutura v.3.

## 07/12/2026 — Disponibilidade dos assuntos por perfil no catálogo HML

**Problema**. O catálogo exibia assuntos clicáveis mesmo quando nenhum aplicativo vinculado estava disponível para iniciar na sessão. Isso ocorreu em Vaga e admissão com a credencial HML de Sara Batista.

**Correção**. A indicação de disponibilidade consulta os próprios cartões e a ação Solicitar do Zeev após carregar o catálogo. Assuntos sem uma opção iniciável ficam desabilitados com o texto Indisponível no seu catálogo. Os destinos disponíveis continuam usando as ações nativas.

**Antes**. O assunto permitia clicar e levava a uma lista vazia.

**Depois**. O próprio cartão informa quando o assunto está indisponível no catálogo da sessão.

```js
const indisponivel = opcoesDoAssunto(assunto, lista).size === 0;
botao.disabled = indisponivel;
```

**Validação**. A API de HML confirmou o aplicativo 260 v.2 publicado e disponível para Ticket Raiz. Ele não aparece nos aplicativos iniciáveis retornados para a credencial de Sara Batista. Os 39 assuntos foram testados em navegador isolado com os dois catálogos retornados pela API. Também foram conferidos abertura direta, retorno e acesso por link do assunto.

## 07/12/2026 — Texto dos cartões com aplicativo indisponível

**Motivo**. A mensagem no cartão deve explicar de forma direta a indisponibilidade para quem está acessando o catálogo.

**Antes**. Indisponível no seu catálogo.

**Depois**. Este aplicativo está indisponível para o seu perfil

**Validação**. Conferência da frase no Chrome isolado com os perfis consultados no Zeev HML.

## 07/12/2026 — Logotipo do Ticket Raiz na homologação

**Problema**. A imagem nativa `/systemlogo.png` retornava HTTP 404 no Zeev HML e deixava em branco o espaço do logotipo no menu lateral.

**Correção**. O JavaScript da homologação carrega uma cópia do PNG oficial do Ticket Raiz quando o navegador não consegue carregar a imagem nativa. A cópia é hospedada junto com o JavaScript no GitHub Pages e o link do menu continua apontando para a página inicial.

**Antes**. O link exibia apenas o fundo nativo, que retornava 404.

**Depois**. O link recebe a imagem de reserva depois que ela é carregada com sucesso.

```js
imagemReserva.addEventListener("load", () => {
  link.style.backgroundImage = `url("${logoReserva}")`;
}, { once: true });
```

**Validação**. O navegador isolado reproduziu o 404 e conferiu o carregamento da imagem de reserva no catálogo e na página inicial. O teste também verificou a preservação de um logotipo nativo válido, do link inicial e do comportamento em produção.

## 07/12/2026 — Catálogo de atendimento no layout legado do Zeev HML

**Problema**. A personalização de categorias e assuntos era carregada apenas em `/my/services`. Quem usava `/my/services-legacy` via a lista nativa de aplicativos ao abrir o catálogo.

**Correção**. O mesmo JavaScript monta o catálogo de atendimento dentro do iframe do layout legado. As duas rotas usam as mesmas categorias e assuntos. No legado, o script vincula os cartões às ações Solicitar que o Zeev oferece na sessão, pelo identificador `data-cf` da versão publicada. A busca e os times nativos continuam disponíveis, e os endereços de assuntos usam o histórico da página externa do legado.

**Antes**. O script usava somente `#appsResultsPane`, do layout atual.

**Depois**. O script usa os resultados do layout em que a pessoa está navegando.

```js
const resultados = document.querySelector(legado ? "#containerRequests" : "#appsResultsPane");
```

**Validação**. Em sessão isolada do Zeev HML, foram conferidos os cartões de categorias, a busca, a recarga, o histórico e as ações nativas para Admissão, Infraestrutura v.3 e Treinamento TOTVS. O logotipo do Ticket Raiz aparece no menu do legado.

## 07/12/2026 — Barra de pesquisa no layout legado do Zeev HML

**Problema**. No catálogo legado, o campo de pesquisa ocupava um bloco com cerca de 117 px de altura e a lupa era escondida em telas pequenas.

**Correção**. A busca usa a mesma paleta dos cartões do Ticket Raiz, com bordas arredondadas e foco visível pelo teclado. O campo e a lupa recebem rótulos acessíveis e mantêm a ação de busca do Zeev.

**Antes**. Campo grande sobre um fundo destacado, com lupa visível apenas em telas maiores.

**Depois**. Barra de 54 px alinhada aos cartões, com lupa disponível no computador e no celular.

```css
#containerSearch[data-raiz-busca-legada] .input-group {
  border: 1px solid var(--raiz-borda);
  border-radius: .8rem;
}
```

**Validação**. O teste em navegador isolado verificou as larguras de 1440 px e 390 px, o foco pelo teclado, a pesquisa por Enter e pela lupa e o retorno às categorias depois de limpar o campo.

## 08/12/2026 — Turquesa da logo nos detalhes do catálogo HML

**Motivo**. Alinhar os acabamentos dos cartões e da busca do Ticket Raiz à identidade visual da logo.

**Antes**. A faixa lateral dos cartões usava o verde `#93c2ab`.

**Depois**. A faixa lateral e as bordas ao passar o cursor usam o turquesa `#7ac5bf`, extraído da logo oficial. As setas, a lupa e o contorno de foco usam tons de turquesa com contraste adequado em superfícies claras e escuras.

```css
--raiz-destaque: #185e5a;
--raiz-destaque-suave: #e5f5f3;
--raiz-hover: #7ac5bf;
```

## 08/12/2026 — Destaque do filtro no catálogo atual do Zeev HML

**Problema**. Ao abrir os assuntos de uma categoria, a barra podia continuar destacando o filtro nativo anterior. O caso observado foi Compras e estrutura na tela com Financeiro marcado.

**Correção**. A categoria exibida define o destaque e o `aria-current` no desktop e no menu do celular. Quando a categoria fica em **Mais times**, esse botão sinaliza a seleção e a opção é marcada no menu. **Favoritos** e os outros filtros nativos assumem o destaque ao abrir suas listas. A lista completa continua disponível para encontrar aplicativos de outros times vinculados aos assuntos.

**Antes**. O clique abria os assuntos sem atualizar a indicação visual do filtro.

**Depois**. `refletirFiltroAtual()` sincroniza os controles ao trocar de tela e após a reconstrução dos filtros pelo Zeev.

**Validação**. Em navegador isolado, foram testados Todos, Favoritos, Financeiro, Compras e estrutura, busca, histórico e redimensionamento. O seletor Mais times foi testado por clique e teclado, com verificação adicional do menu do celular e dos aplicativos de TOTVS nos dois layouts.

## 08/12/2026 — Fechamento do menu de filtros no celular

**Problema**. A escolha de uma categoria podia acionar o filtro Todos durante a transição de fechamento do menu. No teste da versão publicada, o menu ficou aberto após a escolha de Compras e estrutura.

**Correção**. A navegação da categoria escolhida no menu móvel aguarda o evento nativo de fechamento do painel. O filtro Todos é acionado depois da transição.

**Antes**. Fechamento do painel e navegação aconteciam na mesma ação, sem aguardar a transição do Zeev.

**Depois**. `menu.addEventListener("hidden.bs.offcanvas", acao, { once: true })`.

## 08/12/2026 — Laranja da logo no filtro selecionado do Zeev HML

**Motivo**. Usar a cor da logo do Ticket Raiz para indicar o filtro selecionado no catálogo atual.

**Antes**. Os filtros selecionados usavam o verde do tema nativo.

**Depois**. Os filtros selecionados no computador, no menu do celular e no seletor Mais times usam o laranja `#f08700`, extraído da logo, com texto escuro.

```css
color: #2e1a04;
background-color: #f08700;
border-color: #f08700;
```

## 08/12/2026 — Laranja suave nos filtros selecionados do Zeev HML

**Motivo**. Suavizar a cor do filtro selecionado no catálogo atual do Zeev.

**Antes**. Fundo e borda usavam o laranja intenso `#f08700`.

**Depois**. O filtro selecionado usa fundo laranja claro, borda suave e texto escuro.

```css
color: #63380f;
background-color: #fff3e3;
border-color: #f4d5ad;
```

## 08/12/2026 — Escolha de paleta no catálogo atual do Zeev HML

**Motivo**. Permitir que cada pessoa escolha entre o laranja suave e o verde-água da logo do Ticket Raiz.

**Antes**. O filtro selecionado usava laranja suave e os detalhes dos cartões usavam verde-água.

**Depois**. Um botão com ícone das duas cores, no canto superior direito, alterna a paleta do filtro selecionado e dos detalhes dos cartões. O laranja suave é a opção inicial. A preferência é gravada no navegador e reaplicada ao recarregar.

```js
catalogo.dataset.raizPaleta = paleta;
localStorage.setItem(chave, paleta);
```

## 08/12/2026 — Paleta no contador de Executar tarefas em HML

**Problema**. O contador ao lado de **Executar tarefas** continuava com a cor padrão do Zeev ao alternar a paleta do catálogo.

**Correção**. O contador usa as mesmas cores do filtro selecionado. A quantidade e sua atualização continuam sob controle do Zeev.

**Antes**. O contador sempre aparecia em verde.

**Depois**. A paleta selecionada em **Iniciar aplicativos** é aplicada ao contador no menu lateral.

```js
document.getElementById("myTasks")?.setAttribute("data-raiz-paleta", paleta);
```

## 08/12/2026 — Assuntos de mensalidades e lançamentos no Zeev HML

**Problema**. O cartão **Mensalidades e lançamentos** abria uma etapa com três aplicativos para o usuário escolher.

**Correção**. A categoria **Alunos e famílias** apresenta cinco assuntos que descrevem a necessidade da família ou da secretaria. Cada cartão abre diretamente a ação **Solicitar** do aplicativo correspondente, conforme o acesso do perfil.

**Antes**. Um assunto encaminhava para os aplicativos 154, 157 e 234.

**Depois**. Alterar vencimento abre o aplicativo 154. Corrigir lançamento e ajustar plano de pagamento abrem o 157. Dar baixa em pagamento e vincular nota de crédito abrem o 234. O link anterior de **Mensalidades e lançamentos** leva aos assuntos de **Alunos e famílias**.

## 08/12/2026 — Títulos de plano de pagamento, baixa e nota de crédito no Zeev HML

**Motivo**. Usar os títulos e as descrições aprovados para os três cartões de **Alunos e famílias**.

| Antes | Depois | Formulário |
| --- | --- | --- |
| Ajustar plano de pagamento | Alterar o plano de pagamento da família | 157 |
| Dar baixa em um pagamento | Registrar um pagamento já realizado | 234 |
| Vincular uma nota de crédito | Aplicar uma nota de crédito a uma cobrança | 234 |

## 09/12/2026 — Abertura direta dos formulários de Captação e comunicação em HML

**Problema**. Os assuntos **Descontos e promoções**, **Planos, ofertas e renovação** e **Planejamento de captação e novas turmas** abriam uma tela intermediária com dois formulários cada.

**Correção**. Os três assuntos foram desdobrados em seis cartões. Cada um abre diretamente a ação **Solicitar** do aplicativo correspondente, conforme o acesso do perfil.

| Assunto anterior | Novo cartão | Formulário |
| --- | --- | --- |
| Descontos e promoções | Solicitar desconto para uma família | 105 |
| Descontos e promoções | Aplicar uma promoção comercial | 106 |
| Planos, ofertas e renovação | Criar ou personalizar um plano de pagamento ou serviço | 108 |
| Planos, ofertas e renovação | Retirar uma série da oferta de renovação | 200 |
| Planejamento de captação e novas turmas | Avaliar a viabilidade de uma turma, projeto ou produto | 107 |
| Planejamento de captação e novas turmas | Planejar ações de captação | 216 |

**Compatibilidade**. Os links dos três assuntos anteriores abrem a lista da categoria. A configuração `assuntosAnteriores` também mantém o comportamento do link `mens` em **Alunos e famílias**.

## 09/12/2026 — Abertura direta dos formulários de folha e informe de rendimentos em HML

**Problema**. Em **Pessoas e carreira**, o assunto **Folha, benefícios e documentos** abria uma etapa intermediária com dois aplicativos.

**Correção**. Dois cartões passam a acionar diretamente o formulário disponível para o perfil.

| Antes | Depois | Formulário |
| --- | --- | --- |
| Folha, benefícios e documentos | Folha de pagamento, férias, benefícios e documentos | 125 |
| Folha, benefícios e documentos | Pedir ajuda com o informe de rendimentos | 272 |

**Compatibilidade**. O link anterior, com identificador `folha`, abre a lista de assuntos de **Pessoas e carreira**.

## 09/12/2026 — Abertura direta do suporte a aplicativos externos em HML

**Problema**. Em **Tecnologia**, o cartão **Outros sistemas e aplicativos** oferecia dois formulários de equipes diferentes.

**Correção**. O cartão **Pedir ajuda com um aplicativo externo** usa a descrição e a área exibida correspondentes ao atendimento de Transformação, com abertura direta do formulário 334.

| Antes | Depois | Formulário |
| --- | --- | --- |
| Outros sistemas e aplicativos | Pedir ajuda com um aplicativo externo | [TRF] Suporte aos aplicativos externos (334) |

**Compatibilidade**. O cartão mantém o identificador `apps`. O aplicativo 269 segue vinculado aos assuntos específicos de Sistemas.

## 09/12/2026 — Identificação de IAprof e Cowork no catálogo HML

**Motivo**. O formulário de suporte a aplicativos externos atende ao IAprof e ao Cowork.

| Antes | Depois | Formulário |
| --- | --- | --- |
| Pedir ajuda com um aplicativo externo | Pedir ajuda com IAprof ou Cowork | [TRF] Suporte aos aplicativos externos (334) |

**Correção**. O cartão de **Tecnologia** cita os dois aplicativos no título e na descrição. O clique abre diretamente a ação **Solicitar** do formulário 334.

## 09/12/2026 — Paleta na navegação e retirada da faixa de filtros em HML

**Problema**. O contador de **Executar tarefas** voltava à cor padrão do Zeev ao sair de **Iniciar aplicativos**. No catálogo atual, a faixa horizontal repetia as categorias já exibidas nos cartões.

**Correção**. O menu lateral usa a paleta salva ao carregar as páginas de homologação. O catálogo atual oculta a faixa horizontal e usa o botão nativo ao lado da busca para acesso ao menu de filtros, incluindo **Favoritos**.

**Antes**. O estilo do contador carregava junto do catálogo. Os filtros ocupavam uma faixa separada no desktop.

**Depois**. `prepararDock()` aplica o estilo do contador antes da verificação da rota do catálogo, e o evento `pageshow` reaplica a escolha salva ao restaurar uma página pelo histórico. O botão de filtros abre o menu compacto também no desktop.

## 09/12/2026 — Painel de filtros do catálogo atual em HML

**Problema**. O painel lateral de filtros dava o mesmo destaque aos atalhos e aos times, com pouca distinção visual da seleção.

**Correção**. O painel nativo ganhou um cabeçalho **Filtrar aplicativos**, atalhos **Todos** e **Favoritos** lado a lado e realce de foco para o teclado. A opção selecionada combina um símbolo de confirmação com as cores da paleta escolhida. Os grupos e controles nativos do Zeev mantêm seus destinos.

**Antes**. `#teamFiltersMobile .filter-link-item.is-active` recebia apenas as cores da paleta.

**Depois**. `#filterform #teamFiltersMobile > .filter-link-item.is-active::after` mostra a marca de seleção, e o painel usa as mesmas cores dos cartões, inclusive no modo escuro. Ao fechar o painel, `hidden.bs.offcanvas` devolve o foco ao botão de filtros quando ele ficaria no painel ou no corpo da página.

## 09/12/2026 — Paleta antecipada do contador em HML

**Problema**. O Zeev renderizava o contador na cor padrão durante o carregamento. O script do catálogo é carregado com `defer` no fim do corpo da página.

**Correção**. O script aplica a paleta no elemento raiz assim que executa. O estilo passa a valer também quando o Zeev insere o contador depois do script. A atualização pelo histórico e pelo botão usa a mesma paleta da página.

**Antes**. `prepararDock()` procurava `#myTasks` e restaurava o logotipo antes de instalar o estilo.

**Depois**. `aplicarPaletaNaPagina()` roda assim que o script instala o estilo, antes da restauração do logotipo e da montagem do catálogo.

**Configuração no cabeçalho**. Para aplicar a cor desde o primeiro quadro, inserir o bloco abaixo no `<head>` de homologação. A referência ao script completo pode continuar com `defer` no local atual.

```html
<style>
  :root[data-raiz-paleta="laranja"] {
    --raiz-paleta-texto: #63380f;
    --raiz-paleta-fundo: #fff3e3;
    --raiz-paleta-borda: #f4d5ad;
  }
  :root[data-raiz-paleta="verde"] {
    --raiz-paleta-texto: #185e5a;
    --raiz-paleta-fundo: #e5f5f3;
    --raiz-paleta-borda: #a9d8d3;
  }
  :root[data-raiz-paleta="laranja"]:is([data-bs-theme="dark"], [data-theme="dark"]),
  :root[data-raiz-paleta="laranja"] :is([data-bs-theme="dark"], [data-theme="dark"]) {
    --raiz-paleta-texto: #ffd7ae;
    --raiz-paleta-fundo: #4a3020;
    --raiz-paleta-borda: #855c3a;
  }
  :root[data-raiz-paleta="verde"]:is([data-bs-theme="dark"], [data-theme="dark"]),
  :root[data-raiz-paleta="verde"] :is([data-bs-theme="dark"], [data-theme="dark"]) {
    --raiz-paleta-texto: #7ac5bf;
    --raiz-paleta-fundo: #284543;
    --raiz-paleta-borda: #4c7974;
  }
  :root[data-raiz-paleta] #myTasks .tasks-total-count {
    color: var(--raiz-paleta-texto);
    background-color: var(--raiz-paleta-fundo);
    border-color: var(--raiz-paleta-borda);
  }
</style>
<script>
  (() => {
    let paleta = "laranja";
    try {
      if (localStorage.getItem("ticket-raiz-paleta-catalogo") === "verde") paleta = "verde";
    } catch {
      // Usa a paleta padrão quando o armazenamento está bloqueado.
    }
    document.documentElement.dataset.raizPaleta = paleta;
  })();
</script>
```

## 11/12/2026 — Categorias de atendimento em ordem alfabética em HML

**Problema**. A grade seguia a ordem interna de cadastro das categorias, o que dificultava localizar um cartão pelo nome.

**Correção**. A grade inicial passa a apresentar os cartões em ordem alfabética pelo título exibido, usando a ordenação de português do Brasil.

**Antes**. A grade percorria `Object.entries(categorias)` diretamente.

**Depois**. A grade percorre `categoriasOrdenadas`, calculada com `primeira.nome.localeCompare(segunda.nome, "pt-BR")`.

## 11/12/2026 — Exibição de assuntos disponíveis para o perfil em HML

**Problema**. A grade de assuntos exibia cartões desabilitados para formulários sem a ação **Solicitar** disponível na sessão, como **Serviços terceirizados e utilidades**.

**Correção**. A grade aguarda o catálogo nativo e mostra apenas os assuntos com pelo menos um formulário que o perfil consegue solicitar. Uma categoria sem assuntos disponíveis exibe um aviso.

**Antes**. A grade renderizava todos os assuntos e aplicava `botao.disabled` aos indisponíveis.

**Depois**. `mostrarAssuntosDisponiveis()` filtra os assuntos com `opcoesDoAssunto(assunto, lista).size > 0` antes de criar os cartões.

## 14/12/2026 — Solicitações Sistemas v.2 no catálogo de homologação

**Problema**. Os assuntos de atendimento de Sistemas no catálogo apontavam para o fluxo 269, versão 1, após a publicação do fluxo 409, versão 2.

**Correção**. Os caminhos Tecnologia → TOTVS → Pedir acesso ou resolver um erro e Tecnologia → Layers usam a ação nativa de Solicitar do fluxo 409.

**Antes**. O catálogo associava os dois assuntos a `269: ["[TI] Solicitações Sistemas", 1]`.

**Depois**. Os assuntos usam `409: ["[TI] Solicitações Sistemas", 2]`.

**Validação**. As duas versões foram identificadas no catálogo nativo. O formulário da V2 abriu nos dois caminhos da visão atual e no caminho Layers da visão legada. A opção de treinamento do TOTVS abriu o fluxo 131. A comparação do designer encontrou 15 elementos no fluxo 409 e 17 no fluxo 269.
