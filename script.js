let display = document.getElementById('display');
const operadores = ['+', '-', '*', '/'];

function adicionar(valor) {
  const ultimoCaractere = display.value.slice(-1);

  if (operadores.includes(valor)) {

    if (operadores.includes(ultimoCaractere)) {
      return;
    }
  }

  display.value += valor;
}

function limpar() {
  display.value = '';
}

function calcular() {
  try {
    display.value = eval(display.value);
  } catch (e) {
    alert("Expressão inválida!");
  }
}

function apagarUltimo() {
    display.value = display.value.slice(0, -1);
}

function calcularRaizQuadrada() {
    const numero = parseFloat(display.value);
    if (!isNaN(numero) && numero >= 0) {
        display.value = Math.sqrt(numero);
    } else {
        display.value = "Erro";
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calcular();

         event.preventDefault();
    }else if (event.key === 'Backspace') {
        apagarUltimo();
    }
});

//------------------------------------------//

let modoEscuro = localStorage.getItem('modoEscuro');
const themeSwitch = document.getElementById('trocarTema');


const enableModoEscuro = () => {
  document.body.classList.add('modoEscuro');
  localStorage.setItem('modoEscuro', 'enabled');
};


const disableModoEscuro = () => {
  document.body.classList.remove('modoEscuro');
  localStorage.setItem('modoEscuro', 'disabled');
};

if (modoEscuro === 'enabled') {
  enableModoEscuro();
}

themeSwitch.addEventListener('click', () => {
  modoEscuro = localStorage.getItem('modoEscuro');
  if (modoEscuro === 'enabled') {
    disableModoEscuro();
  } else {
    enableModoEscuro();
  }
});