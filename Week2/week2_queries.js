// CN5006 Week 2 Lab Tasks - Dinesh Gharti (3215166), Lab Group 24
// Run with: mongosh PeopleDB week2_queries.js
db = db.getSiblingDB("PeopleDB");

// Task 1: Master's education grouped by marital status - age and salary stats
print("Task 1: Master's education grouped by marital status");
db.people.aggregate([
  { $match: { education: "Master" } },
  { $group: {
      _id: "$maritalstatus",
      AvgAge: { $avg: "$age" }, MinAge: { $min: "$age" }, MaxAge: { $max: "$age" },
      AvgSalary: { $avg: "$salary" }, MinSalary: { $min: "$salary" }, MaxSalary: { $max: "$salary" }
  } }
]).forEach(doc => print(JSON.stringify(doc)));

// Task 2: Female salary stats grouped by age
print("Task 2: Female salary stats by age group");
db.people.aggregate([
  { $match: { gender: "Female" } },
  { $group: {
      _id: "$age",
      AvgSalary: { $avg: "$salary" }, MinSalary: { $min: "$salary" }, MaxSalary: { $max: "$salary" }
  } },
  { $sort: { _id: 1 } }
]).forEach(doc => print(JSON.stringify(doc)));

// Task 3: Male salary stats grouped by age
print("Task 3: Male salary stats by age group");
db.people.aggregate([
  { $match: { gender: "Male" } },
  { $group: {
      _id: "$age",
      AvgSalary: { $avg: "$salary" }, MinSalary: { $min: "$salary" }, MaxSalary: { $max: "$salary" }
  } },
  { $sort: { _id: 1 } }
]).forEach(doc => print(JSON.stringify(doc)));

// Task 4: Count married / unmarried people by gender
print("Task 4: Married/unmarried count by gender");
db.people.aggregate([
  { $group: {
      _id: { gender: "$gender", maritalstatus: "$maritalstatus" },
      Count: { $sum: 1 }
  } },
  { $sort: { "_id.gender": 1, "_id.maritalstatus": 1 } }
]).forEach(doc => print(JSON.stringify(doc)));
