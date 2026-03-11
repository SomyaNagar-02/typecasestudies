interface Observer {
  update(msg: string): void;
}

class Customr implements Observer {
  update(msg: string) {
    console.log("Customer:", msg);
  }
}

class Inventory implements Observer {
  update(msg: string) {
    console.log("Inventory:", msg);
  }
}

class PromotionSystem implements Observer {
  update(message: string): void {
    console.log("Promotion: Drink served Get 10% OFF");
  }
}

class DrinkOrder {
  private observers: Observer[] = [];

  addObserver(observer: Observer): void {
    this.observers.push(observer);
  }

  notifyAll(message: string): void {
    for (const obs of this.observers) {
      obs.update(message);
    }
  }

  serveDrink(): void {
    this.notifyAll("Drink served");
  }
}

const order = new DrinkOrder();

order.addObserver(new Customr());
order.addObserver(new PromotionSystem());
order.serveDrink();

