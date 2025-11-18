document.addEventListener("DOMContentLoaded", () => {
  const thumbnails = document.querySelectorAll("#gallery img");
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImg");
  const caption = document.getElementById("caption");
  const closeBtn = document.querySelector(".close");

  // Debug: check if thumbnails are found
  console.log("Thumbnails found:", thumbnails.length);

  thumbnails.forEach(img => {
    img.addEventListener("click", () => {
      const largeSrc = img.dataset.large; 
      if (!largeSrc) {
        console.warn("No data-large attribute found for this image.");
        return;
      }

      modal.style.display = "block";
      modalImg.src = largeSrc;  // set modal image src
      modalImg.alt = img.alt;
      caption.textContent = img.title;
    });
  });

  closeBtn.onclick = () => {
    modal.style.display = "none";
  };

  window.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
  };
});
