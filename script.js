const apiKey = '9349a80c81d44560bc904728250610';
const locationSelect = document.getElementById('location');

function fetchWeather(city) {
  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`;

  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      const tempC = data.current.temp_c;
      const description = data.current.condition.text;
      const iconUrlPart = data.current.condition.icon;
      const iconUrl = `https:${iconUrlPart.replace('64x64', '128x128')}`;

      
      document.getElementById('temp').textContent = `${tempC.toFixed(1)} °C`;
      const descEl = document.getElementById('desc');
      descEl.textContent = description;

      document.getElementById('icon').src = iconUrl;

      //replay fade-up animation for description
      descEl.classList.remove('fade-up');
      void descEl.offsetWidth;
      descEl.classList.add('fade-up');
    })
    .catch(error => console.error('Error fetching weather:', error));
}


fetchWeather(locationSelect.value);


locationSelect.addEventListener('change', () => {
  fetchWeather(locationSelect.value);
});
