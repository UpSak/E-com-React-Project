const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Comic E-com',
    password: 'sak',
    port: 5432,
});

module.exports = pool;