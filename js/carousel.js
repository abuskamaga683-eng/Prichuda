const items = document.querySelectorAll('.gallery__item');
const btnNext = document.querySelector('.gallery__arrow--right');
const btnPrev = document.querySelector('.gallery__arrow--left');

let current = 1;

function updateGallery() {
    items.forEach((item, index) => {
        const offset = index - current;

        if (offset === 0) {
            item.style.transform = `translateX(0) scale(1) rotateY(0deg)`;
            item.style.zIndex = 3;
            item.style.opacity = 1;
        } 
        else if (offset === -1) {
            item.style.transform = `translateX(-350px) scale(0.8) rotateY(25deg)`;
            item.style.zIndex = 2;
            item.style.opacity = 0.7;
        } 
        else if (offset === 1) {
            item.style.transform = `translateX(350px) scale(0.8) rotateY(-25deg)`;
            item.style.zIndex = 2;
            item.style.opacity = 0.7;
        } 
        else {
            item.style.opacity = 0;
        }
    });
}

btnNext.addEventListener('click', () => {
    current = (current + 1) % items.length;
    updateGallery();
});

btnPrev.addEventListener('click', () => {
    current = (current - 1 + items.length) % items.length;
    updateGallery();
});

updateGallery();