const bags = [
    { id: 1, brand: "Nike", quantity: 20, pricePerItem: 20 },
    { id: 2, brand: "Adidas", quantity: 25, pricePerItem: 22 },
    { id: 3, brand: "Puma", quantity: 10, pricePerItem: 15 },
    { id: 4, brand: "Reebok", quantity: 30, pricePerItem: 18 },
    { id: 5, brand: "Under Armour", quantity: 12, pricePerItem: 25 },
    { id: 6, brand: "Fila", quantity: 40, pricePerItem: 12 },
    { id: 7, brand: "Vans", quantity: 15, pricePerItem: 17 },
    { id: 8, brand: "Converse", quantity: 22, pricePerItem: 19 },
    { id: 9, brand: "New Balance", quantity: 18, pricePerItem: 21 },
    { id: 10, brand: "Kappa", quantity: 9, pricePerItem: 16 }
];

let activeBag = null;
const store = document.getElementById('store');

function render() {
    store.innerHTML = '';
    bags.forEach(bag => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <h3>${bag.brand}</h3>
            <p>Price: $${bag.pricePerItem}</p>
            <p>Stock: ${bag.quantity}</p>
        `;
        div.onclick = () => openModal(bag);
        store.appendChild(div);
    });
}

function openModal(bag) {
    activeBag = bag;
    document.getElementById('modal-brand').innerText = bag.brand;
    document.getElementById('modal-price').innerText = bag.pricePerItem;
    document.getElementById('buy-amount').value = '';
    document.getElementById('payment-method').value = 'Cash';
    document.getElementById('modal').classList.remove('hidden');
}

function processPurchase() {
    const qty = parseInt(document.getElementById('buy-amount').value, 10);
    const method = document.getElementById('payment-method').value;

    if (!qty || qty <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    if (qty > activeBag.quantity) {
        alert("Not enough stock!");
    } else {
        alert(`Total cost: $${qty * activeBag.pricePerItem}\nPayment method: ${method}`);
        closeModal();
    }
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
    activeBag = null;
}

document.getElementById('buy-btn').onclick = processPurchase;
document.getElementById('cancel-btn').onclick = closeModal;

render();