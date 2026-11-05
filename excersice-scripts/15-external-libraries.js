import dayjs from "https://cdn.jsdelivr.net/npm/dayjs@1.11.9/+esm";
let today = dayjs();
const fiveDaysFromNow = today.add(5, "days");

console.log(fiveDaysFromNow.format("MMMM D"));

const oneMonthFromNow = today.add(1, "month");
console.log(oneMonthFromNow.format("MMMM D"));

const oneMonthAgo = today.subtract(1, "month");
console.log(oneMonthAgo.format("MMMM D"));

console.log(today.format("dddd"));

let date = dayjs();
date = dayjs().add(2, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));

date = dayjs().add(4, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));

date = dayjs().add(6, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));

date = dayjs().add(5, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));

date = dayjs().add(3, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));

date = dayjs().add(1, "days");
console.log(date.format("dddd, MMMM D"));
console.log(isWeekend(date));
export function isWeekend(date) {
  const dayOfWeek = date.format("dddd");
  return dayOfWeek === "Saturday" || dayOfWeek === "Sunday";
}

const numbers = [5, 10, 15];

const result = numbers.reduce((total, number) => {
  return total + number;
}, 0);

console.log(result);
