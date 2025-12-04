const items = [
    { 
        id: 1, 
        name: 'Mini Plushie', 
        category: 'body', 
        price: 128, 
        image: 'https://i.pinimg.com/736x/f6/74/18/f674180c7c82442fcb8e7d8fbde79c1f.jpg', 
        sales: 1250
    },
    { 
        id: 2, 
        name: 'Glowing Red White Eyes and Scars', 
        category: 'body', 
        price: 70, 
        image: 'https://tr.rbxcdn.com/180DAY-7ca4dd594f9202329957af5683d91e44/420/420/Hat/Png/noFilter', 
        rarity: 'Epic',
        sales: 2300
    },
    { 
        id: 3, 
        name: 'Floating', 
        category: 'animations', 
        price: 39, 
        image: 'https://i.pinimg.com/736x/a3/8f/b0/a38fb0c2c506fbf94c507669042b51d3.jpg', 
        rarity: 'Epic',
        sales: 3200
    },
    { 
        id: 4, 
        name: 'Chibi Face', 
        category: 'body', 
        price: 54, 
        image: 'https://i.pinimg.com/736x/04/18/e7/0418e7303c4ffc3ba12c6085ec2f833b.jpg', 
        rarity: 'Rare',
        sales: 5400
    },
    { 
        id: 5, 
        name: 'Rockstar Hoodie', 
        category: 'clothing', 
        price: 5, 
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlesUgIxyJzjlvukCMTKZ6rACEd_0XoapPXg&s', 
        rarity: 'Common',
        sales: 8900
    },
    { 
        id: 6, 
        name: 'Cap and Headphones', 
        category: 'accessories', 
        price: 70, 
        image: 'https://tr.rbxcdn.com/180DAY-42db478e1e1fee310aba122c7cf91e8f/420/420/Hat/Webp/noFilter', 
        rarity: 'Common',
        sales: 12000
    },
    { 
        id: 7, 
        name: 'Basketball Head', 
        category: 'animations', 
        price: 39, 
        image: 'https://tr.rbxcdn.com/180DAY-dfb1dd1603e23e1364fea674a0373bb5/420/420/EmoteAnimation/Webp/noFilter', 
        rarity: 'Rare',
        sales: 4500
    },
    { 
        id: 8, 
        name: 'Pirate', 
        category: 'accessories', 
        price: 55, 
        image: 'https://tr.rbxcdn.com/180DAY-5cc27b6a3bb16d50f3fbb803ec598526/420/420/Hat/Webp/noFilter', 
        rarity: 'Epic',
        sales: 6700
    },
    { 
        id: 9, 
        name: 'Shoulder Hoodie', 
        category: 'clothing', 
        price: 51, 
        image: 'https://tr.rbxcdn.com/180DAY-11769ab919e404b4b83899b335ace339/420/420/LayeredAccessory/Png/noFilter', 
        rarity: 'Epic',
        sales: 5300
    },
    { 
        id: 10, 
        name: 'Woman Doll', 
        category: 'body', 
        price: 128, 
        image: 'https://i.pinimg.com/736x/4a/32/5e/4a325e370cc7b75632a4caa129ba0a19.jpg', 
        rarity: 'Rare',
        sales: 7200
    },
    { 
        id: 11, 
        name: 'Black White Hair', 
        category: 'body', 
        price: 47, 
        image: 'https://tr.rbxcdn.com/180DAY-6057896404cfb484880b75c126ca007a/420/420/Hat/Webp/noFilter', 
        rarity: 'Legendary',
        sales: 3400
    },
    { 
        id: 12, 
        name: 'Black Short Layered Bob', 
        category: 'body', 
        price: 47, 
        image: 'https://tr.rbxcdn.com/180DAY-a718fe39d64ae6919f553956ad1156f5/420/420/HairAccessory/Png/noFilter', 
        rarity: 'Rare',
        sales: 9800
    },
    { 
        id: 13, 
        name: 'Glases', 
        category: 'accessories', 
        price: 70, 
        image: 'https://i.pinimg.com/736x/c4/f2/7d/c4f27dcca339289ec66e1c02e052bfd4.jpg', 
        rarity: 'Legendary',
        sales: 2100
    },
    { 
        id: 14, 
        name: 'Black Cargo Pants', 
        category: 'accessories', 
        price: 51, 
        image: 'https://tr.rbxcdn.com/180DAY-30ae3a349aee4213ff883d8d6065d9a1/420/420/PantsAccessory/Webp/noFilter', 
        rarity: 'Epic',
        sales: 4200
    },
    { 
        id: 15, 
        name: 'Neck Headphones', 
        category: 'accessories', 
        price: 39, 
        image: 'https://i.pinimg.com/736x/64/22/71/642271633bec6c70033064047db0f735.jpg', 
        rarity: 'Common',
        sales: 11000
    },
    { 
        id: 16, 
        name: 'Toothless ', 
        category: 'clothing', 
        price: 43, 
        image: 'https://tr.rbxcdn.com/180DAY-967acf87ffe81067a9791f3e31ee5567/420/420/ShirtAccessory/Webp/noFilter', 
        rarity: 'Common',
        sales: 10500
    },
    { 
        id: 17, 
        name: 'Spiky Bun ', 
        category: 'body', 
        price: 50, 
        image: 'https://tr.rbxcdn.com/180DAY-31184a61bc73c3cbb17389d4c8987532/420/420/HairAccessory/Webp/noFilter', 
        rarity: 'Epic',
        sales: 3900
    },
    { 
        id: 18, 
        name: 'Cute Snoopy', 
        category: 'clothing', 
        price: 85, 
        image: 'http://tr.rbxcdn.com/180DAY-11d3537fe90fc29b43eaa6b7ba76ea21/420/420/JacketAccessory/Webp/noFilter', 
        rarity: 'Legendary',
        sales: 2800
    }
];

