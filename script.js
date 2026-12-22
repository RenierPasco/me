
/* =========================================
   RENIER PASCO PORTFOLIO
   JAVASCRIPT INTERACTIONS
========================================= */


/* SCROLL REVEAL ANIMATION */

document.body.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("active");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("active");
  });

}


/* NAVIGATION SCROLL EFFECT */

const navigation = document.querySelector("nav");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navigation.classList.add("scrolled");

  } else {

    navigation.classList.remove("scrolled");

  }

});


/* PROJECT CARD 3D EFFECT */

const projectCards = document.querySelectorAll(".project-card");

const isTouchDevice = window.matchMedia(
  "(hover: none)"
).matches;

if (!isTouchDevice) {

  projectCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (centerY - y) / 25;
      const rotateY = (x - centerX) / 25;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform = "";

    });

  });

}


/* NAVIGATION ACTIVE LINK */

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll(
  "#about, #skills, #projects, #education, #contact"
);

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          navLinks.forEach((link) => {

            link.classList.remove("active-link");

            if (
              link.getAttribute("href") ===
              "#" + entry.target.id
            ) {

              link.classList.add("active-link");

            }

          });

        }

      });

    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}
