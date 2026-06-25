"use strict";
let score = 33;
// let score: number | string | boolean = 33;
score = 44;
score = "55";
let Yogesh = {
    name: "Yogesh", id: 334
};
Yogesh = { userName: "YK", id: 334 };
getDbId(3);
getDbId("3");
function getDbId(id) {
    // id.toUpperCase(); // wrong
    if (typeof id === "string") {
        id.toLowerCase();
    }
    console.log(`DB id is: ${id}`);
}
// Array
// const data: number[] = [1,2,3,"4"]; // wrong
const data = [1, 2, 3];
const data2 = ["1", "2", "3"];
// const data3: string[] | number[] = ["1", "2", 3]; // wrong
const data3 = ["1", "2", "3"];
let pi = 3.14;
// pi = 3.145; // wrong
let seatAllotment;
seatAllotment = "aisle";
// seatAllotment = "crew"; // Lets prone on the error
