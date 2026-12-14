# 🎬 Documento de Requisitos Iniciais (DRI) — Cine GAMA

📅 **Prazo da primeira versão:** 04/12/2026

## 📌 1. Identificação

- 🎥 **Nome da aplicação:** Cine GAMA
- 🍿 **Contexto escolhido:** Sistema web de seleção e reserva de assentos em um cinema.
- 📅 **Data de criação:** 04/12/2026
- 🔄 **Data da última atualização:** 11/12/2026

### 👥 Integrantes e responsabilidades

| 👤 Nome de integrante | 🐙 Usuário no GitHub | 💼 Responsabilidade principal |
|---|---|---|
| Matheus Figueredo de Oliveira Maciel | @MatFign1 | HTML e GitHub |
| Davi Cardoso Guimarães | @DaviCardoso07 | CSS |
| Andresson Viana Gaspar | @GasparAnd | JavaScript |
| Arthur Silva Trindade | @ArthurTrindade09 | JavaScript |

## 📝 2. Descrição da aplicação

O Cine GAMA é uma aplicação web desenvolvida com o objetivo de simular a seleção e a reserva de assentos em um cinema.

O sistema tem como público-alvo pessoas que desejam visualizar os lugares disponíveis em uma sala de cinema e escolher seus assentos de forma simples e organizada.

Por meio da aplicação, o usuário poderá visualizar um mapa de assentos, identificar quais estão disponíveis ou ocupados, selecionar e desmarcar lugares por meio de cliques e visualizar os assentos escolhidos. Além disso, será possível realizar uma simulação de confirmação da reserva, permitindo que o usuário tenha uma experiência semelhante à de um sistema real de compra de ingressos.

## ⚙️ 3. Requisitos funcionais

| 🆔 ID | 📋 Descrição |
|---|---|
| RF01 | Apresentar um mapa de assentos identificados individualmente. |
| RF02 | Permitir selecionar e desmarcar assentos disponíveis por meio de cliques. |
| RF03 | Impedir a seleção de assentos previamente ocupados. |

## 💻 4. Requisitos técnicos

| 🆔 ID | 🛠️ Descrição |
|---|---|
| RT01 | Utilizar HTML semântico para estruturar o conteúdo da página. |
| RT02 | Utilizar Flexbox para organizar o mapa de assentos. |
| RT03 | Utilizar JavaScript para implementar a lógica e a interatividade da aplicação. |

## 🎨 5. Decisões iniciais da equipe

| ❓ Questão | ✅ Decisão |
|---|---|
| Quantos lugares haverá no mapa? | 60 lugares. |
| Como serão identificados? | Por letras nas fileiras (A até F) e números nas colunas (1 até 10). |
| Como serão organizados? | Em 6 fileiras com 10 assentos cada, voltados para uma tela de cinema. |
| Como o usuário identificará os estados dos lugares? | 🟢 Verde para disponíveis, 🔴 vermelho para ocupados e 🔵 azul para selecionados. |
| Quais informações serão apresentadas na página? | Mapa de assentos, identificação da tela, legenda de cores, quantidade de assentos selecionados e valor total. |

## 📚 6. Histórico de alterações

| 📅 Data | 📝 Alteração realizada | 🎯 Motivo |
|---|---|---|
| 04/12/2026 | Criação do documento DRI. | Registrar os requisitos iniciais do Cine GAMA. |
| 07/12/2026 | Criação do primeiro Wireframe. | Definir inicialmente o layout do site. |
| 08/12/2026 | Criação do html e do css iniciais. | Criar inicialmente o site e uma base para o javascript. |
| 09/12/2026 | Criação da pasta img | Criação da pasta img com as imagens do html |
| 09/12/2026 | Criação do planejamento Javascript. | Definir inicialmente a implementação Javascript no projeto. |
| 10/12/2026 | Atualizando o css | Atualizando o css |
| 10/12/2026 | Atualizado planejamento javascript | Redefinir responsável pelos RF02 e RF03.|
| 11/12/2026 | Atualizando css e fazendo pequenos ajustes no html | Alinhando o catálogo de filmes e fileiras do css e fazendo pequenas alterações no html |
| 11/12/2026 | Feito primeiro relatório de testes | Testar os Requerimentos funcionais RF01, RF02 e RF03. |
| 12/12/2026 | Atualização do relatório de testes | Registrar correção de problema da aplicação do RF02 |
| 12/12/2026 | Atualização básica do planejamento js e relatório de testes | Padronizar visualmente os documentos do projeto. |
| 12/12/2026 | Atualização de comentários no script.js | Facilitar a compreensão de código do javascript. |
| 14/12/2026 | Testes finais e alterações básicas | Conclusão do projeto. |
