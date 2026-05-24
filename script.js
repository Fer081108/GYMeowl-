document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".hamburger");
  const navWrap = document.querySelector(".nav-links-wrap");
  const navOverlay = document.querySelector(".nav-overlay");

  if (burger && navWrap && navOverlay) {
    const toggleMenu = () => {
      const open = navWrap.classList.toggle("open");
      navOverlay.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    };
    burger.addEventListener("click", toggleMenu);
    navOverlay.addEventListener("click", toggleMenu);
    navWrap.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navWrap.classList.remove("open");
        navOverlay.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }

  if (window.Swiper && document.querySelector(".hero-swiper")) {
    new Swiper(".hero-swiper", {
      loop: true,
      autoplay: { delay: 3500, disableOnInteraction: false },
      speed: 900,
      pagination: { el: ".swiper-pagination", clickable: true }
    });
  }

  const gymSearch = document.getElementById("gym-search");
  const gymCards = [...document.querySelectorAll(".gym-card")];
  if (gymSearch && gymCards.length) {
    gymSearch.addEventListener("input", () => {
      const q = gymSearch.value.trim().toLowerCase();
      gymCards.forEach((card) => {
        const text = `${card.dataset.name} ${card.dataset.city}`.toLowerCase();
        card.classList.toggle("hidden", !text.includes(q));
      });
    });
  }

  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const productCards = [...document.querySelectorAll(".product-card")];
  if (filterButtons.length && productCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const value = btn.dataset.filter;
        productCards.forEach((card) => {
          const visible = value === "all" || card.dataset.category === value;
          card.classList.toggle("hidden", !visible);
        });
      });
    });
  }

  const contactForm = document.getElementById("contact-form");
  const contactMsg = document.getElementById("contact-msg");
  if (contactForm && contactMsg) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid || message.length < 10) {
        contactMsg.textContent = "Verifica nombre, email valido y mensaje minimo de 10 caracteres.";
        contactMsg.style.color = "#ff8080";
        return;
      }
      contactMsg.textContent = "Mensaje enviado correctamente. Te contactaremos pronto.";
      contactMsg.style.color = "#9dff9d";
      contactForm.reset();
    });
  }

  const inscriptionForm = document.getElementById("inscription-form");
  if (inscriptionForm) {
    const steps = [...inscriptionForm.querySelectorAll(".step")];
    const dots = [...inscriptionForm.querySelectorAll(".step-dot")];
    const prev = document.getElementById("prev-step");
    const next = document.getElementById("next-step");
    const submit = document.getElementById("submit-step");
    const summaryBox = document.getElementById("summary-box");
    const msg = document.getElementById("inscription-msg");
    let current = 0;

    const validateStep = (idx) => {
      const required = [...steps[idx].querySelectorAll("[required]")];
      for (const input of required) {
        if (!input.checkValidity()) {
          input.reportValidity();
          return false;
        }
      }
      return true;
    };

    const updateSummary = () => {
      const data = new FormData(inscriptionForm);
      summaryBox.innerHTML = `
        <p><strong>Gimnasio:</strong> ${data.get("gym") || "-"}</p>
        <p><strong>Nombre:</strong> ${data.get("name") || "-"}</p>
        <p><strong>Email:</strong> ${data.get("email") || "-"}</p>
        <p><strong>Telefono:</strong> ${data.get("phone") || "-"}</p>
        <p><strong>Plan:</strong> ${data.get("plan") || "-"}</p>
        <p><strong>Tarjeta:</strong> **** **** **** ${(data.get("card") || "").toString().slice(-4)}</p>
      `;
    };

    const renderStep = () => {
      steps.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i <= current));
      prev.style.display = current === 0 ? "none" : "inline-block";
      next.style.display = current === steps.length - 1 ? "none" : "inline-block";
      submit.style.display = current === steps.length - 1 ? "inline-block" : "none";
      if (current === steps.length - 1) updateSummary();
    };

    prev.addEventListener("click", () => {
      current = Math.max(0, current - 1);
      renderStep();
    });
    next.addEventListener("click", () => {
      if (!validateStep(current)) return;
      current = Math.min(steps.length - 1, current + 1);
      renderStep();
    });
    inscriptionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateStep(current)) return;
      msg.textContent = "Inscripcion completada con exito. Bienvenido a GYMeowl+.";
      msg.style.color = "#9dff9d";
      inscriptionForm.reset();
      current = 0;
      renderStep();
    });
    renderStep();
  }
});