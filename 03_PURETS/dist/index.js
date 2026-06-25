class UserIn {
    constructor(email, name) {
        this.city = "Bangalore";
        this.email = email;
        this.name = name;
    }
}
const YogeshIn = new UserIn("yogesh@gmail.com", "Yogesh");
// YogeshIn.city = "Madurai";
// Public & Private in Constructor
class UserIn2 {
    constructor(email, name) {
        //   #name: string; in JS world
        this.city = "Bangalore";
        this.email = email;
        this.name = name;
    }
}
const YogeshIn2 = new UserIn2("yogesh@gmail.com", "Yogesh");
// YogeshIn2.city // can't access since delclared as private
// Getter & Setter
class UserIn3 {
    constructor(email, name) {
        this.email = email;
        this.name = name;
        //   private _courseCount = 1;
        this._courseCount = 1;
        this.city = "Bangalore";
    }
    deleteToken() {
        console.log("Token deleted");
    }
    get getAppleEmail() {
        return `apple ${this.email}`;
    }
    get courseCount() {
        return this._courseCount;
    }
    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error("Course count should be more than 1");
        }
        this._courseCount = courseNum;
    }
}
// Extends example for protect and private behavior
class SubUser extends UserIn3 {
    constructor() {
        super(...arguments);
        this.isFamily = true;
    }
    changeCourseCount() {
        this._courseCount = 4;
    }
}
const YogeshIn3 = new UserIn3("yogesh@gmail.com", "Yogesh");
YogeshIn3.name;
export {};
//# sourceMappingURL=index.js.map