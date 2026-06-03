import { connectDB } from "../utilis/db.js";
import { hashPassword } from "../utilis/hash.js";

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const sql = await connectDB();
    const texto = "SELECT * FROM users WHERE username = $1";
    const values = [username];
    const result = await sql.query(texto, values);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ login: false, message: "User not found" });
    }
    
    
    const storedSalt = user.password.substring(0, 10);
    const computedHash = hashPassword(password, storedSalt);
    const expectedSaltedHash = storedSalt + computedHash;

    if (user.password === expectedSaltedHash) {
      
      return res.status(200).json({ 
        login: true, 
        id: user.id, 
        username: user.username, 
        name: user.name 
      });
    }
    
    return res.status(401).json({ login: false, message: "Invalid credentials" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
  
};