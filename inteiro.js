function calcularQuadrado() {
  const input = document.getElementById('numero');
  const resultadoDiv = document.getElementById('resultado');

  const numero = parseInt(input.value);

  // Verifica se é um número válido
  if (isNaN(numero)) {
    resultadoDiv.textContent = "Por favor, insira um número inteiro válido :).";
    resultadoDiv.style.color = 'red';
    return;
  }

  const quadrado = numero * numero;

  resultadoDiv.textContent = `O quadrado de ${numero} é ${quadrado}.`;
  resultadoDiv.style.color = 'green';
}
