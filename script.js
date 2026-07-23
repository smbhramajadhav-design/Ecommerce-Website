let count = 0;

let buttons = document.querySelectorAll(".product-card button");

buttons.forEach(function(button){
    button.addEventListener("click",function(){
        count++;
        document.getElementById("count").innerText = count;
        alert("Product Added to Cart!");
    });
});

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".product-card");

    cards.forEach(function(card){

        let productName = card.querySelector("h3").innerText.toLowerCase();

        if(productName.includes(filter)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

});