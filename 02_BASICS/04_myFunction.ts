// Param and function return type

function addTwo(num: number): number {
  // num.toUppercase(); wrong
  return num + 2;
  //   return "Hello"; // wrong
}

function getUpper(val: string) {
  return val.toUpperCase();
}

// Parameter types

function signUpUser(name: string, email: string, isPaid: boolean) {}

// Default parameters

let loginUser = (name: string, email: string, isPaid: boolean = false) => {};

// function getValue(myVal: number): boolean{
//     if(myVal > 5){
//         return true;
//     }
//     return "200 OK"
// } // can handle with Union

// return type

const getHello = (s: string): string => {
  return "";
};

const heros = ["Thor", "Spiderman", "Ironman"];
// const heros = [1, 2, 3];

// map

heros.map((hero: string): string => {
  return `hero is ${hero}`;
  // return 2; // wrong
});

// void

function consoleError(errMsg: string): void {
  console.log(errMsg);
  // return 1; // wrong
}

// never

function handleError(errMsg: string): never {
//   console.log(errMsg);
  throw new Error(errMsg);
}

addTwo(5);
getUpper("yogesh");
signUpUser("Yogesh", "yogesh@gmail.com", false);
loginUser("Yogesh", "yogesh@gmail.com");
