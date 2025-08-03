// Performance optimizations
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// DOM elements cache
const elements = {
    loadingScreen: document.getElementById('loading-screen'),
    progressPercentage: document.getElementById('progress-percentage'),
    progressCircle: document.querySelector('.progress-ring-circle'),
    particles: document.getElementById('particles'),
    themeToggle: document.getElementById('themeToggle'),
    header: document.querySelector('.header'),
    projectModal: document.getElementById('projectModal'),
    modalContent: document.getElementById('modalContent'),
    contactForm: document.getElementById('contactForm')
};

// Loading Screen with Progress
const initLoadingScreen = () => {
    const totalDuration = 2300; // 5 saniye
    const updateInterval = 25; // Her 50ms'de bir güncelle
    const totalSteps = totalDuration / updateInterval;
    let currentStep = 0;
    
    const circumference = 2 * Math.PI * 52; // Circle radius = 52
    elements.progressCircle.style.strokeDasharray = circumference;
    elements.progressCircle.style.strokeDashoffset = circumference;
    
    const updateProgress = () => {
        currentStep++;
        const progress = (currentStep / totalSteps) * 100;
        const percentage = Math.min(progress, 100);
        
        // Update percentage text
        elements.progressPercentage.textContent = `${Math.round(percentage)}%`;
        
        // Update circle progress
        const offset = circumference - (percentage / 100) * circumference;
        elements.progressCircle.style.strokeDashoffset = offset;
        
        if (currentStep < totalSteps) {
            setTimeout(updateProgress, updateInterval);
        } else {
            // Loading complete
            setTimeout(() => {
                elements.loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    elements.loadingScreen.style.display = 'none';
                }, 500);
            }, 200);
        }
    };
    
    // Start progress
    setTimeout(updateProgress, 100);
};

// Theme Toggle with localStorage
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
};

const updateThemeIcon = (theme) => {
    const icon = elements.themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
};

elements.themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// Minimal Floating Particles
const createParticles = () => {
    const particleCount = 30; // Reduced count for minimal design
    const icons = [
        'fas fa-palette', 'fas fa-video', 'fas fa-pen-fancy', 'fas fa-magic',
        'fas fa-paint-brush', 'fas fa-camera', 'fas fa-brush', 'fas fa-eye'
    ];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const randomIcon = icons[Math.floor(Math.random() * icons.length)];
        particle.innerHTML = `<i class="${randomIcon}"></i>`;
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
        particle.style.fontSize = (Math.random() * 6 + 8) + 'px';
        particle.style.color = `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.2})`;
        
        elements.particles.appendChild(particle);
    }
};

// Smooth Scrolling with performance optimization
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        smoothScroll(anchor.getAttribute('href'));
    });
});

// Optimized Header Scroll Effect
const updateHeader = debounce(() => {
    if (window.scrollY > 100) {
        elements.header.style.background = 'rgba(0, 0, 0, 0.95)';
        elements.header.style.boxShadow = '0 2px 30px rgba(255, 255, 255, 0.05)';
    } else {
        elements.header.style.background = 'rgba(0, 0, 0, 0.9)';
        elements.header.style.boxShadow = 'none';
    }
}, 10);

window.addEventListener('scroll', updateHeader);

// Enhanced Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe sections for animations
document.querySelectorAll('.section, .about-section').forEach(section => {
    observer.observe(section);
});

// Project Modal with enhanced animations
const projectData = {
    logo: {
        title: 'Kurumsal Logo Tasarımı',
        description: 'Modern ve etkileyici kurumsal kimlik tasarımı. Şirketin değerlerini ve vizyonunu yansıtan, akılda kalıcı bir marka kimliği oluşturdum. Vektörel tasarım sayesinde her boyutta mükemmel görünüm sağlanıyor.',
        tech: ['Adobe Illustrator', 'Vektörel Tasarım', 'Marka Kimliği', 'Tipografi', 'Renk Teorisi'],
        details: [
            'Şirket değerlerini yansıtan modern tasarım',
            'Vektörel format sayesinde ölçeklenebilir',
            'Farklı renk varyasyonları',
            'Kurumsal kimlik kılavuzu',
            'Sosyal medya uyumlu versiyonlar'
        ]
    },
    video: {
        title: 'Kurumsal Video Prodüksiyonu',
        description: 'Profesyonel kurumsal tanıtım videosu. Şirketin hikayesini etkileyici görseller ve motion graphics ile anlatan, izleyiciyi etkileyen bir video prodüksiyonu.',
        tech: ['Adobe Premiere Pro', 'After Effects', 'Motion Graphics', 'Color Grading', 'Audio Editing'],
        details: [
            'Hikaye odaklı senaryo yazımı',
            'Profesyonel video çekimi',
            'Motion graphics ve animasyonlar',
            'Color grading ve ses düzenleme',
            'Farklı platformlar için optimizasyon'
        ]
    },
    poster: {
        title: 'Etkinlik Afişi Tasarımı',
        description: 'Etkileyici etkinlik afişi tasarımı. Modern tipografi ve görsel hiyerarşi kullanarak, etkinliğin önemini vurgulayan ve dikkat çeken bir tasarım oluşturdum.',
        tech: ['Adobe Photoshop', 'Tipografi', 'Görsel Hiyerarşi', 'Print Design', 'Color Theory'],
        details: [
            'Etkinlik temasına uygun tasarım',
            'Dikkat çekici tipografi kullanımı',
            'Görsel hiyerarşi ile bilgi düzeni',
            'Print ve dijital uyumlu formatlar',
            'Farklı boyutlarda versiyonlar'
        ]
    }
};

const openProjectModal = (projectId) => {
    const project = projectData[projectId];
    
    elements.modalContent.innerHTML = `
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-description">${project.description}</p>
        
        <h3 style="color: var(--white-primary); margin-bottom: 1rem;">Kullanılan Teknolojiler</h3>
        <div class="modal-tech">
            ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
        </div>
        
        <h3 style="color: var(--white-primary); margin-bottom: 1rem;">Proje Detayları</h3>
        <ul style="color: var(--text-secondary); line-height: 1.8; margin-bottom: 2rem;">
            ${project.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
        
        <button class="view-project-btn" onclick="closeProjectModal()">
            <i class="fas fa-arrow-left"></i>
            Geri Dön
        </button>
    `;

    elements.projectModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add entrance animation
    setTimeout(() => {
        elements.projectModal.style.opacity = '1';
    }, 10);
};

const closeProjectModal = () => {
    elements.projectModal.style.opacity = '0';
    setTimeout(() => {
        elements.projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
};

// Close modal when clicking outside
elements.projectModal.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
        closeProjectModal();
    }
});

// Enhanced Contact Form with better UX
const handleContactForm = (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    if (!name || !email || !subject || !message) {
        showNotification('Lütfen tüm alanları doldurun!', 'error');
        return;
    }
    
    const submitBtn = elements.contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Mesajınız başarıyla gönderildi!', 'success');
        elements.contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
};

// Notification system
const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 
                    type === 'error' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 
                    'linear-gradient(135deg, #3b82f6, #2563eb)'};
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
};

// Performance monitoring
const logPerformance = () => {
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }
};

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    createParticles();
    initLoadingScreen();
    
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Performance logging
    window.addEventListener('load', logPerformance);
    
    console.log('🎨 Ali Tasarım Portfolio Sitesi Yüklendi! 🚀');
});

// Export functions for global access
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal; 