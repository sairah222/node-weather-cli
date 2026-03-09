const axios = require("axios");

// Get city name from command line
const city = process.argv[2];

if (!city) {
    console.log("Please provide a city name.");
    process.exit(1);
}

// Free weather API (no key required)
const url = `https://wttr.in/${city}?format=j1`;

async function getWeather() {
    try {
        const response = await axios.get(url);

        const temp = response.data.current_condition[0].temp_C;
        const condition = response.data.current_condition[0].weatherDesc[0].value;

        console.log(`Weather in ${city}: ${temp}°C, ${condition}`);
    } catch (error) {
        console.log("Error fetching weather data. Please check the city name.");
    }
}

getWeather();