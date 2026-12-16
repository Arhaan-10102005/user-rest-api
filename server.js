const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
  {
    id: 1,
    name: "Ravi",
    email: "ravi@example.com",
    age: 20
  },
  {
    id: 2,
    name: "Priya",
    email: "priya@example.com",
    age: 22
  }
];

// Create a new user
app.post("/users", (req, res) => {
  const { name, email, age } = req.body;

  const newUser = {
    id: users.length + 1,
    name,
    email,
    age
  };

  users.push(newUser);

  res.status(201).json(newUser);
});

// Read all users
app.get("/users", (req, res) => {
  res.json(users);
});

// Read a user by ID
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});