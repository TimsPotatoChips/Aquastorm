gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  gsap.from(".logo", { opacity: 0, y: 30 });
  gsap.from(".nav-links a", {opacity: 0, y: 30, stagger: 0.15, delay: 1});
  gsap.to(".book-btn", {opacity: 1, y: 0, delay: 1.5, ease: Power2.easeOut});
  gsap.from(".main-text", {opacity: 0, y: 30, delay: 1});
  gsap.from(".tagline", {opacity: 0, y: 30, delay: 1.5});
  gsap.to(".stat-card", {opacity: 1, y: 0, stagger: 0.2, delay: 2, ease: Power1.easeOut});
  gsap.from(".car-image", { opacity: 0, y: 100, duration: 1.5, delay: 3});

  // gsap.from(".nav-links a", { opacity: 0, y: 30, stagger: 0.15, delay: 1});
  // gsap.to(".book-btn", { visibility: 1, y: 0, delay: 2})
  // gsap.from(".main-text", { opacity: 0, y: 60 })
  // gsap.from(".tagline", { opacity: 0, y: 30 })
  // gsap.from(".stat-card", { opacity: 0, y: 40, stagger: 0.2 })
  

  // // --- CAR ZOOM ON SCROLL ---
  // gsap.to(".car-image", {
  //   scale: 2,
  //   transformOrigin: "center center",
  //   ease: "power2.out",
  //   scrollTrigger: {
  //     trigger: ".car-section",
  //     start: "top top",
  //     end: "bottom+=1000 top",
  //     scrub: 1.5,
  //     pin: true,
  //   },
  // });


  gsap.from(".about-title", {
    scrollTrigger: {
      trigger: ".about-title",
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 50,
    duration: 1
  });

  gsap.from(".about-text", {
    scrollTrigger: {
      trigger: ".about-text",
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1
  });

  gsap.from(".about-card", {
    scrollTrigger: {
      trigger: ".about-card",
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    duration: 1,
    stagger: 0.3,
    delay: 2
  });

  gsap.registerPlugin(ScrollTrigger);

  const aboutText = document.querySelector(".about-image-text");

  if (aboutText) {
    // Keep <br> tags by splitting the innerHTML instead of textContent
    const originalHTML = aboutText.innerHTML;
    aboutText.innerHTML = "";

    // Split by <br> tags while keeping them in place
    const parts = originalHTML.split(/(<br\s*\/?>)/i);

    parts.forEach((part) => {
      if (part.match(/<br\s*\/?>/i)) {
        // If it's a <br>, reinsert it
        aboutText.appendChild(document.createElement("br"));
      } else {
        // Otherwise, animate this text segment
        const segment = document.createElement("span");
        segment.style.display = "inline-block";

        // Split text into characters and wrap each in a span
        part.split("").forEach((char) => {
          const span = document.createElement("span");
          span.textContent = char;
          span.style.display = "inline-block";
          span.style.opacity = "0";
          span.style.transform = "translateY(20px)";
          segment.appendChild(span);
        });

        aboutText.appendChild(segment);
      }
    });

    // Animate all character spans on scroll
    gsap.to(".about-image-text span span", {
      scrollTrigger: {
        trigger: ".about-image-text",
        start: "top 80%",
        toggleActions: "play none none reverse",
        once: false, // set to true if you want it to animate only once
      },
      opacity: 1,
      y: 0,
      stagger: 0.03,
      ease: "power2.out",
      duration: 0.6,
    });
  }

  gsap.utils.toArray(".price").forEach((price, i) => {
    gsap.from(price, {
      opacity: 0,
      y: 100,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: price,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      delay: i * 0.15
    });
  });

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".contact h1", {
    scrollTrigger: {
      trigger: ".contact",
      start: "top 60%", // animation begins when section enters view
      toggleActions: "play none none reverse",
    },

    y: 60,
    opacity: 0,
    duration: 1,
    delay: 1
  });

  gsap.from(".contact a", {
    scrollTrigger: {
      trigger: ".contact",
      start: "top 55%",
      toggleActions: "play none none reverse",
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    delay: 2,
    stagger: 0.5, // each link animates in sequence
  });
});