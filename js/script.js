// Language Toggle
const langToggle = document.getElementById('langToggle');
const htmlElement = document.documentElement;
let currentLang = 'ar';

langToggle.addEventListener('click', () => {
    if (currentLang === 'ar') {
        currentLang = 'en';
        htmlElement.setAttribute('lang', 'en');
        htmlElement.setAttribute('dir', 'ltr');
        langToggle.textContent = 'AR';
        translatePage('en');
    } else {
        currentLang = 'ar';
        htmlElement.setAttribute('lang', 'ar');
        htmlElement.setAttribute('dir', 'rtl');
        langToggle.textContent = 'EN';
        translatePage('ar');
    }
});

const translations = {
    en: {
        'home': 'Home',
        'services': 'Services',
        'portfolio': 'Portfolio',
        'contact': 'Contact',
        'cctv': 'CCTV Cameras',
        'cctv_desc': 'High-resolution surveillance systems with modern technology',
        'networks': 'Networks',
        'networks_desc': 'Advanced and secure network infrastructure',
        'servers': 'Server Rooms',
        'servers_desc': 'Professional data storage solutions',
        'access_control': 'Access Control',
        'access_control_desc': 'Smart and secure access control systems',
        'biometric': 'Biometric Devices',
        'biometric_desc': 'Advanced biometric recognition technology',
        'maintenance': 'Maintenance & Support',
        'maintenance_desc': 'Comprehensive technical support and periodic maintenance',
        'contact_form': 'Contact Us',
        'send_message': 'Send Message',
        'name': 'Your Name',
        'email': 'Your Email',
        'phone': 'Your Phone',
        'message': 'Your Message'
    },
    ar: {
        'home': 'الرئيسية',
        'services': 'الخدمات',
        'portfolio': 'المشاريع',
        'contact': 'تواصل معنا',
        'cctv': 'كاميرات مراقبة',
        'cctv_desc': 'أنظمة مراقبة عالية الدقة مع تقنيات حديثة',
        'networks': 'شبكات',
        'networks_desc': 'بنية تحتية شبكية متقدمة وآمنة',
        'servers': 'غرف سيرفرات',
        'servers_desc': 'حلول تخزين بيانات احترافية',
        'access_control': 'التحكم بالدخول',
        'access_control_desc': 'أنظمة تحكم بالدخول ذكية وآمنة',
        'biometric': 'أجهزة بصمة',
        'biometric_desc': 'تقنيات التعرف البيومتري المتقدمة',
        'maintenance': 'صيانة ودعم فني',
        'maintenance_desc': 'دعم فني شامل وصيانة دورية',
        'contact_form': 'تواصل معنا',
        'send_message': 'إرسال الرسالة',
        'name': 'اسمك',
        'email': 'بريدك الإلكتروني',
        'phone': 'رقم هاتفك',
        'message': 'رسالتك'
    }
};

function translatePage(lang) {
    // This is a placeholder - implement full translation as needed
    // For now, the HTML is already set with bilingual content
}

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll active nav link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add('active');
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    // Validate form
    if (!name || !email || !phone || !message) {
        formMessage.textContent = 'يرجى ملء جميع الحقول';
        formMessage.classList.add('error');
        formMessage.classList.remove('success');
        return;
    }

    // Create mailto link for now (replace with actual backend later)
    const mailtoLink = `mailto:contact@almostafa-security.com?subject=رسالة من ${name}&body=الاسم: ${name}%0Aالبريد الإلكتروني: ${email}%0Aالهاتف: ${phone}%0A%0Aالرسالة:%0A${message}`;

    // For now, show success message
    formMessage.textContent = 'تم استلام رسالتك بنجاح! سيتم التواصل معك قريباً';
    formMessage.classList.add('success');
    formMessage.classList.remove('error');

    // Reset form
    contactForm.reset();

    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.classList.remove('success', 'error');
    }, 5000);
});

// Portfolio Modal
const modal = document.getElementById('portfolioModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const closeBtn = document.querySelector('.close');
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const overlay = item.querySelector('.portfolio-overlay');
        const title = overlay.querySelector('h3').textContent;
        const description = overlay.querySelector('p').textContent;

        modalImage.src = img.src;
        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modal.style.display = 'block';
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Animated Background Canvas
const canvas = document.getElementById('backgroundCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    });
}

// Scroll animations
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

document.querySelectorAll('.service-card, .portfolio-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});