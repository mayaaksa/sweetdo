/* ============================
   NAVBAR SCROLL
============================ */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(255,255,255,.95)";
        navbar.style.boxShadow = "0 15px 30px rgba(0,0,0,.08)";
    } else {
        navbar.style.background = "rgba(255,255,255,.75)";
        navbar.style.boxShadow = "0 15px 30px rgba(0,0,0,.05)";
    }
});

/* ============================
   ACTIVE NAVBAR
============================ */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});

/* ============================
   BUTTON RIPPLE
============================ */

const buttons = document.querySelectorAll(".btn-primary");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0) scale(1)";

    });

});

/* ============================
   CARD HOVER EFFECT
============================ */

const cards = document.querySelectorAll(".card, .menu-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
        radial-gradient(
        circle at ${x}px ${y}px,
        rgba(247,175,195,.15),
        white 60%
        )`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#fff";

    });

});

/* ============================
   FLOATING BLOBS
============================ */

const blobs = document.querySelectorAll(".blob");

blobs.forEach((blob, index) => {

    let direction = 1;

    setInterval(() => {

        direction *= -1;

        blob.style.transform = `translateY(${direction * 15}px)`;

    }, 3000 + (index * 500));

});

/* ============================
   DETAILS BUTTON
============================ */

const detailButtons = document.querySelectorAll(".btn-details");

detailButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        
        const name = button.getAttribute("data-name");
        const single = button.getAttribute("data-single");
        const box = button.getAttribute("data-box");
        
        // Create details modal
        const modal = document.createElement("div");
        modal.className = "details-modal show";
        modal.innerHTML = `
            <div class="details-content">
                <h3>${name}</h3>
                <div class="price-list">
                    <div class="price-item">
                        <span class="price-item-label">Harga Satuan</span>
                        <span class="price-item-value">Rp ${single}</span>
                    </div>
                    <div class="price-item">
                        <span class="price-item-label">Box (6 Pieces)</span>
                        <span class="price-item-value">Rp ${box}</span>
                    </div>
                </div>
                <div class="details-buttons">
                    <button class="details-btn details-btn-order" onclick="
                        this.closest('.details-modal').remove();
                        setTimeout(() => {
                            alert('Untuk memesan donuts favorit Anda, silakan hubungi kami melalui halaman kontak dengan WhatsApp, Instagram, atau media sosial lainnya.');
                            window.location.href='delivery.html#contact-section';
                        }, 300);
                    ">
                        <i class="ri-plus-line"></i> Pesan
                    </button>
                    <button class="details-btn details-btn-close" onclick="this.closest('.details-modal').remove()">
                        Tutup
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
});

/* ============================
   CATEGORY FILTER
============================ */

const categoryButtons = document.querySelectorAll(".category button");
const menuCards = document.querySelectorAll(".menu-card");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        
        // Add active class to clicked button
        button.classList.add("active");
        
        // Get filter value
        const filter = button.getAttribute("data-filter");
        
        // Filter menu cards
        menuCards.forEach((card) => {
            const category = card.getAttribute("data-category");
            
            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

/* ============================
   MENU ORDER BUTTONS
============================ */

const menuButtons = document.querySelectorAll(".price-row button");

menuButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        
        // Create modal
        const modal = document.createElement("div");
        modal.className = "order-modal show";
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-icon-wrapper">
                    <i class="ri-phone-line"></i>
                </div>
                <h3>Pesan Sekarang</h3>
                <p>Untuk memesan donuts favorit Anda, silakan hubungi kami melalui WhatsApp, Instagram, atau media sosial lainnya di halaman kontak kami.</p>
                <div class="modal-buttons">
                    <button class="modal-btn modal-btn-primary" onclick="window.location.href='delivery.html#contact-section'">
                        <i class="ri-whatsapp-line"></i> Hubungi Kami
                    </button>
                    <button class="modal-btn modal-btn-secondary" onclick="this.closest('.order-modal').remove()">
                        Tutup
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal when clicking outside
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    });
});

/* ============================
   SCROLL TO TOP
============================ */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};