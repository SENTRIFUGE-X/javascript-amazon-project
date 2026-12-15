import { renderOrderSummary } from "./checkout/ordersummary.js";
import { renderPaymentSummary } from "./checkout/paymentsummary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import "../tests/data/17-car.js";
// import "../data/cart-class.js";
renderCheckoutHeader();
renderOrderSummary();
renderPaymentSummary();
