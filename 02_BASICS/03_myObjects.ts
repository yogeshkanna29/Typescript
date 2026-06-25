const User = {
  name: "yogesh",
  email: "yogesh@gmail.com",
  isActive: true,
};

// function createUserA({ name: string, isPaid: boolean }) {}

let newUser = { name: "Yogesh", isPaid: false, email: "yogesh@gmail.com" };

// createUserA(newUser);

function createCourse(): { name: string; price: number } {
  return { name: "reactjs", price: 399 };
}

// Type Alias

type User = {
  name: string;
  email: string;
  isActive: boolean;
};

// type Mystring = string // One way

function createUserB(user: User) {}

createUserB({ name: "", email: "", isActive: true });

type UserB = {
  readonly _id: string;
  name: string;
  email: string;
  isActive: boolean;
  creditCardDetails?: number;
};

let myUser: UserB = {
  _id: "1234",
  name: "Yogesh",
  email: "yogesh@gmail.com",
  isActive: false,
};

myUser.name = "Yogesh kanna";
// myUser._id = "asa" // readonly property

function createUser(u: UserB) {}

type cardNumber = {
  cardNumber: string;
};

type cardDate = {
  cardDate: string;
};

type cardDetails = cardNumber & cardDate & {
    cvv: number
}

