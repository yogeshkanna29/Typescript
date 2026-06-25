const score = [];
const names = [];
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
// Generic Example
function identityThree(val) {
    return val;
}
identityThree(3);
identityThree("3");
// Short Form of Generics
function identityFour(val) {
    return val;
}
// identityFour<Bottle>({})
// Generics in Classes
function getSearchProducts(products) {
    // do some database operations
    const myIndex = 3;
    if (!products[myIndex]) {
        throw new Error("Product not found");
    }
    return products[myIndex];
}
const getMoreSearchProducts = (products) => {
    // do some database operations
    const myIndex = 4;
    if (!products[myIndex]) {
        throw new Error("Product not found");
    }
    return products[myIndex];
};
function anotherFunction(valOne, valTwo) {
    return {
        valOne,
        valTwo,
    };
}
class Sellable {
    constructor() {
        this.cart = [];
    }
    addToCart(products) {
        this.cart.push(products);
    }
}
export {};
//# sourceMappingURL=myGenerics.js.map