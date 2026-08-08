const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const database = new Pool ({
    connectionString: process.env.URL_PG
});

module.exports = database;