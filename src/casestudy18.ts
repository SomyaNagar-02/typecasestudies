
//1.
interface PaymentGateway {
    processPayment(amount:number): Promise<boolean>;
}

class BankTransferGateway implements PaymentGateway{
    async processPayment(amount: number): Promise<boolean> {
        console.log("processing payment of "+ amount);
        return true;
    }
}

//2.
class PaymentProcessor {
  constructor(private gateway: PaymentGateway) {}

  async pay(amount: number): Promise<void> {
    const success = await this.gateway.processPayment(amount);
    if (success) {
      console.log("Payment successful!");
    } else {
      console.log("Payment failed.");
    }
  }
}

//3.
class MockGatewayfail implements PaymentGateway {
  async processPayment(amount: number): Promise<boolean> {
    console.log("Mock processing payment of "+amount);
    return false;
  }
}

async function runpay(){
const bank=new BankTransferGateway();
const process1= new PaymentProcessor(bank);
await process1.pay(500);

const m = new MockGatewayfail();
const process2 = new PaymentProcessor(m);
await process2.pay(100);

}

runpay();