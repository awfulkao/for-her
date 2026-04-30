const starsEl = document.getElementById('stars');

// star background
for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');
  s.className = 'star';

  const size = Math.random() * 2 + 1;

  s.style.cssText = `
    width:${size}px;
    height:${size}px;
    top:${Math.random() * 100}%;
    left:${Math.random() * 100}%;
    --dur:${2 + Math.random() * 4}s;
    --delay:${Math.random() * 4}s;
  `;

  starsEl.appendChild(s);
}

let revealed = false;

function revealMessage() {
  if (revealed) return;
  revealed = true;

  // show hidden message
  const msg = document.getElementById('hiddenMsg');
  msg.classList.add('visible');

  const burst = document.getElementById('burst');
  const heartBtn = document.getElementById('heartBtn');
  const rect = heartBtn.getBoundingClientRect();

  const emojis = ['♥', '♡', '✦', '✧', '⋆'];

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'burst-heart';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];

      // center of heart button
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // 👇 spread so they don't overlap
      const offsetX = (Math.random() - 0.5) * 100; // -50 to +50 px
      const offsetY = (Math.random() - 0.5) * 100;

      h.style.cssText = `
        position: fixed;
        left: ${x + offsetX}px;
        top: ${y + offsetY}px;
        transform: translate(-50%, -50%);
        color: #ffffff;
        font-size: ${14 + Math.random() * 18}px;
        pointer-events: none;
      `;

      burst.appendChild(h);

      setTimeout(() => {
        h.remove();
      }, 2200);

    }, i * 60);
  }

  // pulse animation
  heartBtn.style.animation = 'pulse 0.6s ease 3';
}

// click event
document.getElementById('heartBtn').addEventListener('click', revealMessage);