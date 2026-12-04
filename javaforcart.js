console.log("4444");












let cart = JSON.parse(localStorage.getItem("threadlineCart")) || [];


// console.log("Cart loaded:", cart);






// save cart whenever it change    
function saveCart() {
    localStorage.setItem("threadlineCart", JSON.stringify(cart));

// f




}






// update navbar cart count

function updateCartCount() {
    const cartBadge = document.getElementById("cartCount");

    if (cartBadge) {
        cartBadge.textContent = cart.length;
        cartBadge.style.display = cart.length > 0 ? "flex" : "none";
    }
}







document.addEventListener("click", function (e) {

    const btn = e.target.closest(".card__add");

    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();



    const product = {
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        image: btn.closest(".card").querySelector(".card__img--main").src,
        selected: true
    };



    cart.push(product);

    saveCart();
    updateCartCount();
    
    console.log(updateCartCount);
    



    const cartBadge = document.getElementById("cartCount");


    if (cartBadge) {
        cartBadge.classList.remove("pop");
        void cartBadge.offsetWidth;
        cartBadge.classList.add("pop");
    }

});







// display product      cart page



function displayCart() {

    const cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach(function (product, index) {

        const card = document.createElement("div");
        card.className = "cart-item";

        const img = document.createElement("img");
        img.src = product.image;
        img.className = "cart-item__image";

        const info = document.createElement("div");
        info.className = "cart-item__info";

        const name = document.createElement("h3");
        name.className = "cart-item__name";
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "cart-item__price";
        price.textContent = "$" + product.price.toFixed(2);

        info.append(name, price);

        //        5555555555555555555555555              Checkboox               ********************** 


        const label = document.createElement("label");
        label.className = "checkbox";

        label.innerHTML = `
            <input type="checkbox" ${product.selected ? "checked" : ""}>
            <div class="checkmark">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g fill="none" stroke="currentColor"
                       stroke-linecap="round" stroke-linejoin="round">
                        <rect x="1.5" y="1.5" width="21" height="21"
                              rx="5" ry="5" stroke-width="3"></rect>
                        <polyline points="7 10 12 16 22 2"
                                  stroke-width="4"></polyline>
                    </g>
                </svg>
                <span>Include</span>
            </div>
        `;


        label.querySelector("input").addEventListener("change", function () {
            cart[index].selected = this.checked;
            saveCart();
            updateTotal();
        });
 


        // 5555555555555555555555555555555555555555555555555555555555555555555555






        // delete button



        const deleteBtn = document.createElement("button");
        deleteBtn.className = "cart-delete";
        deleteBtn.textContent = "×";
        deleteBtn.addEventListener("click", function () {
            cart.splice(index, 1);
            saveCart();
            displayCart();
            updateCartCount();
        });

        card.append(img, info, label, deleteBtn);

        cartItems.appendChild(card);

    });





    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    updateTotal();
}







// count select    products only





function updateTotal() {

    const totalElement = document.getElementById("cartTotal");

    if (!totalElement) return;

    let total = 0;

    cart.forEach(function (product) {
        if (product.selected) {
            total += product.price;
        }
    });

    totalElement.textContent = "$" + total.toFixed(2);
}






updateCartCount();
displayCart();











// delete all     cart    tttttttttttttttttttttttttttttttttttttt            


const clearBtn = document.querySelector(".button");

if (clearBtn) {
    clearBtn.addEventListener("click", function () {

        console.log("Clear Cart button clicked");

        cart = [];

        saveCart();
        displayCart();
        updateCartCount();

        console.log("All cart products deleted:", cart);

    });
}









function showPrinter() {

    document.getElementById("receiptPrinter").style.display = "block";

    updateReceipt();

}


function showPrinter() {

    let printer = document.getElementById("receiptPrinter");

    printer.style.display = "block";

    updateReceipt();

    console.log("Printer opened");
}








function updateReceipt() {

    let receiptItems = document.getElementById("receiptItems");

    let html = "";
    let total = 0;

    cart.forEach(function(product) {

        if (product.selected) {

            total += product.price;

            html += `
                <tr>
                    <td>${product.name}</td>
                    <td>1 x</td>
                    <td>$${product.price.toFixed(2)}</td>
                </tr>
            `;

        }

    });

    // total row at the end
    html += `
        <tr class="receipt-total">
            <td>Total</td>
            <td></td>
            <td>$${total.toFixed(2)}</td>
        </tr>
    `;

    receiptItems.innerHTML = html;

}


gg
getComputedStyletgtggt
getComputedStyletgtggtgtg