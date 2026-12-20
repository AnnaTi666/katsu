
document.querySelectorAll(".galeria-item img").forEach(img => {
    img.addEventListener("click", () => {
        document.getElementById("imagemAmpliada").src = img.src;
        document.getElementById("galeriaZoom").style.display = "flex";
    });
});

function fecharGaleria() {
    document.getElementById("galeriaZoom").style.display = "none";
}
