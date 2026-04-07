// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// ACTIVE NAVIGATION LINK
// ============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

function setActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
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

window.addEventListener('scroll', setActiveLink);

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// COUNTER ANIMATION
// ============================================
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.stat-number');
            counters.forEach(counter => animateCounter(counter));
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    counterObserver.observe(heroStats);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Add animation class to elements
document.querySelectorAll('.service-card, .process-step, .contact-item, .location-item').forEach(el => {
    el.classList.add('animate-on-scroll');
    animationObserver.observe(el);
});

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

// WhatsApp number - CHANGE THIS to the actual business number
const WHATSAPP_NUMBER = '56959945555'; // Chile: 56 + 9 + número

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        const originalBtnText = submitBtn.innerHTML;
        
        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value.trim();
        });
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';
        
        try {
            // Send via Formspree
            const formAction = this.getAttribute('action');
            
            if (formAction && !formAction.includes('TU_CODIGO_AQUI')) {
                const response = await fetch(formAction, {
                    method: 'POST',
                    body: new URLSearchParams(data),
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (!response.ok) {
                    throw new Error('Error al enviar el formulario');
                }
            }
            
            // Also send via WhatsApp
            sendToWhatsApp(data);
            
            // Show success message
            showFormSuccess();
            
            // Reset form
            this.reset();
            
        } catch (error) {
            showFormError('Hubo un error al enviar. Por favor intenta de nuevo o contáctanos por WhatsApp.');
        } finally {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}

// ============================================
// SEND FORM DATA VIA WHATSAPP
// ============================================
function sendToWhatsApp(data) {
    // Build WhatsApp message
    let message = '🔵 *NUEVA CONSULTA - Vulcanización El Cumpita*\n\n';
    message += `👤 *Nombre:* ${data.name}\n`;
    message += `📧 *Email:* ${data.email}\n`;
    
    if (data.phone) {
        message += `📞 *Teléfono:* ${data.phone}\n`;
    }
    
    if (data.company) {
        message += `🏢 *Empresa:* ${data.company}\n`;
    }
    
    if (data.service) {
        message += `🔧 *Servicio:* ${data.service}\n`;
    }
    
    message += `\n💬 *Mensaje:*\n${data.message}\n`;
    message += `\n---\n_Enviado desde vulcanizacionelcumpita.com_`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
}

// ============================================
// FORM VALIDATION
// ============================================
function validateForm(data) {
    let isValid = true;
    clearErrors();
    
    // Validate name
    if (!data.name || data.name.length < 3) {
        showFieldError('name', 'Por favor ingresa tu nombre completo');
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Por favor ingresa un email válido');
        isValid = false;
    }
    
    // Validate message
    if (!data.message || data.message.length < 10) {
        showFieldError('message', 'Por favor escribe un mensaje más detallado (mínimo 10 caracteres)');
        isValid = false;
    }
    
    return isValid;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('error');
        field.style.borderColor = '#1a56db';
        
        const error = document.createElement('span');
        error.className = 'error-message';
        error.style.color = '#1a56db';
        error.style.fontSize = '0.85rem';
        error.style.marginTop = '5px';
        error.style.display = 'block';
        error.textContent = message;
        field.parentNode.appendChild(error);
        
        // Remove error on focus
        field.addEventListener('focus', function() {
            this.classList.remove('error');
            this.style.borderColor = '#cbd5e1';
            const errorMsg = this.parentNode.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        }, { once: true });
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
        el.style.borderColor = '#cbd5e1';
        el.classList.remove('error');
    });
}

function showFormSuccess() {
    const form = document.getElementById('contactForm');
    
    // Remove existing success message
    const existingSuccess = form.querySelector('.success-message');
    if (existingSuccess) existingSuccess.remove();
    
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.style.cssText = `
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 25px;
        border-radius: 8px;
        text-align: center;
        margin-top: 20px;
        animation: fadeInUp 0.5s ease;
    `;
    successMessage.innerHTML = `
        <i class="fa-solid fa-circle-check" style="font-size: 2.5rem; margin-bottom: 10px; display: block;"></i>
        <h3 style="margin-bottom: 5px; font-size: 1.3rem;">¡Mensaje Enviado Correctamente!</h3>
        <p>✅ Recibirás una copia por email</p>
        <p>📱 También te contactaremos por WhatsApp</p>
        <p style="margin-top: 10px; font-size: 0.9rem;">Te responderemos en menos de 24 horas.</p>
    `;
    
    form.appendChild(successMessage);
    
    // Remove success message after 8 seconds
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 8000);
}

function showFormError(message) {
    const form = document.getElementById('contactForm');
    
    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
        background: #fef2f2;
        color: #dc2626;
        padding: 15px 20px;
        border-radius: 8px;
        text-align: center;
        margin-top: 20px;
        border: 1px solid #fecaca;
    `;
    errorMessage.textContent = message;
    
    form.appendChild(errorMessage);
    
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// PRELOADER (OPTIONAL)
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ============================================
// PERFORMANCE: LAZY LOAD IMAGES
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// FORM INPUT ANIMATIONS
// ============================================
document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentNode.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentNode.classList.remove('focused');
        }
    });
});

// ============================================
// PHONE NUMBER FORMATTING
// ============================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        
        if (value.length >= 6) {
            value = `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
        } else if (value.length >= 3) {
            value = `${value.slice(0, 3)}-${value.slice(3)}`;
        }
        
        e.target.value = value;
    });
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c¡Bienvenido a Vulcanización El Cumpita!', 'color: #1a56db; font-size: 24px; font-weight: bold;');
console.log('%c¿Necesitas ayuda? Contáctanos: +56 9 5994 5555 | Pozo Almonte', 'color: #1e293b; font-size: 14px;');
