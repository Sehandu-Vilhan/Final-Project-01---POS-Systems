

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








let cart = [];

let addButtons = document.querySelectorAll(".card__add");

addButtons.forEach(button => {

    button.addEventListener("click", function() {

        let product = {
            name: button.dataset.name,
            price: Number(button.dataset.price),
            image: button.closest(".card").querySelector(".card__img--main").src
        };

        cart.push(product);

        console.log(cart);

    });

});
