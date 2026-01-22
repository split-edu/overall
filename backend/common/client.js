const axios = require('axios');
const baseUrl = require('./constants').baseApiUrl;
async function getFirst(n) {
    const response = await axios.get(baseUrl, {
        params: {
            amount: n
        }
    });
    return response.data;
}

module.exports = {
    client: {
        getFirst
    }
};
