# Registro de Alterações

## 08/12/2026 — Catálogo do Ticket Raiz para o layout novo de produção

**Motivo**. Disponibilizar o JavaScript para instalação no Zeev de produção.

**Antes**. O arquivo existia apenas como versão candidata local.

**Depois**. A versão com 38 assuntos e 44 aplicativos fica em `src/js/catalogo-ticket-raiz-zeev-prd.js`. O código personaliza a rota `/my/services` de produção. Infraestrutura aponta para a v.1 (267) e Scoreplan fica fora dos cartões de Tecnologia.

```html
<script src="https://raizeducacaodev.github.io/Ticket-Raiz/main/src/js/catalogo-ticket-raiz-zeev-prd.js" defer></script>
```

**Ativação**. A instalação da tag na configuração do Zeev é uma etapa posterior.

## 14/12/2026 — Piloto do catálogo do Zeev em produção

**Problema**. Ao ativar o script no Zeev de produção, o catálogo por categorias seria montado para qualquer conta que abrisse Iniciar aplicativos.

**Correção**. O script consulta o perfil da sessão e monta o catálogo somente para as sete contas do piloto das escolas. A liberação em produção é feita pela tag do catálogo no Código customizado do Zeev.

**Antes**. A origem e a rota eram as únicas condições de montagem.

**Depois**. A lista de IDs do piloto é conferida antes de montar o layout. A rota mantém a cobertura do catálogo atual.

~~~js
if (!await perfilAutorizado()) return;
~~~

**Validação**. Os sete cadastros ativos em produção, o perfil fora do piloto e as falhas de consulta foram conferidos. O teste de navegador verificou o catálogo nativo na sessão real fora do piloto e a navegação por categorias com uma identidade autorizada simulada.

## 14/12/2026 — Inclusão de três contas no catálogo piloto de produção

**Problema**. As três contas internas indicadas precisavam visualizar o catálogo por categorias em produção.

**Correção**. Os três IDs ativos foram acrescentados à lista existente no script de produção. A tag de ativação aponta para o mesmo endereço.

**Antes**. Sete contas podiam montar o catálogo por categorias.

**Depois**. Dez contas estão autorizadas. As demais continuam usando o catálogo nativo do Zeev.

**Validação**. Os três logins foram conferidos no cadastro de produção. A matriz do script confirmou as dez contas, o bloqueio para perfil fora da lista e a restrição à rota atual do catálogo.

## 14/12/2026 — Menu de filtros do catálogo em produção

**Problema**. No catálogo do piloto em produção, a faixa horizontal de filtros aparecia abaixo da busca. Em homologação, os filtros já estavam no menu lateral aberto pelo botão ao lado da busca.

**Correção**. Quando o catálogo do piloto encontra o menu nativo, a faixa horizontal é ocultada e o botão de filtros passa a aparecer também no desktop. O menu lista Todos, Favoritos e os times. A navegação para os cartões aguarda o fechamento do menu, e o foco retorna ao botão.

**Antes**. A faixa horizontal era o ponto de acesso aos filtros no desktop.

**Depois**. O mesmo menu atende desktop e celular, com o filtro atual destacado.

**Validação**. Os testes no Zeev de produção conferiram o menu, Favoritos e o retorno a Todos no desktop e em tela de 390 px. A navegação em Tecnologia e o fechamento pelo teclado também foram conferidos. Uma identidade fora do piloto exibiu a faixa nativa.

## 14/12/2026 — Aba Prazos e fluxos no piloto de produção

**Problema**. O piloto de produção já tinha o catálogo por categorias. Em Acompanhar solicitações, a sessão abria apenas o Relatório do Zeev.

**Correção**. O mesmo script carrega a aba Prazos e fluxos na rota de Acompanhar solicitações para as dez contas autorizadas. A aba usa o módulo piloto separado do Zeev e permite retornar ao relatório nativo.

**Antes**. O script só montava a personalização em Iniciar aplicativos.

**Depois**. Em Acompanhar solicitações, o perfil liberado recebe a aba depois da validação de acesso.

**Validação**. Uma sessão real do piloto abriu o painel e voltou ao relatório. O perfil de controle exibiu o relatório nativo. As dez identidades foram verificadas na lista de visibilidade.

## 15/12/2026 — Quatro novas contas no piloto de produção

**Problema**. O catálogo por categorias e a aba Prazos e fluxos estavam liberados para dez contas do piloto.

**Correção**. As quatro contas ativas de Matriz, Apogeu, QI e Unificado foram incluídas na seleção do catálogo, no grupo piloto do Zeev e na lista de produção do painel.

**Antes**. Dez identidades podiam abrir as duas experiências do piloto.

**Depois**. Quatorze identidades podem abrir as duas experiências pelo mesmo link configurado no Zeev.

**Validação**. Os quatro cadastros e os vínculos do grupo foram relidos em produção. O grupo concede visualização do módulo piloto. O deployment do painel preservou os hashes dos 30 arquivos, e a matriz de visibilidade contemplou as quatorze contas e um controle fora do piloto.

## 15/12/2026 — Solicitações Sistemas v.2 no catálogo de produção

**Problema**. A versão 2 de Solicitações Sistemas estava disponível no catálogo nativo. Os atalhos de Tecnologia do catálogo personalizado ainda referenciavam o fluxo 269, versão 1.

