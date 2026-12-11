document.addEventListener("DOMContentLoaded", () => {
  // Número do WhatsApp
  const WHATSAPP_NUMBER = "5573981134432";

  const mensagemPadrao =
    "Olá, Dra. Laíza! Gostaria de saber mais sobre seus procedimentos e agendar uma avaliação.";

  // Atualiza os links do WhatsApp
  const linkWhatsApp = (mensagem = mensagemPadrao) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

  document
    .querySelectorAll('a[href*="wa.me/"], .whatsapp-link, [data-whatsapp]')
    .forEach((link) => {
      const texto = link.dataset.mensagem || mensagemPadrao;

      link.href = linkWhatsApp(texto);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

  // Tela de carregamento
  const loader = document.getElementById("loader");

  const esconderLoader = () => {
    if (loader) loader.classList.add("hidden");
  };

  window.addEventListener("load", () => {
    setTimeout(esconderLoader, 450);
  });

  setTimeout(esconderLoader, 2500);

  // Menu para celular
  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navigation.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        menuToggle.classList.contains("active")
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Sombra no cabeçalho ao rolar a página
  const header = document.getElementById("header");

  const atualizarHeader = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 25);
    }
  };

  atualizarHeader();

  window.addEventListener("scroll", atualizarHeader, {
    passive: true,
  });

  // Animações de entrada dos elementos
  const elementosReveal = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    elementosReveal.forEach((elemento) => {
      observer.observe(elemento);
    });
  } else {
    elementosReveal.forEach((elemento) => {
      elemento.classList.add("visible");
    });
  }

  // Ampliação das fotos da galeria
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  const abrirLightbox = (imagem, titulo = "") => {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imagem;
    lightboxImage.alt = titulo;

    if (lightboxTitle) {
      lightboxTitle.textContent = titulo;
    }

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");
  };

  const fecharLightbox = () => {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

    if (lightboxImage) {
      lightboxImage.src = "";
    }
  };

  document.querySelectorAll(".result-card").forEach((card) => {
    card.addEventListener("click", () => {
      const imagem =
        card.dataset.image || card.querySelector("img")?.src;

      const titulo =
        card.dataset.title ||
        card.querySelector("strong")?.textContent ||
        card.querySelector("img")?.alt ||
        "";

      if (imagem) {
        abrirLightbox(imagem, titulo);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", fecharLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (evento) => {
      if (evento.target === lightbox) {
        fecharLightbox();
      }
    });
  }

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      fecharLightbox();
    }
  });

  // Ano automático no rodapé
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});