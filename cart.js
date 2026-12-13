const cart = []; // { name, price, qty }
const won = (n) => n.toLocaleString('ko-KR') + '원';

document.head.insertAdjacentHTML('beforeend', `<style>
  #cartBtn { position: fixed; right: 20px; bottom: 20px; z-index: 30; padding: 12px 18px;
    border: none; border-radius: 30px; background: #222; color: #fff; font-size: 16px; cursor: pointer; }
  #cartBox { width: min(92vw, 480px); margin: auto; padding: 20px; border: none; border-radius: 14px; }
  #cartBox::backdrop { background: rgba(0, 0, 0, 0.5); }
  #cartBox li { display: flex; justify-content: space-between; gap: 10px; margin: 8px 0; list-style: none; }
  #cartBox ul { padding: 0; }
  #cartBox input, #cartBox select, #cartBox form button { box-sizing: border-box; width: 100%;
    margin-top: 8px; padding: 10px; font-size: 15px; }
  #cartBox form button { border: none; border-radius: 8px; background: #d92717; color: #fff; cursor: pointer; }
</style>`);

document.body.insertAdjacentHTML('beforeend', `
  <button id="cartBtn">🛒 장바구니: 0개</button>
  <dialog id="cartBox">
    <button id="closeCart">✕ 닫기</button>
    <h2>장바구니</h2>
    <ul id="cartList"></ul>
    <h3 id="total"></h3>
    <form id="orderForm">
      <input name="name" placeholder="이름" required>
      <input name="address" placeholder="주소" required>
      <input name="phone" type="tel" placeholder="전화번호 (010-0000-0000)" required>
      <select name="pay" required>
        <option value="">결제 방법 선택</option>
        <option>신용카드</option>
        <option>계좌이체</option>
        <option>착불 (상품 받을 때 결제)</option>
      </select>
      <button>주문하기</button>
    </form>
  </dialog>`);

const box = document.getElementById('cartBox');
const form = document.getElementById('orderForm');

function render() {
  const list = document.getElementById('cartList');
  list.textContent = cart.length ? '' : '장바구니가 비어 있습니다.';

  cart.forEach((item, i) => {
    const li = document.createElement('li');
    const text = document.createElement('span');
    const del = document.createElement('button');
    text.textContent = `${item.name} × ${item.qty} = ${won(item.price * item.qty)}`;
    del.textContent = '삭제';
    del.onclick = () => { cart.splice(i, 1); render(); };
    li.append(text, del);
    list.append(li);
  });

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('total').textContent = '합계: ' + won(total);
  document.getElementById('cartBtn').textContent = `🛒 장바구니: ${count}개`;
}

document.querySelectorAll('.buy').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.card');
    const name = card.querySelector('h3').textContent.trim();
    const price = Number(card.querySelector('.price').textContent.replace(/\D/g, ''));
    const found = cart.find((item) => item.name === name);
    if (found) found.qty++;
    else cart.push({ name, price, qty: 1 });
    render();
    alert(name + '\n장바구니에 담았습니다!');
  });
});

document.getElementById('cartBtn').onclick = () => box.showModal();
document.getElementById('closeCart').onclick = () => box.close();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!cart.length) return alert('상품을 먼저 담아 주세요.');

  const data = new FormData(form);
  const items = cart.map((item) => `- ${item.name} × ${item.qty}`).join('\n');
  alert(`주문이 완료되었습니다! (시연용)\n\n이름: ${data.get('name')}\n주소: ${data.get('address')}\n` +
    `전화번호: ${data.get('phone')}\n결제 방법: ${data.get('pay')}\n\n${items}\n\n` +
    document.getElementById('total').textContent);

  cart.length = 0;
  form.reset();
  render();
  box.close();
});

render();