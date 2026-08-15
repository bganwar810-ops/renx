// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
    }

    lastScroll = currentScroll;
});

// Orders Management
function getOrders() {
    const orders = localStorage.getItem('transitOrders');
    return orders ? JSON.parse(orders) : [];
}

function saveOrder(order) {
    const orders = getOrders();
    order.id = Date.now();
    order.date = new Date().toLocaleString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    order.status = 'قيد المراجعة';
    
    // Sanitize order data
    order.name = sanitizeInput(order.name);
    order.email = order.email.toLowerCase().trim();
    order.phone = sanitizeInput(order.phone);
    order.subject = sanitizeInput(order.subject);
    order.message = sanitizeInput(order.message);
    
    orders.unshift(order);
    localStorage.setItem('transitOrders', JSON.stringify(orders));
    return order;
}

function displayOrders() {
    const orders = getOrders();
    const ordersList = document.getElementById('ordersList');
    const clearBtn = document.getElementById('clearOrdersBtn');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="no-orders">
                <div class="no-orders-icon">📋</div>
                <h3>لا توجد طلبات حالياً</h3>
                <p>لم تقم بتقديم أي طلبات بعد. يمكنك تقديم طلب جديد من قسم <a href="#contact">اتصل بنا</a></p>
            </div>
        `;
        clearBtn.style.display = 'none';
        return;
    }
    
    clearBtn.style.display = 'block';
    ordersList.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-info">
                    <h3>${order.subject}</h3>
                    <span class="order-date">${order.date}</span>
                </div>
                <span class="order-status status-${order.status === 'قيد المراجعة' ? 'pending' : 'completed'}">${order.status}</span>
            </div>
            <div class="order-body">
                <div class="order-detail">
                    <strong>الاسم:</strong> ${order.name}
                </div>
                <div class="order-detail">
                    <strong>البريد الإلكتروني:</strong> ${order.email}
                </div>
                <div class="order-detail">
                    <strong>رقم الهاتف:</strong> ${order.phone}
                </div>
                <div class="order-detail">
                    <strong>الرسالة:</strong>
                    <p>${order.message}</p>
                </div>
            </div>
            <div class="order-footer">
                <button class="btn-delete" onclick="deleteOrder(${order.id})">حذف الطلب</button>
            </div>
        </div>
    `).join('');
}

function deleteOrder(orderId) {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        const orders = getOrders();
        const filteredOrders = orders.filter(order => order.id !== orderId);
        localStorage.setItem('transitOrders', JSON.stringify(filteredOrders));
        displayOrders();
    }
}

function clearAllOrders() {
    if (confirm('هل أنت متأكد من حذف جميع الطلبات؟')) {
        localStorage.removeItem('transitOrders');
        displayOrders();
    }
}

// Contact Form Handling with Security
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get and validate form data
        const name = sanitizeInput(document.getElementById('name').value.trim());
        const email = document.getElementById('email').value.trim().toLowerCase();
        const phone = document.getElementById('phone').value.trim();
        const subject = sanitizeInput(document.getElementById('subject').value.trim());
        const message = sanitizeInput(document.getElementById('message').value.trim());
        
        // Validation
        if (!validateEmail(email)) {
            alert('البريد الإلكتروني غير صحيح!');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('رقم الهاتف غير صحيح!');
            return;
        }
        
        // Get form data
        const formData = {
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message
        };

        // Save order to localStorage
        const savedOrder = saveOrder(formData);
        
        // Show success message
        alert('تم إرسال طلبك بنجاح! يمكنك متابعة طلبك من قسم "طلباتي"\n\n' +
              'رقم الطلب: ' + savedOrder.id + '\n' +
              'الموضوع: ' + savedOrder.subject);
        
        // Reset form
        contactForm.reset();
        
        // Update orders display if on orders page
        if (document.getElementById('ordersList')) {
            displayOrders();
        }
        
        // Scroll to orders section
        const ordersSection = document.getElementById('orders');
        if (ordersSection) {
            setTimeout(() => {
                ordersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 500);
        }
    });
}

