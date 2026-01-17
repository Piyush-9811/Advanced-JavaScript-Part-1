// Create a Map
const myMap = new Map();

// Add key-value pairs
myMap.set("name", "Piyush");
myMap.set("age", 21);
myMap.set("course", "JavaScript");

// Check if a key exists
console.log(myMap.has("age"));     // true

// Retrieve value using key
console.log(myMap.get("name"));    // Piyush

// Iterate through all key-value pairs
for (let [key, value] of myMap) {
  console.log(`${key} : ${value}`);
}
