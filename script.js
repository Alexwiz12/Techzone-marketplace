let carrito = [];

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => navMenu.classList.toggle('show'));
    }

    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.getElementById('nextSlide');
    const prevBtn = document.getElementById('prevSlide');
    let currentSlide = 0;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            currentSlide = (index + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        setInterval(() => showSlide(currentSlide + 1), 5000);
    }

    const chatBtn = document.getElementById('chatBtn');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat = document.getElementById('closeChat');
    if (chatBtn && chatWindow && closeChat) {
        chatBtn.addEventListener('click', () => chatWindow.style.display = 'block');
        closeChat.addEventListener('click', (e) => {
            e.stopPropagation();
            chatWindow.style.display = 'none';
        });
    }

    const cartBtnNavbar = document.getElementById('cartBtnNavbar');
    const cartModal = document.getElementById('cartModal');
    const closeCartModal = document.getElementById('closeCartModal');

    if (cartBtnNavbar && cartModal && closeCartModal) {
        cartBtnNavbar.addEventListener('click', () => {
            renderCarrito();
            cartModal.style.display = 'block';
        });
        closeCartModal.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
    }
});

function mostrarToast(mensaje, icono = 'fa-circle-check') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `<i class="fa-solid ${icono}" style="color:var(--accent); font-size:1.2rem;"></i> <span>${mensaje}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function enviarContacto(event) {
    event.preventDefault();
    mostrarToast('📩 ¡Mensaje enviado! Tu consulta fue registrada en TechZone.', 'fa-envelope-circle-check');
    const form = document.getElementById('formContactoElement');
    if (form) form.reset();
}

function agregarAlCarritoEfectivo(nombreProducto, precio) {
    carrito.push({ nombre: nombreProducto, precio: precio });
    
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.innerText = carrito.length;
    }
    
    mostrarToast(`🛒 ${nombreProducto} añadido al carrito.`);
}

function agregarSimulado() {
    agregarAlCarritoEfectivo('Hardware Component Pro', 2499.00);
}

function renderCarrito() {
    const body = document.getElementById('cartModalBody');
    const totalElement = document.getElementById('cartTotal');
    
    if (!body || !totalElement) {
        return; 
    }
    
    if (carrito.length === 0) {
        body.innerHTML = `<p style="color:var(--texto-mutado); text-align:center; margin-top:40px;">Tu carrito está vacío.</p>`;
        totalElement.innerText = "$0.00";
        return;
    }

    body.innerHTML = '';
    let total = 0;

    carrito.forEach((item) => {
        total += item.precio;
        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <div>
                <h4 style="font-size:0.95rem;">${item.nombre}</h4>
                <small style="color:var(--texto-mutado)">Cantidad: 1</small>
            </div>
            <span style="font-weight:600; color:var(--accent);">$${item.precio.toLocaleString('es-MX')}</span>
        `;
        body.appendChild(row);
    });

    totalElement.innerText = `$${total.toLocaleString('es-MX')}.00`;
}

function simularPago() {
    if (carrito.length === 0) {
        mostrarToast('El carrito está vacío. No hay elementos para procesar.', 'fa-circle-exclamation');
        return;
    }
    window.location.href = "checkout.html";
}
