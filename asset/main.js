// ============================
// ======== 1-masala ==========
// ============================
// const user = {
//   name: "Ali",
//   age: 25,
// };
// function getInfo(user) {
//   return `Foydalanuvchi ismi: ${user.name}, yoshi: ${user.age}`;
// }
// console.log(getInfo(user));
// ============================
// ======== 2-masala ==========
// ============================
// const product = {
//   name: "Telefon",
//   price: 1000,
// };
// function addTax(product) {}
// console.log(product);
// ============================
// ======== 3-masala ==========
// ============================
// const car = {
//   model: "Cobalt",
//   year: 2022,
//   color: "oq",
// };
// function carInfo(car) {
//   return `Bu ${car.color} rangli ${car.model} ,${car.year}-yil`;
// }
// console.log(carInfo(car));
// ============================
// ======== 4-masala ==========
// ============================
// function hasEmail(user) {
//   return !!user.email;
// }
// const user1 = { name: "Fayzullo", email: "fayzulloalisherov474@gmail.com" };
// const user2 = { name: "Fayzullo" };
// console.log(hasEmail(user1));
// console.log(hasEmail(user2));
// ============================
// ======== 5-masala ==========
// ============================
// const employees = {
//   name: "Ali",
//   salary_1: 1000,
//   name: "Vali",
//   salary_2: 1500,
// };
// function getTotalSalary(employees) {
//   return employees.salary_1 + employees.salary_2;
// }
// console.log(getTotalSalary(employees));
// ============================
// ======== 6-masala ==========
// ============================
// const car = {
//   model: "Cobalt",
//   destance: 150,
//   time: 3,
// };

// function calculateSpeed(car) {
//   car.speed = car.destance / car.time;
//   return car;
// }
// console.log(calculateSpeed(car));
// ============================
// ======== 7-masala ==========
// ============================
// const worker = {
//   name: "Fayzullo",
//   start: 9,
//   end: 18,
// };
// function calculateWorkTime(worker) {
//   worker.hoursWorked = worker.end - worker.start;
//   return worker;
// }
// console.log(calculateWorkTime(worker));
// ============================
// ======== 8-masala ==========
// ============================
// function calculateVolume(cube) {
//   cube.volume = Math.pow(cube.side, 3);
//   return cube;
// }
// const result = calculateVolume({ side: 4 });

// console.log(result);
// ============================
// ======== 9-masala ==========
// ============================
// const user = { username: "test", password: "12345678" };

// let uzunlik = user.password.length;
// function isPasswordStrong(user) {
//   if (uzunlik < 8) {
//     user.isStrong = false;
//     return user;
//   } else {
//     user.isStrong = true;
//     return user;
//   }
// }
// console.log(isPasswordStrong(user));
// ============================
// ======== 10-masala =========
// ============================
// function calculateBirthYear(person) {
//   const year = 2025;
//   person.birthYear = year - person.age;
//   return person;
// }
// const result = calculateBirthYear({ name: "Fayzullo", age: 15 });
// console.log(result);
// { name: "Laylo", age: 20, birthYear: 2005 }
// ============================
// ======== 11-masala =========
// ============================
// function updateUser(user) {
//   if (Object.isFrozen(user)) {
//     return "Object is frozen";
//   }
//   return "Object is not frozen";
// }

// const user = Object.freeze({ name: "Ulug'bek", age: 20 });
// console.log(updateUser(user));

// const unfrozenUser = { name: "Fayzullo", age: 15 };
// console.log(updateUser(unfrozenUser));
// ============================
// ======== 12-masala =========
// ============================
// const car = Object.freeze({
//   model: "Malibu",
// });

// function updateUser(user) {
//   if (Object.isFrozen(user)) {
//     return "frozen";
//   } else {
//     return "not frozen";
//   }
// }
// console.log(updateUser(car));
// ============================
// ======== 13-masala =========
// ============================
// const person = { name: "Ali" };
// Object.seal(person);

// function addProperty(obj, key, value) {
//   if (Object.isSealed(obj)) {
//     return "Cannot add new property";
//   } else {
//     obj[key] = value;

//     return obj;
//   }
// }

// console.log(addProperty(person, "age", 25));
// ============================
// ======== 14-masala =========
// ============================
// const phone = Object.seal({
//   brand: "iPhone",
// });
// const notSealPhone = {
//   brand: "Redmi",
// };

// function isItSealed(obj) {
//   if (Object.isSealed(obj)) {
//     return "Sealed";
//   } else {
//     return "Not sealed";
//   }
// }

// console.log(isItSealed(phone));
// console.log(isItSealed(notSealPhone));
// ============================
// ======== 15-masala =========
// ============================
// const book = { title: "JS Fundamentals", author: "Mirzo" };

// function checkProperty(obj, key) {
//   return key in obj;
// }

// const result = checkProperty(book, "author");

// console.log(result);
