const stage = document.getElementById('stage');
const receipt = document.getElementById('receipt');
const printerWrap = document.getElementById('printerWrap');
const printerText = document.getElementById('printerText');
const receiptDate = document.getElementById('receiptDate');

const today = new Date();
receiptDate.textContent = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;

const IDLE_FRAMES = ['₊✩‧₊˚print me₊✩‧₊˚', '₊˚₊✩‧print me₊˚₊✩‧'];
const PRINTING_FRAMES = ['₊ ⊹ . ݁printing₊ ⊹ . ݁˖', '⊹ . ݁₊ printing₊ . ݁˖⊹'];

let idleFrame = 0;
let printed = false;
const idleInterval = setInterval(() => {
  idleFrame = (idleFrame + 1) % IDLE_FRAMES.length;
  printerText.textContent = IDLE_FRAMES[idleFrame];
}, 600);

function runPrintFlow() {
  if (printed) return;
  printed = true;
  clearInterval(idleInterval);
  stage.classList.add('is-printing');

  let frame = 0;
  printerText.textContent = PRINTING_FRAMES[0];
  const textInterval = setInterval(() => {
    frame = 1 - frame;
    printerText.textContent = PRINTING_FRAMES[frame];
  }, 400);

  receipt.addEventListener('transitionend', function onPrintEnd(e) {
    if (e.propertyName !== 'transform') return;
    receipt.removeEventListener('transitionend', onPrintEnd);
    clearInterval(textInterval);
    printerText.textContent = 'click paper ⤵';
  });
}

printerWrap.addEventListener('click', runPrintFlow);
printerWrap.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    runPrintFlow();
  }
});

const bgSparkleContainer = document.querySelector('.bg-sparkles');
for (let i = 0; i < 80; i++) {
  const sparkle = document.createElement('span');
  sparkle.className = 'bg-sparkle';
  sparkle.style.left = `${Math.random() * 100}%`;
  sparkle.style.top = `${Math.random() * 100}%`;
  sparkle.style.setProperty('--dur', `${2 + Math.random() * 3}s`);
  sparkle.style.setProperty('--delay', `${Math.random() * 4}s`);
  bgSparkleContainer.appendChild(sparkle);
}
