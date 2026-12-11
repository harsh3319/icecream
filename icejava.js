
let cart = [];
let total = 0;

function addCart(name, price) {
    cart.push({name, price});
    total = total + price;

    document.getElementById("count").innerText = cart.length;

    alert(name + " added to cart!");
}

function showCart() {
    let message = "Your Shopping Cart:\n";

    cart.forEach(function(item) {
        message += item.name + " - ₹" + item.price + "\n";
    });

    message += "\nTotal Amount: ₹" + total;

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert(message);
    }
}