// Clear all orders button
const clearOrdersBtn = document.getElementById('clearOrdersBtn');
if (clearOrdersBtn) {
    clearOrdersBtn.addEventListener('click', clearAllOrders);
}

// Display orders on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('ordersList')) {
        displayOrders();
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .feature-item, .why-item, .info-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Display orders if on orders page
    if (document.getElementById('ordersList')) {
        displayOrders();
    }
});

// Scroll to Top Button (optional enhancement)
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// Admin Panel Functions
const ADMIN_PASSWORD = 'admin123'; // يمكن تغييرها لاحقاً

function checkAdminLogin() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true';
    if (isLoggedIn) {
        showAdminDashboard();
    } else {
        showAdminLogin();
    }
}

function updateAdminNavVisibility() {
    const adminNavItem = document.querySelector('.admin-nav-item');
    if (adminNavItem) {
        const isAdmin = sessionStorage.getItem('adminLoggedIn') === 'true';
        adminNavItem.classList.toggle('visible', isAdmin);
    }
}

function showAdminLogin() {
    document.getElementById('adminLogin').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
    updateAdminNavVisibility();
}

function showAdminDashboard() {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    displayAdminOrders();
    updateAdminStats();
    updateAdminNavVisibility();
}

function logoutAdmin() {
    sessionStorage.removeItem('adminLoggedIn');
    showAdminLogin();
    document.getElementById('loginForm').reset();
}

// Admin Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const password = document.getElementById('adminPassword').value;
        
        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            showAdminDashboard();
        } else {
            alert('كلمة المرور غير صحيحة!');
        }
    });
}

