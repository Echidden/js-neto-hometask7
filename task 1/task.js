async function loadCurrencies() {
  const loader = document.getElementById('loader');
  const itemsContainer = document.getElementById('items');
    
  try {
    loader.classList.add('loader_active');
    const response = await fetch('https://students.netoservices.ru/nestjs-backend/slow-get-courses');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
        
    const data = await response.json();
    const valutes = data.response.Valute;
    itemsContainer.innerHTML = '';
        
    for (const [key, currency] of Object.entries(valutes)) {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'item';
      const codeDiv = document.createElement('div');
      codeDiv.className = 'item__code';
      codeDiv.textContent = currency.CharCode;
      const valueDiv = document.createElement('div');
      valueDiv.className = 'item__value';
      valueDiv.textContent = currency.Value;
      const currencyDiv = document.createElement('div');
      currencyDiv.className = 'item__currency';
      currencyDiv.textContent = 'руб.';

      itemDiv.appendChild(codeDiv);
      itemDiv.appendChild(valueDiv);
      itemDiv.appendChild(currencyDiv);
      itemsContainer.appendChild(itemDiv);
    }
        
    loader.classList.remove('loader_active');  
  } 
    
  catch (error) {
    console.error('Ошибка при загрузке курсов валют:', error);
    loader.classList.remove('loader_active');
    itemsContainer.innerHTML = '<div class="error">Ошибка загрузки данных. Пожалуйста, обновите страницу.</div>';
  }
}

document.addEventListener('DOMContentLoaded', loadCurrencies);