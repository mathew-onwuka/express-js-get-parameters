// Step 1: Import the express module
const express = require('express');

// Step 2: Create an Express application Instance
const app = express();

const studentInfo = [
    { name: "Alice", age: 20, grade: "A" },
    { name: "Bob", age: 23, grade: "B" },
    { name: "Mark", age: 24, grade: "C" }
];

app.get("/all-data",(req, res)=>{
    res.json(studentInfo);
});

// Step 3: Define a route hander for GET requests to /
app.get('/', function(req, res){
    res.send('Hello, World! Welcome');
});

app.get("/about", function(request, response){
    response.send('This is the about page');
});

app.get("/contact", function(request, response){
    response.send('This is the contact page');
});


// Step 4: Start istening on port 3000
app.listen(3000, function() {
    console.log('Server is up and running');
});