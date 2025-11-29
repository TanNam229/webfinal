document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('success-message');
    const formTitle = document.getElementById('form-title');
    const urlParams = new URLSearchParams(window.location.search);
    const contactType = urlParams.get('type') || 'general';

    // Đặt tiêu đề form dựa trên loại liên hệ
    const titleMap = {
        consulting: 'Tư Vấn Sản Phẩm',
        email: 'Liên Hệ Qua Email',
        phone: 'Liên Hệ Qua Điện Thoại',
        general: 'Gửi Tin Nhắn Cho Chúng Tôi'
    };

    if (formTitle && titleMap[contactType]) {
        formTitle.textContent = titleMap[contactType];
    }

    // Xử lý submit form
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name || !email || !phone || !subject || !message) {
                alert('Vui lòng điền đầy đủ tất cả các trường.');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Vui lòng nhập email hợp lệ.');
                return;
            }

            // Validate phone format
            const phoneRegex = /^[0-9]{10,}$/;
            if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
                alert('Vui lòng nhập số điện thoại hợp lệ (ít nhất 10 chữ số).');
                return;
            }

            // Lưu dữ liệu liên hệ vào localStorage (trong thực tế sẽ gửi đến server)
            const contactData = {
                name: name,
                email: email,
                phone: phone,
                subject: subject,
                message: message,
                type: contactType,
                date: new Date().toLocaleString('vi-VN'),
                id: 'CONTACT_' + Date.now()
            };

            // Lưu vào danh sách liên hệ
            let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push(contactData);
            localStorage.setItem('contacts', JSON.stringify(contacts));

            // Ẩn form và hiển thị thông báo thành công
            contactForm.style.display = 'none';
            successMessage.style.display = 'block';

            // Reset form (không cần thiết vì đã ẩn, nhưng để backup)
            contactForm.reset();

            // Tùy chọn: Redirect sau 3 giây
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 3000);
        });
    }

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
