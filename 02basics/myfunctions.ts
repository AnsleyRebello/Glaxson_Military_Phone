function addTwo(num: number) :number
{
    return num + 2
    // return "dwello"
}

function getUpper(val: string)
{
    return val.toUpperCase()
}

function signUpUser(name:string, email:string, password:string, isPaid: boolean)
{

}

let loginUser = (name: string, email: string, isPaid: boolean = false) =>
{

}

let value = addTwo(5)
getUpper("hitesh")
signUpUser("ansley", "@gmail", "12345", false)
loginUser("h","@h.com" )

// function getValue(myVal: number)
// {
//     if(myVal > 5) 
//     {
//         return true
//     }
//     return "200 OK"
// }

// getValue(2)

const getHello = (s: string):string => 
{
    return "hello ansley"
}

 const heroes = ["thor", "spiderman", "ironman"]
// const heroes = [1, 2, 3]

heroes.map((hero):string => {
    return`hero is ${hero}`
})

function consoleError(errorMsg: string): void
{
    console.log(errorMsg);
}

function handleError(errorMsg: string): never
{
    throw new Error(errorMsg)
}
export {}