class User {
    constructor(email, name) {
        this._city = "";
        this._email = email;
        this._name = name;
    }
    // Getter for email
    get email() {
        return this._email;
    }
    // Setter for email with validation
    set email(value) {
        // if (!value.includes('@')) {
        //     throw new Error('Invalid email format');
        // }
        this._email = value;
    }
    // Getter for name
    get name() {
        return this._name.toUpperCase(); // Example: return uppercase
    }
    // Setter for name
    set name(value) {
        if (value.length < 2) {
            throw new Error('Name must be at least 2 characters');
        }
        this._name = value;
    }
    // Getter for city
    get city() {
        return this._city;
    }
    // Setter for city
    set city(value) {
        this._city = value;
    }
}
// object
const hitesh = new User("ansley@gmail.com", "ansley");
hitesh.city = "jaipur";
class Car {
    constructor(model, price) {
        this._engine = "ultramax";
        this._model = model;
        this._price = price;
    }
    // Getter for model
    get model() {
        return this._model;
    }
    // Setter for model
    set model(value) {
        if (value.length === 0) {
            throw new Error('Model cannot be empty');
        }
        this._model = value;
    }
    // Getter for price
    get price() {
        return this._price;
    }
    // Setter for price with validation
    set price(value) {
        if (value < 0) {
            throw new Error('Price cannot be negative');
        }
        this._price = value;
    }
    // Getter for engine (read-only, no setter)
    get engine() {
        return this._engine;
    }
}
const car1 = new Car("creata", 50000);
// car1.engine
// Generalized: Expose everything to global scope for testing
Object.assign(window, { hitesh, car1, User, Car });
export {};
