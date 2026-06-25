// const AISLE = 0;
// const MIDDLE = 1;
// const WINDOW = 2;

// if(seat === AISLE) {

// } // Wrong approach

// enum SeatChoice {
//     AISLE = 10,
//     MIDDLE = 22,
//     WINDOW,
//     FOURTH = 44
// }

// enum SeatChoice {
//   AISLE = "aisle",
//   MIDDLE = 3,
//   WINDOW,
//   FOURTH,
// }

const enum SeatChoice {
  AISLE = "aisle",
  MIDDLE = 3,
  WINDOW,
  FOURTH,
} // Recommended to use const

const hcSeat = SeatChoice.AISLE;
