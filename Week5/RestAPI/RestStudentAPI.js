// Import the Express framework
const express = require('express');
const fs = require('fs')
const bodyParser = require('body-parser');

// Create an Express application
const app = express();
const port = 3000;

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});

// Get all students
app.get('/GetStudents', (req, res) => {
    fs.readFile('./Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }
        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

// Get one student by id
app.get('/GetStudent/:id', (req, res) => {
    console.log("GetStudent called");
    fs.readFile(__dirname + "/Students.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: "Error reading Students.json"
            });
        }
        const students = JSON.parse(data);
        const student = students["Student" + req.params.id];
        console.log(student);
        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({
                status: false,
                statusCode: 404,
                message: "Student Not Found",
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        }
    });
});

// 2nd Part: POST - add a new student (data is added to the response, not saved to the file)
app.post('/AddStudent/:id/:name/:Age/:Qual/:Email',(req,res)=>{
    console.log("post called")
    fs.readFile( __dirname + "/" + "Students.json", 'utf8', function (err, data) {
        // create new student record
        data = JSON.parse( data );
        newstudent=
        {
            'name':req.params.name,
            'Age':req.params.Age,
            'Qualification':req.params.Qual,
            'Email':req.params.Email,
            'id':req.params.id
        }
        studentdata="Student"+req.params.id;
        data[studentdata] = newstudent // adding one more item with id as key in data
        res.json(data);
    });
})

// deleting a record for given id from the json data
app.delete('/delete/:id',(req,res)=>{
    // First read existing users.
    fs.readFile( __dirname + "/" + "Students.json", 'utf8', function (err, data) {
        data = JSON.parse( data );
        delete data["Student" + req.params.id];
        console.log( data );
        // a response can only be sent once, so the status details and the data are sent together
        res.json({
            'status':true,
            'Status_Code':200,
            'requested at': new Date().toLocaleString(),
            'requrl':req.url,
            'request Method':req.method,
            'studentdata': data
        })
    })
})
