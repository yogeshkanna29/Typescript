const score: Array<number> = [];
const names: Array<string> = [];

function identityOne(val: boolean | number): boolean | number {
  return val;
}

function identityTwo(val: any): any {
  return val;
}

// Generic Example

function identityThree<Type>(val: Type): Type {
  return val;
}

identityThree(3);
identityThree("3");

// Short Form of Generics

function identityFour<T>(val: T): T {
  return val;
}

// Custom Generic

interface Bottle {
  brand: string;
  type: number;
}

// identityFour<Bottle>({})

// Generics in Classes

function getSearchProducts<T>(products: T[]): T {
  // do some database operations
  const myIndex = 3;
  if (!products[myIndex]) {
    throw new Error("Product not found");
  }
  return products[myIndex];
}

const getMoreSearchProducts = <T>(products: T[]): T => {
  // do some database operations
  const myIndex = 4;
  if (!products[myIndex]) {
    throw new Error("Product not found");
  }
  return products[myIndex];
};

interface Database {
  connection: String;
  userName: string;
  password: string;
}

function anotherFunction<T, U extends Database>(valOne: T, valTwo: U): Object {
  return {
    valOne,
    valTwo,
  };
}

// anotherFunction(3, {});

interface Quiz {
  name: string;
  type: string;
}

interface Course {
  name: string;
  author: string;
  subject: string;
}

class Sellable<T> {
  public cart: T[] = [];

  addToCart(products: T) {
    this.cart.push(products);
  }
}
