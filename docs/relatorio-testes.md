# 🎬 Relatório de testes - Cine GAMA

## Registro dos testes da equipe:

|ID|RF|Data|Procedimento|Esperado|Obtido|Situação|Responsável|
|--|--|--|--|--|--|--|--|
|T01|RF01|11/12/2026|Abrir a página e verificar os lugares|Identificações indivíduais|Todos os assentos tem identificações diferentes|Aprovado|Arthur|
|T02|RF02|11/12/2026|Clicar em um lugar disponível|Lugar selecionado|Assento não é selecionado|Reprovado|Arthur|
|T03|RF03|11/12/2026|Clicar em um lugar ocupado|Permance ocupado|Assento não é selecionado|Aprovado|Arthur|

## Problemas e correções:

|Teste|Problema|Causa|Correção|Commit|
|--|--|--|--|--|
|T02|Nada acontece ao clicar nos assentos|faltava colocar parametro defer em script, do html|adicionar o parametro defer em script, do html|Atualização do HTML|

## Reexecução dos testes:

|Teste|Data|Resultado após correção|Situação|
|--|--|--|--|
|T04|12/12/2026|Assentos disponíveis podem ser selecionados|Aprovado|

## Conclusão da equipe:

|Pergunta|Resposta|
|--|--|
|Quais foram as principais dificuldades encontradas?|Conciliar a realização do trabalho com as outras disciplinas e o contato com essas linguagens, principalmente o javascript(com o DOM).|
|Quais problemas foram identificados e corrigidos?|Erro ao clicar nos assentos, que nada acontecia(resolvido ao adicionar o parâmetro defer em script no html) e erro na visualização da cor azul, de selecionado, no css(resovido ao adiconar a classe selecionado no css).|
|Existem funcionalidades com limitações ou ainda não completamente implementadas?|Sim. A seleção de assentos, que da forma que está atualmente é "compartilhada entre os 3 filmes" e não aparece uma mensagem quando você tenta reservar a sala e ela está lotada.|
|Oque a equipe aprendeu durante a construção e validação da aplicação?|Principalmente a trabalhar em equipe, utilizar na prática os conceitos aprendidos durante a disciplina e utilizar um repositório compartilhado no github pela primeira vez.|



