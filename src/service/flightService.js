const axios = require('axios');

const API_KEY = '689ca7f580546efb3846654a';

async function getFlights(departure, arrival, date, adults = 1, children = 0, infants = 0, cabin = 'Economy', currency = 'USD') {
    const url = `https://api.flightapi.io/onewaytrip/${API_KEY}/${departure}/${arrival}/${date}/${adults}/${children}/${infants}/${cabin}/${currency}`;
    try {
        const response = await axios.get(url);
        return response.data.data; 
    } catch (error) {
        throw new Error(error.response ? error.response.data : error.message);
    }
}

module.exports = { getFlights };