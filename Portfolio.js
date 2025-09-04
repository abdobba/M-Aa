document.addEventListener("DOMContentLoaded", function() {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // إنشاء التايم لاين
    let tl = gsap.timeline();

    // تطبيق الأنيميشن على عنوان h1
    tl.from(".Portfolio-hero h1", {
        x: -100, 
        opacity: 0, 
        duration: 1.5, 
        delay: 0.5, 
        ease: "power3.out",
    });
});