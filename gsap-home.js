document.addEventListener("DOMContentLoaded", function() {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // إنشاء التايم لاين
    let tl = gsap.timeline();

    // تطبيق الأنيميشن على عنوان h1
    tl.from("#home h1", {
        x: -100, 
        opacity: 0, 
        duration: 1.5, 
        delay: 0.5, 
        ease: "power3.out",
    });

    // تطبيق الأنيميشن على الفقرة p
    tl.from("#home p", {
        x: 100, 
        opacity: 0, 
        duration: 1.5, 
        ease: "power3.out", 
    }, "-=0.5");
 // مزامنة الأنيميشن مع الأنيميشن السابق
});



document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Create smooth scrolling for "#about-us h2"
    gsap.from("#about-us h2", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about-us",
            start: "-=200px",
            end: "+=500px", 
            toggleActions: "play none none reverse",
        }
    });

    // Create smooth scrolling for "#about-us .about-p1"
    gsap.from("#about-us .about-p1", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about-us",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });


        gsap.from("#about-us .about-p2", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about-us",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });



         gsap.from("#about-us .about-us-img", {
        x: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about-us",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });

    // Responsive adjustments (if needed)
});




document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Create smooth scrolling for "#about-us h2"
    gsap.from("#our-Business .our-Business-img", {
        x: -50,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#our-Business",
            start: "-=200px",
            end: "+=500px", 
            toggleActions: "play none none reverse",
        }
    });

    // Create smooth scrolling for "#about-us .about-p1"
    gsap.from("#our-Business .h2-1", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#our-Business",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });


        gsap.from("#our-Business .h2-2", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#our-Business",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });



 

    // Responsive adjustments (if needed)
});



document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Create a timeline
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#our-team",
            start: "-=200px",  // بداية التأثيرات
            end: "+=550px",    // نهاية التأثيرات
            toggleActions: "play none none reverse", // تفعيل التأثيرات عند التمرير
        }
    });

    // Add animations to the timeline
    tl.from("#our-team h2", {
        x: -50,
        opacity: 0,
        duration: 1
    })
    .from("#our-team .p-1", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from("#our-team .p-2", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })

    .from("#our-team h4", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });



       tl.from("#our-team .img-1", {
        x: -50,
        opacity: 0,
        duration: 1
    })
    .from("#our-team .img-2", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
    .from("#our-team .img-3", {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })

    .from("#our-team .img-4", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Optional: You can add more animations to the timeline if needed

    // Responsive adjustments (if needed)
});
document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // Create smooth scrolling for "#about-us h2"
    gsap.from("#Publications .Publications-card-1", {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: "#Publications",
            start: "-=200px",
            end: "+=500px", 
            toggleActions: "play none none reverse",
        }
    });

    // Create smooth scrolling for "#about-us .about-p1"
    gsap.from("#Publications .Publications-card-2", {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#Publications",
            start: "-=200px",
            end: "+=550px", 
            toggleActions: "play none none reverse",
        }
    });






 

    // Responsive adjustments (if needed)
});