const cityInput = document.querySelector(".city-input")
const searchBtn = document.querySelector(".search-btn")

const weatherInfoSection = document.querySelector('.weather-info')
const notFondSelection = document.querySelector('.not-fond   ')
const searchCitySection = document.querySelector('.search-city')

const countryTxt = document.querySelector('.country-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const humidityVlaueTxt = document.querySelector('.humidity-value-txt')
const windValueTxt = document.querySelector('.wind-value-txt')
const weatherSummary = document.querySelector('.weather-summary')
const currentDateTxt = document.querySelector('.current-date-txt')

const forecastItemsContainer = document.querySelector('.forecast-item-container')

const apiKey = 'cf9a0a2bbd2213ccd2dd55c745c33e6e'

searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() != '') {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }

})
cityInput.addEventListener('keydown', (event) => {
    if (event.key == 'Enter' &&
        cityInput.value.trim() != ''
    ) {
        updateWeatherInfo(cityInput.value)
        cityInput.value = ''
        cityInput.blur()
    }
})

async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`

    const response = await fetch(apiUrl)

    return response.json()
}

function getWeatherIcon(id) {
    if (id <= 232) return 'thunderstorm.svg'
    if (id <= 321) return 'drizzle.svg'
    if (id <= 531) return 'rain.svg'
    if (id <= 622) return 'snow.svg'
    if (id <= 781) return 'atmosphere.svg'
    if (id <= 800) return 'clear.svg'
    else return 'clouds.svg'
}

function getCurrentDate() {
    const currentDate = new Date()
    const option = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
    }

    return currentDate.toLocaleDateString('en-GB', option)
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city)

    if (weatherData.cod != 200) {
        showDisplaySection(notFondSelection)
        return
    }

    console.log(weatherData)

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData

    countryTxt.textContent = country
    tempTxt.textContent = Math.round(temp) + ' ℃'
    conditionTxt.textContent = main
    humidityVlaueTxt.textContent = humidity + '%'
    windValueTxt.textContent = speed + ' m/s'

    currentDateTxt.textContent = getCurrentDate()
    weatherSummary.src = `img/${getWeatherIcon(id)}`

    await updateForecastInfo(city)
    showDisplaySection(weatherInfoSection)
}

async function updateForecastInfo(city) {
    const forcastsData = await getFetchData('forecast', city)

    const timeTake = '12:00:00'
    const todayDate = new Date().toISOString().split('T')[0]

    forecastItemsContainer.innerHTML = ''
    forcastsData.list.forEach(forcastWeather => {
        if (forcastWeather.dt_txt.includes(timeTake) &&  !forcastWeather.dt_txt.includes(todayDate)) {
            updateForecastItems(forcastWeather)
        }
    })
}

function updateForecastItems(weatherData) {
    console.log(weatherData)
    const {
        dt_txt: date,
        weather: [{ id }],
        main: { temp }
    } = weatherData

    const dateTaken = new Date(date)
    const dateOption = {
        day: '2-digit',
        month: 'short'
    }
    const dateResult = dateTaken.toDateString('en-US', dateOption) 

    const forecastItem = `
     <div class="forcast-item">
                    <h5 class="forcast-item-date regular-txt">${dateResult}</h5>
                    <img src="img/${getWeatherIcon(id)}">
                    <h5 class="forecast-item-temp">${Math.round(temp)}℃</h5>
                </div>
                
     `

     forecastItemsContainer.insertAdjacentHTML('beforeend', forecastItem)
}

function showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFondSelection]
        .forEach(section => section.style.display = 'none')

    section.style.display = 'flex'
}