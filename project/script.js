
const API_KEY = "a7b962a67bff9d867aa5968eb893df46"; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const INDIAN_CITIES = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
    'Jaipur', 'Surat', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
    'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara', 'Ghaziabad', 'Ludhiana',
    'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar',
    'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad',
    'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur', 'Gwalior', 'Vijayawada', 'Jodhpur',
    'Madurai', 'Raipur', 'Kota', 'Chandigarh', 'Guwahati', 'Solapur', 'Hubli-Dharwad',
    'Tiruchirappalli', 'Bareilly', 'Mysore', 'Tiruppur', 'Gurgaon', 'Aligarh', 'Jalandhar',
    'Bhubaneswar', 'Salem', 'Warangal', 'Guntur', 'Bhiwandi', 'Saharanpur', 'Gorakhpur',
    'Bikaner', 'Amravati', 'Noida', 'Jamshedpur', 'Bhilai', 'Cuttack', 'Firozabad',
    'Kochi', 'Nellore', 'Bhavnagar', 'Dehradun', 'Durgapur', 'Asansol', 'Rourkela',
    'Nanded', 'Kolhapur', 'Ajmer', 'Akola', 'Gulbarga', 'Jamnagar', 'Ujjain', 'Loni',
    'Siliguri', 'Jhansi', 'Ulhasnagar', 'Jammu', 'Sangli-Miraj & Kupwad', 'Mangalore',
    'Erode', 'Belgaum', 'Ambattur', 'Tirunelveli', 'Malegaon', 'Gaya', 'Jalgaon', 'Udaipur'
];


const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const suggestions = document.getElementById('suggestions');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const retryBtn = document.getElementById('retryBtn');
const weatherDisplay = document.getElementById('weatherDisplay');

const cityName = document.getElementById('cityName');
const countryName = document.getElementById('countryName');
const currentTime = document.getElementById('currentTime');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const feelsLike = document.getElementById('feelsLike');
const weatherDescription = document.getElementById('weatherDescription');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');
const pressure = document.getElementById('pressure');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');


searchBtn.addEventListener('click', handleSearch);
locationBtn.addEventListener('click', getCurrentLocationWeather);
cityInput.addEventListener('keypress', handleKeyPress);
cityInput.addEventListener('input', handleInput);
retryBtn.addEventListener('click', handleRetry);


let currentCity = '';
let timeInterval;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Load default city (Delhi) on page load
    getWeatherData('Delhi');
});

// Handle search button click
function handleSearch() {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
        hideSuggestions();
    }
}

// Handle Enter key press
function handleKeyPress(e) {
    if (e.key === 'Enter') {
        handleSearch();
    }
}

// Handle input for suggestions
function handleInput(e) {
    const value = e.target.value.trim();
    if (value.length > 0) {
        showSuggestions(value);
    } else {
        hideSuggestions();
    }
}

// Show city suggestions
function showSuggestions(query) {
    const filteredCities = INDIAN_CITIES.filter(city => 
        city.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    if (filteredCities.length > 0) {
        suggestions.innerHTML = filteredCities.map(city => 
            `<div class="suggestion-item" onclick="selectSuggestion('${city}')">${city}</div>`
        ).join('');
        suggestions.style.display = 'block';
    } else {
        hideSuggestions();
    }
}

// Hide suggestions
function hideSuggestions() {
    suggestions.style.display = 'none';
    suggestions.innerHTML = '';
}

// Select suggestion
function selectSuggestion(city) {
    cityInput.value = city;
    hideSuggestions();
    getWeatherData(city);
}

// Get current location weather
function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        showLoading();
        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoordinates(latitude, longitude);
            },
            error => {
                hideLoading();
                showError('Unable to get your location. Please enter a city manually.');
            }
        );
    } else {
        showError('Geolocation is not supported by this browser.');
    }
}

// Get weather by coordinates
async function getWeatherByCoordinates(lat, lon) {
    try {
        const response = await fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            throw new Error('Weather data not found');
        }
        
        const data = await response.json();
        displayWeatherData(data);
        hideLoading();
        hideError();
    } catch (err) {
        hideLoading();
        showError('Failed to fetch weather data. Please try again.');
    }
}

// Get weather data for a city
async function getWeatherData(city) {
    if (!API_KEY || API_KEY === 'your_openweathermap_api_key_here') {
        showError('Please add your OpenWeatherMap API key to use this application.');
        return;
    }

    showLoading();
    currentCity = city;
    
    try {
        const response = await fetch(`${BASE_URL}/weather?q=${city},IN&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again.');
            }
        }
        
        const data = await response.json();
        displayWeatherData(data);
        hideLoading();
        hideError();
    } catch (err) {
        hideLoading();
        showError(err.message);
    }
}

// Display weather data
function displayWeatherData(data) {
    // Update city information
    cityName.textContent = data.name;
    countryName.textContent = data.sys.country;
    
    // Update weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Update temperature
    temperature.textContent = Math.round(data.main.temp);
    feelsLike.textContent = Math.round(data.main.feels_like);
    weatherDescription.textContent = data.weather[0].description;
    
    // Update weather details
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    pressure.textContent = `${data.main.pressure} hPa`;
    
    // Update sunrise and sunset (convert to IST)
    const sunriseTime = convertToIST(data.sys.sunrise);
    const sunsetTime = convertToIST(data.sys.sunset);
    sunrise.textContent = sunriseTime;
    sunset.textContent = sunsetTime;
    
    // Update current time
    updateCurrentTime();
    
    // Change background based on weather condition
    updateBackground(data.weather[0].main.toLowerCase());
    
    // Show weather display
    weatherDisplay.classList.remove('hidden');
    
    // Start time update interval
    if (timeInterval) clearInterval(timeInterval);
    timeInterval = setInterval(updateCurrentTime, 1000);
}

// Convert Unix timestamp to IST
function convertToIST(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
}

// Update current time in IST
function updateCurrentTime() {
    const now = new Date();
    const istTime = now.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    currentTime.textContent = istTime;
}

// Update background based on weather condition
function updateBackground(condition) {
    // Remove all weather classes
    document.body.classList.remove('clear-sky', 'cloudy', 'rainy', 'thunderstorm', 'snowy', 'mist');
    
    // Add appropriate class based on condition
    switch (condition) {
        case 'clear':
            document.body.classList.add('clear-sky');
            break;
        case 'clouds':
            document.body.classList.add('cloudy');
            break;
        case 'rain':
        case 'drizzle':
            document.body.classList.add('rainy');
            break;
        case 'thunderstorm':
            document.body.classList.add('thunderstorm');
            break;
        case 'snow':
            document.body.classList.add('snowy');
            break;
        case 'mist':
        case 'smoke':
        case 'haze':
        case 'dust':
        case 'fog':
        case 'sand':
        case 'ash':
        case 'squall':
        case 'tornado':
            document.body.classList.add('mist');
            break;
        default:
            // Keep default gradient
            break;
    }
}

// Show loading state
function showLoading() {
    loading.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
    hideError();
}

// Hide loading state
function hideLoading() {
    loading.classList.add('hidden');
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    error.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
}

// Hide error message
function hideError() {
    error.classList.add('hidden');
}

// Handle retry button
function handleRetry() {
    if (currentCity) {
        getWeatherData(currentCity);
    } else {
        getWeatherData('Delhi');
    }
}

// Handle click outside suggestions
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-section')) {
        hideSuggestions();
    }
});

// Cleanup interval on page unload
window.addEventListener('beforeunload', () => {
    if (timeInterval) {
        clearInterval(timeInterval);
    }
});