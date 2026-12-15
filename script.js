// Javascript - Cine GAMA

const sala = document.getElementById('sala');
const filmes = document.querySelectorAll('.botao_filme');
const filmeSelecionados = document.getElementById('filme_selecionado');
const quantidadeAssentos = document.getElementById('quantidade_assentos');
const valorTotal = document.getElementById('valor_total');
const confirmarReserva = document.getElementById('confirmar_reserva');
const valorIngresso = 20.00;

// 1. DESENHO DA PIXEL ART (36 colunas x 70 linhas)
// '.' = Verde (disponivel) | 'X' = Vermelho (ocupado) | 'O' = Azul (selecionado)
const desenho = [
  ".................................", 
  "..............aaaaaaaa...........", 
  "...........aaabbddddcbaaa.......", 
  "..........abcccdddddccccca..........", 
  ".......aaaccddddddddddddccaa........", 
  "......abbccddddddddddddddccca........", 
  "......abbcddddccbbbbcdddddddba.......", 
  ".....accccccccccccccccccddddcba......", 
  ".....accccddddccdddcbbbccddddca", 
  "....acccbbbccccccdddddcbbbbcddba......", 
  "....adccbaaaaaabccddddcbaabcdcca.....", 
  "....addcaeefffeabcccccbaaeabccca.....", 
  "....adccaffffffeaaaaabaaffaaccca....", 
  "....accaeffggggfffeeaaaffffebbba....", 
  "....abaeffggggggffffaaffggffabba....", 
  "....abaffggggggggggffffgggffeaba....", 
  "....aaafggggggggggggggggggfffeaa....", 
  "....aaefgggggggggggggggggggffeaa....", 
  "....aaffggggggggggggggggggggffaa....", 
  "....aaffgeaaaaeggggggeaaaaegffaa....", 
  "...afefggaeeeeaaggggaaeeeeagffaa...", 
  "...afeeggggaaaeeffffeeaaaggggeefa...", 
  "...agfegggaaaaaffffffaaaaagggeefa...", 
  "...aggeggaiiaaifggggfiaaiiaggeega...", 
  "...aggeggajiaajggggggjaaijaggefga...", 
  "...agghgggjjaajggggggjaajjaggegga....", 
  "....aghggggjeeggggggggeejgggghga", 
  ".....aahggggggggfggfgggggggghaa.....", 
  "......ahhggggffffffffffgggghha.......",
  "......ahhhgghhhhhhhhhhhhgghhha",
  ".......aahhhhhfgjjjjgfhhhhhaa........",
  "........ahhhhhggjjjjgghhhhha.........",
  "........aaahhhgggbbggghhhaaa..........",
  "........aakaahbffbbffbhaakaa......",
  "......aaaakkkaaaaaaaaaakkkaaaa.......",
  ".....akkkkkkkajjjkkkjjakkjkkkka......",
  ".....akllllkkajjjllljjakkjlllka........",
  "....alllllllkajlllllljajjjjjllla.....",
  "....allllllllajlllllljajjjjjllla.......",
  "...akllalllllajjjkkkjjaljjllallka......",
  "...alllalllllajjjkkkjjaljjllallla......",
  "..aklllallllllajlllljjalllllalllka",
  "..aklllallllllajlllljjalllllalllka...............",
  ".aklllkallllllajlllljjalllllaklllka...",
  ".aklllkallllllajlllljjalllllaklllka..",
  ".alllkkallllllajlllljjalllllakkllla...",
  ".alllkkallllllajlllljjalllllakkllla...",
  "aaaaaaaaklllllajlllljjallllkaaaaaaa...",
  "afffffakklllllajlllljjallllkkafffffa....",
  "aggfffakkkklllajkkkkjjalllkkkkafffgga.....",
  "agggggakkkllllajkkkkjjalllkkkaggggga..",
  "afggggaaklllllaallkkaaallllaagggggfa......",
  ".afgggaaaaaaaaaallllaaaaaaaaaagggfa..",
  "..afgfaaaaaaaakkllllkkaaaaaaaafgfa....",
  "...aaaaakkkkkkkkkkkkkkkkkkkkaaaaa.....",
  ".......akkkkkkkkkkkkkkkkkkkka.....",
  ".......akkllllkkaaaakkllllkka........",
  ".......aklllllkkaaaakklllllka.........",
  ".......allllllllaaaalllllllla.........",
  ".......alllllllla..alllllllla......",
  ".......alllllllla..alllllllla......",
  ".......akllllllla..alllllllka.....",
  "........aklllllka..aklllllka......",
  "........aaaaaaaaa..aaaaaaaaa.",
  ".......aaaaaaaaaa..aaaaaaaaaa......",
  "......aakllkkaaaa..aaaakkllkaa........",
  "......aakllkkkaaa  aaakkkllkaa........",
  "...   aaaakkkaaa.  .aaakkkkaaa........",
  "...   aaaaaaaaa..  ..aaaaaaaaa.........",
  "...   .aaaaaaa...  ...aaaaaaa.........",
];

