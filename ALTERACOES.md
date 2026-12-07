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
