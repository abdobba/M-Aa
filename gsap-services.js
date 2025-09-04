document.addEventListener("DOMContentLoaded", function() {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

  const h1 = document.querySelector("#title");
  if (h1) {
    // نجيب النصوص فقط (من غير الـ span tags) ونقسمها
    const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT, null, false);

    let textNodes = [];
    while(walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(node => {
      const words = node.textContent.split(/\s+/).filter(w => w.length > 0);
      const fragment = document.createDocumentFragment();

      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.className = "word inline-block opacity-0";
        span.textContent = word;
        fragment.appendChild(span);
        if (i !== words.length - 1) fragment.appendChild(document.createTextNode(" "));
      });

      node.parentNode.replaceChild(fragment, node);
    });
  }

  // Timeline
  let tl = gsap.timeline();

  tl.to("#title .word", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.5
  });

  tl.from("#home button", {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=0.5");
});




document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    gsap.fromTo("#Services p",
  { y: 50, opacity: 0 }, // الحالة الأولية
  {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.3,
    scrollTrigger: {
      trigger: "#Services",
      start: "top 80%",
      end: "top 20%",
      toggleActions: "restart none restart none",
    }
  }
);


});





document.addEventListener("DOMContentLoaded", function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // حركة مستمرة للصورة لأعلى وأسفل
    gsap.to("#Services .up-down", {
        y: -40, // المسافة للحركة (يمكنك تغييرها)
        duration: 1.5, // مدة الحركة بالثواني
        ease: "power2.inOut", // نوع الانتقال
        repeat: -1, // تكرار لا نهائي
        yoyo: true // العودة للموضع الأصلي
    });
});