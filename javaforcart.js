let cartCount = 0;
const cartBadge = document.getElementById('cartCount');

document.addEventListener('click', function (e) {
    const btn = e.target.closest('.card__add');
    if (!btn) return;

    e.preventDefault();    // stops the card link from opening
    e.stopPropagation();

    cartCount++;
    cartBadge.textContent = cartCount;
    cartBadge.style.display = 'flex';

    cartBadge.classList.remove('pop');
    void cartBadge.offsetWidth;          // restarts the animation
    cartBadge.classList.add('pop');
});






