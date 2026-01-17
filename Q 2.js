// Create a Map for contacts
const contacts = new Map();

// Add contact details
contacts.set("Rahul", {
  age: 25,
  email: "rahul@gmail.com",
  location: "Delhi"
});

contacts.set("Ankit", {
  age: 28,
  email: "ankit@gmail.com",
  location: "Mumbai"
});

// Function to get contact details by name
function getContact(name) {
  if (contacts.has(name)) {
    console.log(contacts.get(name));
  } else {
    console.log("Contact not found");
  }
}

// Test the function
getContact("Rahul");