// Completa automaticamente com linhas verdes até dar 70 linhas
while (desenho.length < 70) {
  desenho.push(".".repeat(36));
}

// Limpa o HTML antigo da sala e gera os 2.520 botões-pixel
sala.innerHTML = "";

desenho.forEach((linha, indexLinha) => {
  const linhaAjustada = linha.padEnd(36, ".").slice(0, 36);

  linhaAjustada.split("").forEach((pixel, indexColuna) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.assento = `L${indexLinha + 1}-C${indexColuna + 1}`;

    if (pixel === "a") {
      btn.className = "preto";     
    } else if (pixel === "b") {
      btn.className = "m1"; 
    } else if (pixel === "c") {
      btn.className = "m2";
    } else if (pixel === "d") {
      btn.className = "m3"; 
    } 
    else if (pixel === "e") {
      btn.className = "b1";
    }  
    else if (pixel === "f") {
      btn.className = "b2";
    }  
    else if (pixel === "g") {
      btn.className = "b3";
    }  
        else if (pixel === "h") {
      btn.className = "b4";
    }  
            else if (pixel === "i") {
      btn.className = "o1";
    }  
            else if (pixel === "j") {
      btn.className = "o2";
    }  
    else if (pixel === "k") {
      btn.className = "p1";
    }  
    else if (pixel === "l") {
      btn.className = "p2";
    }  
    else {
      btn.className = "disponivel";  // Verde
    }

    // Conecta o clique de cada botão gerado
    btn.addEventListener('click', () => {
      SelecionarAssento(btn);
    });

    sala.appendChild(btn);
  });
});

// 2. FUNÇÕES DO SISTEMA DE RESERVA
filmes.forEach((filme) => {
  filme.addEventListener('click', () => {
    SelecionarFilme(filme);
  });
});

confirmarReserva.addEventListener('click', () => {
  ConfirmarReserva();
});

function SelecionarAssento(botao) {
  // Não deixa clicar em assento ocupado (vermelho)
  if (botao.classList.contains('ocupado')) {
    return;
  }

  if (botao.classList.contains('disponivel')) {
    botao.classList.replace('disponivel', 'selecionado');
  } else {
    botao.classList.replace('selecionado', 'disponivel');
  }

  Contarassentos();
  CalcularValor();
}

function SelecionarFilme(filme) {
  const nomeFilme = filme.closest('.filmes').dataset.filme;
  filmeSelecionados.textContent = nomeFilme;
}

function Contarassentos() {
  // Busca direto dentro de #sala
  const selecionar = document.querySelectorAll('#sala button.selecionado');
  quantidadeAssentos.textContent = selecionar.length;
}

function CalcularValor() {
  const selecionar = document.querySelectorAll('#sala button.selecionado');
  const total = selecionar.length * valorIngresso;

  valorTotal.textContent = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function ConfirmarReserva() {
  const selecionar = document.querySelectorAll('#sala button.selecionado');

  if (filmeSelecionados.textContent === 'Nenhum') {
    alert('Selecione um filme!');
    return;
  }

  if (selecionar.length === 0) {
    alert('Selecione pelo menos um assento!');
    return;
  }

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

// Atualiza o contador logo ao carregar a página (para contar os 'O' do desenho)
Contarassentos();
CalcularValor();
