const app = require('./app');
const config = require('./config');
const logger = require('./app/utils/logger')
const PORT = config.PORT;

// run the server
app.listen(PORT,()=>{
    logger.info(`server running on http://localhost:${PORT}`);
})