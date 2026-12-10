// Keep the Grayscale navigation readable over light sections after scrolling.
const homeNavigation = document.getElementById('mainNav');
function updateHomeNavigation() {
    homeNavigation.classList.toggle('navbar-shrink', window.scrollY > 0);
}
window.addEventListener('scroll', updateHomeNavigation, { passive: true });
updateHomeNavigation();
