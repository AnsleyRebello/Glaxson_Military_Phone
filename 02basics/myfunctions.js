"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
    // return "dwello"
}
function getUpper(val) {
    return val.toUpperCase();
}
function signUpUser(name, email, password, isPaid) {
}
var loginUser = function (name, email, isPaid) {
    if (isPaid === void 0) { isPaid = false; }
};
var value = addTwo(5);
getUpper("hitesh");
signUpUser("ansley", "@gmail", "12345", false);
loginUser("h", "@h.com");
// function getValue(myVal: number)
// {
//     if(myVal > 5) 
//     {
//         return true
//     }
//     return "200 OK"
// }
// getValue(2)
var getHello = function (s) {
    return "hello ansley";
};
var heroes = ["thor", "spiderman", "ironman"];
// const heroes = [1, 2, 3]
heroes.map(function (hero) {
    return "hero is ".concat(hero);
});
function consoleError(errorMsg) {
    console.log(errorMsg);
}
function handleError(errorMsg) {
    throw new Error(errorMsg);
}
