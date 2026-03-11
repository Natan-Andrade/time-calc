function somarHoras(texto) {
  const linhas = texto.trim().split("\n");

  let totalMinutos = 0;

  for (const linha of linhas) {
    const [horas, minutos] = linha.split(":").map(Number);
    totalMinutos += horas * 60 + minutos;
  }

  const horasTotais = Math.floor(totalMinutos / 60);
  const minutosRestantes = totalMinutos % 60;

  return `${horasTotais}:${String(minutosRestantes).padStart(2, "0")}`;
}

// Adiciona funcionalidade ao botão
document.addEventListener('DOMContentLoaded', function() {
  const calculateBtn = document.getElementById('calculateBtn');
  const hoursInput = document.getElementById('hoursInput');
  const resultDiv = document.getElementById('result');

  calculateBtn.addEventListener('click', function() {
    const inputText = hoursInput.value;
    const total = somarHoras(inputText);
    resultDiv.textContent = `Total: ${total} ⌚`;
  });
});