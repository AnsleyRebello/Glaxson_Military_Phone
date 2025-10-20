const User = {
    name: "hitesh sir",
    email: "hitesh@gmail.com",
    isActive: true
}

function createUser({name: string, isPaid: boolean})
{

}

createUser({name: "hitesh ji" , isPaid: true})

function createCourse():{name: string , isPaid: boolean}{
    return {name: "ReactJs", isPaid: true}
}

let newUser = {name: "ansley", isPaid: false, email: "h@h.com"}

createUser(newUser)

// functionName():{return type}{return {}}

// type alias
type account = {
    name: string,
    email: string,
    isActive: boolean
}



function createAccount(account: account): account{
    console.log("printed function");
    return {name: "ansleyu", email: "a@gmail.com", isActive: true}
}

createAccount({name: "ansleyu", email: "a@gmail.com", isActive: true})
console.log(createAccount);

type User = {
    readonly _id: string
    name: string
    email: string
    isActive: boolean
    credcardDetails?: number       // ? : optional attribute
}

const myUser: User = {
    _id: "1245",
    name: "h",
    email: "h@h.com",
    isActive: false
}

type cardNumber = {
    cardnumber: string
}

type cardDate = {
    cardDate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number
}

export{}