function displayAdminOrders() {
    const orders = getOrders();
    const adminOrdersList = document.getElementById('adminOrdersList');
    
    if (orders.length === 0) {
        adminOrdersList.innerHTML = `
            <div class="no-orders">
                <div class="no-orders-icon">📋</div>
                <h3>لا توجد طلبات حالياً</h3>
            </div>
        `;
        return;
    }
    
    adminOrdersList.innerHTML = orders.map(order => `
        <div class="admin-order-card">
            <div class="admin-order-header">
                <div class="admin-order-info">
                    <h3>${order.subject}</h3>
                    <span class="order-date">${order.date}</span>
                    <span class="order-id">رقم الطلب: ${order.id}</span>
                </div>
                <div class="order-status-control">
                    <select class="status-select" onchange="updateOrderStatus(${order.id}, this.value)">
                        <option value="قيد المراجعة" ${order.status === 'قيد المراجعة' ? 'selected' : ''}>قيد المراجعة</option>
                        <option value="قيد المعالجة" ${order.status === 'قيد المعالجة' ? 'selected' : ''}>قيد المعالجة</option>
                        <option value="مكتملة" ${order.status === 'مكتملة' ? 'selected' : ''}>مكتملة</option>
                        <option value="ملغاة" ${order.status === 'ملغاة' ? 'selected' : ''}>ملغاة</option>
                    </select>
                </div>
            </div>
            <div class="admin-order-body">
                <div class="customer-info-grid">
                    <div class="customer-info-item">
                        <strong>👤 الاسم:</strong>
                        <span>${order.name}</span>
                        <button class="btn-copy" onclick="copyToClipboard('${order.name}')" title="نسخ">📋</button>
                    </div>
                    <div class="customer-info-item">
                        <strong>📧 البريد:</strong>
                        <a href="mailto:${order.email}" class="contact-link">${order.email}</a>
                        <button class="btn-copy" onclick="copyToClipboard('${order.email}')" title="نسخ">📋</button>
                    </div>
                    <div class="customer-info-item">
                        <strong>📞 الهاتف:</strong>
                        <a href="tel:${order.phone}" class="contact-link">${order.phone}</a>
                        <button class="btn-copy" onclick="copyToClipboard('${order.phone}')" title="نسخ">📋</button>
                    </div>
                </div>
                <div class="order-message">
                    <strong>💬 الرسالة:</strong>
                    <p>${order.message}</p>
                </div>
            </div>
            <div class="admin-order-footer">
                <div class="contact-buttons">
                    <a href="mailto:${order.email}?subject=رد على طلبك: ${order.subject}" class="btn-contact btn-email">
                        📧 إرسال بريد
                    </a>
                    <a href="tel:${order.phone}" class="btn-contact btn-phone">
                        📞 اتصال
                    </a>
                    <button class="btn-contact btn-whatsapp" onclick="openWhatsApp('${order.phone}')">
                        💬 واتساب
                    </button>
                </div>
                <button class="btn-delete" onclick="deleteOrder(${order.id}, true)">
                    🗑️ حذف الطلب
                </button>
            </div>
        </div>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const orderIndex = orders.findIndex(order => order.id === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem('transitOrders', JSON.stringify(orders));
        displayAdminOrders();
        updateAdminStats();
        
        // Update user orders if displayed
        if (document.getElementById('ordersList')) {
            displayOrders();
        }
    }
}

function updateAdminStats() {
    const orders = getOrders();
    const total = orders.length;
    const pending = orders.filter(o => o.status === 'قيد المراجعة' || o.status === 'قيد المعالجة').length;
    const completed = orders.filter(o => o.status === 'مكتملة').length;
    
    document.getElementById('totalOrders').textContent = total;
    document.getElementById('pendingOrders').textContent = pending;
    document.getElementById('completedOrders').textContent = completed;
}

function refreshAdminOrders() {
    displayAdminOrders();
    updateAdminStats();
    alert('تم تحديث الطلبات بنجاح!');
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('تم نسخ: ' + text);
    }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('تم نسخ: ' + text);
    });
}

function openWhatsApp(phone) {
    // Remove any non-digit characters
    const cleanPhone = phone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}`;
    window.open(whatsappUrl, '_blank');
}

function deleteOrder(orderId, isAdmin = false) {
    if (confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
        const orders = getOrders();
        const filteredOrders = orders.filter(order => order.id !== orderId);
        localStorage.setItem('transitOrders', JSON.stringify(filteredOrders));
        
        if (isAdmin) {
            displayAdminOrders();
            updateAdminStats();
        } else {
            displayOrders();
        }
    }
}

// Check admin login on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAdminNavVisibility();
    if (document.getElementById('adminLogin')) {
        checkAdminLogin();
    }
    
    // Check if user should see login on page load
    const showLoginOnLoad = sessionStorage.getItem('showLoginOnLoad');
    if (showLoginOnLoad === 'true') {
        setTimeout(() => {
            openLogin();
            sessionStorage.removeItem('showLoginOnLoad');
        }, 500);
    }
});

// Main Login Functions
function openLogin() {
    const loginOverlay = document.getElementById('loginOverlay');
    if (loginOverlay) {
        loginOverlay.classList.add('active');
        document.body.classList.add('login-open');
    }
}

