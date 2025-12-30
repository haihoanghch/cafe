let cart = [];

function addItem(name, price) {
  const item = cart.find(i => i.name === name);
  if (item) item.qty++;
  else cart.push({name, price, qty: 1});
  render();
}

function render() {
  const div = document.getElementById('billItems');
  let total = 0;
  div.innerHTML = '';
  cart.forEach(i => {
    total += i.price * i.qty;
    div.innerHTML += `
      <div class="bill-item">
        <span>${i.name} x${i.qty}</span>
        <span>${(i.price*i.qty).toLocaleString()}</span>
      </div>`;
  });
  document.getElementById('total').innerText =
    'Tổng: ' + total.toLocaleString();
}

function printBill() {
  let total = cart.reduce((s,i)=>s+i.price*i.qty,0);

  const bill = {
    time: new Date().toISOString(),
    items: cart,
    total: total
  };

  localStorage.setItem('current_bill', JSON.stringify(bill));

  const bills = JSON.parse(localStorage.getItem('bills') || '[]');
  bills.push(bill);
  localStorage.setItem('bills', JSON.stringify(bills));

  window.open('bill.html', '_blank');
  cart = [];
  render();
}

function clearBill() {
  cart = [];
  render();
}

function openReport() {
  window.open('report.html', '_blank');
}
