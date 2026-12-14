// Javascript - Cine GAMA

// Pega todos os botões(assentos) dentro de .fileiras (retorna uma NodeList)
const botoes = document.querySelectorAll('.fileiras button');
// Pega todo os botões de e scolha dos filmes
const filmes = document.querySelectorAll('.botao_filme');
// Pega o elemento que mostra o filme seelcionado 
const filmeSelecionados = document.getElementById('filme_selecionado');
// Pega o elemento que mostra a quantidade de assentos
const quantidadeAssentos = document.getElementById('quantidade_assentos');
// Preço de cada ingresso
const valorIngresso = 20.00;
// Elemento que exibe o valor total
const valorTotal = document.getElementById('valor_total');
// Botão de confirmação da reserva
const confirmarReserva = document.getElementById('confirmar_reserva');

// Conectar o clique dos botões(assentos) a função de SelecionarAssento()
botoes.forEach((botao) => {botao.addEventListener('click', () => {SelecionarAssento(botao);})})

// Detectar o clique nos botões dos filmes
filmes.forEach((filme)=>{
    filme.addEventListener('click', () => {
      SelecionarFilme(filme);
    });
});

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

    Contarassentos();
    CalcularValor();
}


// Detectar o clique no botão de confirmação
confirmarReserva.addEventListener('click',() => {
  ConfirmarReserva();
});
function SelecionarFilme(filme) {
  const nomeFilme = filme.closest('.filmes').dataset.filme;

  filmeSelecionados.textContent = nomeFilme;

}
// Contabilizar os assentos selecionados
function Contarassentos() {

  const selecionar = document.querySelectorAll('.fileiras button.selecionado');

  quantidadeAssentos.textContent= selecionar.length; 
}

// Calcular o valor total da reserva
function CalcularValor() {

  const selecionar= document.querySelectorAll('.fileiras button.selecionado');

  const total = selecionar.length * valorIngresso;

  console.log(total);

  valorTotal.textContent = total.toLocaleString('pt-Br',{
    style: 'currency',
    currency: 'BRL'
  });
}

function ConfirmarReserva() {
  // Confirmar a reserva
  const selecionar = document.querySelectorAll('.fileiras button.selecionado');
    // Verificar se escolheu um filme
  if(filmeSelecionados.textContent =='Nenhum') {
    alert('Selecione um filme!');
    return;
  }
    // Verificar se selecionou algum assento
  if (selecionar.length == 0) {
    alert('Selecione pelo mens um assento!');
    return;
  }
   // Confirmar a reserva
  alert(
    'Reserva confirmada com sucesso!\n\n' +
    'Filme: ' + filmeSelecionados.textContent + '\n' +
    'Quantidade de assentos: ' + selecionar.length + '\n' +
    'Valor total: ' + valorTotal.textContent
);

  selecionar.forEach((botao) => {
    botao.classList.replace('selecionado', 'ocupado');

  });

  Contarassentos();
  CalcularValor();

}