function closeLogin() {
    const loginOverlay = document.getElementById('loginOverlay');
    if (loginOverlay) {
        loginOverlay.classList.remove('active');
        document.body.classList.remove('login-open');
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('userPassword');
    const toggleBtn = document.querySelector('.toggle-password');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

// Form Switching Functions
function showSignup() {
    document.getElementById('mainLoginForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'flex';
    document.querySelector('.login-logo h2').textContent = 'إنشاء حساب جديد';
    document.querySelector('.login-logo p').textContent = 'انضم إلينا واحصل على أفضل الخدمات';
}

function showLoginForm() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'none';
    document.getElementById('mainLoginForm').style.display = 'flex';
    document.querySelector('.login-logo h2').textContent = 'مرحباً بك';
    document.querySelector('.login-logo p').textContent = 'سجل دخولك للوصول إلى خدماتنا';
}

function showForgotPassword() {
    document.getElementById('mainLoginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('forgotPasswordForm').style.display = 'flex';
    document.querySelector('.login-logo h2').textContent = 'استعادة كلمة المرور';
    document.querySelector('.login-logo p').textContent = 'أدخل بريدك الإلكتروني لإعادة تعيين كلمة المرور';
}

function toggleSignupPassword() {
    const passwordInput = document.getElementById('signupPassword');
    const toggleBtn = document.querySelector('#signupForm .toggle-password');
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

function showTerms() {
    const terms = `
شروط وأحكام الاستخدام

1. الموافقة على الشروط
   باستخدامك لهذا الموقع، فإنك توافق على الالتزام بهذه الشروط والأحكام.

2. استخدام الموقع
   - يجب استخدام الموقع للأغراض القانونية فقط
   - لا يجوز استخدام الموقع لإرسال معلومات خاطئة أو مضللة
   - يجب الحفاظ على سرية معلومات حسابك

3. الخصوصية
   - نحن نحمي معلوماتك الشخصية وفقاً لسياسة الخصوصية
   - لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك

4. المسؤولية
   - نحن لسنا مسؤولين عن أي أضرار ناتجة عن استخدام الموقع
   - المستخدم مسؤول عن جميع الأنشطة التي تتم من خلال حسابه

5. التعديلات
   - نحتفظ بالحق في تعديل هذه الشروط في أي وقت
   - سيتم إشعارك بأي تغييرات جوهرية
    `;
    alert(terms);
}

// Main Login Form with Enhanced Security
const mainLoginForm = document.getElementById('mainLoginForm');
if (mainLoginForm) {
    mainLoginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('userEmail').value.trim().toLowerCase();
        const password = document.getElementById('userPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // Rate Limiting Check
        if (!rateLimiter.checkLimit('login_' + email)) {
            alert('تم تجاوز عدد محاولات تسجيل الدخول المسموح به. يرجى المحاولة بعد 15 دقيقة.');
            return;
        }
        
        // Check user credentials
        const users = getUsers();
        const user = users.find(u => u.email === email);
        
        if (user && user.password) {
            // Verify password with secure hashing
            try {
                const isValid = await verifyPassword(password, user.password, user.salt || '');
                
                if (isValid) {
                    // Create secure session
                    SessionManager.createSession(user.id, {
                        name: user.name,
                        email: user.email
                    });
                    
                if (rememberMe) {
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                } else {
                    sessionStorage.setItem('userLoggedIn', 'true');
                    sessionStorage.setItem('userEmail', email);
                }
                
                    rateLimiter.reset('login_' + email);
                    showSuccessMessage('تم تسجيل الدخول بنجاح! مرحباً بك ' + user.name);
                    setTimeout(() => {
                        closeLogin();
                        updateUserInterface();
                    }, 1500);
            } else {
                alert('كلمة المرور غير صحيحة!');
                }
            } catch (error) {
                console.error('Login error:', error);
                alert('حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.');
            }
        } else if (user && user.provider) {
            // User registered via social login
            SessionManager.createSession(user.id, {
                name: user.name,
                email: user.email
            });
            
            if (rememberMe) {
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
            } else {
                sessionStorage.setItem('userLoggedIn', 'true');
                sessionStorage.setItem('userEmail', email);
            }
            
            showSuccessMessage('تم تسجيل الدخول بنجاح! مرحباً بك ' + user.name);
            setTimeout(() => {
                closeLogin();
                updateUserInterface();
            }, 1500);
        } else {
            alert('البريد الإلكتروني أو كلمة المرور غير صحيحة!');
        }
    });
}

// Signup Form Handler with Enhanced Security
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = sanitizeInput(document.getElementById('signupName').value.trim());
        const email = document.getElementById('signupEmail').value.trim().toLowerCase();
        const phone = document.getElementById('signupPhone').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        // Enhanced Validation
        if (!validateEmail(email)) {
            alert('البريد الإلكتروني غير صحيح!');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('رقم الهاتف غير صحيح!');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('كلمة المرور غير متطابقة!');
            return;
        }
        
        const passwordStrength = checkPasswordStrength(password);
        if (!passwordStrength.isStrong) {
            alert('كلمة المرور ضعيفة! يجب أن تحتوي على حروف كبيرة وصغيرة وأرقام ورموز خاصة');
            return;
        }
        
        if (!agreeTerms) {
            alert('يجب الموافقة على الشروط والأحكام!');
            return;
        }
        
        // Rate Limiting Check
        if (!rateLimiter.checkLimit('signup_' + email)) {
            alert('تم تجاوز عدد المحاولات المسموح به. يرجى المحاولة لاحقاً.');
            return;
        }
        
        // Check if user already exists
        const users = getUsers();
        if (users.find(u => u.email === email)) {
            alert('هذا البريد الإلكتروني مستخدم بالفعل!');
            return;
        }
        
        // Create new user with secure password hashing
        try {
            const { hash, salt } = await hashPassword(password);
        const newUser = {
            id: Date.now(),
                name: escapeHtml(name),
            email: email,
                phone: escapeHtml(phone),
                password: hash,
                salt: salt,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        saveUsers(users);
            rateLimiter.reset('signup_' + email);
        
        showSuccessMessage('تم إنشاء حسابك بنجاح! يمكنك الآن تسجيل الدخول.');
        setTimeout(() => {
            showLoginForm();
            document.getElementById('userEmail').value = email;
        }, 1500);
        } catch (error) {
            console.error('Error creating user:', error);
            alert('حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى.');
        }
    });
}

// Forgot Password Form Handler
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('resetEmail').value;
        const users = getUsers();
        const user = users.find(u => u.email === email);
        
        if (user) {
            // Generate reset token (simple demo)
            const resetToken = Math.random().toString(36).substring(2, 15);
            user.resetToken = resetToken;
            user.resetTokenExpiry = Date.now() + 3600000; // 1 hour
            saveUsers(users);
            
            alert(`تم إرسال رابط إعادة تعيين كلمة المرور إلى ${email}\n\nرابط الإعادة: ${window.location.href}?reset=${resetToken}\n\n(في التطبيق الحقيقي، سيتم إرسال هذا الرابط عبر البريد الإلكتروني)`);
            showLoginForm();
        } else {
            alert('البريد الإلكتروني غير مسجل!');
        }
    });
}

