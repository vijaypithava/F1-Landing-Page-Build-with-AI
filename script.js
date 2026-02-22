// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

// Integrate Lenis with GSAP ScrollTrigger
// lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.add('scrolled');
        navbar.classList.remove('scrolled');
    }
});

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');
let isLightMode = false;

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    isLightMode = document.body.classList.contains('light-mode');

    if (isLightMode) {
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    } else {
        moonIcon.style.display = 'block';
        sunIcon.style.display = 'none';
    }

    // Force canvas re-render with new theme frames
    if (typeof renderCanvas === 'function') {
        renderCanvas();
    }
});

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    const tl = gsap.timeline();

    // Loading Animation
    tl.to('.loader-text', {
        opacity: 1,
        y: -10,
        duration: 1,
        ease: "power3.out"
    })
        .to('.loader-text', {
            opacity: 0,
            y: -20,
            duration: 0.6,
            delay: 0.5,
            ease: "power2.in"
        })
        .to('.loader', {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut"
        }, "-=0.2")
        // Scale hero-bg
        .fromTo('.hero-bg',
            { scale: 1 },
            { scale: 1.05, duration: 2, ease: "power2.out" },
            "-=0.5"
        )
        .to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            yFrom: 30,
            duration: 0.8,
            ease: "power3.out"
        }, "-=1.5")
        .to('.hero-title', {
            opacity: 1,
            y: 0,
            yFrom: 50,
            duration: 1,
            ease: "power4.out"
        }, "-=1.3")
        .to('.hero-desc', {
            opacity: 1,
            y: 0,
            yFrom: 30,
            duration: 0.8,
            ease: "power3.out"
        }, "-=1.1")
        .to('.scroll-indicator', {
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        }, "-=0.5");

    // Parallax & Canvas Sequence
    const canvas = document.getElementById("hero-canvas");
    const context = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const frameCount = 120;

    // Define frame paths for both themes
    const getDarkFrame = index => `assets/hero-frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;
    const getLightFrame = index => `assets/hero-frames-light/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

    const darkImages = [];
    const lightImages = [];
    const seq = { frame: 0 };

    // Preload both sequences
    for (let i = 0; i < frameCount; i++) {
        const darkImg = new Image();
        darkImg.src = getDarkFrame(i);
        darkImages.push(darkImg);

        const lightImg = new Image();
        lightImg.src = getLightFrame(i);
        lightImages.push(lightImg);
    }

    // Expose render function globally so the theme toggle can trigger it
    function renderCanvas() {
        const activeImages = isLightMode ? lightImages : darkImages;

        if (!activeImages[seq.frame] || !activeImages[seq.frame].width) return;

        const img = activeImages[seq.frame];
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }

    darkImages[0].onload = renderCanvas;
    lightImages[0].onload = renderCanvas;
    window.renderCanvas = renderCanvas;

    gsap.to(seq, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.5
        },
        onUpdate: renderCanvas
    });

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        renderCanvas();
    });

    gsap.to('.hero-bg', {
        yPercent: 40,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Stats Animation
    const statCards = gsap.utils.toArray('.stat-card');

    ScrollTrigger.create({
        trigger: ".stats",
        start: "top 70%",
        onEnter: () => {
            gsap.to(statCards, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            });

            // Animate Numbers
            const numbers = document.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const target = parseInt(num.getAttribute('data-target'));
                gsap.to(num, {
                    innerHTML: target,
                    duration: 2.5,
                    snap: { innerHTML: 1 },
                    ease: "power3.out"
                });
            });
        },
        once: true
    });

    // Quote Animation
    gsap.fromTo('.quote-text',
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".quote-section",
                start: "top 60%"
            }
        }
    );
    gsap.fromTo('.quote-author',
        { opacity: 0 },
        {
            opacity: 1,
            duration: 1,
            delay: 0.5,
            scrollTrigger: {
                trigger: ".quote-section",
                start: "top 60%"
            }
        }
    );

    // Gallery Animation
    const galleryItems = gsap.utils.toArray('.gallery-item');
    galleryItems.forEach((item, i) => {
        gsap.to(item, {
            opacity: 1,
            scale: 1,
            duration: 1,
            delay: i * 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: item,
                start: "top 80%"
            }
        });
    });
});
