const person1 = {
  name: "Amit",
  age: 22
};

const person2 = {
  name: "Rohit",
  age: 25
};

// Common introduce function
function introduce() {
  console.log(`Hello, I'm ${this.name}, and I'm ${this.age} years old.`);
}

// Use call method
introduce.call(person2);
