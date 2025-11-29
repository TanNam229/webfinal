// Old Products Data - Reduced prices from new products
const oldProductsData = {
    asus: [
        { id: 'old-asus-1', name: 'ASUS VivoBook 15 (Cũ)', price: 14900000, originalPrice: 25500000, img: 'img/asus/asus1.png', discount: 42, status: 'Tình trạng tốt • Trầy xước nhẹ trên vỏ • Bảo hành 6 tháng' },
        { id: 'old-asus-2', name: 'ASUS ROG Gaming (Cũ)', price: 14700000, originalPrice: 24500000, img: 'img/asus/asus2.jpg', discount: 40, status: 'Tình trạng rất tốt • Vết trầy xước tối thiểu • Bảo hành 12 tháng' },
        { id: 'old-asus-3', name: 'ASUS X512 (Cũ)', price: 12800000, originalPrice: 21000000, img: 'img/asus/asus3.jpg', discount: 39, status: 'Tình trạng tốt • Bàn phím có dấu mòn • Bảo hành 6 tháng' },
        { id: 'old-asus-4', name: 'ASUS ProBook (Cũ)', price: 13500000, originalPrice: 22500000, img: 'img/asus/asus4.jpg', discount: 40, status: 'Tình trạng tốt • Không có vật lý hư hỏng • Bảo hành 9 tháng' },
        { id: 'old-asus-5', name: 'ASUS ZenBook (Cũ)', price: 10080000, originalPrice: 16800000, img: 'img/asus/asus5.jpg', discount: 40, status: 'Tình trạng tốt • Màn hình sáng nhất • Bảo hành 6 tháng' },
        { id: 'old-asus-6', name: 'ASUS TUF Gaming (Cũ)', price: 13650000, originalPrice: 22750000, img: 'img/asus/asus6.jpg', discount: 40, status: 'Tình trạng rất tốt • Vỏ máy nguyên vẹn • Bảo hành 12 tháng' },
        { id: 'old-asus-7', name: 'ASUS VivoBook Pro (Cũ)', price: 14250000, originalPrice: 23750000, img: 'img/asus/asus7.jpg', discount: 40, status: 'Tình trạng tốt • Hiệu suất ổn định • Bảo hành 6 tháng' },
        { id: 'old-asus-8', name: 'ASUS ROG Strix (Cũ)', price: 14850000, originalPrice: 24750000, img: 'img/asus/asus8.png', discount: 40, status: 'Tình trạng rất tốt • Bàn phím hoạt động tốt • Bảo hành 12 tháng' },
        { id: 'old-asus-9', name: 'ASUS ExpertBook (Cũ)', price: 8280000, originalPrice: 13800000, img: 'img/asus/asus9.png', discount: 40, status: 'Tình trạng khá • Trầy xước nhẹ • Bảo hành 3 tháng' }
    ],
    lenovo: [
        { id: 'old-lenovo-1', name: 'Lenovo ThinkPad (Cũ)', price: 14100000, originalPrice: 23500000, img: 'img/lenovo/lenovo1.webp', discount: 40, status: 'Tình trạng tốt • Bàn phím cơ học tuyệt vời • Bảo hành 9 tháng' },
        { id: 'old-lenovo-2', name: 'Lenovo IdeaPad (Cũ)', price: 12150000, originalPrice: 20250000, img: 'img/lenovo/lenovo2.webp', discount: 40, status: 'Tình trạng tốt • Màn hình sáng • Bảo hành 6 tháng' },
        { id: 'old-lenovo-3', name: 'Lenovo Legion Gaming (Cũ)', price: 13800000, originalPrice: 23000000, img: 'img/lenovo/lenovo3.webp', discount: 40, status: 'Tình trạng rất tốt • Hiệu năng gaming mạnh mẽ • Bảo hành 12 tháng' },
        { id: 'old-lenovo-4', name: 'Lenovo Yoga (Cũ)', price: 12300000, originalPrice: 20500000, img: 'img/lenovo/lenovo4.webp', discount: 40, status: 'Tình trạng tốt • Màn hình cảm ứng tốt • Bảo hành 6 tháng' },
        { id: 'old-lenovo-5', name: 'Lenovo ProBook (Cũ)', price: 11700000, originalPrice: 19500000, img: 'img/lenovo/lenovo5.webp', discount: 40, status: 'Tình trạng tốt • Lô sạc chính hãng • Bảo hành 6 tháng' },
        { id: 'old-lenovo-6', name: 'Lenovo ThinkBook (Cũ)', price: 12600000, originalPrice: 21000000, img: 'img/lenovo/lenovo6.webp', discount: 40, status: 'Tình trạng tốt • Hiệu suất vừa đủ • Bảo hành 9 tháng' },
        { id: 'old-lenovo-7', name: 'Lenovo LOQ Gaming (Cũ)', price: 13500000, originalPrice: 22500000, img: 'img/lenovo/lenovo7.webp', discount: 40, status: 'Tình trạng rất tốt • Tản nhiệt tốt • Bảo hành 12 tháng' },
        { id: 'old-lenovo-8', name: 'Lenovo V15 (Cũ)', price: 12000000, originalPrice: 20000000, img: 'img/lenovo/lenovo8.webp', discount: 40, status: 'Tình trạng tốt • Chạy mượt mà • Bảo hành 6 tháng' },
        { id: 'old-lenovo-9', name: 'Lenovo Yoga Pro (Cũ)', price: 14100000, originalPrice: 23500000, img: 'img/lenovo/lonovo9.webp', discount: 40, status: 'Tình trạng tốt • Hiệu suất cân bằng • Bảo hành 6 tháng' }
    ],
    msi: [
        { id: 'old-msi-1', name: 'MSI GF63 Gaming (Cũ)', price: 14850000, originalPrice: 24750000, img: 'img/msi/msi1.webp', discount: 40, status: 'Tình trạng rất tốt • Frame rate cao • Bảo hành 12 tháng' },
        { id: 'old-msi-2', name: 'MSI Katana (Cũ)', price: 15900000, originalPrice: 26500000, img: 'img/msi/msi2.webp', discount: 40, status: 'Tình trạng tốt • Đồ họa xuất sắc • Bảo hành 9 tháng' },
        { id: 'old-msi-3', name: 'MSI GE66 Raider (Cũ)', price: 15150000, originalPrice: 25250000, img: 'img/msi/msi3.webp', discount: 40, status: 'Tình trạng tốt • Bàn phím RGB độc đáo • Bảo hành 6 tháng' },
        { id: 'old-msi-4', name: 'MSI Prestige (Cũ)', price: 14250000, originalPrice: 23750000, img: 'img/msi/msi4.webp', discount: 40, status: 'Tình trạng rất tốt • Thiết kế mỏng nhẹ • Bảo hành 12 tháng' },
        { id: 'old-msi-5', name: 'MSI Bravo (Cũ)', price: 13050000, originalPrice: 21750000, img: 'img/msi/msi5.webp', discount: 40, status: 'Tình trạng tốt • Giá trị hiệu suất tốt • Bảo hành 6 tháng' },
        { id: 'old-msi-6', name: 'MSI Modern (Cũ)', price: 14100000, originalPrice: 23500000, img: 'img/msi/msi6.webp', discount: 40, status: 'Tình trạng tốt • Pin bền bỉ • Bảo hành 9 tháng' },
        { id: 'old-msi-7', name: 'MSI Sword (Cũ)', price: 14700000, originalPrice: 24500000, img: 'img/msi/msi7.webp', discount: 40, status: 'Tình trạng tốt • Màn hình 144Hz • Bảo hành 6 tháng' },
        { id: 'old-msi-8', name: 'MSI Alpha (Cũ)', price: 14400000, originalPrice: 24000000, img: 'img/msi/msi8.webp', discount: 40, status: 'Tình trạng rất tốt • Cấu hình mạnh • Bảo hành 12 tháng' },
        { id: 'old-msi-9', name: 'MSI Summit (Cũ)', price: 15300000, originalPrice: 25500000, img: 'img/msi/msi9.webp', discount: 40, status: 'Tình trạng tốt • Pin tốt • Bảo hành 6 tháng' }
    ]
};

