"use strict";
class Customr {
    update(msg) {
        console.log("Customer:", msg);
    }
}
class Inventory {
    update(msg) {
        console.log("Inventory:", msg);
    }
}
class PromotionSystem {
    update(message) {
        console.log("Promotion: Drink served Get 10% OFF");
    }
}
class DrinkOrder {
    constructor() {
        this.observers = [];
    }
    addObserver(observer) {
        this.observers.push(observer);
    }
    notifyAll(message) {
        for (const obs of this.observers) {
            obs.update(message);
        }
    }
    serveDrink() {
        this.notifyAll("Drink served");
    }
}
const order = new DrinkOrder();
order.addObserver(new Customr());
order.addObserver(new PromotionSystem());
order.serveDrink();
