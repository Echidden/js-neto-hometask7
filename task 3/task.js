class Tooltip {
  constructor() {
    this.tooltip = null;
    this.activeElement = null;
    this.init();
  }
    
  createTooltip() {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);
    return tooltip;
  }
    
  positionTooltip(element, tooltip) {
    const elementRect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    let left = elementRect.left;
    let top = elementRect.bottom + 5;

    left = Math.max(5, Math.min(left, window.innerWidth - tooltipRect.width - 5));
    top = Math.max(5, Math.min(top, window.innerHeight - tooltipRect.height - 5));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }
    
  showTooltip(element, text) {
    this.hideTooltip();
    if (!this.tooltip) {
      this.tooltip = this.createTooltip();
    }
        
    this.tooltip.textContent = text;
    this.positionTooltip(element, this.tooltip);
    this.tooltip.classList.add('tooltip_active');
    this.activeElement = element;
  }
    
  hideTooltip() {
    if (this.tooltip && this.tooltip.classList.contains('tooltip_active')) {
      this.tooltip.classList.remove('tooltip_active');
      this.activeElement = null;
    }
  }
    
  handleTooltipClick(event) {
    event.preventDefault();
    const element = event.target;
    const title = element.getAttribute('title');
    if (!title) return;

    if (this.activeElement === element) {
      this.hideTooltip();
    } else {
      this.showTooltip(element, title);
    }
  }
    
  init() {
    const tooltipElements = document.querySelectorAll('.has-tooltip');
    tooltipElements.forEach(element => {
      element.addEventListener('click', (event) => this.handleTooltipClick(event));
    });
        
    document.addEventListener('click', (event) => {
      if (!event.target.classList?.contains('has-tooltip') && 
          !event.target.classList?.contains('tooltip')) {
            this.hideTooltip();
      }
    });
        
    window.addEventListener('scroll', () => {
      this.hideTooltip();
    });
        
    window.addEventListener('resize', () => {
      this.hideTooltip();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new Tooltip();
});