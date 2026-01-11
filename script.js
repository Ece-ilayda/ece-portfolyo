document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DAKTİLO EFEKTİ ---
    const autoTypeElement = document.querySelector('.auto-type');
    if (autoTypeElement) {
        if (typeof Typed !== 'undefined') {
            var typed = new Typed(".auto-type", {
                strings: ["Ece İlayda Akkaş.", "Mimarlık Öğrencisiyim."],
                typeSpeed: 100,
                backSpeed: 60,
                loop: true
            });
        }
    }

    // --- 2. SCROLL ANIMATION ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    const hiddenElements = document.querySelectorAll('.hidden');
    if (hiddenElements.length > 0) {
        hiddenElements.forEach((el) => observer.observe(el));
    }

    // --- 3. MOUSE TAKİP EDEN DAİRELER ---
    const cursor = document.querySelector('.cursor');
    const cursor2 = document.querySelector('.cursor2');

    if (cursor && cursor2) {
        document.addEventListener('mousemove', function(e){
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
            
            setTimeout(() => {
                cursor2.style.left = e.clientX + "px";
                cursor2.style.top = e.clientY + "px";
            }, 50); 
        });

        const links = document.querySelectorAll('a, .project-box, button, .scatter-item, .tower-project, .tab-btn');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor2.classList.add('hovered');
                cursor.style.opacity = "0";
            });
            link.addEventListener('mouseleave', () => {
                cursor2.classList.remove('hovered');
                cursor.style.opacity = "1";
            });
        });
    }

    // --- 4. MARQUEE (KAYAN YAZI) ---
    const marquee = document.getElementById('globalMarquee');
    if (marquee) {
        const content = "PORTFOLIO 2025 — TASARIM — KODLAMA — ILETISIM: ECE.İ.AKKAS@HOTMAIL.COM — ";
        let repeatedContent = content.repeat(30);
        marquee.innerHTML = `
            <div class="marquee-track">
                <span>${repeatedContent}</span>
                <span>${repeatedContent}</span>
            </div>
        `;
        marquee.addEventListener('click', () => {
            navigator.clipboard.writeText("ece@hotmail.com").then(() => {
                showCopyAlert();
            });
        });
    }

    function showCopyAlert() {
        const oldAlert = document.querySelector('.copy-alert');
        if(oldAlert) oldAlert.remove();

        const alertBox = document.createElement('div');
        alertBox.className = 'copy-alert';
        alertBox.innerText = "MAIL ADRESI KOPYALANDI!";
        document.body.appendChild(alertBox);

        alertBox.style.display = 'block';

        setTimeout(() => {
            alertBox.remove();
        }, 2000);
    }

    // --- 5. DRAG & DROP (SÜRÜKLE BIRAK - ÇİFT TIKLAMA) ---
    const items = document.querySelectorAll('.scatter-item');
    let activeItem = null;
    let startX = 0;
    let startY = 0;
    let initialLeft = 0;
    let initialTop = 0;
    let isDragging = false; 

    // Önce Hepsini Rastgele Dağıt
    function initScatter() {
        // Sadece masaüstünde (768px üzeri) dağıt
        if (window.innerWidth > 768) {
            items.forEach(item => {
                const randomLeft = Math.floor(Math.random() * 70); 
                const randomTop = Math.floor(Math.random() * 60);
                const randomRotate = Math.floor(Math.random() * 40) - 20;
                
                item.style.left = randomLeft + '%';
                item.style.top = randomTop + '%';
                item.style.transform = `rotate(${randomRotate}deg)`;
                
                setupDragEvents(item);
            });
        }
    }

    function setupDragEvents(item) {
        // Sürükleme Başlatıcı
        item.addEventListener('mousedown', startDrag);
        item.addEventListener('touchstart', startDrag, {passive: false});

        // ÇİFT TIKLAYINCA AÇILMA ÖZELLİĞİ
        item.addEventListener('dblclick', function() {
            if (typeof openLightbox === 'function') {
                openLightbox(this);
            }
        });
    }

    function startDrag(e) {
        // Çift tıklama sırasındaki ikinci tıkı sürükleme sanmasın
        if (e.detail > 1) return;

        activeItem = this;
        isDragging = false; 

        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

        startX = clientX;
        startY = clientY;
        
        initialLeft = activeItem.offsetLeft;
        initialTop = activeItem.offsetTop;

        bringToFront(activeItem);

        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchmove', onDrag, {passive: false});
        document.addEventListener('touchend', endDrag);
    }

    function onDrag(e) {
        if (!activeItem) return;
        e.preventDefault(); 

        isDragging = true; 

        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

        const dx = clientX - startX;
        const dy = clientY - startY;

        activeItem.style.left = `${initialLeft + dx}px`;
        activeItem.style.top = `${initialTop + dy}px`;
    }

    function endDrag(e) {
        if (!activeItem) return;

        // Bırakınca temizle
        activeItem = null;
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', endDrag);
        document.removeEventListener('touchmove', onDrag);
        document.removeEventListener('touchend', endDrag);
    }

    // Z-Index Yönetimi
    let highestZ = 100;
    function bringToFront(item) {
        highestZ++;
        item.style.zIndex = highestZ;
    }

    // Galeri Başlat
    if (items.length > 0) {
        initScatter();
    }

}); // <--- DOMContentLoaded BURADA BİTİYOR


/* ==========================================
   GLOBAL FONKSİYONLAR (HTML'den Erişilenler)
   ========================================== */

/* ====== TAB DEĞİŞTİRME ====== */
function openCategory(categoryName) {
    var contents = document.getElementsByClassName("tab-content");
    for (var i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active-content");
    }

    var buttons = document.getElementsByClassName("tab-btn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    var target = document.getElementById(categoryName);
    if(target) {
        target.classList.add("active-content");
    }
    
    if(event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}

/* ====== LIGHTBOX (RESİM BÜYÜTME) ====== */
function openLightbox(imgElement) {
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    
    if(lightbox && lightboxImg) {
        lightbox.style.display = "flex";
        lightboxImg.src = imgElement.src;
    }
}

function closeLightbox() {
    var lightbox = document.getElementById("lightbox");
    if(lightbox) {
        lightbox.style.display = "none";
    }
}
// --- YUKARI ÇIK BUTONU MANTIĞI ---

const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    // Eğer sayfa 300px'den fazla aşağı indiyse butonu göster
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        if(scrollBtn) scrollBtn.style.display = "block";
    } else {
        // Yoksa gizle
        if(scrollBtn) scrollBtn.style.display = "none";
    }
}

// Butona tıklayınca
if(scrollBtn) {
    scrollBtn.addEventListener("click", function() {
        // Yumuşak bir geçişle en tepeye çık
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}