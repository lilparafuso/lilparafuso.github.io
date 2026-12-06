/* =====================================================================
   GUILHERME YAURI · MmM3 — JavaScript
   Só duas tarefas:
     1. "Colar" os papéis quando eles aparecem na tela.
     2. Copiar o usuário do Discord ao tocar no botão.
   ===================================================================== */

// ---------- 1. PAPEL COLANDO AO ROLAR ----------

// Todos os elementos com a classe "colar"
const pecas = document.querySelectorAll('.colar');

// A pessoa pediu menos movimento no sistema?
const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (menosMovimento || !('IntersectionObserver' in window)) {
  // Sem animação (ou navegador muito antigo): mostra tudo de uma vez.
  pecas.forEach((peca) => peca.classList.add('colado'));
} else {
  // IntersectionObserver avisa quando um elemento entra na área visível.
  // É bem mais leve do que ficar escutando o evento "scroll".
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('colado'); // o CSS faz a animação
        observador.unobserve(entrada.target);   // já colou, não precisa vigiar mais
      }
    });
  }, {
    threshold: 0.15,                 // 15% do elemento visível já conta
    rootMargin: '0px 0px -8% 0px',   // espera ele subir um pouquinho da borda de baixo
  });

  pecas.forEach((peca) => observador.observe(peca));
}

// ---------- 2. COPIAR O DISCORD ----------

const aviso = document.querySelector('.aviso-copia');

document.querySelectorAll('[data-copiar]').forEach((botao) => {
  botao.addEventListener('click', async () => {
    const texto = botao.dataset.copiar; // lê o atributo data-copiar="..."
    try {
      // A API de área de transferência só funciona em https ou localhost
      await navigator.clipboard.writeText(texto);
      aviso.textContent = `Copiado: ${texto}`;
    } catch {
      // Se não deu pra copiar, pelo menos mostra o usuário na tela
      aviso.textContent = `Discord: ${texto}`;
    }
  });
});
