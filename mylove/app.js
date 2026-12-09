const byId = id => document.getElementById(id);
const iso = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
const format = date => date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
function anniversary(start, months) {
  const last = new Date(start.getFullYear(), start.getMonth() + months + 1, 0);
  return new Date(last.getFullYear(), last.getMonth(), Math.min(start.getDate(), last.getDate()));
}
function read(key) {
  try { return localStorage.getItem('mylove.' + key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem('mylove.' + key, value); return true; }
  catch { alert('Trình duyệt chưa cho phép lưu. Hãy sao chép nội dung trước khi đóng.'); return false; }
}
const today = () => new Date(new Date().setHours(0, 0, 0, 0));
const monthlyLetters = [
  'Anh muốn dành cả buổi chiều nghe em kể chuyện. Kể anh nghe hôm nay có điều gì làm em cười nhé.',
  'Mỗi lần thấy tên em sáng lên trên màn hình, anh lại mỉm cười trước cả khi đọc tin nhắn.',
  'Tháng này anh muốn cùng em đi dạo một buổi tối, ghé mua món em thích rồi thong thả đi bộ về.'
];
const flowers = [
  ['🌷', 'tulip'], ['🌸', 'anh đào'], ['🌼', 'cúc'],
  ['🌺', 'dâm bụt'], ['🌻', 'hướng dương'], ['🌹', 'hồng']
];
function showFlower(element, date) {
  const [symbol, name] = flowers[date.getMonth() % flowers.length];
  element.textContent = symbol;
  element.setAttribute('role', 'img');
  element.setAttribute('aria-label', 'Một bông hoa ' + name + ' anh tặng em');
}
const monthName = date => 'Tháng ' + (date.getMonth() + 1) + ' · ' + date.getFullYear();
let page = 0;
let selected;
const startKey = 'phi-canh-kim-chi.start';
function dates() {
  const now = today();
  const stored = read(startKey);
  const parsed = new Date(stored + 'T00:00:00');
  const start = parsed <= now && iso(parsed) === stored ? parsed : new Date(2026, 7, 9);
  const span = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
  const completed = span - Number(anniversary(start, span) > now);
  return {now, start, span, completed};
}
function letterText(date) {
  return read('letter.' + iso(date).slice(0, 7)) ?? monthlyLetters[date.getMonth() % monthlyLetters.length];
}
function openLetter(date) {
  selected = iso(date).slice(0, 7);
  byId('letter-date').textContent = monthName(date).toLocaleUpperCase('vi');
  byId('letter-title').textContent = 'Lá thư tháng ' + (date.getMonth() + 1);
  showFlower(byId('letter-flower'), date);
  byId('message').value = letterText(date);
  byId('letter').showModal();
}
function render() {
  const {now, start, span, completed} = dates();
  byId('start-label').textContent = format(start);
  byId('elapsed').textContent = completed + ' tháng';
  page = Math.min(page, Math.floor(span / 3));
  byId('older').disabled = (page + 1) * 3 > span;
  byId('newer').disabled = page === 0;
  byId('cards').replaceChildren();
  for (let offset = page * 3; offset <= Math.min(span, page * 3 + 2); offset++) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const card = document.createElement('button');
    card.className = 'card';
    const flower = document.createElement('span');
    flower.className = 'card-flower';
    showFlower(flower, date);
    const meta = document.createElement('small');
    meta.textContent = monthName(date).toLocaleUpperCase('vi');
    const title = document.createElement('h3');
    title.textContent = 'Lá thư tháng ' + (date.getMonth() + 1);
    const excerpt = document.createElement('p');
    excerpt.textContent = letterText(date) || 'Viết đôi dòng cho tháng này…';
    card.append(meta, flower, title, excerpt);
    card.onclick = () => openLetter(date);
    byId('cards').append(card);
  }
}
byId('settings').onclick = () => {
  byId('start').max = iso(today());
  byId('start').value = iso(dates().start);
  byId('setup').showModal();
};
byId('open-current').onclick = () => openLetter(today());
byId('older').onclick = () => { page++; render(); };
byId('newer').onclick = () => { page--; render(); };
let noticeTimer;
function confirmSaved(dialog, message) {
  byId(dialog).close();
  render();
  byId('status').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { byId('status').textContent = ''; }, 2600);
}
byId('setting-form').onsubmit = event => {
  event.preventDefault();
  if (save(startKey, byId('start').value)) {
    page = 0;
    confirmSaved('setup', 'Đã lưu ngày quen nhau.');
  }
};
byId('letter-form').onsubmit = event => {
  event.preventDefault();
  if (save('letter.' + selected, byId('message').value)) confirmSaved('letter', 'Đã lưu lá thư.');
};
document.querySelectorAll('.close').forEach(button => {
  button.onclick = () => button.closest('dialog').close();
});
window.addEventListener('storage', render);
window.addEventListener('focus', render);
render();
