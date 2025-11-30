const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');

const apiKey = '33a1aff8c2a6e4868546e47bfb1032b6'

searchBtn.addEventListener('click', () => {
    if(cityInput.value.trim() != '') {
        updateWeatherInfo(cityInput.value)
        console.log(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }    
})

cityInput.addEventListener('keydown', (event) => {
    if(event.key == 'Enter' && cityInput.value.trim() != '') {
        updateWeatherInfo(cityInput.value)
        console.log(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }
})

async function getFetchData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`
    const response = await fetch(apiUrl)
    return response.json()
}

async function updateWeatherInfo(city) {
    try {
        const weatherData = await getFetchData(city)
        
        if(weatherData.cod === '404') {
            console.error('City not found')
            return
        }
        
        console.log(weatherData)
    } catch(error) {
        console.error('Error fetching weather data:', error)
    }
}