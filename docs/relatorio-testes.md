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

