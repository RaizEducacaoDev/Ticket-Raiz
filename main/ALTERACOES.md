# Registro de Alterações

## 08/12/2026 — Catálogo do Ticket Raiz para o layout novo de produção

**Motivo**. Disponibilizar o JavaScript para instalação no Zeev de produção.

**Antes**. O arquivo existia apenas como versão candidata local.

**Depois**. A versão com 38 assuntos e 44 aplicativos fica em `src/js/catalogo-ticket-raiz-zeev-prd.js`. O código personaliza a rota `/my/services` de produção. Infraestrutura aponta para a v.1 (267) e Scoreplan fica fora dos cartões de Tecnologia.

```html
<script src="https://raizeducacaodev.github.io/Ticket-Raiz/main/src/js/catalogo-ticket-raiz-zeev-prd.js" defer></script>
```

**Ativação**. A instalação da tag na configuração do Zeev é uma etapa posterior.
