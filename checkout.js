import { renderOrderSummary } from "./orderSummary.js";
import { renderPaymentSummary } from "../paymentSummary.js";
import { loadProducts } from "../products.js";
//import "./cart-classes.js"

loadProducts(() => {
    renderOrderSummary();
    renderPaymentSummary();
})
