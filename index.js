// Step 1: Import the express module
const express = require('express');

// Step 2: Create an Express application Instance
const app = express();
const port = 8080;

app.get("/about", (request, response)=>{
    response.send("Server is up and running");
})

// Simuated database
const users = [
    { id: 1, name: "Alice", email: "alice234@yahoo.com"},
    { id: 2, name: "James", email: "Jamesben@yahoo.com"},
]

// GET ALL USERS
app.get('/users', (req, res) => {
    res.status(200).json(users);
});

// GET a single user by ID
app.get('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u=>u.id === id);

if (!user) {
    return res.status(404).json({ error: 'User not found'});
}
res.status(200).json(user);
});

app.listen(port, ()=>{
    console.log(`server is listening on port: ${port}`);
})

