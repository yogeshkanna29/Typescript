"use strict";
const User = {
    name: "yogesh",
    email: "yogesh@gmail.com",
    isActive: true,
};
// function createUserA({ name: string, isPaid: boolean }) {}
let newUser = { name: "Yogesh", isPaid: false, email: "yogesh@gmail.com" };
// createUserA(newUser);
function createCourse() {
    return { name: "reactjs", price: 399 };
}
// type Mystring = string // One way
function createUserB(user) { }
createUserB({ name: "", email: "", isActive: true });
let myUser = {
    _id: "1234",
    name: "Yogesh",
    email: "yogesh@gmail.com",
    isActive: false,
};
myUser.name = "Yogesh kanna";
// myUser._id = "asa" // readonly property
function createUser(u) { }
