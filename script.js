console.log(5.7 + 2.3);
  console.log((5.7 - 2.3).toFixed(1));
  console.log(5.7 * 2.3);

  console.log(-15 + 8);

  let num = +"125";
  console.log(num, typeof num);

  console.log(157 % 12);

  console.log(7 ** 2, 7 ** 3);

  console.log(5 + 3 * 4 ** 2);

  const firstName = "Арыстан";
  const lastName = "Гинаятов";
  const city = "Кокшетау";

  const fullName = firstName + " " + lastName;
  console.log(fullName);

  console.log("JavaScript".length);

  const age = 17;
  console.log(`Меня зовут ${firstName}, мне ${age} лет`);

  console.log(`ВИЗИТНАЯ КАРТОЧКА
ФИО: ${fullName}
Группа: РПО-25-1
Город: ${city}
Телефон: +7 700 000 00 00`);

  console.log("Имя:\tАрыстан\nГород:\tКокшетау");

  let empty;
  console.log(empty);

  let nothing = null;
  console.log(nothing);

  const isStudent = true;
  const isTeacher = false;
  console.log(isStudent, isTeacher);

  console.log("Hello" * 5);

  console.log(100 / 0, -100 / 0);

  const student = { name: "Арыстан",
    group: "РПО-25-1",
    course:2
};
console.log(student);
console.log(typeof 42);
console.log(typeof "New York");
console.log(typeof false);
console.log(typeof undefined);
console.log(typeof null);
//let a = 6;
//console.log(A);
//const b = 9;
//b = 7;
//console.log(a + b + c); // три ошибки
let a = 6;
console.log(a);
const b = 9;
// b = 7; // ошибка
let c = 3;
console.log(a + b + c);
const PI = 3.14159;
const r = 5;
console.log(PI * r ** 2);

console.log( "10" + 5);
console.log("10" - 5);

console.log(+("25") + +("40"));

console.log(+("abc"));

console.log(parseFloat("15.75"));

console.log(parseInt("250px"));

let s1 = String(2026);
console.log(s1, typeof s1);

let w1 = 12;
let e1 = 34;
console.log(String(w1) + String(e1));

console.log(Boolean(0), 
Boolean(1), 
Boolean(""), 
Boolean("Hello"));
console.log(Boolean("0"), Boolean("false"));

let p1 = "Programming";
console.log(p1[0], p1[2], p1[4]);
let p2 = "JavaScr";
p2[0] = "L";
console.log(p2);
p2 = "L" + p2.slice(1);
console.log(p2);
const uName = "Арыстан";
console.log(uName[uName.length - 1]);
let sum = '12345';
console.log(+sum[0] + +sum[1] + +sum[2] + +sum[3] + +sum[4]);
let l1 = String(352);
console.log(l1[0] * l1[1] *l1[2]);
let ll = 20;
ll = ll + 10;
ll = ll - 5;
console.log(ll);
let ll1 = 10;
ll1 += 5;
ll1 -= 4;
ll1 *= 3;
ll1 /= 2;
console.log(ll1);
let rr = 5;
rr++; console.log(rr);
rr--; console.log(rr);
let rr1 = 7;
console.log(++rr1);
let br = 7;
console.log(br++); 
console.log(br);
console.log(0.1 + 0.2);
console.log(+(0.1 + 0.2).toFixed(1));
let Name = prompt("Введите ваше имя:");
let Age = prompt("Введите ваш возраст:");
console.log('Имя: ' + Name, 'Возраст: ' + Age);
let nn1 = prompt("Number 1 pls:");
let nn2 = prompt("Number 2 pls:");
console.log(+nn1 + +nn2);
let Name1 = "Имя:Арыстан"
let Group = "Группа:РПO-25-1"
document.write('<p>' + Name1 + '</p><br><p>' + Group + '</p>');
//let price = "100;
//let qty = prompt("Введите количество:");
//let total = price * qty
//cosole.log(total); 
//const discount = 0.1;
//discount = 0.2;

let price = 100;
let qty = +prompt("Введите количество:");
let total = price * qty;
console.log(total);
let discount = 0.1;
discount = 0.2;

let nop1 = +prompt("Первое число:");
let nop2 = +prompt("Второе число:");
console.log(`${nop1} + ${nop2} = ${nop1 + nop2}`);
console.log(`${nop1} - ${nop2} = ${nop1 - nop2}`);
console.log(`${nop1} * ${nop2} = ${nop1 * nop2}`);
console.log(`${nop1} / ${nop2} = ${nop2 === 0 ? "на 0 делить нельзя" : nop1 / nop2}`);
let sh1 = "Ширина:"
let sh2 = "Высота:"
let s = sh1 * sh2;
let pp = 2 * (sh1 + sh2);
let dd = Math.sqrt(sh1 * sh1 + sh2 * sh2);
console.log("Площадь:,s");
console.log("Периметр:,pp");
console.log("Диагональ:,dd");