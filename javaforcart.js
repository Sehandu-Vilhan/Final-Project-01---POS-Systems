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










const CART_KEY = 'threadlineCart';

const itemsBox     = document.getElementById('cartItems');
const summaryCount = document.getElementById('summaryCount');
const summaryTotal = document.getElementById('summaryTotal');
const summaryBox   = document.getElementById('cartSummary');

function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (err) { return []; }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function money(cents) {
    return '$' + (cents / 100).toFixed(2);
}

/* stops weird characters in item names from breaking the page */
function esc(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function render() {
    const cart = getCart();

    /* empty cart */
    if (cart.length === 0) {
        itemsBox.innerHTML =
            '<div class="cart-empty">' +
            '<p>Your cart is empty.</p>' +
            '<a class="cart-btn cart-btn--checkout" href="index.html">Start shopping</a>' +
            '</div>';
        summaryBox.style.display = 'none';
        return;
    }

    summaryBox.style.display = 'block';

    let totalCents = 0;
    let totalItems = 0;
    let html = '';

    cart.forEach(function (item, index) {
        const priceCents = Math.round(item.price * 100);   /* cents avoid 0.1 + 0.2 problems */
        const lineCents  = priceCents * item.qty;
        totalCents += lineCents;
        totalItems += item.qty;

        html +=
            '<article class="cart-item">' +
                '<a class="cart-item__img" href="' + esc(item.link) + '" target="_blank" rel="noopener noreferrer">' +
                    '<img src="' + esc(item.img) + '" alt="' + esc(item.name) + '">' +
                '</a>' +
                '<div class="cart-item__info">' +
                    '<a class="cart-item__name" href="' + esc(item.link) + '" target="_blank" rel="noopener noreferrer">' + esc(item.name) + '</a>' +
                    '<p class="cart-item__price">' + money(priceCents) + ' each</p>' +
                    '<div class="cart-qty">' +
                        '<button type="button" data-action="minus" data-index="' + index + '" aria-label="Decrease quantity">&minus;</button>' +
                        '<span>' + item.qty + '</span>' +
                        '<button type="button" data-action="plus" data-index="' + index + '" aria-label="Increase quantity">+</button>' +
                    '</div>' +
                '</div>' +
                '<div class="cart-item__side">' +
                    '<p class="cart-item__line">' + money(lineCents) + '</p>' +
                    '<button type="button" class="cart-item__delete" data-action="delete" data-index="' + index + '">Delete</button>' +
                '</div>' +
            '</article>';
    });

    itemsBox.innerHTML = html;
    summaryCount.textContent = totalItems;
    summaryTotal.textContent = money(totalCents);
}

/* one listener handles every +, - and Delete button */
itemsBox.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;

    const cart  = getCart();
    const index = Number(btn.dataset.index);
    const action = btn.dataset.action;

    if (action === 'plus') {
        cart[index].qty++;
    } else if (action === 'minus') {
        cart[index].qty--;
        if (cart[index].qty <= 0) cart.splice(index, 1);   /* going below 1 removes it */
    } else if (action === 'delete') {
        cart.splice(index, 1);
    }

    saveCart(cart);
    render();
});

document.getElementById('clearBtn').addEventListener('click', function () {
    if (confirm('Remove everything from your cart?')) {
        saveCart([]);
        render();
    }
});

document.getElementById('checkoutBtn').addEventListener('click', function () {
    alert('Checkout is not built yet.');
});

render();