const cards = document.querySelectorAll(".card");

let current = 0;

// Show first image
cards[current].style.display = "block";

// Hide all others
for(let i = 1; i < cards.length; i++){
    cards[i].style.display = "none";
}

function nextSlide(){
    cards[current].style.display = "none";

    current++;

    if(current >= cards.length){
        current = 0;
    }

    cards[current].style.display = "block";
}

// Auto slide every 3 seconds
setInterval(nextSlide, 3000);