let cart = [];
let currentFilter = 'all';
let robuxBalance = 10000;

function formatRobux(number) {
    return number.toLocaleString();
}

function getRarityColor(rarity) {
    const colors = {
        'Common': '#95a5a6',
        'Rare': '#3498db',
        'Epic': '#9b59b6',
        'Legendary': '#f39c12'
    };
    return colors[rarity] || '#95a5a6';
}

function renderItems(itemsToRender) {
    const grid = document.getElementById('itemsGrid');
    grid.innerHTML = '';

    if (itemsToRender.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #999; font-size: 1.2rem;">No items found</p>';
        return;
    }

    itemsToRender.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <span class="item-badge" style="background: ${getRarityColor(item.rarity)}">${item.rarity}</span>
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-info">
                <div class="item-category">${item.category.toUpperCase()}</div>
                <h3 class="item-name">${item.name}</h3>
                <div class="item-stats">
                    <span>👥 ${formatRobux(item.sales)} sold</span>
                </div>
                <div class="item-price">
                    <span class="robux-icon">💎</span>
                    <span>${formatRobux(item.price)}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterItems(category) {
    currentFilter = category;
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filtered = category === 'all' 
        ? items 
        : items.filter(item => item.category === category);
    renderItems(filtered);
}


function searchItems() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(searchTerm) &&
        (currentFilter === 'all' || item.category === currentFilter)
    );
    renderItems(filtered);
}


function sortItems() {
    const sortValue = document.getElementById('sortSelect').value;
    let sortedItems = [...items];

    if (currentFilter !== 'all') {
        sortedItems = sortedItems.filter(item => item.category === currentFilter);
    }

    switch(sortValue) {
        case 'price-low':
            sortedItems.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedItems.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            sortedItems.sort((a, b) => b.sales - a.sales);
            break;
    }

    renderItems(sortedItems);
}

function addToCart(itemId) {
    const item = items.find(i => i.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
    showNotification(`${item.name} added to cart!`);
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    const totalItemsSpan = document.getElementById('totalItems');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #999;">Your cart is empty</p>';
        totalPrice.textContent = '0';
        totalItemsSpan.textContent = '0';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;
    let itemCount = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        itemCount += item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">
                    <span class="robux-icon">💎</span>
                    <span>${formatRobux(item.price)}</span>
                </div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="font-weight: bold; min-width: 30px; text-align: center;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: 0.5rem;">🗑️</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    totalPrice.textContent = formatRobux(total);
    totalItemsSpan.textContent = itemCount;
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCart();
        }
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (total > robuxBalance) {
        alert(`Insufficient Robux! You need ${formatRobux(total - robuxBalance)} more Robux.`);
        return;
    }

    robuxBalance -= total;
    document.getElementById('robuxBalance').textContent = formatRobux(robuxBalance);
    
    showNotification(`Purchase successful! ${formatRobux(total)} Robux spent. Items will be delivered instantly!`);
    
    cart = [];
    updateCart();
    toggleCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #E31837 0%, #C1192A 100%);
        color: white;
        padding: 1.2rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 20px rgba(227, 24, 55, 0.4);
        z-index: 3000;
        animation: slideIn 0.4s ease;
        max-width: 350px;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.4s ease';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 3000);
}


function scrollToItems() {
    document.getElementById('items').scrollIntoView({ behavior: 'smooth' });
}


window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        toggleCart();
    }
}


document.addEventListener('DOMContentLoaded', function() {
    renderItems(items);
    document.getElementById('robuxBalance').textContent = formatRobux(robuxBalance);
});

