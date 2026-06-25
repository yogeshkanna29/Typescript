let score: number | string = 33;
// let score: number | string | boolean = 33;
score = 44;
score = "55";

type User = {
    name: string;
    id: number;
}

type Admin = {
    userName: string;
    id: number;
}

let Yogesh: User | Admin = {
    name: "Yogesh", id: 334
}

Yogesh = {userName: "YK", id: 334}

getDbId(3);
getDbId("3");

function getDbId(id: number | string){
    // id.toUpperCase(); // wrong
    if(typeof id === "string"){
        id.toLowerCase();
    }
    console.log(`DB id is: ${id}`);
}

// Array

// const data: number[] = [1,2,3,"4"]; // wrong
const data: number[] = [1,2,3];
const data2: string[] = ["1", "2", "3"];
// const data3: string[] | number[] = ["1", "2", 3]; // wrong
const data3: (string | number | boolean)[] = ["1", "2", "3"];

let pi:3.14 = 3.14;
// pi = 3.145; // wrong

let seatAllotment: "aisle" | "middle" | "window";

seatAllotment = "aisle";
// seatAllotment = "crew"; // Lets prone on the error

