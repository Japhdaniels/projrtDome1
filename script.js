const total = document.querySelector(".total");
const listProduits = document.querySelector(".list-products");
/* let cartProduits = Array.from(listProduits.children); */

function addProduit(quantiteValeur, quantite, prix){

    
    let ajout = parseInt(quantiteValeur) + 1 ;
    quantite.innerText = ajout;

    let ajoutTotal = parseFloat(total.innerText) + parseFloat(prix) ;
    total.innerText = ajoutTotal +" $";
}

function delProduit(quantiteValeur, quantite, prix){
    if(quantiteValeur <= 0){
        quantite.innerText = 0 ;
    }else {   
    let retrait = parseInt(quantiteValeur) - 1 ;
    quantite.innerText = retrait;  
    
    let retraitTotal = parseFloat(total.innerText) - parseFloat(prix) ;
    total.innerText = retraitTotal +" $";
    }
}

function likeProduit(icone){
    if (icone.style.color != "red"){
        icone.style.color = "red";
    }else {
        icone.style.color = "black";
    }
}

function removeProduit(cardProduit, prix, quantiteValeur){
    let suppressionTotal = parseFloat(total.innerText) - (  parseFloat(prix) * parseFloat(quantiteValeur)  );
    total.innerText = suppressionTotal + " $";
    cardProduit.remove();
}

listProduits.addEventListener("click", function(event){
    const icone = event.target.closest("i");
    if(!icone) return;

    const cart = icone.closest(".card-body");
    const prix = cart.querySelector(".unit-price").innerText;
    const quantite = cart.querySelector(".quantity");
    const quantiteValeur = cart.querySelector(".quantity").innerText ;
    const cartProduit = cart.closest(".card");

    if (icone.classList.contains("fa-plus-circle")) {
        addProduit(quantiteValeur, quantite, prix);

    } else if (icone.classList.contains("fa-minus-circle")){
        delProduit(quantiteValeur, quantite, prix) ;

    } else if (icone.classList.contains("fa-heart")){
        likeProduit(icone);

    } else if (icone.classList.contains("fa-trash-alt")){
        removeProduit(cartProduit, prix, quantiteValeur);
    }
})
