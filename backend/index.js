require('dotenv').config();

const express = require('express');
const http = require('http');
const cors = require('cors');
const bodyParser = require('body-parser');

const port = require('./common/constants').port;

const app = express();

app.use(bodyParser.json());
app.use(cors());

const openApi = require('./routes/openapi');

app.use('/api/open', openApi);

app.listen(port, () => {
    console.log(`Server sluša zahtjeve na portu ${port}`);
});
