let total = 0;

function addToCart(product, price){

    let li = document.createElement("li");

    li.innerHTML = product + " - ₹" + price;

    document.getElementById("cart").appendChild(li);

    total = total + price;

    document.getElementById("total").innerHTML = "Total: ₹" + total;
}

function checkout(){

    if(total==0){

        alert("Cart is Empty");

    }else{

        alert("Order Placed Successfully!\nTotal Amount: ₹"+total);

        location.reload();

    }

}