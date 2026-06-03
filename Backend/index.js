import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from 'cors';

import loginRoutes from "./Routers/login.routes.js";
import userRoutes from "./Routers/user.routes.js";
import pool from "./utilis/db.js"; 

const app = express();

app.use(cors());
app.use(express.static('../Frontend/public'));

app.use(morgan('dev'));
app.use(express.json());

app.use(loginRoutes);
app.use('/api', userRoutes);

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows); 
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error fetching data from Aiven');
  }
});

const PORT = 1001;
app.listen(PORT, () => console.log("Backend & Frontend running on http://localhost:" + PORT));