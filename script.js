function clicar() {
  const bolinho = document.getElementById('bolinho');
  const texto = document.getElementById('texto');

  const gradienteNovo = document.querySelector('.gradiente-novo');

  // faz o gradiente novo aparecer suavemente
  gradienteNovo.style.opacity = '1';

  // bolinho sai girando para cima/esquerda
  bolinho.style.transform = 'rotate(-90deg) translateY(-100px) translateX(-300px)';
  texto.style.animation = 'subir 0.5s forwards';

  bolinho.addEventListener('transitionend', () => {
    bolinho.style.display = 'none';

    // cria o Piplup
    const pip = document.createElement('img');
    pip.src = 'imagens/piplup.png';
    pip.id = 'piplup';
    pip.style.position = 'absolute';
    pip.style.width = '240px';
    pip.style.top = '-10%'; // <--- ajustado
    pip.style.transform = 'rotate(90deg) translateY(-100px) translateX(300px)';
    pip.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
    pip.style.opacity = '0';
    document.querySelector('.fundo').appendChild(pip);

    // entra girando do lado direito
    setTimeout(() => {
      pip.style.opacity = '1';
      pip.style.transform = 'rotate(0deg) translateY(0) translateX(0)';

      // troca o texto e faz descer
      setTimeout(() => {
        texto.innerHTML = `<h1>Piplup</h1><h2>&nbsp;fofinho</h2>`;
        texto.style.animation = 'descer 0.5s forwards';
        document.documentElement.style.setProperty('--cor-texto1', '#308CD7');
        document.documentElement.style.setProperty('--cor-texto2', '#f2f7abff');
      }, 300);

    }, 100);
  }, { once: true });
}
