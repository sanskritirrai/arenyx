const buttons = document.querySelectorAll(".add-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({ name, price });

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added to cart 🛒");
        window.location.href = "cart.html";
    });
});
