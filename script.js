// Простая неоновая анимация (можно без него)
document.addEventListener('DOMContentLoaded', () => {
  console.log('JokerMagnit1 • Neon Site Loaded');
});

document.addEventListener('DOMContentLoaded', () => {
  const tonButton = document.getElementById('copyTon');

  tonButton.addEventListener('click', () => {
    const tonAddress = 'EQCxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'; // ← вставь свой TON-адрес сюда
    navigator.clipboard.writeText(tonAddress).then(() => {
      tonButton.textContent = 'Copied!';
      setTimeout(() => tonButton.textContent = 'TonKeeper', 1500);
    });
  });
});