// ---------- ขวดบนชั้น ----------
// ตอนนี้ prototype มีแค่ hover (กรอบขาว ทำใน CSS)
// คลิกขวด -> ส่ง event "bottle:click" ไว้ให้ระบบต่อคำสั่ง SQL มาใช้ต่อ

const shelf = document.getElementById('shelf');

shelf.addEventListener('click', (e) => {
  const bottle = e.target.closest('.bottle');
  if (!bottle) return;

  const keyword = bottle.dataset.keyword;
  console.log('clicked bottle:', keyword);

  // TODO: ต่อคำสั่ง SQL ในแท่นชง แล้วยิง API ไป Backend (Render)
  document.dispatchEvent(new CustomEvent('bottle:click', { detail: { keyword } }));
});
