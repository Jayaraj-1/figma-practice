//Images
const images = ["photo1.jpg", "photo2.jpg", "photo3.jpg", "photo4.jpg", "photo5.jpg"];
const captions = ["flower1", "flower2", "flower3", "flower4", "flower5"];
//image and slide
const slide = document.querySelector("#slide");
const caption = document.querySelector("#caption");
const counter = document.querySelector("#counter");
let current = 0;
function showSlide() {
    slide.src = images[current];
    slide.alt = captions[current];
    caption.textContent = captions[current];
    counter.textContent = `${current + 1} / ${images.length}`;
}
showSlide();

//nextBtn
const nextBtn = document.querySelector("#nextBtn");
nextBtn.addEventListener("click", function () {
    current = (current + 1) % images.length;
    //    current++;
    //    if(current===images.length){
    //        current = 0;
    //    }
    showSlide();
});

//prevBtn
const prevBtn = document.querySelector("#prevBtn");
prevBtn.addEventListener("click", function () {
    current = (current - 1 + images.length) % images.length;
    //    current--;
    //    if (current<0){
    //        current=images.length-1;
    //    }
    showSlide();
});

function nextSlide() {
    current = (current + 1) % images.length;
    showSlide();
}

const timer = setInterval(nextSlide, 3000);

nextBtn.addEventListener("click", function () {
    clearInterval(timer);
//    nextSlide();
});

prevBtn.addEventListener("click", function () {
    clearInterval(timer);
//    current = (current - 1 + images.length) % images.length;
    showSlide();
});
