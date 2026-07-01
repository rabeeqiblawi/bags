const men_section = [
    { id: 1, brand: "Nike", quantity: 20, pricePerItem: 20, image: "https://i.pinimg.com/736x/61/3a/11/613a11e0242673128a66c008b2d0e492.jpg" },
    { id: 2, brand: "Adidas", quantity: 25, pricePerItem: 22, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRphC-vWnMTvCloPSkIaeqKEfSRjRN9Om30Kcu20aCDbfioBqjh4EucMmNA&s=10" },
    { id: 3, brand: "Puma", quantity: 10, pricePerItem: 15, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" }
];

const women_section = [
    { id: 4, brand: "Coach", quantity: 30, pricePerItem: 18, image: "https://coach.scene7.com/is/image/Coach/cv933_imxhe_a0" },
    { id: 5, brand: "Gucci", quantity: 12, pricePerItem: 25, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80" },
    { id: 6, brand: "Prada", quantity: 40, pricePerItem: 12, image: "https://cdn.salla.sa/DGdDlG/4abfa8fb-7fef-4253-99a6-4c46d5cff56d-1000x1000-PAbaMZiHB7M0emvIMcq3URMdFELQfk8qTVBnYdLq.jpg" }
];

let activeBag = null;

function renderCategory(containerId, bags) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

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
        container.appendChild(div);
    });
}

function render() {
    renderCategory('men-store', men_section);
    renderCategory('women-store', women_section);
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