let cart = [];
let total = 0;

function addToCart(name, price){

cart.push({name, price});

displayCart();

}

function displayCart(){

let cartList = document.getElementById("cart-items");

cartList.innerHTML = "";

total = 0;

cart.forEach(function(item){

let li = document.createElement("li");

li.innerText = item.name + " - ₹" + item.price;

cartList.appendChild(li);

total += item.price;

});

document.getElementById("total").innerText = total;

}

function showOrderForm(){

document.getElementById("order-form").style.display = "block";

}

function placeOrder(){

let name = document.getElementById("name").value;

let address = document.getElementById("address").value;

let phone = document.getElementById("phone").value;

let phonePattern = /^[6-9][0-9]{9}$/;   // Indian phone validation

if(name=="" || address=="" || phone==""){

alert("Please fill all details");

return;

}

if(!phonePattern.test(phone)){

alert("Please enter a valid 10-digit phone number");

return;

}

alert("Order placed successfully!\nThank you " + name);

cart = [];
displayCart();

document.getElementById("order-form").style.display = "none";

}