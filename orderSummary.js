import {cart, removeproduct, updateDeliveryOption} from "./cart.js"
import { products, getProduct } from "./products.js";
import {hello} from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions, getDeliveryOption } from "./deliveryoptions.js";
import { formatCurrency } from "./priceCents.js";
import { renderPaymentSummary } from "../paymentSummary.js";

hello();

export function renderOrderSummary(){
  let cartSummary='';
  cart.forEach((cartitem) => {
      const productId = cartitem.productId;

      const matchingItem = getProduct(productId);

      const deliveryoptionid = cartitem.deliveryOptionId;

      const deliveryoption = getDeliveryOption(deliveryoptionid);

    const today_date = dayjs();
    const deliver_date = today_date.add(deliveryoption.deliverydate, 'days');
    const datestring = deliver_date.format('dddd, MMMM D');

      cartSummary+=`
      <div class="cart-item-container js-cart-item-container js-cart-item-container-${matchingItem.id}">
          <div class="delivery-date">
            Delivery date: ${datestring}
          </div>

          <div class="cart-item-details-grid">
            <img class="product-image"
              src=${matchingItem.image}>

            <div class="cart-item-details">
              <div class="product-name">
                ${matchingItem.name}
              </div>
              <div class="product-price">
                $${((matchingItem.priceCents)/100).toFixed(2)}
              </div>
              <div class="product-quantity js-product-quantity-${matchingItem.id}">
                <span>
                  Quantity: <span class="quantity-label">${cartitem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary">
                  Update
                </span>
                <span class="delete-quantity-link link-primary js-delete-button
                js-delete-button-${matchingItem.id}" data-delete_btn-id="${matchingItem.id}">
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliverydateHTML(matchingItem, cartitem)}
            </div>
          </div>
        </div>
      `;
  })
  document.querySelector('.order-summary').innerHTML=cartSummary;

  function deliverydateHTML(matchingItem, cartitem){
      let html = '';
  deliveryOptions.forEach((deliveryOption) => {

    const today_date = dayjs();
    const deliver_date = today_date.add(deliveryOption.deliverydate, 'days');
    const datestring = deliver_date.format('dddd, MMMM D');

    const priceString = deliveryOption.priceCents === 0
    ? 'FREE'
    : `$${formatCurrency(deliveryOption.priceCents)}`
    
    const isChecked = deliveryOption.id === cartitem.deliveryOptionId;

    html +=
      `
              <div class="delivery-option js-delivery-option"
              data-product-id="${matchingItem.id}"
              data-delivery-option-id="${deliveryOption.id}">
                <input type="radio" ${isChecked ? 'checked' : ''}
                  class="delivery-option-input"
                  name="delivery-option-${matchingItem.id}">
                <div>
                  <div class="delivery-option-date">
                    ${datestring}
                  </div>
                  <div class="delivery-option-price">
                    ${priceString} - Shipping
                  </div>
                </div>
              </div>
      `
    })
    return html;
  }

  document.querySelectorAll('.js-delete-button').forEach((button) => {
    button.addEventListener('click', () => {
      const dlt_btn_id = button.dataset.delete_btnId;
      removeproduct(dlt_btn_id);
    
      const container = document.querySelector(`.js-cart-item-container-${dlt_btn_id}`);
      container.remove();
      renderPaymentSummary();
    })
  })

  document.querySelectorAll(".js-delivery-option")
    .forEach((element) => {
      element.addEventListener('click', () => {
        const{productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      })
  });
};
//renderOrderSummary();