const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

const user = {
  username: "admin",
  password: "1234"
};

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    res.json({
      success: true,
      message: "Login successful!"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid credentials"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});