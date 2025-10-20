// | = Union Type

let score: number | string = 33

type User = {
    name: string,
    id: number
}

type Admin = {
    username: string,
    pid: number
}

let ansley: User | Admin = {name: "ansley", id: 223}

ansley = {username: "hc", pid: 223}


function getDbId(id: number | string)
{
    // Api calls (imagine)
    console.log(`Db id is: ${id}`);
    
}

getDbId(3)
getDbId("3")

// array 
 
const data: number[] = [1,2,3,4]
const data2: string[] = ["2","3","4"]
// const data3: number[] | string[] = [1,2,"3"]
// throws error as a ARRAY CAN EITHER BE A number[] or a string[] not both 

const data4: (string | number | boolean)[] = ["1", "2", 3, true]

let seatAllotment: "aisle" | "middle" | "window"

seatAllotment = "aisle"
// seatAllotment = "crew"

export {}