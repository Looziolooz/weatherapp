# 🌤️ Weather App

A beautiful, responsive weather application that provides current weather conditions and a 4-day forecast for any city worldwide.

![Weather App Preview](https://github.com/Looziolooz/weatherapp/raw/main/design/preview.png)

## ✨ Features

- **Current Weather Display**: Real-time temperature, weather conditions, and descriptions
- **4-Day Forecast**: Extended weather outlook with daily predictions
- **Sunrise & Sunset Times**: Accurate solar event timing
- **Additional Metrics**: "Feels like" temperature, humidity, and wind speed
- **Dynamic Background**: Changes color based on current temperature
- **City Search**: Find weather for any city worldwide
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Beautiful UI**: Clean, modern interface with smooth animations

## 🚀 Live Demo

Check out the live application: [Weather App on Netlify](https://weather-se.netlify.app/)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox/Grid, animations, and responsive design
- **JavaScript (ES6+)**: Async/await, classes, and modern JS features
- **OpenWeatherMap API**: Reliable weather data source
- **Google Fonts**: Montserrat font family

## 📦 Installation

To run this project locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Looziolooz/weatherapp.git
   cd weatherapp
   ```

2. **Set up API Key**
   - Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
   - Replace the API key in `script.js`:
   ```javascript
   this.apiKey = 'YOUR_API_KEY_HERE';
   ```

3. **Run the application**
   - Open `index.html` in your browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

## 🎯 How to Use

1. **Default View**: The app loads with Stockholm's weather by default
2. **Search for a City**: Type any city name in the search bar
3. **Get Results**: View current weather, forecast, and additional details
4. **Responsive Design**: Use on any device - the layout adapts automatically

## 🌟 Key Features Explained

### Current Weather
- Temperature in Celsius
- Weather condition with custom descriptions
- City name display
- Weather icons from OpenWeatherMap

### 4-Day Forecast
- Daily weather predictions
- Temperature readings
- Weather condition icons
- Clean, card-based layout

### Additional Information
- **Sunrise/Sunset**: Formatted in 24-hour time
- **Feels Like**: Perceived temperature
- **Humidity**: Air moisture percentage
- **Wind Speed**: Current wind conditions in m/s

### Dynamic Styling
- **Cold Weather** (<10°C): Blue gradient background
- **Warm Weather** (10-25°C): Yellow/orange gradient
- **Hot Weather** (>25°C): Red/orange gradient

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px and above

## 🎨 Design Highlights

- **Pure CSS Search Icon**: No external dependencies for UI elements
- **Smooth Animations**: Floating weather icons and hover effects
- **Glass Morphism**: Semi-transparent backgrounds with backdrop blur
- **Color Psychology**: Temperature-based background gradients
- **Typography**: Montserrat font for excellent readability

## 🔧 API Integration

This app uses two OpenWeatherMap API endpoints:

1. **Current Weather**: `https://api.openweathermap.org/data/2.5/weather`
2. **5-Day Forecast**: `https://api.openweathermap.org/data/2.5/forecast`

## 📁 Project Structure

```
weatherapp/
├── index.html          # Main HTML file
├── style.css           # All styles and responsive design
├── script.js           # JavaScript functionality
├── design/             # Design assets and previews
└── README.md           # Project documentation
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing reliable weather data
- [Google Fonts](https://fonts.google.com/) for the Montserrat font family
- [Netlify](https://www.netlify.com/) for seamless deployment

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**