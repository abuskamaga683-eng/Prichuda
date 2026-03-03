const slider = document.querySelector('.reviews__slider');
const slides = Array.from(document.querySelectorAll('.review'));
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let index = Math.floor(slides.length/2);

function updateSlider() {
  const slideWidth = slides[0].offsetWidth + 20;
  const containerWidth = slider.parentElement.offsetWidth;
  const offset = index * slideWidth - (containerWidth - slideWidth) / 2;
  slider.style.transform = `translateX(${-offset}px)`;

  slides.forEach((slide, i) => {
    if(i === index){
      slide.style.transform = 'scale(1)';
      slide.style.opacity = '1';
    } else {
      slide.style.transform = 'scale(0.8)';
      slide.style.opacity = '0.5';
    }
  });
}

prev.addEventListener('click', () => { if(index > 0) index--; updateSlider(); });
next.addEventListener('click', () => { if(index < slides.length - 1) index++; updateSlider(); });

updateSlider();