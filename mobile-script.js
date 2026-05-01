// Mobile Prototype JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    const menuLinks = document.querySelectorAll('.menu-link');

    // Open mobile menu
    hamburger.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close mobile menu
    closeMenu.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close menu when clicking on links
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Smooth scrolling for mobile content
    const mobileContent = document.querySelector('.mobile-content');
    
    // Add touch scroll momentum for iOS
    mobileContent.style.webkitOverflowScrolling = 'touch';

    // Service cards horizontal scroll with touch
    const servicesScroll = document.querySelector('.services-scroll');
    let isScrolling = false;
    let startX;
    let scrollLeft;

    servicesScroll.addEventListener('touchstart', function(e) {
        isScrolling = true;
        startX = e.touches[0].pageX - servicesScroll.offsetLeft;
        scrollLeft = servicesScroll.scrollLeft;
    });

    servicesScroll.addEventListener('touchmove', function(e) {
        if (!isScrolling) return;
        e.preventDefault();
        const x = e.touches[0].pageX - servicesScroll.offsetLeft;
        const walk = (x - startX) * 2;
        servicesScroll.scrollLeft = scrollLeft - walk;
    });

    servicesScroll.addEventListener('touchend', function() {
        isScrolling = false;
    });

    // Add haptic feedback simulation for buttons (visual feedback)
    const buttons = document.querySelectorAll('.btn, .contact-btn, .service-card, .portfolio-item');
    
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
            this.style.transition = 'transform 0.1s ease';
        });

        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
            setTimeout(() => {
                this.style.transition = 'all 0.3s ease';
            }, 100);
        });
    });

    // Simulate loading animation
    setTimeout(() => {
        document.querySelector('.mobile-frame').style.opacity = '1';
        document.querySelector('.mobile-frame').style.transform = 'scale(1)';
    }, 500);

    // Add scroll indicator for services
    const servicesContainer = document.querySelector('.services-scroll');
    let scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    scrollIndicator.innerHTML = '<i class="fas fa-chevron-right"></i>';
    scrollIndicator.style.cssText = `
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(102, 126, 234, 0.8);
        color: white;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        animation: pulse 2s infinite;
        pointer-events: none;
    `;

    // Add scroll indicator to services section
    const servicesSection = document.querySelector('.mobile-services');
    servicesSection.style.position = 'relative';
    servicesSection.appendChild(scrollIndicator);

    // Hide scroll indicator when scrolled
    servicesContainer.addEventListener('scroll', function() {
        if (this.scrollLeft > 50) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });

    // Add pulse animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: translateY(-50%) scale(1); }
            50% { transform: translateY(-50%) scale(1.1); }
            100% { transform: translateY(-50%) scale(1); }
        }
        
        .mobile-frame {
            opacity: 0;
            transform: scale(0.9);
            transition: all 0.5s ease;
        }
        
        .floating-card {
            animation: float 3s ease-in-out infinite;
        }
        
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        .service-card:hover {
            transform: translateY(-5px);
            background: rgba(255, 255, 255, 0.1);
        }
        
        .portfolio-item:hover {
            transform: translateY(-5px);
        }
        
        .contact-btn:active {
            transform: scale(0.95);
        }
        
        /* Custom scrollbar for webkit browsers */
        .services-scroll::-webkit-scrollbar {
            height: 4px;
        }
        
        .services-scroll::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
        }
        
        .services-scroll::-webkit-scrollbar-thumb {
            background: rgba(102, 126, 234, 0.5);
            border-radius: 2px;
        }
        
        .services-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(102, 126, 234, 0.8);
        }
    `;
    document.head.appendChild(style);

    // Add intersection observer for animations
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

    // Observe sections for scroll animations
    document.querySelectorAll('.mobile-services, .mobile-portfolio, .mobile-contact').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });

    // Add swipe gesture for portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        let startY;
        let currentY;
        
        item.addEventListener('touchstart', function(e) {
            startY = e.touches[0].clientY;
        });
        
        item.addEventListener('touchmove', function(e) {
            currentY = e.touches[0].clientY;
            const diffY = startY - currentY;
            
            if (Math.abs(diffY) > 10) {
                this.style.transform = `translateY(${-diffY * 0.1}px)`;
            }
        });
        
        item.addEventListener('touchend', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Simulate network status
    const statusBar = document.querySelector('.status-bar');
    const indicators = statusBar.querySelector('.indicators');
    
    // Add network indicator animation
    setInterval(() => {
        const signal = indicators.querySelector('.fa-signal');
        signal.style.opacity = Math.random() > 0.1 ? '1' : '0.5';
    }, 3000);

    // Add battery level animation
    const battery = indicators.querySelector('.fa-battery-three-quarters');
    let batteryLevel = 75;
    
    setInterval(() => {
        batteryLevel = Math.max(20, batteryLevel - Math.random() * 2);
        if (batteryLevel < 30) {
            battery.style.color = '#ff4444';
        } else if (batteryLevel < 50) {
            battery.style.color = '#ffaa00';
        } else {
            battery.style.color = '#ffffff';
        }
    }, 10000);

    // Add time update
    const timeElement = statusBar.querySelector('.time');
    
    function updateTime() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        timeElement.textContent = `${hours}:${minutes}`;
    }
    
    updateTime();
    setInterval(updateTime, 60000);

    console.log('Mobile prototype loaded successfully! 📱');
});