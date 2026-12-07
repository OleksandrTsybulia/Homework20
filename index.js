/* 1. Інформація про курс */

const course = {
  title: 'AI-Powered Full-Stack JavaScript Developer',
  teacher: 'Alona Harnyk',
  students: ['Maksym', 'Olexandr', 'Victoria', 'Anna', 'Vladyslav'],
  isActive: true,
  details: {
    duration: '8 months',
    level: 'Hard',
    format: 'Online',
  },
};
course.students.push('Ivan', 'Andrew');
course.isActive = false;
course.price = '5000';
course.details.startDate = '14 September';
delete course.details.format;

console.log(course.title);
console.log(course.teacher);
console.log(course.details.duration);
console.log(course['details']['duration']);
console.log(course);

/*2. Об'єкт користувача*/

const name = 'Olexandr';
const age = 25;
const city = 'Kropyvnytskyi';
const email = 'acybula125@gmail.com';

const user = {
  name: name,
  age: age,
  city: city,
  email: email,
  getInfo() {
    return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
  },
};

console.log(user.getInfo());

/*3. Управління замовленням*/

const order = {
  id: 101,
  customer: 'John',
  products: [
    { name: 'Laptop', price: 1200, quantity: 1 },
    { name: 'Mouse', price: 30, quantity: 2 },
    { name: 'Keyboard', price: 80, quantity: 1 },
  ],
  status: 'pending',

  addProduct(name, price, quantity) {
    this.products.push({ name: name, price: price, quantity: quantity });
  },
  changeStatus(newStatus) {
    this.status = newStatus;
  },
  getTotalPrice() {
    return this.products.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);
  },
};
order.addProduct('PlayStantion', 25000, 1);
console.log(order.products);

order.changeStatus('ready');
console.log(order.status);

console.log(order.getTotalPrice());

/* 4. Перебір властивостей об'єкта*/

const employee = {
  firstName: 'Anna',
  lastName: 'Smith',
  position: 'Developer',
  salary: 3000,
  department: 'IT',
};

for (const key in employee) {
  console.log(key);
}
for (const key in employee) {
  console.log(employee[key]);
}
console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

/*5. Власні та успадковані властивості*/

const vehicle = {
  wheels: 4,
  fuel: 'petrol',
  maxSpeed: 200,
};

const car = Object.create(vehicle);
console.log(vehicle);

car.brand = 'Audi';
car.model = 'A7';

for (const key in car) {
  console.log(car[key]);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(key);
  }
}
let carNew = car.hasOwnProperty('wheels');
console.log(carNew);

/*6. Налаштування властивостей об'єкта*/

const account = {
  username: 'developer',
  balance: 1500,
};

Object.defineProperty(account, 'role', {
  value: 'admin',
  writable: false,
  enumerable: false,
  configurable: false,
});

console.log(account);

for (const key in account) {
  console.log(key);
}
account.role = 'default user';
delete account.role;

const accountDescriptions = Object.getOwnPropertyDescriptors(account);
console.log(accountDescriptions);
