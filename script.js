document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Header Animation
    gsap.from('.nest-header', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    });

    // Hero Content Animation
    const heroTl = gsap.timeline({ delay: 0.5 });

    heroTl.from('.hero-main-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
        .from('.hero-subtext', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.search-bar-glass', {
            scale: 0.95,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-side-card-glass', {
            x: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.8')
        .from('.tab-btn', {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6,
            ease: 'power3.out'
        }, '-=0.6');

    // Amenities Reveal
    gsap.fromTo('.section-header', {
        y: 24,
        opacity: 0
    }, {
        scrollTrigger: {
            trigger: '.amenities-section',
            start: 'top 92%',
            once: true
        },
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        immediateRender: false
    });

    gsap.fromTo('.amenity-item', {
        y: 40,
        opacity: 0
    }, {
        scrollTrigger: {
            trigger: '.amenities-section',
            start: 'top 92%',
            once: true
        },
        y: 0,
        opacity: 1,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        immediateRender: false
    });

    // Unique gallery story scroll animation
    gsap.from('.gallery-sticky-intro > *', {
        scrollTrigger: {
            trigger: '.signature-gallery-section',
            start: 'top 78%'
        },
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out'
    });

    const galleryCards = gsap.utils.toArray('.gallery-story-card');
    galleryCards.forEach((card, index) => {
        gsap.fromTo(card, {
            opacity: 0,
            y: 90,
            scale: 0.94,
            rotateX: 7
        }, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 52%',
                scrub: 0.8
            }
        });

        const image = card.querySelector('.gallery-card-image img');
        if (image) {
            gsap.fromTo(image, {
                scale: 1.18,
                yPercent: -8
            }, {
                scale: 1,
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }

        gsap.to(card, {
            y: -20 - (index * 2),
            ease: 'none',
            scrollTrigger: {
                trigger: '.gallery-scroll-shell',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    gsap.to('.gallery-progress-fill', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.gallery-scroll-shell',
            start: 'top 65%',
            end: 'bottom 35%',
            scrub: true
        }
    });

    // Luxury CTA reveal
    gsap.from('.luxury-cta-left > *', {
        scrollTrigger: {
            trigger: '.luxury-cta-section',
            start: 'top 82%'
        },
        y: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.luxury-stat-card', {
        scrollTrigger: {
            trigger: '.luxury-cta-section',
            start: 'top 78%'
        },
        x: 35,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out'
    });

    // Launch offer reveal
    gsap.from('.launch-offer-content > *', {
        scrollTrigger: {
            trigger: '.launch-offer-section',
            start: 'top 82%'
        },
        y: 32,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out'
    });

    gsap.from('.launch-offer-badge, .launch-offer-stat-item', {
        scrollTrigger: {
            trigger: '.launch-offer-section',
            start: 'top 76%'
        },
        y: 22,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out'
    });

    // Hover effect for side card explore button
    const exploreBtn = document.querySelector('.btn-glass-pill');
    if (exploreBtn) {
        exploreBtn.addEventListener('mouseenter', () => {
            gsap.to(exploreBtn, { backgroundColor: 'rgba(255,255,255,0.4)', duration: 0.3 });
        });
        exploreBtn.addEventListener('mouseleave', () => {
            gsap.to(exploreBtn, { backgroundColor: 'rgba(255,255,255,0.2)', duration: 0.3 });
        });
    }

    // Space & Style Reveal
    gsap.from('.space-style-header', {
        scrollTrigger: {
            trigger: '.space-style-section',
            start: 'top 85%'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.style-card', {
        scrollTrigger: {
            trigger: '.space-style-grid',
            start: 'top 80%'
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power4.out'
    });
});
