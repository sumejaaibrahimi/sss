class PaymentMethod{
    constructor(amount){
        this.amount=amount
    }
    processPayment(){
        console.log("Processing payment")
    }
}

class CreditCard extends PaymentMethod{
    processPayment(){
        super.processPayment();
        console.log(`The sum of ${this.amount} is being transfered to your Card`)
    }
}
class PayPal extends PaymentMethod{
     processPayment(){
        super.processPayment();
        console.log(`The sum of ${this.amount} is being transfered to your PayPal`)
    }
}

const myCard= new CreditCard(50);
myCard.processPayment();

const myPayPal=new PayPal(150);
myPayPal.processPayment();