// User Management Functions
function getUsers() {
    const users = localStorage.getItem('transitUsers');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('transitUsers', JSON.stringify(users));
}

// Social Login Functions
function loginWithGoogle() {
    // Simulate Google OAuth
    const email = prompt('أدخل بريدك الإلكتروني (محاكاة تسجيل الدخول بـ Google):');
    if (email) {
        // Check if user exists, if not create one
        const users = getUsers();
        let user = users.find(u => u.email === email);
        
        if (!user) {
            user = {
                id: Date.now(),
                name: email.split('@')[0],
                email: email,
                phone: '',
                password: '',
                provider: 'google',
                createdAt: new Date().toISOString()
            };
            users.push(user);
            saveUsers(users);
        }
        
        // Login user
        sessionStorage.setItem('userLoggedIn', 'true');
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('loginProvider', 'google');
        
        alert('تم تسجيل الدخول بنجاح عبر Google!');
        closeLogin();
        updateUserInterface();
    }
}

function loginWithFacebook() {
    // Simulate Facebook OAuth
    const email = prompt('أدخل بريدك الإلكتروني (محاكاة تسجيل الدخول بـ Facebook):');
    if (email) {
        // Check if user exists, if not create one
        const users = getUsers();
        let user = users.find(u => u.email === email);
        
        if (!user) {
            user = {
                id: Date.now(),
                name: email.split('@')[0],
                email: email,
                phone: '',
                password: '',
                provider: 'facebook',
                createdAt: new Date().toISOString()
            };
            users.push(user);
            saveUsers(users);
        }
        
        // Login user
        sessionStorage.setItem('userLoggedIn', 'true');
        sessionStorage.setItem('userEmail', email);
        sessionStorage.setItem('loginProvider', 'facebook');
        
        alert('تم تسجيل الدخول بنجاح عبر Facebook!');
        closeLogin();
        updateUserInterface();
    }
}

