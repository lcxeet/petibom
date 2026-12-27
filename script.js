
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Abrir e fechar o menu no celular
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const aberto = navLinks.classList.contains("active");

    menuToggle.textContent = aberto ? "✕" : "☰";
    menuToggle.setAttribute(
      "aria-label",
      aberto ? "Fechar menu" : "Abrir menu"
    );
  });

  // Fechar o menu depois de clicar em uma opção
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });
}

// Atualizar o ano automaticamente no console não é necessário.
// O rodapé mantém o ano da demonstração.

