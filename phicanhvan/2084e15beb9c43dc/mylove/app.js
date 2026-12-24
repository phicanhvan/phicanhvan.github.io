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
const previousMessages = new Set([
  'Anh muốn dành cả buổi chiều nghe em kể chuyện. Kể anh nghe hôm nay có điều gì làm em cười nhé.',
  'Mỗi lần thấy tên em sáng lên trên màn hình, anh lại mỉm cười trước cả khi đọc tin nhắn.',
  'Tháng này anh muốn cùng em đi dạo một buổi tối, ghé mua món em thích rồi thong thả đi bộ về.',
  'Mình muốn dành một buổi chiều thật chậm, để nghe cậu kể hết chuyện trong ngày.',
  'Chỉ cần thấy tên cậu sáng lên trên màn hình, ngày bình thường cũng bỗng dễ thương hơn.',
  'Tháng này, điều mình mong nhất vẫn là có thêm nhiều ngày bình thường bên cậu.'
]);
const monthlyWishes = [
  'Anh chúc em một năm mới có thật nhiều điều để háo hức. Mong điều đầu tiên em viết vào cuốn lịch mới sẽ sớm thành một kỷ niệm đẹp.',
  'Chúc em một tháng Hai ngọt như miếng sô-cô-la em thích. Anh mong lúc mở lá thư này, em biết có người đang nhớ em.',
  'Anh chúc em đủ tự tin để thử điều em vẫn muốn làm. Khi em có tin vui, dù bé xíu, anh cũng muốn là người được nghe em kể.',
  'Chúc em có một buổi chiều thật thảnh thơi, chọn được cuốn sách hay rồi ngồi đọc đến quên giờ. Anh để dành cho em chiếc ghế cạnh cửa sổ.',
  'Tháng Năm này, anh chúc em ngủ ngon mỗi tối và sáng dậy thấy lòng nhẹ tênh. Mong ngày bận nhất em vẫn kịp ăn một bữa thật ngon.',
  'Anh chúc em một mùa hè đầy tiếng cười. Mong mình sớm có một chiều đi ăn kem, để em chọn cả vị của anh.',
  'Chúc em tháng này gặp lại một người bạn em nhớ, nghe lại một bài hát em thương. Anh mong những niềm vui cũ tìm đến em đúng lúc.',
  'Tháng Tám là tháng anh quen em. Chúc em mỗi lần nhớ tới ngày 9 đều mỉm cười, như anh mỗi lần nhìn thấy tên em.',
  'Anh chúc em một tháng Chín nhiều tin vui. Mong có hôm tan làm, em bước ra ngoài gặp đúng một buổi chiều mát rượi.',
  'Chúc em luôn có thời gian cho những điều khiến mắt em sáng lên. Anh thích nhất lúc nghe em kể say sưa về điều em yêu.',
  'Anh chúc em bình yên cả trong những ngày nhiều việc. Mong cuối ngày em luôn có một chỗ để tựa vai và kể anh nghe mọi chuyện.',
  'Kem Cheese ơi, anh chúc em một tháng Mười Hai thật ấm. Mong tối ngày 9, khi em mở lá thư này, em thấy như anh đang ngồi ngay bên cạnh. Thương em!'
];
const startFireworks = createFireworks(byId('letter-sky'), byId('letter'));
const flowerNames = ['Hoa hồng trắng', 'Hoa hồng', 'Hoa tulip', 'Hoa cúc', 'Hoa ly', 'Hoa sen',
  'Hoa súng', 'Hoa tulip', 'Bồ công anh', 'Hoa cúc', 'Hoa ly', 'Hoa hồng đỏ'];
function showFlower(image, date) {
  const month = date.getMonth();
  image.src = month === 11 ? './garden-rose.png' : './flowers/' + String(month + 1).padStart(2, '0') + '.png';
  image.alt = flowerNames[month] + ' anh tặng em';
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
  const saved = read('letter.' + iso(date).slice(0, 7));
  if (saved !== null && !previousMessages.has(saved)) return saved;
  return monthlyWishes[date.getMonth()];
}
function openLetter(date) {
  selected = iso(date).slice(0, 7);
  byId('letter-date').textContent = monthName(date).toLocaleUpperCase('vi');
  byId('letter-title').textContent = 'Lá thư tháng ' + (date.getMonth() + 1);
  showFlower(byId('letter-flower'), date);
  byId('message').value = letterText(date);
  byId('letter').showModal();
  startFireworks();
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
    const flower = document.createElement('img');
    flower.width = flower.height = 128;
    flower.className = 'card-flower';
    showFlower(flower, date);
    const meta = document.createElement('small');
    meta.textContent = monthName(date).toLocaleUpperCase('vi');
    const title = document.createElement('h3');
    title.textContent = 'Lá thư tháng ' + (date.getMonth() + 1);
    const excerpt = document.createElement('p');
    excerpt.textContent = letterText(date) || 'Viết lời chúc cho em…';
    card.append(meta, flower, title, excerpt);
    card.onclick = () => openLetter(date);
    byId('cards').append(card);
  }
}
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
