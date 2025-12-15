function Cart(cart_name){
const cart = {

    cartItems : undefined,

    loadFromStorage(){
    this.cartItems = JSON.parse(localStorage.getItem(cart_name));
    if(!this.cartItems){
    this.cartItems=[
        {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: '1',
    },
    {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: '2',
    }
    ];
    }
    },  

    saveToStorage(){
    localStorage.setItem(cart_name, JSON.stringify(this.cartItems));
    },

    addtocart(productId){
    let matchingItem;

    this.cartItems.forEach((item)=>{
        if (productId === item.productId){
        matchingItem=item;
        }})
        if(matchingItem){
        matchingItem.quantity+=1;
        }
        else{
            this.cartItems.push({
                    productId : productId,
                    quantity : 1,
                    deliveryOptionId: '1',
            })
        }

    this.saveToStorage();
    console.log(this.cartItems);
    },

     removeproduct(dlt_btn_id){
    const newcart = [];

    this.cartItems.forEach((cartitem) => {
        if(cartitem.productId !== dlt_btn_id){
        newcart.push(cartitem);
        }
    })
    this.cartItems = newcart;
    this.saveToStorage();
    },

    updateDeliveryOption(productId, deliveryOptionId){
        let matchingItem;

    this.cartItems.forEach((item)=>{
        if (productId === item.productId){
        matchingItem=item;
        }})

        matchingItem.deliveryOptionId = deliveryOptionId;
        this.saveToStorage();
    }
}

cart.loadFromStorage();
return cart;

}

const normal_cart = Cart('cart');
const buisnessCart = Cart('buisnessCart');




normal_cart.addtocart("3ebe75dc-64d2-4137-8860-1f5a963e534b");
console.log('Oops Testing-1',normal_cart);
console.log('Oops Testing-2',buisnessCart);