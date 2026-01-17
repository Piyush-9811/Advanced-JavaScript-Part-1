const car = {
  brand: "Toyota",
  model: "Fortuner",
  displayDetails: function () {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
  }
};

// Call the method
car.displayDetails();
