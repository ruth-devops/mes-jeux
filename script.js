// script.js - Gestion des animations et interactions

document.addEventListener('DOMContentLoaded', function() {
    // ====================
    // Variables globales
    // ====================
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const currentYear = new Date().getFullYear();
    
    // ====================
    // 1. Gestion du header
    // ====================
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    // ====================
    // 2. Menu mobile
    // ====================
    function toggleMobileMenu() {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    }
    
    function closeMobileMenu() {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
        document.body.style.overflow = '';
    }
    
    // ====================
    // 3. Animations au scroll
    // ====================
    function animateOnScroll() {
        const elements = document.querySelectorAll(
            '.animate-fade-in-up, .animate-slide-left, .animate-slide-right'
        );
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight * 0.85;
            
            if (elementPosition < screenPosition && element.style.opacity === '0') {
                // Appliquer l'animation avec le délai spécifié
                const delay = element.classList.contains('delay-100') ? 100 :
                             element.classList.contains('delay-200') ? 200 :
                             element.classList.contains('delay-300') ? 300 :
                             element.classList.contains('delay-400') ? 400 :
                             element.classList.contains('delay-500') ? 500 :
                             element.classList.contains('delay-600') ? 600 :
                             element.classList.contains('delay-700') ? 700 :
                             element.classList.contains('delay-800') ? 800 : 0;
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translate(0, 0)';
                }, delay);
            }
        });
    }
    
    // ====================
    // 4. Effet de parallaxe
    // ====================
    function handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-bg::before, .hero-bg::after');
        
        parallaxElements.forEach(element => {
            const speed = element === document.querySelector('.hero-bg::before') ? 0.5 : 0.3;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // ====================
    // 5. Animation des compétences
    // ====================
    function animateSkills() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        skillCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-15px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // ====================
    // 6. Animation des projets
    // ====================
    function animateProjects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                const header = this.querySelector('.project-header');
                const overlay = document.createElement('div');
                overlay.style.position = 'absolute';
                overlay.style.top = '0';
                overlay.style.left = '0';
                overlay.style.width = '100%';
                overlay.style.height = '100%';
                overlay.style.background = 'linear-gradient(45deg, rgba(255,120,172,0.3), rgba(168,213,227,0.3))';
                overlay.style.transition = 'opacity 0.3s ease';
                overlay.style.opacity = '0';
                overlay.classList.add('project-overlay');
                
                header.appendChild(overlay);
                
                setTimeout(() => {
                    overlay.style.opacity = '1';
                }, 10);
            });
            
            card.addEventListener('mouseleave', function() {
                const overlay = this.querySelector('.project-overlay');
                if (overlay) {
                    overlay.style.opacity = '0';
                    setTimeout(() => {
                        if (overlay.parentNode) {
                            overlay.parentNode.removeChild(overlay);
                        }
                    }, 300);
                }
            });
        });
    }
    
    // ====================
    // 7. Smooth scroll
    // ====================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;
                
                // Fermer le menu mobile si ouvert
                if (navLinks.classList.contains('active')) {
                    closeMobileMenu();
                }
                
                // Scroll vers la cible
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            });
        });
    }
    
    // ====================
    // 8. Animation de frappe (typing effect)
    // ====================
    function initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typingSpeed = 50; // ms entre chaque caractère
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, typingSpeed);
            }
        }
        
        // Démarrer l'effet quand la section est visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(document.querySelector('.hero'));
    }
    
    // ====================
    // 9. Gestion des formulaires
    // ====================
    function handleEmailClick() {
        const emailLink = document.querySelector('.contact-email');
        
        emailLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animation de confirmation
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Email copié !';
            this.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            
            // Copier l'email dans le clipboard
            const email = 'ruthpumu778@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                console.log('Email copié dans le presse-papier');
            }).catch(err => {
                console.error('Erreur lors de la copie: ', err);
            });
            
            // Revenir à l'état initial après 2 secondes
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    }
    
    // ====================
    // 10. Mise à jour de l'année du copyright
    // ====================
    function updateCopyrightYear() {
        const copyrightElement = document.querySelector('.copyright');
        if (copyrightElement) {
            copyrightElement.innerHTML = copyrightElement.innerHTML.replace(
                '2024',
                currentYear
            );
        }
    }
    
    // ====================
    // 11. Préchargement des images
    // ====================
    function preloadImages() {
        const images = ['img.jpg'];
        
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }
    
    // ====================
    // 12. Initialisation
    // ====================
    function init() {
        // Événements de scroll
        window.addEventListener('scroll', () => {
            handleHeaderScroll();
            animateOnScroll();
            handleParallax();
        });
        
        // Menu mobile
        menuToggle.addEventListener('click', toggleMobileMenu);
        
        // Fermer le menu en cliquant sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Initialiser les animations
        animateOnScroll();
        animateSkills();
        animateProjects();
        initSmoothScroll();
        initTypingEffect();
        handleEmailClick();
        updateCopyrightYear();
        preloadImages();
        
        // Démarrer avec le header vérifié
        handleHeaderScroll();
    }
    
    // ====================
    // Démarrer l'application
    // ====================
    init();
    
    // ====================
    // 13. Effet de particules (optionnel)
    // ====================
    function createParticles() {
        const particlesContainer = document.querySelector('.hero-bg');
        if (!particlesContainer) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 10 + 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = i % 2 === 0 ? 'var(--rose)' : 'var(--bleu-sarcelle)';
            particle.style.borderRadius = '50%';
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            particle.style.top = Math.random() * 100 + '%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.zIndex = '-1';
            particle.classList.add('particle');
            
            // Animation
            particle.style.animation = `float ${Math.random() * 10 + 10}s ease-in-out infinite`;
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // Ajouter les particules après un délai
    setTimeout(createParticles, 1000);
    
    // ====================
    // 14. Console greeting
    // ====================
    console.log('%c👋 Bonjour !', 'color: #FF78AC; font-size: 20px; font-weight: bold;');
    console.log('%cMerci de visiter mon portfolio !', 'color: #A8D5E3; font-size: 16px;');
    console.log('%cRuth Pumu - Développeuse Web', 'color: #F2F0EA; background: #1A1A1A; padding: 5px;');
});