# CRM Agenflex

Aplicação estática em GitHub Pages, com autenticação e persistência no Supabase. A migração para MVC é incremental. Os scripts clássicos compartilham o contexto da página e são carregados antes da inicialização em index.html.

## Mapa do código

| Responsabilidade | Local |
|---|---|
| Modelo de totalizadores | src/models/opportunity.js |
| Cópia dos itens e dados da venda para recompra | src/services/repurchase.js |
| Card de oportunidade | src/views/opportunity-card.js |
| Carregamento e salvamento do quadro com revisão otimista | src/controllers/board.js |
| Transporte HTTP e consultas paginadas | src/repositories/supabase.js |
| Login, recuperação de senha e encaminhamento Hunter | cloud.js |
| Cadastro de clientes, itens e contatos | team.js, catalog.js, contact.js |
| Períodos, Pipeline, metas e ranking | period.js, management.js |
| Painel, listas, exclusões e navegação | workspace.js |
| Editor e fluxo de conclusão em transição | index.html |

## Segurança e homologação

Aplicar permissões no Supabase e validar as operações como usuário autenticado. Respeitar a exceção Victor/Paulo e o acesso por time da Carteira Agenflex. Usar somente a chave pública no navegador. Histórico e contagens comerciais precisam usar os dados das oportunidades originais.

Executar `node --test tests/*.cjs` na raiz. Conferir também login, consulta, edição, conclusão e recompra em ambiente isolado. Os testes locais não validam RLS ou publicação. Manter as mudanças na branch de homologação até a aprovação dos testes integrados.

## Recuperação

A branch recuperacao/dezembro-2026-pre-mvc preserva o código anterior. Para reverter alterações já publicadas, criar um commit de reversão na principal e verificar o GitHub Pages. Uma reversão de código não restaura dados. Antes de alterar o banco, obter e verificar um backup independente do Supabase e testar a recuperação em ambiente isolado.
