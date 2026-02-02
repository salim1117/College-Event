// scripts.js

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Event click handler to display event details
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        card.addEventListener('click', function() {
            const details = this.querySelector('.event-details');
            details.classList.toggle('active');
        });
    });

    // Manage navigation bar on scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for timeline items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });

    // Initialize AOS with custom settings
    AOS.init({
        duration: 800,
        once: true
    });

    // Particles.js configuration
    particlesJS('particles-js', {
        particles: {
            number: { value: 80 },
            color: { value: '#ffffff' },
            shape: { type: 'circle' },
            opacity: {
                value: 0.5,
                random: true
            },
            size: {
                value: 3,
                random: true
            },
            move: {
                enable: true,
                speed: 2
            }
        }
    });

    // Modal functionality
    const modal = document.getElementById('eventModal');
    const modalContent = document.getElementById('modalContent');

    function showEventDetails(eventId) {
        const eventDetails = getEventDetails(eventId);
        modalContent.innerHTML = `
            <h2>${eventDetails.title}</h2>
            <div class="event-details">
                <p><strong>Date:</strong> ${eventDetails.date}</p>
                <p><strong>Venue:</strong> ${eventDetails.venue}</p>
                <h3>Rules & Guidelines</h3>
                <ul>
                    ${eventDetails.rules.map(rule => `<li>${rule}</li>`).join('')}
                </ul>
                <h3>Coordinators</h3>
                <ul>
                    ${eventDetails.coordinators.map(coord => `
                        <li>${coord.name} - ${coord.contact}</li>
                    `).join('')}
                </ul>
                <a href="${eventDetails.registrationLink}" class="register-btn" target="_blank">
                    Register Now
                </a>
            </div>
        `;
        modal.style.display = 'block';
    }

    // Close modal when clicking the X or outside the modal
    document.querySelector('.close-modal').onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target === modal) modal.style.display = 'none';
    };

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const rightLogos = document.querySelector('.right-logos');
    let isMenuOpen = false;

    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            isMenuOpen = !isMenuOpen;
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            rightLogos.classList.toggle('active');

            // Adjust right-logos position based on nav-links height
            if (isMenuOpen) {
                const navHeight = navLinksContainer.offsetHeight;
                rightLogos.style.top = `${navHeight + 80}px`; // 80px is header height
            }
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (isMenuOpen && 
            !navLinksContainer.contains(e.target) && 
            !menuToggle.contains(e.target) && 
            !rightLogos.contains(e.target)) {
            isMenuOpen = false;
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
            rightLogos.classList.remove('active');
        }
    });

    // Close menu when clicking a link
    navLinksContainer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            menuToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
            rightLogos.classList.remove('active');
        });
    });

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && 
                !navLinksContainer.contains(e.target) && 
                !rightLogos.contains(e.target)) {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                rightLogos.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                rightLogos.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
});