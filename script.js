const socialSection = document.querySelector(".social-section");
const shareButton = document.querySelector(".share button");

if (socialSection && shareButton) {
  shareButton.addEventListener("click", () => {
    const isActive = socialSection.classList.toggle("active");

    shareButton.setAttribute(
      "aria-expanded",
      String(isActive)
    );
  });
}