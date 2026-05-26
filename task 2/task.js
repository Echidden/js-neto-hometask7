class Slider {
  constructor(sliderElement) {
    this.slider = sliderElement;
    this.slides = Array.from(this.slider.querySelectorAll('.slider__item'));
    this.currentIndex = this.getCurrentActiveIndex();
    this.totalSlides = this.slides.length;
        
    this.prevButton = this.slider.querySelector('.slider__arrow_prev');
    this.nextButton = this.slider.querySelector('.slider__arrow_next');
    this.dotsContainer = this.slider.querySelector('.slider__dots');
    this.dots = [];
        
    this.init();
  }
    
  getCurrentActiveIndex() {
    const activeSlide = this.slides.findIndex(slide => 
      slide.classList.contains('slider__item_active')
    );
    return activeSlide !== -1 ? activeSlide : 0;
  }
    
  setActiveSlide(index) {
    this.slides.forEach(slide => {
      slide.classList.remove('slider__item_active');
    });
        
    this.slides[index].classList.add('slider__item_active');
      if (this.dots.length > 0) {
        this.updateActiveDot(index);
      }
        
    this.currentIndex = index;
  }
    
  nextSlide() {
    let newIndex = this.currentIndex + 1;
    if (newIndex >= this.totalSlides) {
      newIndex = 0;
    }
      
    this.setActiveSlide(newIndex);
  }
    
  prevSlide() {
    let newIndex = this.currentIndex - 1;
    if (newIndex < 0) {
      newIndex = this.totalSlides - 1;
    }
        
    this.setActiveSlide(newIndex);
  }
    
  createDots() {
    if (!this.dotsContainer) return;
        
    this.dotsContainer.innerHTML = '';
    this.dots = [];    
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('slider__dot');
      if (i === this.currentIndex) {
        dot.classList.add('slider__dot_active');
      }

      dot.addEventListener('click', () => {
        this.setActiveSlide(i);
      });
            
      this.dotsContainer.appendChild(dot);
      this.dots.push(dot);
    }
  }
    
  updateActiveDot(index) {
    this.dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('slider__dot_active');
      } else {
        dot.classList.remove('slider__dot_active');
      }
    });
  }
    
  registerEventHandlers() {
    if (this.nextButton) {
      this.nextButton.addEventListener('click', () => {
        this.nextSlide();
      });
    }
        
    if (this.prevButton) {
      this.prevButton.addEventListener('click', () => {
        this.prevSlide();
      });
    }
  }
    
  init() {
    this.registerEventHandlers();
      if (this.dotsContainer) {
        this.createDots();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const sliderElement = document.querySelector('.slider');
  if (sliderElement) {
    new Slider(sliderElement);
  }
});