// Check for password reset token on page load
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const resetToken = urlParams.get('reset');
    
    if (resetToken) {
        const users = getUsers();
        const user = users.find(u => u.resetToken === resetToken && u.resetTokenExpiry > Date.now());
        
        if (user) {
            openLogin();
            showForgotPassword();
            document.getElementById('resetEmail').value = user.email;
            
            const newPassword = prompt('أدخل كلمة المرور الجديدة (8 أحرف على الأقل):');
            if (newPassword && newPassword.length >= 8) {
                const passwordStrength = checkPasswordStrength(newPassword);
                if (!passwordStrength.isStrong) {
                    alert('كلمة المرور ضعيفة! يجب أن تحتوي على حروف كبيرة وصغيرة وأرقام ورموز خاصة');
                    return;
                }
                
                // Use secure password hashing
                hashPassword(newPassword).then(({ hash, salt }) => {
                    user.password = hash;
                    user.salt = salt;
                user.resetToken = null;
                user.resetTokenExpiry = null;
                saveUsers(users);
                alert('تم تغيير كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول.');
                showLoginForm();
                document.getElementById('userEmail').value = user.email;
                }).catch(error => {
                    console.error('Error resetting password:', error);
                    alert('حدث خطأ أثناء تغيير كلمة المرور.');
                });
            }
        } else {
            alert('رابط إعادة التعيين غير صالح أو منتهي الصلاحية!');
        }
    }
});

// Close login on overlay click
const loginOverlay = document.getElementById('loginOverlay');
if (loginOverlay) {
    loginOverlay.addEventListener('click', function(e) {
        if (e.target === loginOverlay) {
            closeLogin();
        }
    });
}

// Update user interface after login
function updateUserInterface() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true' || 
                       sessionStorage.getItem('userLoggedIn') === 'true';
    
    const loginBtn = document.querySelector('.btn-login-nav');
    if (loginBtn) {
        if (isLoggedIn) {
            const userEmail = localStorage.getItem('userEmail') || sessionStorage.getItem('userEmail');
            loginBtn.textContent = userEmail ? userEmail.split('@')[0] : 'حسابي';
            loginBtn.onclick = function() {
                if (confirm('هل تريد تسجيل الخروج؟')) {
                    localStorage.removeItem('userLoggedIn');
                    localStorage.removeItem('userEmail');
                    sessionStorage.removeItem('userLoggedIn');
                    sessionStorage.removeItem('userEmail');
                    loginBtn.textContent = 'تسجيل الدخول';
                    loginBtn.onclick = openLogin;
                    alert('تم تسجيل الخروج بنجاح');
                }
            };
        }
    }
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', () => {
    updateUserInterface();
});

// ============================================
// Enhanced Login/Signup UI Features
// ============================================

