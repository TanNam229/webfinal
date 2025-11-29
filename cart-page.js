function formatCurrency(number) {
    // Handle null, undefined, or non-numeric values
    if (number === null || number === undefined || isNaN(number)) {
        return '0đ';
    }
    return Number(number).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + 'đ';
}

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

let selectedItems = new Set();

function renderCartItems() {
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyMessage = document.getElementById('empty-cart-message');
    const cart = getCart();

    if (cart.length === 0) {
        cartItemsList.innerHTML = '';
        emptyMessage.style.display = 'block';
        updateSummary();
        return;
    }

    emptyMessage.style.display = 'none';
    cartItemsList.innerHTML = '';

    cart.forEach((item, index) => {
        // Ensure item has required properties
        const itemName = item.name || 'Sản phẩm không rõ';
        const itemPrice = item.price || 0;
        const itemQuantity = item.quantity || 1;
        const itemImg = item.img || 'img/logo.png';
        const itemId = item.id || `item-${index}`;

        const cartItemHTML = `
            <div class="cart-item" data-index="${index}" data-id="${itemId}">
                <input type="checkbox" class="cart-item-checkbox" data-index="${index}">
                <img src="${itemImg}" alt="${itemName}" class="cart-item-image" onerror="this.src='img/logo.png'">
                <div class="cart-item-details">
                    <p class="cart-item-name">${itemName}</p>
                    <p class="cart-item-price">${formatCurrency(itemPrice)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease-btn" data-index="${index}">−</button>
                        <input type="number" class="quantity-input" value="${itemQuantity}" data-index="${index}" min="1">
                        <button class="quantity-btn increase-btn" data-index="${index}">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-remove" data-index="${index}" title="Xóa sản phẩm">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItemsList.insertAdjacentHTML('beforeend', cartItemHTML);
    });

    attachEventListeners();
    updateSummary();
}

function attachEventListeners() {
    // Checkbox
    document.querySelectorAll('.cart-item-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const index = this.getAttribute('data-index');
            if (this.checked) {
                selectedItems.add(parseInt(index));
            } else {
                selectedItems.delete(parseInt(index));
            }
            updateSelectAllCheckbox();
            updateSummary();
        });
    });

    // Select all checkbox
    const selectAllCheckbox = document.getElementById('select-all');
    selectAllCheckbox.addEventListener('change', function() {
        const cart = getCart();
        selectedItems.clear();
        
        document.querySelectorAll('.cart-item-checkbox').forEach((checkbox, index) => {
            checkbox.checked = this.checked;
            if (this.checked) {
                selectedItems.add(index);
            }
        });
        
        updateSummary();
    });

    // Quantity buttons
    document.querySelectorAll('.increase-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            let cart = getCart();
            cart[index].quantity += 1;
            saveCart(cart);
            renderCartItems();
        });
    });

    document.querySelectorAll('.decrease-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            let cart = getCart();
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
            } else {
                cart.splice(index, 1);
            }
            saveCart(cart);
            renderCartItems();
        });
    });

    // Quantity input
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const index = this.getAttribute('data-index');
            let quantity = parseInt(this.value);
            
            if (isNaN(quantity) || quantity < 1) {
                quantity = 1;
            }
            
            let cart = getCart();
            cart[index].quantity = quantity;
            saveCart(cart);
            renderCartItems();
        });
    });

    // Remove button
    document.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            let cart = getCart();
            cart.splice(index, 1);
            saveCart(cart);
            selectedItems.delete(index);
            renderCartItems();
        });
    });
}

function updateSelectAllCheckbox() {
    const selectAllCheckbox = document.getElementById('select-all');
    const cart = getCart();
    selectAllCheckbox.checked = selectedItems.size === cart.length && cart.length > 0;
}

function updateSummary() {
    const cart = getCart();
    const selectedCount = document.getElementById('selected-count');
    const subtotalElement = document.getElementById('subtotal');
    const shippingFeeElement = document.getElementById('shipping-fee');
    const totalPriceElement = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    // Check if elements exist
    if (!selectedCount || !subtotalElement || !shippingFeeElement || !totalPriceElement) {
        console.error('Missing required DOM elements for cart summary');
        return;
    }

    let subtotal = 0;
    selectedItems.forEach(index => {
        if (cart[index] && cart[index].price && cart[index].quantity) {
            subtotal += parseInt(cart[index].price) * parseInt(cart[index].quantity);
        }
    });

    // Tính phí vận chuyển (miễn phí nếu >10 triệu)
    const shippingFee = subtotal >= 10000000 ? 0 : 50000;
    const total = subtotal + shippingFee;

    selectedCount.textContent = selectedItems.size;
    subtotalElement.textContent = formatCurrency(subtotal);
    shippingFeeElement.textContent = formatCurrency(shippingFee);
    totalPriceElement.textContent = formatCurrency(total);

    // Enable/disable checkout button
    if (checkoutBtn) {
        checkoutBtn.disabled = selectedItems.size === 0;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    renderCartItems();

    // Delete selected button
    document.getElementById('delete-selected-btn').addEventListener('click', function() {
        if (selectedItems.size === 0) {
            alert('Vui lòng chọn sản phẩm để xóa');
            return;
        }

        if (confirm(`Bạn chắc chắn muốn xóa ${selectedItems.size} sản phẩm?`)) {
            let cart = getCart();
            const indicesToDelete = Array.from(selectedItems).sort((a, b) => b - a);
            indicesToDelete.forEach(index => {
                cart.splice(index, 1);
            });
            saveCart(cart);
            selectedItems.clear();
            renderCartItems();
        }
    });

    // Checkout button
    document.getElementById('checkout-btn').addEventListener('click', function() {
        if (selectedItems.size === 0) {
            alert('Vui lòng chọn sản phẩm để thanh toán');
            return;
        }

        const cart = getCart();
        const selectedCart = [];
        selectedItems.forEach(index => {
            selectedCart.push(cart[index]);
        });

        // Lưu giỏ hàng được chọn vào localStorage
        localStorage.setItem('selectedCart', JSON.stringify(selectedCart));

        // Điều hướng đến trang confirm
        window.location.href = 'confirm.html';
    });

    // Coupon code
    document.getElementById('apply-coupon-btn').addEventListener('click', function() {
        const couponCode = document.getElementById('coupon-code').value.trim();
        
        if (!couponCode) {
            alert('Vui lòng nhập mã giảm giá');
            return;
        }

        // Đây là nơi bạn có thể thêm logic để xác minh mã giảm giá
        // Hiện tại chỉ là placeholder
        alert('Mã giảm giá "' + couponCode + '" hiện chưa được hỗ trợ');
    });

    // Check login status
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        document.getElementById('logged-out-nav').style.display = 'flex';
        document.getElementById('logged-in-nav').style.display = 'none';
    } else {
        document.getElementById('logged-out-nav').style.display = 'none';
        document.getElementById('logged-in-nav').style.display = 'flex';
    }

    // Logout
    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            window.location.href = 'index.html';
        });
    }
});
