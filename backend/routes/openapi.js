const express = require('express')
const router = express.Router()

const client = require('../common/client').client;

const timeLog = (req, res, next) => {
    console.log('Time: ', Date.now())
    next()
}
router.use(timeLog)

router.get('/data', async (req, res) => {
    const data = await client.getFirst(10);
    console.log('fetched ' + 10 + ' records...')
    res.send(data);
});

module.exports = router;