**Correção**. Suporte ao TOTVS, Layers e Outros sistemas e aplicativos usam a ação nativa do fluxo 411.

**Antes**. Os três atalhos usavam `269: ["[TI] Solicitações Sistemas", 1]`.

**Depois**. A opção de Sistemas usa `411: ["[Tecnologia] Solicitações Sistemas", 2]` nos três atalhos.

**Validação**. As duas versões foram localizadas no catálogo nativo de produção. A abertura dos três caminhos acionou o formulário do fluxo 411, com resposta HTTP 200.

## 15/12/2026 — Opções do TOTVS por necessidade no catálogo de produção

**Problema**. A tela de TOTVS mostrava uma instrução genérica e o nome técnico do aplicativo de Sistemas.

**Correção**. Aplicar a pergunta, a linguagem dos cards e os detalhes em laranja suave da referência à tela de TOTVS em produção.

**Antes**. Os cards exibiam `[Tecnologia] Solicitações Sistemas` e `Treinamento totvs para as escolas`.

**Depois**. Sob a pergunta “O que você precisa fazer no TOTVS?”, o card “Pedir acesso ou resolver um erro” abre o fluxo 411, versão 2. O card “Aprender a fazer uma atividade” abre o fluxo 131.

## 15/12/2026 — Paleta e ordem alfabética dos cards em produção

**Problema**. A tela de TOTVS tinha cores próprias. Categorias, assuntos e opções de aplicativo seguiam a ordem de definição do catálogo.

**Correção**. Remover a paleta específica do TOTVS e ordenar os cards pelo título exibido, usando `Intl.Collator("pt-BR")`.

**Antes**. “Pedir acesso ou resolver um erro” aparecia antes de “Aprender a fazer uma atividade”.

**Depois**. “Aprender a fazer uma atividade” aparece primeiro e abre o fluxo 131. “Pedir acesso ou resolver um erro” abre o fluxo 411. As duas opções usam a paleta compartilhada do catálogo.

## 16/12/2026 — Suporte ao Raiz no Plano

O catálogo de produção ganhou o card “Suporte ao Raiz no Plano” em Tecnologia. Ele abre o fluxo 410 v1 para cadastrar projetos ou relatar problemas na plataforma. A lista do piloto e as permissões do Zeev permanecem iguais.

## 22/12/2026 — Liberação geral do catálogo e de Prazos e fluxos em produção

**Problema**. O novo catálogo e a aba Prazos e fluxos estavam disponíveis para 14 usuários do piloto.

**Correção**. Remover a lista fixa de IDs do JavaScript de produção. Confirmar a identidade da sessão pelo perfil do Zeev antes de carregar as interfaces.

**Antes**. `return usuariosPiloto.has(idUsuario);`

**Depois**. `return Number.isSafeInteger(idUsuario) && idUsuario > 0;`

O módulo 2875 e o painel integrado de produção foram liberados para contas autenticadas. A autenticação e a consulta individual de solicitações continuam sendo realizadas com a identidade confirmada pelo Zeev.

## 22/12/2026 — TOTVS em destaque na categoria Tecnologia

**Problema**. A ordenação alfabética posicionava TOTVS após os demais assuntos da categoria.

**Correção**. Priorizar o card com ID `totvs` antes de aplicar a comparação alfabética.

**Antes**. Os assuntos seguiam exclusivamente `compararTitulos(primeiro.nome, segundo.nome)`.

**Depois**. TOTVS ocupa a primeira posição em Tecnologia. Os outros assuntos seguem a ordem alfabética.

## 22/12/2026 — Catálogo de categorias na versão legada de produção

**Problema**. O catálogo personalizado era montado somente na rota `/my/services`.

**Correção**. Incluir `/my/services-legacy` no mesmo script de produção e adaptar a montagem ao catálogo nativo legado, tanto em documento próprio como dentro de `dockLegacyFrame`. Usar os mesmos assuntos, opções, ordem e identificação de usuário.

**Antes**. A montagem procurava apenas `#appsResultsPane` e a busca moderna.

**Depois**. A montagem usa `#containerRequests`, os controles nativos de solicitações e a busca `#txtSearch` quando está na rota legada. A navegação de categorias usa o histórico da página que contém o catálogo.

**Validação**. Os testes de integração com o Zeev de produção confirmaram o catálogo moderno e legado, TOTVS em primeiro, abertura do fluxo 411, pesquisa legada, retorno ao catálogo, acesso por link e abertura direta do fluxo 260. A versão legada foi conferida em página própria e em iframe.

## 22/12/2026 — Corrige atraso para exibir categorias no catálogo legado

**Problema**. Na sessão da Sara, o iframe mostrava o catálogo nativo enquanto ainda aguardava uma consulta adicional de perfil. O JavaScript também era servido com cache de até 600 segundos sob o endereço antigo.

**Correção**. Para a rota legada, montar os cards assim que os controles nativos da sessão autenticada estiverem disponíveis. Atualizar a referência de produção para a revisão `?v=legado-20261222-r2`.

**Antes**. `if ((!legado && caminhoAtual() !== "/my/services") || !await perfilAutorizado()) return;`

**Depois**. `if (!legado && (caminhoAtual() !== "/my/services" || !await perfilAutorizado())) return;`

A identificação de cada aplicativo e a abertura dos formulários continuam usando os controles nativos do catálogo da sessão.
