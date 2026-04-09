// Aguarda o carregamento do DOM para adicionar o evento
document.addEventListener('DOMContentLoaded', function() {
  // Seleciona o botão pelo ID (adicionamos id="btnAlerta" no HTML)
  const botao = document.getElementById('btnAlerta');
  
  if (botao) {
    botao.addEventListener('click', function() {
      alert("Parabéns! Você concluiu o desafio!");
    });
  }
});