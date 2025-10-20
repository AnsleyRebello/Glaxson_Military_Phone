// In Tuples the Order of Array is Quite necessary

// const User: (string | number)[] = ["hc" , 1] 

let tUser: [string, number, boolean]    // have to follow the order

tUser = ["hc", 131, true]

let rgb: [number,number,number] = [123,322,522]

type User = [number, string]

const newUser: User = [112, "example@google.com"]

newUser[1] = "hc.com"
// newUser.push(true)


export {}