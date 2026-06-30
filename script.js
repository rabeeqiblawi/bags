const bags = [
    { id: 1, brand: "Nike", quantity: 20, pricePerItem: 20, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" },
    { id: 2, brand: "Adidas", quantity: 25, pricePerItem: 22, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80" },
    { id: 3, brand: "Puma", quantity: 10, pricePerItem: 15, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80" },
    { id: 4, brand: "Reebok", quantity: 30, pricePerItem: 18, image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?auto=format&fit=crop&w=800&q=80" },
    { id: 5, brand: "Under Armour", quantity: 12, pricePerItem: 25, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80" },
    { id: 6, brand: "Fila", quantity: 40, pricePerItem: 12, image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=80" },
    { id: 7, brand: "Vans", quantity: 15, pricePerItem: 17, image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80" },
    { id: 8, brand: "Converse", quantity: 22, pricePerItem: 19, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" },
    { id: 9, brand: "New Balance", quantity: 18, pricePerItem: 21, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80" },
    { id: 10, brand: "Kappa", quantity: 9, pricePerItem: 16, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80" }
];

let activeBag = null;
const store = document.getElementById('store');

function render() {
    store.innerHTML = '';
    bags.forEach(bag => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <img src="${bag.image}" alt="${bag.brand} Bag" class="bag-image">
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