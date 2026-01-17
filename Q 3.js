let myArray = [1, 2, 3];

// Function using rest operator
function addNumbers(...numbers) {
  myArray = [...myArray, ...numbers];
}

// Add new values
addNumbers(4, 5, 6, 7);

console.log(myArray);
