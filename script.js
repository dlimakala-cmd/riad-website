// Smooth Scroll (Lenis)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.slide').forEach((slide, i, all) => {
    const bg = slide.querySelector('.slide-bg');
    const content = slide.querySelector('.content');

    gsap.fromTo(bg,
        { y: 0, scale: 1.05 },
        {
            y: i === all.length - 1 ? 0 : 60,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: {
                trigger: slide,
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        }
    );

    gsap.fromTo(content,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            scrollTrigger: {
                trigger: slide,
                start: 'top 65%',
                end: 'top 25%',
                scrub: 1
            }
        }
    );
});
