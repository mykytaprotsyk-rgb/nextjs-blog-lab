// ==========================================

 abstract class Vehicle {
  // Інкапсульовані спільні змінні
  private _brand: string;
  private _model: string;
  private _speed: number = 0;

  // Конструктори (Поліморфізм/Гнучкість)
  constructor();
  constructor(brand: string, model: string);
  constructor(brand?: string, model?: string) {
    this._brand = brand || "Unknown";
    this._model = model || "Unknown";
  }

  // Геттери та Сеттери (Інкапсуляція)
  public get brand(): string { return this._brand; }
  public set brand(value: string) { this._brand = value; }

  public get model(): string { return this._model; }
  public set model(value: string) { this._model = value; }

  public get speed(): number { return this._speed; }
  protected set speed(value: number) { this._speed = value; }

  // 4 Декларовані функціональні методи
  public abstract startEngine(keyType: string): boolean;
  public abstract stopEngine(): void;
  public abstract refuel(amount: number): string;
  public abstract performMaintenance(type: string): string;

  // 2 Власні функціональні методи базового класу
  public accelerate(amount: number): number {
    this._speed += amount;
    return this._speed;
  }

  public brake(amount: number): number {
    this._speed = Math.max(0, this._speed - amount);
    return this._speed;
  }
}

// ==========================================
// 2. КЛАСИ СПАДКОЄМЦІ (4 КЛАСИ)
// ==========================================

// --- Спадкоємець 1: Car (Легковий автомобіль) ---

class Car extends Vehicle {
  private _doorsCount: number;
  private _isElectric: boolean;
  private _trunkCapacity: number;
  private _selectedGear: number = 0;

  constructor();
  constructor(brand: string, model: string, doors: number, electric: boolean, trunk: number);
  constructor(brand?: string, model?: string, doors?: number, electric?: boolean, trunk?: number) {
    super(brand!, model!);
    this._doorsCount = doors || 4;
    this._isElectric = electric || false;
    this._trunkCapacity = trunk || 450;
  }

  public startEngine(keyType: string): boolean { return keyType === "smart"; }
  public stopEngine(): void { this.speed = 0; }
  public refuel(amount: number): string { return `Charged or filled with ${amount} liters.`; }
  public performMaintenance(type: string): string { return `Car service: ${type} done.`; }

  // 3 Власні методи
  public openTrunk(action: boolean): string { return action ? "Trunk opened" : "Trunk closed"; }
  public changeGear(gear: number): void { this._selectedGear = gear; }
  public toggleEcoMode(active: boolean): boolean { return active; }
}

// --- Спадкоємець 2: Truck (Вантажівка) ---

    class Truck extends Vehicle {
  private _maxPayload: number;
  private _cargoType: string;
  private _isTrailerAttached: boolean = false;
  private _currentWeight: number = 0;

  constructor();
  constructor(brand: string, model: string, maxPayload: number, cargoType: string);
  constructor(brand?: string, model?: string, maxPayload?: number, cargoType?: string) {
    super(brand!, model!);
    this._maxPayload = maxPayload || 10000;
    this._cargoType = cargoType || "General";
  }

  public startEngine(keyType: string): boolean { return keyType === "heavy-key"; }
  public stopEngine(): void { this.speed = 0; }
  public refuel(amount: number): string { return `Filled with ${amount}L of diesel.`; }
  public performMaintenance(type: string): string { return `Truck inspection: ${type} done.`; }

  // 3 Власні методи
  public loadCargo(weight: number): boolean {
    if (this._currentWeight + weight <= this._maxPayload) {
      this._currentWeight += weight;
      return true;
    }
    return false;
  }
  public attachTrailer(status: boolean): void { this._isTrailerAttached = status; }
  public dumpCargo(): string { this._currentWeight = 0; return "Cargo dumped."; }
}

// --- Спадкоємець 3: Motorcycle (Мотоцикл) ---

    class Motorcycle extends Vehicle {
  private _hasSidecar: boolean;
  private _bikeType: "sport" | "cruiser" | "enduro";
  private _driveChainType: string;
  private _isHelmetLocked: boolean = true;

  constructor();
  constructor(brand: string, model: string, sidecar: boolean, type: "sport" | "cruiser" | "enduro", chain: string);
  constructor(brand?: string, model?: string, sidecar?: boolean, type?: "sport" | "cruiser" | "enduro", chain?: string) {
    super(brand!, model!);
    this._hasSidecar = sidecar || false;
    this._bikeType = type || "sport";
    this._driveChainType = chain || "O-ring";
  }

  public startEngine(keyType: string): boolean { return keyType === "standard-key"; }
  public stopEngine(): void { this.speed = 0; }
  public refuel(amount: number): string { return `Filled ${amount}L gasoline.`; }
  public performMaintenance(type: string): string { return `Moto check: ${type}`; }

  // 3 Власні методи
  public doWheelie(isSafe: boolean): string { return isSafe ? "Wheelie success!" : "Crash!"; }
  public toggleHelmetLock(unlock: boolean): void { this._isHelmetLocked = !unlock; }
  public adjustChain(tension: number): string { return `Chain adjusted to ${tension}mm`; }
}

// --- Спадкоємець 4: Bus (Автобус) ---

class Bus extends Vehicle {
  private _passengerCapacity: number;
  private _isDoubleDecker: boolean;
  private _currentPassengers: number = 0;
  private _routeNumber: string;

  constructor();
  constructor(brand: string, model: string, capacity: number, doubleDecker: boolean, route: string);
  constructor(brand?: string, model?: string, capacity?: number, doubleDecker?: boolean, route?: string) {
    super(brand!, model!);
    this._passengerCapacity = capacity || 50;
    this._isDoubleDecker = doubleDecker || false;
    this._routeNumber = route || "N/A";
  }

  public startEngine(keyType: string): boolean { return keyType === "bus-card"; }
  public stopEngine(): void { this.speed = 0; }
  public refuel(amount: number): string { return `Refueled methane: ${amount} m3`; }
  public performMaintenance(type: string): string { return `Bus safety test: ${type}`; }

  // 3 Власні методи
  public boardPassengers(count: number): number {
    if (this._currentPassengers + count <= this._passengerCapacity) {
      this._currentPassengers += count;
    }
    return this._currentPassengers;
  }
  public openDoors(front: boolean): string { return `Doors opened: ${front ? "Front" : "All"}`; }
  public assignRoute(route: string): void { this._routeNumber = route; }
}

// ==========================================
// ДЕМОНСТРАЦІЯ РОБОТИ
// ==========================================
const myCar = new Car("Tesla", "Model 3", 4, true, 500);
console.log(`Vehicle: ${myCar.brand} ${myCar.model}`);
console.log(`Engine Start: ${myCar.startEngine("smart")}`);
console.log(`Accelerating... New Speed: ${myCar.accelerate(50)} km/h`);
console.log(myCar.openTrunk(true));
