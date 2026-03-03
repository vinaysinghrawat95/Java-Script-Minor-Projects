const img = document.querySelectorAll(".slider img");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const slider = document.querySelector(".slider");
const container = document.querySelector(".container");

let currentIndex = 0;

const moveSlider = () => {
    const slideWidth = img[0].clientWidth;
    slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}
 
leftBtn.addEventListener("click", () => {
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = img.length-1;
    }
    moveSlider();
    console.log(currentIndex);
});

rightBtn.addEventListener("click", () => {
    currentIndex++;
    if(currentIndex >= img.length){
        currentIndex = 0;
    }
    moveSlider();
    console.log(currentIndex);
});

const autoSlide = () => {
    currentIndex++;
    if(currentIndex >= img.length){
        currentIndex = 0;
    }
    moveSlider();
    console.log(currentIndex);
}

let interval = setInterval(autoSlide,2000);

container.addEventListener("mouseover", () => {
    clearInterval(interval);
});

container.addEventListener("mouseleave", () => {
    interval = setInterval(autoSlide, 2000);
});



