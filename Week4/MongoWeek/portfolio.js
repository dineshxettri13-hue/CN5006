// Week 4 Portfolio Activity: Extending and Querying a MongoDB Collection
// Student: Dinesh Gharti | ID: 3215166 | Lab Group 24
const mongoose = require('mongoose');
const MONGO_URI = 'mongodb://localhost:27017/Week8';

// 1. Extend the Schema: new field "city" added to the Person schema
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    city: String          // <-- new field
});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

// 2. Insert Data: records with values for the city field
async function insertCityPersons() {
    const cityPersons = [
        { name: 'Dinesh', age: 24, gender: 'Male', salary: 3200, city: 'London' },
        { name: 'Aisha', age: 31, gender: 'Female', salary: 4100, city: 'Birmingham' },
        { name: 'Oliver', age: 38, gender: 'Male', salary: 5200, city: 'London' },
        { name: 'Priya', age: 29, gender: 'Female', salary: 3900, city: 'Manchester' },
        { name: 'Sophie', age: 26, gender: 'Female', salary: 4300, city: 'London' }
    ];
    const result = await Person.insertMany(cityPersons);
    console.log(`${result.length} documents with a city value inserted`);
}

// Display all records so the city values can be verified
async function findAllWithCity() {
    const docs = await Person.find({ city: { $exists: true } })
        .select('name age gender salary city');
    console.log("Records containing the city field:");
    docs.forEach(doc => console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city));
}

// 3. Create a Query: only the people from a specific city
async function findByCity(cityName) {
    const docs = await Person.find({ city: cityName })
        .sort({ name: 1 })
        .select('name age salary city');
    console.log(`People living in ${cityName}: ${docs.length}`);
    docs.forEach(doc => console.log(doc.name, doc.age, doc.salary, doc.city));
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`Connected to ${MONGO_URI}`);
        await insertCityPersons();
        await findAllWithCity();
        await findByCity('London');
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await mongoose.connection.close();
        console.log('Connection closed');
    }
}
main();
