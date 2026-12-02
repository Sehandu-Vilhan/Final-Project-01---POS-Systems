// const rangeInput = document.querySelectorAll(".range-input input"),
//     priceInput = document.querySelectorAll(".price-input input"),
//     range = document.querySelector(".slider .progress");
// let priceGap = 1000;

// priceInput.forEach((input) => {
//     input.addEventListener("input", (e) => {
//         let minPrice = parseInt(priceInput[0].value),
//             maxPrice = parseInt(priceInput[1].value);

//         if (maxPrice - minPrice >= priceGap && maxPrice <= rangeInput[1].max) {
//             if (e.target.className === "input-min") {
//                 rangeInput[0].value = minPrice;
//                 range.style.left = (minPrice / rangeInput[0].max) * 100 + "%";
//             } else {
//                 rangeInput[1].value = maxPrice;
//                 range.style.right = 100 - (maxPrice / rangeInput[1].max) * 100 + "%";
//             }
//         }
//     });
// });

// rangeInput.forEach((input) => {
//     input.addEventListener("input", (e) => {
//         let minVal = parseInt(rangeInput[0].value),
//             maxVal = parseInt(rangeInput[1].value);

//         if (maxVal - minVal < priceGap) {
//             if (e.target.className === "range-min") {
//                 rangeInput[0].value = maxVal - priceGap;
//             } else {
//                 rangeInput[1].value = minVal + priceGap;
//             }
//         } else {
//             priceInput[0].value = minVal;
//             priceInput[1].value = maxVal;
//             range.style.left = (minVal / rangeInput[0].max) * 100 + "%";
//             range.style.right = 100 - (maxVal / rangeInput[1].max) * 100 + "%";
//         }
//     });
// });













const rangeInput = document.querySelectorAll(".price-range-input input");
const priceInput = document.querySelectorAll(".price-field input");
const range = document.querySelector(".price-progress");

let priceGap = 1;

priceInput.forEach((input) => {

    input.addEventListener("input", (e) => {

        let minPrice = parseInt(priceInput[0].value);
        let maxPrice = parseInt(priceInput[1].value);

        if (maxPrice - minPrice >= priceGap && maxPrice <= 100) {

            if (e.target.classList.contains("input-min")) {

                rangeInput[0].value = minPrice;
                range.style.left = (minPrice / 100) * 100 + "%";

            } else {

                rangeInput[1].value = maxPrice;
                range.style.right = 100 - (maxPrice / 100) * 100 + "%";

            }

        }

    });

});

rangeInput.forEach((input) => {

    input.addEventListener("input", (e) => {

        let minVal = parseInt(rangeInput[0].value);
        let maxVal = parseInt(rangeInput[1].value);

        if (maxVal - minVal < priceGap) {

            if (e.target.classList.contains("range-min")) {
                rangeInput[0].value = maxVal - priceGap;
            } else {
                rangeInput[1].value = minVal + priceGap;
            }

        } else {

            priceInput[0].value = minVal;
            priceInput[1].value = maxVal;

            range.style.left = (minVal / 100) * 100 + "%";
            range.style.right = 100 - (maxVal / 100) * 100 + "%";

        }

    });

});








    let selectedCategories = [];

    function filterProducts() {
        console.log("444444444444888");


        selectedCategories = [];

        let categoryCheckboxes = document.querySelectorAll(".category-checkbox");

        for (let checkbox of categoryCheckboxes) {

            if (checkbox.checked) {
                selectedCategories.push(checkbox.value);
            }

        }

        let products = document.querySelectorAll(".card");

        for (let product of products) {

            let productCategory = product.querySelector(".card__add").dataset.category;

            if (selectedCategories.length === 0 || selectedCategories.includes(productCategory)) {

               product.style.display = "";  

            } else {

                product.style.display = "none";

            }


        }

    }