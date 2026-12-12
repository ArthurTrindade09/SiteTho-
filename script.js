// Javascript - Cine GAMA

// Pega todos os botões(assentos) dentro de .fileiras (retorna uma NodeList)
const botoes = document.querySelectorAll('.fileiras button');

// Conectar o clique dos botões(assentos) a função de SelecionarAssento()
botoes.forEach((botao) => {botao.addEventListener('click', () => {SelecionarAssento(botao);})})

// Alternar um assento entre disponível e selecionado
function SelecionarAssento(botao){
    if (botao.classList.contains('disponivel')) {
      // Se estiver disponível, troca para selecionado
      botao.classList.replace('disponivel', 'selecionado');
    } 
    else {
      // Se já estava selecionado, volta para disponível
      botao.classList.replace('selecionado', 'disponivel');
    }
}