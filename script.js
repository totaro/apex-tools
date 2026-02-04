document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    console.log('APEX TOOLS Application Initialized');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Hero Parallax Effect
    const heroContent = document.querySelector('.hero-content');
    const heroVideo = document.querySelector('.video-container');

    window.addEventListener('scroll', () => {
        // Disable JS parallax on mobile/tablet (match CSS breakpoint)
        if (window.innerWidth <= 768) return;

        const scrolled = window.scrollY;

        // Only apply if hero is in view
        if (scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / 600);

            // Optional: Slight parallax for background too
            heroVideo.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });

    // Intersection Observer for Animation
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px"
    };

    const textObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger stats animation if it's the stats section
                if (entry.target.classList.contains('stat-item')) {
                    animateStats(entry.target);
                    // Stop observing once animated
                    textObserver.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe text elements
    document.querySelectorAll('.product-card, .stat-item, .feature-card').forEach(el => {
        textObserver.observe(el);
    });

    // Stats Counter Animation
    function animateStats(element) {
        const numberSpan = element.querySelector('.stat-number');
        if (!numberSpan) return;

        const target = parseInt(numberSpan.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (easeOutExpo)
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            const current = Math.floor(startValue + (target - startValue) * ease);

            // Format number (e.g. 15,000)
            if (target > 1000) {
                numberSpan.textContent = current.toLocaleString() + '+';
            } else if (element.querySelector('.stat-label').textContent.includes('Satisfaction')) {
                numberSpan.textContent = current + '%';
            }
            else {
                numberSpan.textContent = current + '+';
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                // Final set to ensure accuracy
                if (target > 1000) {
                    numberSpan.textContent = target.toLocaleString() + '+';
                } else if (element.querySelector('.stat-label').textContent.includes('Satisfaction')) {
                    numberSpan.textContent = target + '%';
                }
                else {
                    numberSpan.textContent = target + '+';
                }
            }
        }

        requestAnimationFrame(update);
    }
});
