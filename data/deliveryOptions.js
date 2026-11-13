import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 7,
    priceCents: 999,
  },
];

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });

  // if (!deliveryOption) {
  //   console.error("Delivery option not found:", deliveryOptionId);
  //   return;
  // }

  return deliveryOption || deliveryOptions[0]; // Return the first option as a default if not found
}

function isWeekend(date) {
  const dayOfWeek = date.format("dddd");
  return dayOfWeek === "Saturday" || dayOfWeek === "Sunday";
}

export function calculateDeliveryDate(deliveryOption) {
  // const today = dayjs();
  // const deliveryDate = today.add(deliveryOption.deliveryDays, "days");
  // const dateString = deliveryDate.format("dddd, MMMM D");
  // return dateString;

  let remainingDay = deliveryOption.deliveryDays;
  let deliveryDate = dayjs();

  while (remainingDay > 0) {
    deliveryDate = deliveryDate.add(1, "day");

    if (!isWeekend(deliveryDate)) {
      remainingDay--;
    }
  }

  const dateString = deliveryDate.format("dddd, MMMM D");
  return dateString;
}

export function validDeliveryOption(deliveryOptionId) {
  let found = false;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      found = true;
    }
  });

  return found;
}
