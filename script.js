/* ========================================
   MITHĀĪ MAISON — INTERACTIVE LOGIC
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ── Preloader ──
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });

    // ── Navbar Scroll ──
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Navbar background
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button
        if (currentScroll > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        lastScroll = currentScroll;
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── Mobile Nav Toggle ──
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ── Active Nav Highlight on Scroll ──
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // ── Scroll Animations ──
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animations
                const delay = index * 100;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                animateObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => animateObserver.observe(el));

    // ── Hero Stat Counter Animation ──
    const statNumbers = document.querySelectorAll('.hero-stat-number');
    let statsCounted = false;

    const countUp = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsCounted) {
                statsCounted = true;
                statNumbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-count'));
                    countUp(num, target);
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // ── Floating Particles ──
    const particlesContainer = document.getElementById('hero-particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${6 + Math.random() * 6}s`;
        particle.style.width = `${2 + Math.random() * 4}px`;
        particle.style.height = particle.style.width;
        particle.style.opacity = `${0.2 + Math.random() * 0.5}`;
        particlesContainer.appendChild(particle);
    }

    // ── Sweet Data for Modal ──
    const sweetData = {
        'gulab-jamun': {
            name: 'Gulab Jamun',
            desc: 'Soft, deep-fried milk-solid (khoya) spheres soaked in a warm, cardamom-infused rose water syrup. Our Gulab Jamun uses the finest A2 cow milk khoya, slow-cooked in pure desi ghee, and bathed in syrup infused with real Kashmiri saffron and hand-crushed cardamom.',
            weight: '40g – 50g',
            calories: '150 – 170 kcal',
            image: 'images/gulab_jamun.png'
        },
        'kaju-katli': {
            name: 'Kaju Katli',
            desc: 'An elegant, diamond-shaped fudge made from premium cashews and sugar, topped with edible silver leaf. We use only whole "W180" grade Goan cashews, ground to a silken texture and finished with genuine silver vark hand-pressed by our artisans.',
            weight: '15g – 20g',
            calories: '40 – 55 kcal',
            image: 'images/kaju_katli.png'
        },
        'rasgulla': {
            name: 'Rasgulla',
            desc: 'Spongy, snowy-white Chenna (cottage cheese) balls cooked in a light, clear sugar syrup. A Bengali classic. Our Chenna is prepared fresh every morning from farm-delivered whole milk, giving each Rasgulla its signature cloud-like sponginess.',
            weight: '30g – 40g',
            calories: '80 – 110 kcal',
            image: 'images/rasgulla.png'
        },
        'motichoor-ladoo': {
            name: 'Motichoor Ladoo',
            desc: 'Tiny, melt-in-the-mouth gram flour pearls (boondi) fried in desi ghee and bound together with saffron syrup. Each tiny boondi pearl is fried individually in clarified butter, then soaked in a syrup of saffron and cardamom before being shaped by hand.',
            weight: '30g – 35g',
            calories: '130 – 150 kcal',
            image: 'images/motichoor_ladoo.png'
        },
        'jalebi': {
            name: 'Jalebi',
            desc: 'Crispy, golden-orange swirls of fermented batter, deep-fried and dipped in hot syrup. Best served warm. Our Jalebi batter is naturally fermented for 24 hours, creating the perfect crunch that shatters at first bite, releasing a rush of warm, fragrant syrup.',
            weight: '25g – 30g',
            calories: '90 – 110 kcal',
            image: 'images/jalebi.png'
        },
        'rasmalai': {
            name: 'Rasmalai',
            desc: 'Soft, flattened chenna discs soaked in thick, creamy saffron-infused rabri. A royal indulgence. Our Rasmalai is crafted from fresh farm-delivered milk, each disc hand-shaped and slow-simmered in reduced milk flavored with cardamom and Kashmiri saffron.',
            weight: '50g – 60g',
            calories: '120 – 150 kcal',
            image: 'images/rasmalai.png'
        },
        'barfi': {
            name: 'Barfi',
            desc: 'Rich milk fudge with a smooth, creamy texture topped with edible silver leaf and crushed nuts. Slow-cooked in traditional copper vessels, our Barfi achieves a velvety smoothness that is impossible to replicate with modern machines.',
            weight: '20g – 30g',
            calories: '90 – 120 kcal',
            image: 'images/barfi.png'
        },
        'mysore-pak': {
            name: 'Mysore Pak',
            desc: 'Melt-in-the-mouth gram flour sweet drenched in pure ghee. A royal recipe that originated in the kitchens of the Mysore Palace. We use the finest besan and an abundance of pure cow ghee to recreate this heritage delicacy.',
            weight: '25g – 35g',
            calories: '140 – 170 kcal',
            image: 'images/mysore_pak.png'
        },
        'sandesh': {
            name: 'Sandesh',
            desc: 'Delicate, molded cottage cheese sweet from Bengal — lightly sweetened and beautifully shaped like flowers. Our Sandesh is made from nolen gur (date palm jaggery) during winter and fresh fruit flavors in summer, following authentic Bengali tradition.',
            weight: '20g – 25g',
            calories: '60 – 80 kcal',
            image: 'images/sandesh.png'
        },
        'peda': {
            name: 'Peda',
            desc: 'Dense, rich milk candy slow-cooked to golden perfection. The iconic prasad sweet of Mathura. Our recipe follows the centuries-old technique of reducing milk over a low flame for hours until it achieves a rich, caramelized depth of flavor.',
            weight: '15g – 20g',
            calories: '70 – 90 kcal',
            image: 'images/peda.png'
        },
        'soan-papdi': {
            name: 'Soan Papdi',
            desc: 'Flaky, crispy-layered sweet that melts on contact. Delicate strands of gram flour, ghee, and cardamom are hand-pulled and folded hundreds of times to create the signature feathery-light texture that dissolves the moment it touches your tongue.',
            weight: '25g – 30g',
            calories: '100 – 130 kcal',
            image: 'images/soan_papdi.png'
        },
        'cham-cham': {
            name: 'Cham Cham',
            desc: 'Oblong-shaped chenna dumplings soaked in light syrup and coated with desiccated coconut flakes. A Bengali masterpiece that balances the softness of chenna with the sweet crunch of coconut. Each piece is hand-rolled by our Bengali halwais.',
            weight: '40g – 50g',
            calories: '110 – 140 kcal',
            image: 'images/cham_cham.png'
        },
        'ghevar': {
            name: 'Ghevar',
            desc: 'A disc-shaped Rajasthani honeycomb sweet with intricate lattice patterns, drenched in sugar syrup and crowned with thick rabri and silver vark. Traditionally prepared during Teej and Raksha Bandhan, this is the crown jewel of Rajasthani cuisine.',
            weight: '80g – 120g',
            calories: '250 – 350 kcal',
            image: 'images/ghevar.png'
        },
        'kalakand': {
            name: 'Kalakand',
            desc: 'Soft, grainy milk cake with a distinctive crumbly texture that melts on the tongue. The legendary sweet of Alwar, Rajasthan. Made by slowly reducing fresh milk with sugar until it reaches a perfect, granular consistency.',
            weight: '30g – 40g',
            calories: '100 – 130 kcal',
            image: 'images/kalakand.png'
        },
        'rabri': {
            name: 'Rabri',
            desc: 'Rich, thick reduced milk dessert with delicate layers of cream (malai), flavored with saffron, cardamom, and topped with crushed nuts. Slow-simmered for hours until the milk reduces to a luscious, creamy consistency. Served chilled in an earthen kulhad.',
            weight: '100g – 120g',
            calories: '180 – 220 kcal',
            image: 'images/rabri.png'
        },
        'imarti': {
            name: 'Imarti',
            desc: 'Flower-shaped crispy sweet made from urad dal batter, deep-fried to a gorgeous deep-orange hue and dipped in sugar syrup. Often called the cousin of Jalebi, but with its own unique crunch and floral shape that makes it an art form.',
            weight: '30g – 40g',
            calories: '100 – 130 kcal',
            image: 'images/imarti.png'
        },
        'balushahi': {
            name: 'Balushahi',
            desc: 'Flaky, glazed deep-fried pastry with a soft, melt-in-mouth interior. Often called the desi doughnut. The secret lies in how the dough is prepared — kneaded with ghee and yogurt, then fried at a precise low temperature for a perfect flaky crumb.',
            weight: '35g – 45g',
            calories: '150 – 180 kcal',
            image: 'images/balushahi.png'
        },
        'coconut-ladoo': {
            name: 'Coconut Ladoo',
            desc: 'Sweet, chewy balls of freshly desiccated coconut bound with condensed milk and flavored with green cardamom. These snowball-like treats require no cooking — just pure, honest ingredients shaped by skilled hands into perfect spheres of bliss.',
            weight: '20g – 25g',
            calories: '80 – 100 kcal',
            image: 'images/coconut_ladoo.png'
        },
        'malpua': {
            name: 'Malpua',
            desc: 'Crispy-edged sweet pancakes made from a batter of flour, milk, and fennel seeds, deep-fried until golden and dipped in warm sugar syrup. Served with a generous topping of rabri. A beloved Varanasi and Bihar specialty, especially during Holi.',
            weight: '40g – 50g',
            calories: '130 – 160 kcal',
            image: 'images/malpua.png'
        },
        'kulfi': {
            name: 'Kesar Pista Kulfi',
            desc: 'Dense, creamy frozen dessert made from slowly reduced milk enriched with saffron strands and crushed pistachios. India\'s original ice cream — richer, denser, and dreamier than anything from the West. Set in traditional cone molds and served with falooda.',
            weight: '80g – 100g',
            calories: '160 – 200 kcal',
            image: 'images/kesar_pista_kulfi.png'
        }
    };

    // ── Quick View Modal ──
    const modalOverlay = document.getElementById('modal-overlay');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalWeight = document.getElementById('modal-weight');
    const modalCalories = document.getElementById('modal-calories');
    const modalClose = document.getElementById('modal-close');

    const openModal = (sweetKey) => {
        const sweet = sweetData[sweetKey];
        if (!sweet) return;

        modalImage.src = sweet.image;
        modalImage.alt = sweet.name;
        modalTitle.textContent = sweet.name;
        modalDesc.textContent = sweet.desc;
        modalWeight.textContent = sweet.weight;
        modalCalories.textContent = sweet.calories;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Quick view buttons
    document.querySelectorAll('.sweet-card-quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const sweetKey = btn.getAttribute('data-sweet');
            openModal(sweetKey);
        });
    });

    // Sweet card click
    document.querySelectorAll('.sweet-card').forEach(card => {
        card.addEventListener('click', () => {
            const sweetKey = card.getAttribute('data-sweet');
            openModal(sweetKey);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ── Testimonial Carousel ──
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    let currentTestimonial = 0;
    let testimonialTimer;

    const showTestimonial = (index) => {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        testimonialCards[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    };

    const nextTestimonial = () => {
        const next = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(next);
    };

    testimonialDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            showTestimonial(index);
            clearInterval(testimonialTimer);
            testimonialTimer = setInterval(nextTestimonial, 5000);
        });
    });

    // Auto-cycle testimonials
    testimonialTimer = setInterval(nextTestimonial, 5000);

    // ── Contact Form Handler ──
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            Sending...
        `;
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                Inquiry Sent!
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #4CAF50, #2E7D32)';
            submitBtn.style.opacity = '1';

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                contactForm.reset();
            }, 3000);
        }, 1500);
    });

    // ── Parallax on Hero Image ──
    const heroImage = document.getElementById('hero-image');

    if (window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            if (heroImage) {
                heroImage.style.transform = `translate(${x}px, ${y}px)`;
            }
        });
    }

    // ── Smooth Scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: 'smooth' });
            }
        });
    });

    // ── Add CSS for spin icon ──
    const style = document.createElement('style');
    style.textContent = `
        .spin-icon {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);

});