// Password Strength Indicator
function checkPasswordStrengthIndicator() {
    const password = document.getElementById('signupPassword').value;
    const indicator = document.getElementById('passwordStrengthIndicator');
    const strengthFill = document.getElementById('strengthFill');
    const strengthText = document.getElementById('strengthText');
    const requirements = document.getElementById('passwordRequirements');
    
    if (password.length === 0) {
        indicator.style.display = 'none';
        return;
    }
    
    indicator.style.display = 'block';
    const strength = checkPasswordStrength(password);
    
    // Update strength bar
    const strengthPercent = (strength.strength / 5) * 100;
    strengthFill.style.width = strengthPercent + '%';
    
    // Update strength text and color
    let strengthLabel = '';
    let strengthColor = '';
    
    if (strength.strength <= 1) {
        strengthLabel = 'ضعيفة جداً';
        strengthColor = '#ef4444';
    } else if (strength.strength === 2) {
        strengthLabel = 'ضعيفة';
        strengthColor = '#f97316';
    } else if (strength.strength === 3) {
        strengthLabel = 'متوسطة';
        strengthColor = '#eab308';
    } else if (strength.strength === 4) {
        strengthLabel = 'قوية';
        strengthColor = '#22c55e';
    } else {
        strengthLabel = 'قوية جداً';
        strengthColor = '#10b981';
    }
    
    strengthFill.style.backgroundColor = strengthColor;
    strengthText.textContent = 'قوة كلمة المرور: ' + strengthLabel;
    strengthText.style.color = strengthColor;
    
    // Update requirements checklist
    const reqs = {
        'req-length': strength.checks.length,
        'req-uppercase': strength.checks.uppercase,
        'req-lowercase': strength.checks.lowercase,
        'req-number': strength.checks.number,
        'req-special': strength.checks.special
    };
    
    Object.keys(reqs).forEach(reqId => {
        const reqElement = document.getElementById(reqId);
        if (reqElement) {
            if (reqs[reqId]) {
                reqElement.classList.add('requirement-met');
                reqElement.innerHTML = '✓ ' + reqElement.textContent.replace('✓ ', '');
            } else {
                reqElement.classList.remove('requirement-met');
            }
        }
    });
}

// Enhanced Form Validation with Real-time Feedback
function showFormError(inputId, message) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    // Remove existing error
    const existingError = input.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error class
    input.classList.add('input-error');
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    input.parentElement.appendChild(errorDiv);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        input.classList.remove('input-error');
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

function clearFormError(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    input.classList.remove('input-error');
    const existingError = input.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Enhanced Success Message
function showSuccessMessage(message) {
    // Remove existing messages
    const existingMsg = document.querySelector('.success-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const msgDiv = document.createElement('div');
    msgDiv.className = 'success-message';
    msgDiv.innerHTML = `
        <div class="success-icon">✓</div>
        <div class="success-text">${message}</div>
    `;
    
    const loginContent = document.querySelector('.login-content');
    if (loginContent) {
        loginContent.insertBefore(msgDiv, loginContent.firstChild);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            msgDiv.style.opacity = '0';
            setTimeout(() => msgDiv.remove(), 300);
        }, 5000);
    }
}

// Real-time Email Validation
document.addEventListener('DOMContentLoaded', () => {
    const emailInputs = ['userEmail', 'signupEmail'];
    emailInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('blur', function() {
                if (this.value && !validateEmail(this.value)) {
                    showFormError(inputId, 'البريد الإلكتروني غير صحيح');
                } else {
                    clearFormError(inputId);
                }
            });
            
            input.addEventListener('input', function() {
                if (this.value && validateEmail(this.value)) {
                    clearFormError(inputId);
                }
            });
        }
    });
    
    // Real-time Phone Validation
    const phoneInput = document.getElementById('signupPhone');
    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                showFormError('signupPhone', 'رقم الهاتف غير صحيح');
            } else {
                clearFormError('signupPhone');
            }
        });
        
        phoneInput.addEventListener('input', function() {
            if (this.value && validatePhone(this.value)) {
                clearFormError('signupPhone');
            }
        });
    }
    
    // Password Match Validation
    const signupPassword = document.getElementById('signupPassword');
    const signupConfirmPassword = document.getElementById('signupConfirmPassword');
    
    if (signupConfirmPassword) {
        signupConfirmPassword.addEventListener('input', function() {
            if (signupPassword && signupPassword.value && this.value) {
                if (signupPassword.value !== this.value) {
                    showFormError('signupConfirmPassword', 'كلمة المرور غير متطابقة');
                } else {
                    clearFormError('signupConfirmPassword');
                }
            }
        });
    }
});

