import { getSalt, hashPassword } from "../utilis/hash.js";

import pool from "../utilis/db.js"; 

export const getUsers = async (req, res) => {
    try {
        
        const texto = "SELECT * FROM users";
        const result = await pool.query(texto);
        return res.json(result.rows);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

export const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const texto = "SELECT * FROM users WHERE id = $1";
        const values = [id];
        const result = await pool.query(texto, values);
        if (!result.rows[0]) return res.status(404).json({});
        return res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

export const postUser = async (req, res) => {
    try {
        const { name, username, password, points } = req.body;
        if (!name || !username || !password) return res.status(400).json({ error: "Missing fields" });

        const salt = getSalt();
        const hashed = hashPassword(password, salt);
        const saltedHash = salt + hashed;

        const texto = "INSERT INTO users (name, username, password, points) VALUES ($1, $2, $3, $4) RETURNING *";
        const values = [name, username, saltedHash, points ?? 0];
        const result = await pool.query(texto, values);
        const user = result.rows[0];
        delete user.password;
        return res.status(201).json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { name, username, password, points } = req.body;
        const id = req.params.id;
        
        const salt = getSalt();
        const hashed = hashPassword(password, salt);
        const saltedHash = salt + hashed;

        const texto = "UPDATE users SET name = $1, username = $2, password = $3, points = $4 WHERE id = $5 RETURNING *";
        const values = [name, username, saltedHash, points ?? 0, id];
        const result = await pool.query(texto, values);
        if (!result.rows[0]) return res.status(404).json({});
        const user = result.rows[0];
        delete user.password;
        return res.json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const texto = "DELETE FROM users WHERE id = $1 RETURNING *";
        const values = [id];
        const result = await pool.query(texto, values);
        if (!result.rows[0]) return res.status(404).json({});
        const user = result.rows[0];
        delete user.password;
        return res.json(user);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

// 🎮 Función para Unity usando pool directamente
export const getUserPoints = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT points FROM users WHERE id = $1", [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }
        
        return res.json({ points: result.rows[0].points });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error al consultar puntos" });
    }
};


export const updateUserPoints = async (req, res) => {
    try {
        const { id } = req.params;
        const { points } = req.body;
        
        await pool.query("UPDATE users SET points = $1 WHERE id = $2", [points, id]);
        return res.json({ message: "Puntaje actualizado con éxito" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error al actualizar puntos" });
    }
};