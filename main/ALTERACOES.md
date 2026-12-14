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
