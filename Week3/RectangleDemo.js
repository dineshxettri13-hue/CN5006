// Using the Rectangle local module with require
const rect = require('./Rectangle')
const length = 10, breadth = 4
console.log("Rectangle length: " + length + ", breadth: " + breadth)
console.log("Area = " + rect.area(length, breadth))
console.log("Perimeter = " + rect.perimeter(length, breadth))
