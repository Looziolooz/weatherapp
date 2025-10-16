class WeatherApp {
  constructor() {
    this.apiKey = '3575626ed7c8ddf8baca764025081251';
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
    this.currentCity = 'Stockholm';
    
    this.initializeApp();
  }

  initializeApp() {
    this.setupEventListeners();
    this.loadWeatherData(this.currentCity);
  }

  setupEventListeners() {
    // Search button click
    document.querySelector('.search button').addEventListener('click', () => {
      this.handleSearch();
    });

    // Enter key in search input
    document.querySelector('.search input').addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        this.handleSearch();
      }
    });
  }

  handleSearch() {
    const input = document.querySelector('.search input').value.trim();
    if (input) {
      this.loadWeatherData(input);
    }
  }

  async loadWeatherData(city) {
    this.showLoading();
    this.hideError();

    try {
      const [currentWeather, forecast] = await Promise.all([
        this.fetchCurrentWeather(city),
        this.fetchWeatherForecast(city)
      ]);
      
      this.updateCurrentWeather(currentWeather);
      this.updateForecast(forecast);
      this.updateBackground(currentWeather.main.temp);
      this.hideLoading();
      
    } catch (error) {
      console.error('Error loading weather data:', error);
      this.showError();
      this.hideLoading();
    }
  }

  async fetchCurrentWeather(city) {
    const url = `${this.baseUrl}/weather?q=${city}&units=metric&APPID=${this.apiKey}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('City not found');
    }
    
    return await response.json();
  }

  async fetchWeatherForecast(city) {
    const url = `${this.baseUrl}/forecast?q=${city}&units=metric&APPID=${this.apiKey}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Forecast not available');
    }
    
    return await response.json();
  }

  updateCurrentWeather(data) {
    // Basic weather info
    document.querySelector('.temp').textContent = `${Math.round(data.main.temp)}°`;
    document.querySelector('.city').textContent = data.name;
    
    // Weather description with dynamic messages
    const description = this.getWeatherDescription(data.weather[0].id, data.name);
    document.querySelector('.description').textContent = description;
    
    // Weather icon
    const iconCode = data.weather[0].icon;
    const iconUrl = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.querySelector('.weather-icon').src = iconUrl;
    document.querySelector('.weather-icon').style.display = 'block';

    // Sunrise and sunset
    const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    document.getElementById('sunrise').textContent = sunriseTime;
    document.getElementById('sunset').textContent = sunsetTime;

    // Additional weather info
    document.querySelector('.feels-like').textContent = `${Math.round(data.main.feels_like)}°`;
    document.querySelector('.humidity').textContent = `${data.main.humidity}%`;
    document.querySelector('.wind-speed').textContent = `${data.wind.speed} m/s`;
  }

  getWeatherDescription(weatherCode, cityName) {
    const descriptions = {
      200: `Don't forget your umbrella! Thunderstorms expected in ${cityName}.`,
      300: `Light drizzle in ${cityName}. Perfect weather for a cozy day.`,
      500: `Rainy day in ${cityName}. Perfect for staying indoors with a book.`,
      600: `Snowfall in ${cityName}! Time for some winter activities.`,
      701: `Misty conditions in ${cityName}. Drive safely!`,
      800: `Clear skies in ${cityName}. Perfect day to be outside!`,
      801: `A few clouds in ${cityName}. Great weather for outdoor activities.`,
      802: `Scattered clouds in ${cityName}. Beautiful sky watching today.`,
      803: `Broken clouds in ${cityName}. Still a lovely day.`,
      804: `Overcast in ${cityName}. Perfect for a relaxed indoor day.`
    };

    // Find the closest matching weather code
    const code = Object.keys(descriptions)
      .reverse()
      .find(code => weatherCode >= parseInt(code));
    
    return descriptions[code] || `Weather conditions are pleasant in ${cityName}. Enjoy your day!`;
  }

  updateForecast(data) {
    const forecastContainer = document.querySelector('.forecast-days');
    forecastContainer.innerHTML = '';

    // Group forecast by day and get one reading per day (at 12:00 if available)
    const dailyForecasts = this.getDailyForecasts(data.list);
    
    dailyForecasts.slice(0, 4).forEach(day => {
      const forecastElement = this.createForecastElement(day);
      forecastContainer.appendChild(forecastElement);
    });
  }

  getDailyForecasts(forecastList) {
    const dailyForecasts = [];
    const processedDays = new Set();
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      
      // Use forecast around noon (12:00) for daily representation
      if (!processedDays.has(dayKey) && date.getHours() >= 11 && date.getHours() <= 13) {
        dailyForecasts.push({
          date: date,
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          description: item.weather[0].main
        });
        processedDays.add(dayKey);
      }
    });
    
    return dailyForecasts;
  }

  createForecastElement(dayData) {
    const div = document.createElement('div');
    div.className = 'forecast-day';
    
    div.innerHTML = `
      <div class="day">${dayData.date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
      <img class="forecast-icon" src="http://openweathermap.org/img/wn/${dayData.icon}.png" alt="${dayData.description}">
      <div class="temp">${dayData.temp}°</div>
    `;
    
    return div;
  }

  updateBackground(temperature) {
    document.body.classList.remove('cold', 'warm', 'hot');
    
    if (temperature < 10) {
      document.body.classList.add('cold');
    } else if (temperature < 25) {
      document.body.classList.add('warm');
    } else {
      document.body.classList.add('hot');
    }
  }

  showLoading() {
    document.querySelector('.loading').style.display = 'block';
    document.querySelector('.weather-content').style.opacity = '0.5';
  }

  hideLoading() {
    document.querySelector('.loading').style.display = 'none';
    document.querySelector('.weather-content').style.opacity = '1';
  }

  showError() {
    document.querySelector('.error-message').style.display = 'block';
  }

  hideError() {
    document.querySelector('.error-message').style.display = 'none';
  }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new WeatherApp();
});