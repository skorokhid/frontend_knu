// ======= Завдання 1 =======
// Масив із 10 послуг
const services = [
  { id: 1, name: "Консультація психолога", doctorName: "Іваненко", usersMonth1: 230, usersMonth2: 250, price: 500, durationMin: 45 },
  { id: 2, name: "Консультація лікаря", doctorName: "Петров", usersMonth1: 300, usersMonth2: 280, price: 700, durationMin: 30 },
  { id: 3, name: "Дизайн консультація", doctorName: "Сидоренко", usersMonth1: 180, usersMonth2: 200, price: 500, durationMin: 60 },
  { id: 4, name: "Консультація дієтолога", doctorName: "Коваль", usersMonth1: 260, usersMonth2: 260, price: 400, durationMin: 40 },
  { id: 5, name: "Онлайн-терапія", doctorName: "Лисенко", usersMonth1: 350, usersMonth2: 370, price: 900, durationMin: 50 },
  { id: 6, name: "Консультація логопеда", doctorName: "Гнатюк", usersMonth1: 120, usersMonth2: 150, price: 400, durationMin: 35 },
  { id: 7, name: "Консультація стоматолога", doctorName: "Демчук", usersMonth1: 410, usersMonth2: 430, price: 900, durationMin: 25 },
  { id: 8, name: "Консультація окуліста", doctorName: "Тимошенко", usersMonth1: 190, usersMonth2: 180, price: 500, durationMin: 40 },
  { id: 9, name: "Консультація дерматолога", doctorName: "Орленко", usersMonth1: 170, usersMonth2: 175, price: 600, durationMin: 55 },
  { id: 10, name: "Психоаналіз", doctorName: "Мельник", usersMonth1: 260, usersMonth2: 290, price: 900, durationMin: 60 }
];

// 1. Сортування за вартістю
services.sort((a, b) => a.price - b.price);

// 2. Середня тривалість послуг однієї вартості
const avgDurations = {};
services.forEach(s => {
  if (!avgDurations[s.price]) avgDurations[s.price] = [];
  avgDurations[s.price].push(s.durationMin);
});
for (let price in avgDurations) {
  const avg = avgDurations[price].reduce((a, b) => a + b) / avgDurations[price].length;
  console.log(`Середня тривалість для вартості ${price}: ${avg.toFixed(1)} хв`);
}

// 3. Послуга з максимумом користувачів (місяць 1)
const maxService = services.reduce((max, s) => s.usersMonth1 > max.usersMonth1 ? s : max);
console.log("ID послуги з найбільшою популярністю:", maxService.id);

// 4. Додавання нової послуги
const newService = { id: 11, name: "Консультація з тайм-менеджменту", doctorName: "Данилюк", usersMonth1: 120, usersMonth2: 150, price: 500, durationMin: 45 };
if (Object.values(newService).some(v => !v)) {
  services.push(newService);
} else {
  const index = services.findIndex(s => s.price < newService.price);
  services.splice(index, 0, newService);
}
console.log("Оновлений список послуг:", services);

// 5. Оновлення вартості
const updated = services.map(s => {
  let newPrice = s.price;
  if (s.usersMonth1 < s.usersMonth2) newPrice *= 1.15;
  else if (s.usersMonth1 > s.usersMonth2) newPrice *= 0.95;
  return { name: s.name, price: newPrice.toFixed(2), doctorName: s.doctorName };
});
console.table(updated);

// ======= Завдання 2 =======
class User {
  constructor(lastName, firstName, age, education, purpose, date, time) {
    this.lastName = lastName;
    this.firstName = firstName;
    this.age = age;
    this.education = education;
    this.purpose = purpose;
    this.date = new Date(date);
    this.time = time;
  }
}

const users = [
  new User("Петров", "Іван", 35, "Вища", "співпраця", "2025-05-10", "10:30"),
  new User("Сидоренко", "Ольга", 28, "Середня", "скарга", "2025-05-11", "18:45"),
  new User("Гнатюк", "Марія", 22, "Вища", "пропозиція", "2025-04-14", "09:10"),
  new User("Лисенко", "Антон", 40, "Вища", "співпраця", "2025-05-12", "14:00"),
  new User("Мельник", "Андрій", 19, "Середня", "помилка на сайті", "2025-05-12", "21:30"),
  new User("Коваль", "Юрій", 32, "Вища", "співпраця", "2025-04-09", "16:15"),
  new User("Бондар", "Ірина", 45, "Вища", "пропозиція", "2025-05-10", "11:00"),
  new User("Тимошенко", "Оксана", 26, "Вища", "скарга", "2025-05-12", "15:30"),
  new User("Орленко", "Микита", 30, "Середня", "співпраця", "2025-04-08", "08:45"),
  new User("Демчук", "Наталія", 24, "Вища", "пропозиція", "2025-05-13", "12:00"),
];

// 1. Користувачі травня о 10–15 годині
const filtered = users.filter(u => u.date.getMonth() === 4 && parseInt(u.time) >= 10 && parseInt(u.time) <= 15);
console.log("Користувачі, що звернулись у травні в робочий час:", filtered);

// 2. Мінімальний вік
const minUser = users.reduce((min, u) => u.age < min.age ? u : min);
console.log(`Мінімальний вік: ${minUser.age}, освіта: ${minUser.education}, ім’я: ${minUser.firstName}`);

// 3. Поділ на класи
const classes = { робочий: [], неробочий: [] };
users.forEach(u => {s
  const hour = parseInt(u.time);
  if (hour >= 9 && hour < 17) classes.робочий.push(u);
  else classes.неробочий.push(u);
});
const avg = arr => arr.reduce((a, b) => a + b.age, 0) / arr.length;
console.log(`Робочий час: ${classes.робочий.length} користувачів, середній вік: ${avg(classes.робочий).toFixed(1)}`);
console.log(`Неробочий час: ${classes.неробочий.length} користувачів, середній вік: ${avg(classes.неробочий).toFixed(1)}`);

// 4. Сортування за прізвищем
users.sort((a, b) => a.lastName.localeCompare(b.lastName));
users.forEach(u => console.log(`${u.lastName} — мета: ${u.purpose}`));

  
