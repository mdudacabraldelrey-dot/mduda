function alterarFonte(valor) {
  const elementos = document.querySelectorAll('body, body *');
  elementos.forEach(el => {
    const estiloAtual = window.getComputedStyle(el).fontSize;
    const tamanhoAtual = parseFloat(estiloAtual);
    el.style.fontSize = (tamanhoAtual + valor) + 'px';
  });
}

function lerTexto() {
  pararLeitura();
  const texto = document.body.innerText;
  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = 'pt-BR';
  window.speechSynthesis.speak(utterance);
}

function pararLeitura() {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }
}