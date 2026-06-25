// Tuple

// const user: (string | number)[] = [1, 'hc'];

let tUser: [string, number, boolean];

tUser = ["hc", 131, true];

let rgb: [number, number, number] = [255, 123, 112];

type UserT = [number, string];

const newUser: UserT = [112, "yogesh@gmail.com"];

newUser[1] = "yk.com";
// newUser.push(true); // wrong


