import { MongoClient } from 'mongodb';

/*
 * Requires the MongoDB Node.js Driver
 * https://mongodb.github.io/node-mongodb-native
 */

const agg = [
  {
    '$match': {
      'education': 'Bachelor', 
      'age': {
        '$gte': 21
      }
    }
  }, {
    '$group': {
      '_id': '$gender', 
      'Avg': {
        '$avg': '$age'
      }, 
      'MinAge': {
        '$min': '$age'
      }, 
      'MaxAge': {
        '$max': '$age'
      }, 
      'MaxSalary': {
        '$max': '$salary'
      }, 
      'MinSalary': {
        '$min': '$salary'
      }, 
      'AvgSalary': {
        '$avg': '$salary'
      }
    }
  }
];

const client = await MongoClient.connect(
  'mongodb://localhost:27017/'
);
const coll = client.db('PeopleDB').collection('people');
const cursor = coll.aggregate(agg);
const result = await cursor.toArray();
await client.close();
console.log(result);

