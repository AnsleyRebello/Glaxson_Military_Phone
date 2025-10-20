"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var User = {
    name: "hitesh sir",
    email: "hitesh@gmail.com",
    isActive: true
};
function createUser(_a) {
    var string = _a.name, boolean = _a.isPaid;
}
createUser({ name: "hitesh ji", isPaid: true });
function createCourse() {
    return { name: "ReactJs", isPaid: true };
}
var newUser = { name: "ansley", isPaid: false, email: "h@h.com" };
createUser(newUser);
function createAccount(account) {
    console.log("printed function");
    return { name: "ansleyu", email: "a@gmail.com", isActive: true };
}
createAccount({ name: "ansleyu", email: "a@gmail.com", isActive: true });
console.log(createAccount);
var myUser = {
    _id: "1245",
    name: "h",
    email: "h@h.com",
    isActive: false
};
