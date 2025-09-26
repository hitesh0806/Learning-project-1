export const deliveryOptions = [{
    id: '1',
    deliverydate: 7,
    priceCents: 0,
},{
    id: '2',
    deliverydate: 3,
    priceCents: 499,
},{
    id: '3',
    deliverydate: 1,
    priceCents: 799,
}]

export function getDeliveryOption(deliveryOptionId){
    let deliveryOption;

    deliveryOptions.forEach((option) => {
    if(option.id === deliveryOptionId){
        deliveryOption = option
    }
    })
    return deliveryOption;
}