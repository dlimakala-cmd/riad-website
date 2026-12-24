gsap.registerPlugin(ScrollTrigger);

const container = document.querySelector('.scroller-container');

// نهيئ الشرائح: الأولى ظاهرة، والتانية والتالتة مصغّرين ومخفيين باش يبانوا "من الداخل"

gsap.set('#slide1 .slide-bg', { scale: 1, opacity: 1 });
gsap.set('#slide1 .content', { opacity: 1, y: 0 });

gsap.set(['#slide2', '#slide3'], { pointerEvents: 'none' });
gsap.set(['#slide2 .slide-bg', '#slide3 .slide-bg'], { scale: 0.88, opacity: 0 });
gsap.set(['#slide2 .content', '#slide3 .content'], { opacity: 0, y: 25 });

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1
    }
});

// 1. الدخول داخل الفناء (Slide 1) ثم الدخول لعمق المدخل (Slide 2)
tl.to('#slide1 .slide-bg', { scale: 1.35, ease: 'none', duration: 1 }, 0)
  .to('#slide1 .slide-bg', { scale: 2.3, opacity: 0, ease: 'power2.in', duration: 0.7 }, 1)
  .to('#slide1 .content', { opacity: 0, y: -25, duration: 0.4 }, 0.9)

  .fromTo('#slide2 .slide-bg',
      { scale: 0.86, opacity: 0 },
      { scale: 1.15, opacity: 1, ease: 'power2.out', duration: 0.9 },
      1.05  // كيبدا التلاشي متداخل مع نهاية الصورة الأولى
  )
  .to('#slide2 .content', { opacity: 1, y: 0, duration: 0.6 }, 1.25)

// 2. الدخول داخل المدخل (Slide 2) ثم الوصول للصالون (Slide 3)
  .to('#slide2 .slide-bg', { scale: 1.4, ease: 'none', duration: 1 }, 2.0)
  .to('#slide2 .slide-bg', { scale: 2.3, opacity: 0, ease: 'power2.in', duration: 0.7 }, 3.0)
  .to('#slide2 .content', { opacity: 0, y: -25, duration: 0.4 }, 2.9)

  .fromTo('#slide3 .slide-bg',
      { scale: 0.86, opacity: 0 },
      { scale: 1.18, opacity: 1, ease: 'power2.out', duration: 0.9 },
      3.05
  )
  .to('#slide3 .content', { opacity: 1, y: 0, duration: 0.6 }, 3.25);
