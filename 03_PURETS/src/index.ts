class UserIn {
  email: string;
  name: string;
  readonly city: string = "Bangalore";
  constructor(email: string, name: string) {
    this.email = email;
    this.name = name;
  }
}

const YogeshIn = new UserIn("yogesh@gmail.com", "Yogesh");
// YogeshIn.city = "Madurai";

// Public & Private in Constructor

class UserIn2 {
  public email: string;
  private name: string;
  //   #name: string; in JS world
  private readonly city: string = "Bangalore";
  constructor(email: string, name: string) {
    this.email = email;
    this.name = name;
  }
}

const YogeshIn2 = new UserIn2("yogesh@gmail.com", "Yogesh");
// YogeshIn2.city // can't access since delclared as private

// Getter & Setter

class UserIn3 {
  //   private _courseCount = 1;
  protected _courseCount = 1;
  readonly city: string = "Bangalore";
  constructor(
    public email: string,
    public name: string,
    // private userId: string,
  ) {}

  private deleteToken() {
    console.log("Token deleted");
  }

  get getAppleEmail(): string {
    return `apple ${this.email}`;
  }

  get courseCount(): number {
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
  isFamily: boolean = true;
  changeCourseCount() {
    this._courseCount = 4;
  }
}

const YogeshIn3 = new UserIn3("yogesh@gmail.com", "Yogesh");
YogeshIn3.name;
