'use strict';
const $ = id => document.getElementById(id);
const plot = $('plot'), slider = $('slider'), span = $('span');
const guides = {
  spi: 'Compara el dato MOSI con los flancos de SCK y observa las escrituras del bus.',
  pwm: 'Amplía la ventana a «Todo» para localizar los dos flancos de PWM0. Mide la separación entre ellos.',
  uart0: 'Sigue RX0 desde su primer flanco y compara el nivel de la entrada con el de TX0.',
  asm: 'Localiza la liberación de reset. Después, identifica los ciclos en los que retire indica que una instrucción acaba de completarse.'
};
let active, pos, start, length, step, pad;
function draw() {
  const {signals, start:base} = traces[active];
  const names = Object.keys(signals), size = signals[names[0]].length;
  const w = plot.clientWidth, h = names.length * 52 + 52;
  if (!w) return;
  const scale = window.devicePixelRatio || 1;
  plot.width = Math.round(w * scale);
  plot.height = Math.round(h * scale);
  plot.style.height = h + 'px';
  const ctx = plot.getContext('2d');
  ctx.scale(scale, scale);
  pad = w < 500 ? 85 : 118;
  length = Math.min(size, Number(span.value));
  start = Math.max(0, Math.min(size - length, pos - Math.floor(length / 2)));
  step = (w - pad - 16) / length;
  const x = i => pad + (i - start) * step;
  const tick = Math.ceil(length / Math.max(2, Math.floor((w - pad) / 84)));
  ctx.font = '12px monospace';
  for (let i = start; i < start + length; i += tick) {
    ctx.fillStyle = '#aac4ce';
    ctx.fillText(base + i, x(i), 20);
    ctx.fillStyle = '#284654';
    ctx.fillRect(x(i), 29, 1, h - 38);
  }
  names.forEach((name, idx) => {
    const bits = signals[name], y = 52 + idx * 52;
    ctx.fillStyle = '#e9f7f5';
    ctx.fillText(name, 10, y + 4);
    ctx.fillStyle = '#ffd080';
    ctx.fillText(bits[pos].toUpperCase(), pad - 19, y + 4);
    const yy = bit => bit === '1' ? y - 12 : bit === '0' ? y + 12 : y;
    ctx.lineWidth = 1.6;
    for (let i = start; i < start + length; i++) {
      ctx.beginPath();
      ctx.strokeStyle = '01'.includes(bits[i]) ? (idx === 0 ? '#65e6bc' : '#87caff') : '#deb87a';
      ctx.moveTo(x(i), yy(bits[Math.max(start, i - 1)]));
      ctx.lineTo(x(i), yy(bits[i]));
      ctx.lineTo(x(i + 1), yy(bits[i]));
      ctx.stroke();
    }
  });
  ctx.fillStyle = '#ffd080';
  ctx.fillRect(x(pos) + step / 2, 26, 1.4, h - 30);
  slider.value = pos;
  $('at').textContent = 'Ciclo ' + (base + pos);
  plot.setAttribute('aria-label', names.map(n => n + ' ' + signals[n][pos]).join(', '));
  $('back').disabled = pos === 0;
  $('next').disabled = pos === size - 1;
}
function move(i) {
  pos = Math.min(Number(slider.max), Math.max(0, i));
  draw();
}
const tabs = document.querySelectorAll('[data-id]');
function choose(k) {
  active = k;
  tabs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === k)));
  const bits = Object.values(traces[k].signals)[0];
  slider.max = bits.length - 1;
  $('guide').textContent = guides[k];
  move(Math.max(0, Array.from(bits).findIndex((v,i) => i > 1 && v !== bits[i-1])));
}
tabs.forEach(b => b.onclick = () => choose(b.dataset.id));
slider.oninput = () => move(Number(slider.value));
span.onchange = draw;
$('next').onclick = () => move(pos + 1);
$('back').onclick = () => move(pos - 1);
plot.onclick = e => {
  if (e.offsetX >= pad) move(start + Math.min(length - 1, Math.floor((e.offsetX - pad) / step)));
};
window.addEventListener('resize', draw);
choose('spi');
