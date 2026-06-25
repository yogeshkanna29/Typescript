interface UserI {
  readonly dbId: number;
  email: string;
  userId: number;
  googleId?: string;
  //   startTrail: () => string;
  startTrail(): string;
  getCoupon(couponname: string, value: number): number;
}

interface UserI {
  githubToekn: string;
}

// const Yogesh: UserI = {
//   dbId: 22,
//   email: "yogesh@gmail.com",
//   userId: 2244,
//   role: "admin",
//   githubToekn: "github",
//   startTrail: () => {
//     return "trail started";
//   },
//   getCoupon: (name: "Yogesh29", off: 30) => {
//     return 10;
//   }
// };

interface AdminI extends UserI {
  role: "admin" | "ta" | "learner";
}

const YogesIh: AdminI = {
  dbId: 22,
  email: "yogesh@gmail.com",
  userId: 2244,
  role: "admin",
  githubToekn: "github",
  startTrail: () => {
    return "trail started";
  },
  getCoupon: (name: "Yogesh29", off: 30) => {
    return 10;
  },
};
