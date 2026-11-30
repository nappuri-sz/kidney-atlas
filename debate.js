const course = document.querySelector('#course');
const bridge = course.innerHTML;
for (const button of document.querySelectorAll('[data-case]')) {
  button.onclick = () => {
    course.innerHTML = button.dataset.case === 'bridge' ? bridge : document.querySelector('#early-case').innerHTML;
    for (const item of document.querySelectorAll('[data-case]')) item.setAttribute('aria-pressed', String(item === button));
  };
}
const chapters = [...document.querySelectorAll('main section')];
const present = document.querySelector('#present');
function update() {
  const selected = chapters.find(s => '#' + s.id === location.hash) || chapters[0];
  const on = document.body.classList.contains('presenting');
  for (const section of chapters) section.hidden = on && section !== selected;
  if (on) window.scrollTo(0,0);
  present.textContent = on ? 'Exit presentation' : 'Present';
  present.setAttribute('aria-pressed',String(on));
}
present.onclick = () => { document.body.classList.toggle('presenting'); update(); };
window.addEventListener('hashchange',update);
window.addEventListener('keydown',event => {
  if (!document.body.classList.contains('presenting')) return;
  if (event.key === 'Escape') { present.click(); return; }
  const delta = {ArrowRight:1,ArrowLeft:-1}[event.key];
  if (!delta) return;
  event.preventDefault();
  const i = chapters.findIndex(s => !s.hidden);
  location.hash = chapters[Math.max(0,Math.min(chapters.length-1,i+delta))].id;
});
update();
// Original anatomical plate. The hilar indentation is the meeting point for the vessels and ureter.
const ctx = document.querySelector('#organ').getContext('2d');
ctx.translate(270,236); ctx.rotate(-.17);
const pigment=ctx.createRadialGradient(-50,-85,8,0,0,191);
pigment.addColorStop(0,'#eea88c');pigment.addColorStop(.52,'#c77668');pigment.addColorStop(1,'#64404a');
ctx.fillStyle=pigment;ctx.beginPath();ctx.moveTo(48,-157);
ctx.bezierCurveTo(-109,-222,-193,-44,-134,85);ctx.bezierCurveTo(-87,188,30,202,80,127);
ctx.bezierCurveTo(115,71,84,38,53,26);ctx.bezierCurveTo(15,12,28,-18,63,-36);
ctx.bezierCurveTo(134,-75,116,-140,48,-157);ctx.fill();
function vessel(color,width,start,curve) {
  ctx.beginPath();ctx.moveTo(...start);ctx.bezierCurveTo(...curve);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
}
vessel('#e7c584',12,[50,19],[105,46,94,136,125,181]);
vessel('#698fa8',22,[47,5],[127,33,157,4,211,22]);
vessel('#d57967',17,[51,-12],[126,-31,156,-18,222,-38]);
