// Interfaces = Blueprint
interface User {
    readonly dbId: number,
    email: string,
    userId: number,
    googleId?: string
    // startTrial: () => string  // Method 1
    startTrial(): string        // Method 2
    getCoupon(couponName: string): number
}

interface User {
    githubToken: string
}

interface Admin extends User{
    role: "admin" | "learner" | "ta"
}

// Object = Based on Blueprint
const hitesh: Admin = {dbId: 102,
    githubToken: "github ",
    role: "admin",
    email: "h2.com" ,
    userId: 9829,
    startTrial:()=>{ return "trial started"}, 
    getCoupon(couponname: "ansley123") {
        return 23
    }, 
} 
hitesh.email = "h@h1.com"
// hitesh.dbId = 232

console.log(hitesh);
