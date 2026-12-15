
// Welcome message
console.log("Welcome to Jeevanantham's Portfolio!");

// Button click effect
const button = document.querySelector(".btn");

button.addEventListener("click", function() {
    console.log("Welcome to my portfolio!");
});

// Current year
document.querySelector("footer p").textContent =
    "© " + new Date().getFullYear() +
    " Jeevanantham L | All Rights Reserved";