// Combine all old products
const allOldProducts = [
    ...oldProductsData.asus,
    ...oldProductsData.lenovo,
    ...oldProductsData.msi
];

// Format currency
function formatCurrency(value) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(value);
}

// Render all old products
function renderOldProducts() {
    const productsList = document.getElementById('products-list');
    
    if (!productsList) return;

    productsList.innerHTML = '';

    allOldProducts.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-item';
        productDiv.innerHTML = `
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}" onerror="this.src='img/logo.png'">
                <div class="product-status-badge">ĐÃ SỬ DỤNG</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">
                    <span class="old-price">${formatCurrency(product.originalPrice)}</span>
                    <span>${formatCurrency(product.price)}</span>
                    <span class="discount-percentage">-${product.discount}%</span>
                </div>
                <div class="product-status-detail">
                    <small><i class="fas fa-info-circle"></i> ${product.status}</small>
                </div>
                <button class="btn add-to-cart-btn" data-product-id="${product.id}" data-product-name="${product.name}" data-product-price="${product.price}" data-product-img="${product.img}">
                    <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
                </button>
            </div>
        `;
        productsList.appendChild(productDiv);
    });

    // Attach event listeners for add to cart buttons
    attachAddToCartListeners();
}

// Attach event listeners to add to cart buttons
function attachAddToCartListeners() {
    // Only select add-to-cart buttons that are in product items (not in dropdown)
    const addToCartButtons = document.querySelectorAll('.product-item .add-to-cart-btn');
    
    addToCartButtons.forEach(button => {
        // Remove any existing listeners by cloning
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productPrice = parseFloat(this.getAttribute('data-product-price'));
            const productImg = this.getAttribute('data-product-img');

            // Validate data
            if (!productId || !productName || isNaN(productPrice) || !productImg) {
                console.error('Invalid product data:', { productId, productName, productPrice, productImg });
                alert('Lỗi: Thông tin sản phẩm không hợp lệ');
                return;
            }

            const product = {
                id: productId,
                name: productName,
                price: productPrice,
                img: productImg
            };

            addToCart(product);
            
            // Show feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Đã thêm!';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 1500);
        });
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    renderOldProducts();
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const searchContainer = document.getElementById('search-container');
    
    if (isLoggedIn && searchContainer) {
        searchContainer.classList.remove('hidden');
    }
});
