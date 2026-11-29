//lightBtn
const lightBtn = document.querySelector("#lightBtn");
const note = document.querySelector("#note");
lightBtn.addEventListener("click", function () {
    note.classList.toggle("highlight");
});

//themeBtn
const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light mode";
    } else {
        themeBtn.textContent = "Dark mode";
    }
});

//faqBtn1
const faqBtn1 = document.querySelector("#faqBtn1");
const answer1 = document.querySelector("#answer1");
faqBtn1.addEventListener("click", function () {
    answer1.classList.toggle("hidden");
});

//faqBtn2
const faqBtn2 = document.querySelector("#faqBtn2");
const answer2 = document.querySelector("#answer2");
faqBtn2.addEventListener("click", function () {
    answer2.classList.toggle("hidden");
});

const menuBtn = document.querySelector("#menuBtn");
const menu = document.querySelector("#menu");
menuBtn.addEventListener("click", function () {
    menu.classList.toggle("open");
    if (menu.classList.contains("open")) {
        menuBtn.textContent = "X";
    } else {
        menuBtn.textContent = "\u2630";
    }
});

//menu links
const menulinks = document.querySelectorAll("#menu a");
for (const link of menulinks) {
    link.addEventListener("click", function () {
        menu.classList.remove("open");
        menuBtn.textContent = "\u2630";
    });
}
