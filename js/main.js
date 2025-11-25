// Código JS simples para interações: modal de imagens e validação de formulário
document.addEventListener("DOMContentLoaded", function () {
  // Galeria -> abrir imagem no modal
  const galleryItems = document.querySelectorAll(".gallery-item");
  const modalImg = document.getElementById("modalImg");

  galleryItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      const src = this.getAttribute("data-src") || this.src;
      modalImg.src = src;
    });
  });
});
