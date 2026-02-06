
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getSavedTheme() {
    return localStorage.getItem('theme');
}

function saveTheme(theme) {
    localStorage.setItem('theme', theme);
}

function applyTheme(theme) {
    const html = document.documentElement;
    
    if (theme === 'dark') {
        html.classList.add('dark-theme');
        html.setAttribute('data-theme', 'dark');
        updateThemeToggleButton('☀️');
    } else {
        html.classList.remove('dark-theme');
        html.setAttribute('data-theme', 'light');
        updateThemeToggleButton('🌙');
    }
}

function updateThemeToggleButton(icon) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const span = themeToggle.querySelector('span');
        if (span) {
            span.textContent = icon;
        }
    }
}

function initTheme() {
    let theme = getSavedTheme();
    
    if (!theme) {
        theme = getSystemTheme();
        saveTheme(theme);
    }
    
    applyTheme(theme);
}

initTheme();


window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light';
        applyTheme(newTheme);
    }
});



function animateProgressBars() {
    const progressBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.transition = 'width 0.8s ease';
                    entry.target.style.width = width;
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

function animateOnScroll() {
    const elements = document.querySelectorAll(
        '.skill-card, .education-card, .timeline-item, .contact-item'
    );
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}


function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const headerHeight = document.querySelector('.header').offsetHeight;
            
            if (pageYOffset >= sectionTop - headerHeight - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}


function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .skill-tag, .theme-toggle');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}


function initAccessibility() {
    const links = document.querySelectorAll('a, button');
    
    links.forEach(link => {
        link.addEventListener('focus', function() {
            this.style.outline = `2px solid var(--accent-color)`;
            this.style.outlineOffset = '2px';
        });
        
        link.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}


function initSmoothNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
        
            if (href === '#') {
                return;
            }
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}



function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}



function initPrintStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media print {
            .theme-toggle,
            .nav-links {
                display: none;
            }
            
            body {
                background-color: white;
                color: black;
            }
            
            section {
                page-break-inside: avoid;
            }
        }
    `;
    document.head.appendChild(style);
}


console.log('%c✨ Bem-vindo ao portfólio de Victor Sbizero Netto!', 'color: #0066cc; font-size: 16px; font-weight: bold;');
console.log('%cDesenvolvido com HTML, CSS e JavaScript', 'color: #666; font-size: 12px;');



document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const html = document.documentElement;
            const isDarkTheme = html.classList.contains('dark-theme');
            const newTheme = isDarkTheme ? 'light' : 'dark';
            
            saveTheme(newTheme);
            applyTheme(newTheme);
        });
    }
    animateProgressBars();
    animateOnScroll();
    highlightActiveNavLink();
    initRippleEffect();
    initAccessibility();
    initSmoothNavigation();
    initLazyLoading();
    initPrintStyles();
});
