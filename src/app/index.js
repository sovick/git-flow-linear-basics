const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const app = express();

// Initialize middlewares
app.use(express.json());
app.use(express.urlencoded({
    extended : true
}));
app.use(helmet());
app.use(cors());

module.exports = app;