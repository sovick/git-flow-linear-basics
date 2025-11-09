const app = require('./app/index');
const config = require('./config');
const PORT = config.PORT;

// run the server
app.listen(PORT,()=>{
    console.log(`server running on port : ${PORT}`);
})