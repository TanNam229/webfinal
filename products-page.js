// Dữ liệu sản phẩm theo thương hiệu
const productsData = {
    asus: [
        { id: 'ASUS1', name: 'asus ROG Strix G16 G615LR-S5289W', price: 25500000, img: 'img/asus/asus1.png' },
        { id: 'ASUS2', name: 'ROG Strix G16 (G615JPR-S5107W)', price: 24500000, img: 'img/asus/asus2.jpg' },
        { id: 'ASUS3_2', name: 'ROG Strix G16 (G615JMR-S5155W)', price: 24999000, img: 'img/asus/asus3.jpg' },
        { id: 'ASUS4', name: 'asus Vivobook 16 A1607QA-MB067WS', price: 18500000, img: 'img/asus/asus4.jpg' },
        { id: 'ASUS5', name: 'asus Zenbook 14 UM3406KA-PP113WS', price: 16800000, img: 'img/asus/asus5.jpg' },
        { id: 'ASUS6', name: 'asus Gaming V16 (K3607VJ-RP092W)', price: 22500000, img: 'img/asus/asus6.jpg' },
        { id: 'ASUS7', name: 'asus TUF Gaming A14 (FA401KM-RG010WS)', price: 15999000, img: 'img/asus/asus7.jpg' },
        { id: 'ASUS8', name: 'asus Vivobook S14 M3407', price: 14500000, img: 'img/asus/asus8.png' },
        { id: 'ASUS9', name: 'asus Vivobook 14 A1407CA-LY008WS', price: 13800000, img: 'img/asus/asus9.png' }
    ],
    lenovo: [
        { id: 'LENOVO1', name: 'Laptop lenovo IdeaPad Slim 3 14IRH10', price: 12500000, img: 'img/lenovo/lenovo1.webp' },
        { id: 'LENOVO2', name: 'Laptop lenovo LOQ 15IAX9E 83LK0079VN', price: 19900000, img: 'img/lenovo/lenovo2.webp' },
        { id: 'LENOVO3', name: 'Laptop lenovo IdeaPad Slim 3 15ABR8 82XM00MDVN', price: 13200000, img: 'img/lenovo/lenovo3.webp' },
        { id: 'LENOVO4', name: 'Laptop lenovo LOQ 15ARP9 83JC00M3VN', price: 17800000, img: 'img/lenovo/lenovo4.webp' },
        { id: 'LENOVO5', name: 'Laptop lenovo IdeaPad Slim 3 16IRH10 83K20002VN', price: 14200000, img: 'img/lenovo/lenovo5.webp' },
        { id: 'LENOVO6', name: 'Laptop lenovo LOQ 15IRX10 83JE00PEVN', price: 20500000, img: 'img/lenovo/lenovo6.webp' },
        { id: 'LENOVO7', name: 'Laptop lenovo IdeaPad Slim 5 14Q8X9 83HL005AVN', price: 16300000, img: 'img/lenovo/lenovo7.webp' },
        { id: 'LENOVO8_2', name: 'Laptop lenovo Legion 5 15IRX10 83LY00HRVN', price: 23500000, img: 'img/lenovo/lenovo8.webp' },
        { id: 'LENOVO9', name: 'Laptop lenovo ThinkPad L16 Gen 2 21SA000FVA', price: 21800000, img: 'img/lenovo/lonovo9.webp' }
    ],
    msi: [
        { id: 'MSI1', name: 'Laptop msi Katana 15 B13UDXK-2270VN V2', price: 18200000, img: 'img/msi/msi1.webp' },
        { id: 'MSI2', name: 'Laptop msi Katana 15 B13VFK-676VN', price: 17500000, img: 'img/msi/msi2.webp' },
        { id: 'MSI3', name: 'Laptop msi Gaming Katana A15 AI B8VE-402VN', price: 19500000, img: 'img/msi/msi3.webp' },
        { id: 'MSI4', name: 'Laptop msi Katana 15 HX B14WEK-286VN', price: 25200000, img: 'img/msi/msi4.webp' },
        { id: 'MSI5', name: 'Laptop msi Modern 14 C12MO-660VN', price: 15600000, img: 'img/msi/msi5.webp' },
        { id: 'MSI6_2', name: 'Laptop msi Stealth A16 AI+ A3XWFG-018VN', price: 26500000, img: 'img/msi/msi6.webp' },
        { id: 'MSI7', name: 'Laptop msi Gaming Thin 15 B13UC-3247VN', price: 21200000, img: 'img/msi/msi7.webp' },
        { id: 'MSI8', name: 'Laptop msi Modern 14 F13MG-240VNCP', price: 14900000, img: 'img/msi/msi8.webp' },
        { id: 'MSI9', name: 'Laptop msi Gaming Thin 15 B13UC-2081VN', price: 20800000, img: 'img/msi/msi9.webp' }
    ]
};

const brandNames = {
    asus: 'Asus & ROG',
    lenovo: 'Lenovo',
    msi: 'MSI'
};

function formatCurrency(number) {
    return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + 'đ';
}

function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function addToCart(product) {
    let cart = getCart();
    const existingProductIndex = cart.findIndex(item => item.id === product.id);

    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} đã được thêm vào giỏ hàng!`);
}

function renderProducts(brand) {
    const productsList = document.getElementById('products-list');
    const brandTitle = document.getElementById('brand-title');
    const products = productsData[brand];

    if (!products) {
        productsList.innerHTML = '<p style="text-align: center; grid-column: 1/-1;">Thương hiệu không tồn tại.</p>';
        return;
    }

    brandTitle.textContent = `▊${brandNames[brand]}`;
    productsList.innerHTML = '';

    products.forEach(product => {
        const productHTML = `
            <div class="product-item">
                <img class="img-hot-product" src="${product.img}" alt="${product.name}" onerror="this.src='img/logo.png'">
                <p class="name"><strong>${product.name}</strong></p>
                <span>Trả góp 0%</span>
                <p class="price" data-raw-price="${product.price}"><strong>${formatCurrency(product.price)}</strong></p>
                <div class="action">
                    <button class="More" type="button"><a href="product/${brand}/${product.id.toLowerCase()}.html">Chi Tiết</a></button>
                    <button class="Add add-to-cart-btn"
                            data-id="${product.id}"
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-img="${product.img}"
                            type="button">Thêm vào giỏ</button>
                </div>
            </div>
        `;
        productsList.insertAdjacentHTML('beforeend', productHTML);
    });

    // Gắn event listener cho các nút "Thêm vào giỏ"
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            const product = {
                id: this.getAttribute('data-id'),
                name: this.getAttribute('data-name'),
                price: parseInt(this.getAttribute('data-price')),
                img: this.getAttribute('data-img')
            };
            addToCart(product);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const brand = urlParams.get('brand') || 'asus';
    
    renderProducts(brand);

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
