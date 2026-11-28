//title change
const title = document.querySelector("#title");
const changeBtn = document.querySelector("#changeBtn");
let isHello = true;
changeBtn.addEventListener("click", function () {
    if (isHello === true) {
        title.style.color = "red";
        title.textContent = "Goodbye!";
        isHello = false;
    }
    else {
        title.textContent = "Hello!";
        title.style.color = "black";
        isHello = true;
    }
});

//count button

const countText = document.querySelector("#count");
const addBtn = document.querySelector("#addBtn");
let count = 0;

addBtn.addEventListener("click", function () {
    if (count < 10) {
        count = count + 1;
    }
    countText.textContent = count;
    if (count === 10) {
        countText.style.color = "red";
    }
});
const resetBtn = document.querySelector("#resetBtn");
resetBtn.addEventListener("click", function () {
    count = 0;
    countText.style.color = "black";
    countText.textContent = count;
});


//live input
const nameInput = document.querySelector("#nameInput");
const greeting = document.querySelector("#greeting");
nameInput.addEventListener("input", function () {
    greeting.textContent = `Hello, ${nameInput.value}!`;
});

//box
const box = document.querySelector("#box");
box.addEventListener("mouseover", function () {
    box.style.backgroundColor = "lightblue";
    box.textContent = "You are inside!";
});
box.addEventListener("mouseout", function () {
    box.style.backgroundColor = "white";
    box.textContent = "Move your mouse here";
});

//lists
const fruits = document.querySelectorAll("li");
const total = document.querySelector("#total");
for (const fruit of fruits) {
    console.log("Fruit:", fruit.textContent);
}
total.textContent = `Total fruits: ${fruits.length}`; 