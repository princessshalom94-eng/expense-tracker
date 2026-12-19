let expenses = JSON.parse(localStorage.getItem('expenses') || '[]');

function addExpense() {
  let name = document.getElementById('name').value;
  let amount = parseFloat(document.getElementById('amount').value);
  let category = document.getElementById('category').value;
  let day = document.getElementById('day').value;
  if (!name || !amount) { alert('Enter what and how much'); return; }
  expenses.push({name, amount, category, day});
  localStorage.setItem('expenses', JSON.stringify(expenses));
  document.getElementById('name').value = '';
  document.getElementById('amount').value = '';
  render();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem('expenses', JSON.stringify(expenses));
  render();
}

function clearAll() {
  if (!confirm('Clear all?')) return;
  expenses = [];
  localStorage.setItem('expenses', JSON.stringify(expenses));
  render();
}

function render() {
  let list = document.getElementById('list');
  let totalEl = document.getElementById('total');
  list.innerHTML = '';
  let total = 0;
  let catTotals = {Food:0, Transport:0, Airtime:0, Other:0};

  expenses.forEach((e, i) => {
    total += e.amount;
    if (catTotals[e.category] !== undefined) catTotals[e.category] += e.amount;
    let li = document.createElement('li');
    li.innerHTML = `<b>${e.name}</b> - KES ${e.amount} <small>(${e.category} • ${e.day})</small> <button class="del" onclick="deleteExpense(${i})">✖</button>`;
    list.appendChild(li);
  });

  totalEl.textContent = 'KES ' + total;

  // Category totals
  document.getElementById('catFood').textContent = 'KES ' + catTotals.Food;
  document.getElementById('catTransport').textContent = 'KES ' + catTotals.Transport;
  document.getElementById('catAirtime').textContent = 'KES ' + catTotals.Airtime;
  document.getElementById('catOther').textContent = 'KES ' + catTotals.Other;
}
render();
