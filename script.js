
let cart = [];
let number = 0;

let photos = [
    "1000013439.png",
    "1000013440.png",
    "1000013441.png"
];

function next() {
    number++;

    if (number == photos.length) {
        number = 0;
    }

    document.getElementById("slide").src = photos[number];
}

function previous() {
    number--;

    if (number < 0) {
        number = photos.length - 1;
    }

    document.getElementById("slide").src = photos[number];
}

function buy(name, price) {
    cart.push({name: name, price: price});
    updateCart();
    alert("Товар додано в кошик!");
}

function showCart() {
    document.getElementById("cart-modal").style.display = "block";
    updateCart();
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function clearCart() {
    cart = [];
    updateCart();
}

function updateCart() {
    let items = document.getElementById("cart-items");
    let total = 0;

    items.innerHTML = "";

    for (let product of cart) {
        items.innerHTML += `<p>${product.name} — ${product.price} грн</p>`;
        total += product.price;
    }

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = cart.length;

    if (cart.length === 0) {
        items.innerHTML = "<p>Кошик поки порожній</p>";
    }
}

function orderCart() {
    if (cart.length === 0) {
        alert("Кошик порожній!");
    } else {
        alert("Дякуємо за замовлення!");
        clearCart();
        closeCart();
    }
}

// ВИБІР БРЕНДІВ БЕЗ ЗМІН HTML

document.querySelectorAll(".brands div").forEach(function(button) {
    button.style.cursor = "pointer";

    button.addEventListener("click", function() {
        let brand = this.innerText.trim();
        let products = document.querySelectorAll(".product");

        products.forEach(function(product) {
            let name = product.innerText.toLowerCase();

            if (name.includes(brand.toLowerCase())) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });

        let title = document.getElementById("brands");
        title.innerText = "Товари бренду " + brand;

        document.querySelector(".products").scrollIntoView({
            behavior: "smooth"
        });
    });
});

function orderCart() {
    if (cart.length === 0) {
        alert("Ваш кошик порожній!");
    } else {
        alert("Дякуємо за замовлення!");
        clearCart();
        closeCart();
    }
}
