// Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 1.3,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// GSAP ScrollTrigger — Cinematic Scroll-Driven Zoom
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.slide').forEach((slide) => {
    const bg = slide.querySelector('.slide-bg');
    const content = slide.querySelector('.content');

    // تثبيت الشريحة (pin) وزووم تدريجي سينمائي على الصورة مع السكرول
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: slide,
            start: 'top top',
            end: '+=100%',
            scrub: true,
            pin: true,
            anticipatePin: 1
        }
    });

    tl.fromTo(bg,
        { scale: 1 },
        { scale: 1.28, ease: 'none' },
        0
    );

    tl.fromTo(content,
        { opacity: 0.15, y: 35 },
        { opacity: 1, y: 0, ease: 'power1.out' },
        0
    );
});
