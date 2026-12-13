// cánh hoa đào rơi
const lop = document.querySelector('.canh-hoa');
for (let i = 0; i < 16; i++) {
  const c = document.createElement('i');
  c.style.cssText = `left:${Math.random()*100}%;animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*18}s;scale:${.6+Math.random()*.8}`;
  lop.append(c);
}
// album
const dlg = document.getElementById('xem'), img = dlg.querySelector('img'), chu = dlg.querySelector('p');
let al, i = 0;
function hien(n) {
  i = (n + al.a.length) % al.a.length;
  img.src = al.d + al.a[i] + '-1600.webp';
  img.alt = al.t + ' – ảnh ' + (i + 1);
  chu.textContent = `${al.t} · ${i + 1}/${al.a.length}`;
}
document.querySelectorAll('[data-al]').forEach(b => b.addEventListener('click', () => {
  al = ALBUMS[b.dataset.al]; hien(+b.dataset.i || 0); dlg.showModal();
}));
dlg.querySelector('.dong').onclick = () => dlg.close();
dlg.querySelector('.lui').onclick = () => hien(i - 1);
dlg.querySelector('.toi').onclick = () => hien(i + 1);
dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') hien(i - 1); if (e.key === 'ArrowRight') hien(i + 1); });
let x0;
dlg.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
dlg.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) hien(i + (d < 0 ? 1 : -1)); }, { passive: true });
// đặt lịch: chép lời nhắn rồi mở Zalo
document.getElementById('form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(e.target), ngay = f.get('ngay') ? f.get('ngay').split('-').reverse().join('/') : 'chưa chốt';
  const tin = `Chào MC Quốc Khánh, đơn vị ${f.get('donvi')} muốn đặt MC cho tiệc cuối năm.\nNgày: ${ngay}\nĐịa điểm: ${f.get('diadiem') || 'chưa chốt'}\nSố khách: ${f.get('khach')}`;
  const bao = document.getElementById('bao');
  window.open('https://zalo.me/0823072888', '_blank', 'noopener');
  try { await navigator.clipboard.writeText(tin); bao.textContent = 'Đã chép lời nhắn. Bạn dán vào khung chat Zalo rồi gửi nhé.'; }
  catch { bao.textContent = 'Bạn chép đoạn dưới đây gửi qua Zalo 0823.072.888:\n' + tin; }
});
