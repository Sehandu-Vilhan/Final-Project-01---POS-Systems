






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