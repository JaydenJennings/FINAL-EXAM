
// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");

const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");


// UPDATE THE GAME DISPLAY
function updatePet() {
    // Check if the hunger between 0 and 100
    if (hunger > 100) {
        hunger = 100;
    }
    if (hunger < 0) {
        hunger = 0;
    }

    // Check if the happiness between 0 and 100
    if (happiness > 100) {
        happiness = 100;
    }
    if (happiness < 0) {
        happiness = 0;
    }

    // message when the pet needs food or love
    if (hunger === 0 && happiness === 0) {
        petFace.textContent = "૮(╥‸╥)ა";
        petMessage.textContent = "I'm starving and need some love!";
    } else if (hunger === 0) {
        petFace.textContent = "૮(╥‸╥)ა";
        petMessage.textContent = "I'm hungry!  feed me!";
    } else if (happiness === 0) {
        petFace.textContent = "૮(╥‸╥)ა";
        petMessage.textContent = "I'm sad! play or give me love!";
    }

    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {

    // Increase hunger by 10
    if (hunger < 100) {
        hunger += 10;
    }
    
    // Change the pet's face to:
    // (ᵔᴥᵔ) or any other appropriate emoji face
    petFace.textContent = "(ᵔᴥᵔ)";
    // Display a feeding message
    petMessage.textContent = "Thank you for feeding me!";
    // Update the game display
   
    updatePet();
}


// PLAY WITH YOUR PET
function playPet() {

    // Increase hunger by 5
   if (hunger < 100) {
        hunger += 5;
    }
    // Increase happiness by 10
    if (happiness < 100) {
        happiness += 10;
    }
    // Change the pet's face to:
    // (✧ω✧) or any other appropriate emoji face
     petFace.textContent = "(✧ω✧)";
    // Display a pet message
    petMessage.textContent = "Yay! Let's play!";
    // Update the game display
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {

    // Increase happiness by 10
    happiness += 10;

    // Change the pet's face to:
    // (♥ω♥) or any other appropriate emoji face
    petFace.textContent = "(♥ω♥)";

    // Display a pet message
    petMessage.textContent = "Thanks for the love!";
    // Update the game display
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS
document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// DECREASE FOOD and LOVE OVER TIME
setInterval(function () {

    // Decreases hunger every second
    hunger -= 1;
    // Decrease happiness based on hunger
    if (hunger < 30) {
        happiness -= 2;
    }
    // Update the display
    updatePet();

}, 1000);

// START THE GAME
updatePet();
