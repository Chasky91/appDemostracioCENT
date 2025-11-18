import mysql from 'mysql2/promise';

// Create the connection to database
const conexion = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  port:5306,
  database: 'bot_cent_profe',
})


export default conexion