"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class BankTransferGateway {
    processPayment(amount) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("processing payment of " + amount);
            return true;
        });
    }
}
//2.
class PaymentProcessor {
    constructor(gateway) {
        this.gateway = gateway;
    }
    pay(amount) {
        return __awaiter(this, void 0, void 0, function* () {
            const success = yield this.gateway.processPayment(amount);
            if (success) {
                console.log("Payment successful!");
            }
            else {
                console.log("Payment failed.");
            }
        });
    }
}
//3.
class MockGatewayfail {
    processPayment(amount) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Mock processing payment of " + amount);
            return false;
        });
    }
}
function runpay() {
    return __awaiter(this, void 0, void 0, function* () {
        const bank = new BankTransferGateway();
        const process1 = new PaymentProcessor(bank);
        yield process1.pay(500);
        const m = new MockGatewayfail();
        const process2 = new PaymentProcessor(m);
        yield process2.pay(100);
    });
}
runpay();
