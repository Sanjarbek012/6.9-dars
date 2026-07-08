// 1. Utility Types bilan ishlash

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

// Partial
type UpdateProduct = Partial<Product>;

// Readonly
type ReadonlyProductType = Readonly<Product>;

const sampleProduct: ReadonlyProductType = {
  id: 1,
  name: "Noutbuk",
  price: 1500,
  description: "Kuchli va tez noutbuk",
};

function updateProduct(product: Product, updates: UpdateProduct): Product {
  return { ...product, ...updates };
}

// 2. Namespace bilan ishlash

namespace MathOperations {
  export function add(a: number, b: number): number {
    return a + b;
  }
  export function subtract(a: number, b: number): number {
    return a - b;
  }
  export function multiply(a: number, b: number): number {
    return a * b;
  }
}

// 3. Decoratorlar bilan ishlash

function LogClass(constructor: Function) {
  console.log("Class initialized");
}

function LogMethod(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(
      `"${propertyKey}" metodi chaqirildi. Argumentlar: ${JSON.stringify(args)}`,
    );
    return original.apply(this, args);
  };
  return descriptor;
}

@LogClass
class Calculator {
  @LogMethod
  sum(a: number, b: number): number {
    return a + b;
  }
}

const calc = new Calculator();
calc.sum(4, 6);

// 4. Generics bilan ishlash

function filterByProperty<T>(items: T[], key: keyof T, value: any): T[] {
  return items.filter((item) => item[key] === value);
}

const products: Product[] = [
  { id: 1, name: "Telefon", price: 800, description: "Smartfon" },
  { id: 2, name: "Noutbuk", price: 1500, description: "Kuchli noutbuk" },
  { id: 3, name: "Sichqoncha", price: 20, description: "Simsiz sichqoncha" },
  { id: 4, name: "Klaviatura", price: 20, description: "Mexanik klaviatura" },
];

// 5. Utility Types + Decorators bilan ishlash

function ValidateString(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    for (const arg of args) {
      if (typeof arg !== "string") {
        throw new Error(
          `Xatolik: "${propertyKey}" metodiga faqat string qiymat berilishi kerak`,
        );
      }
    }
    return original.apply(this, args);
  };
  return descriptor;
}

class User {
  id: number;
  name: string;
  email: string;

  constructor(id: number, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  @ValidateString
  setName(name: string) {
    this.name = name;
    console.log(`Ism yangilandi: ${name}`);
  }
}

function updateUserData(user: User, updates: Partial<User>): User {
  return Object.assign(
    Object.create(Object.getPrototypeOf(user)),
    user,
    updates,
  );
}

const user1 = new User(1, "Ali", "ali@mail.com");
console.log(updateUserData(user1, { name: "Vali" }));
try {
  user1.setName(123 as any); // Xatolik chiqaradi
} catch (e: any) {
  console.log(e.message);
}

// 6. Unknown va Never

function doubleIfNumber(value: unknown): number | string {
  if (typeof value === "number") {
    return value * 2;
  }
  return "Qiymat son emas";
}

function assertNever(value: never): never {
  throw new Error(`Kutilmagan qiymat: ${JSON.stringify(value)}`);
}

type Status = "active" | "inactive";

function handleStatus(status: Status): string {
  switch (status) {
    case "active":
      return "Faol";
    case "inactive":
      return "Nofaol";
    default:
      return assertNever(status);
  }
}

// 7. Custom Utility Type bilan ishlash

type ExcludeKeys<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

type UserWithoutEmail = ExcludeKeys<User, "email">;

const userPreview: UserWithoutEmail = {
  id: 1,
  name: "Ali",
  setName: user1.setName,
};

// 8. Asinxron generik dekorator

function LogAsync(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = async function (...args: any[]) {
    console.log(`Asinxron metod "${propertyKey}" chaqirildi`);
    const result = await original.apply(this, args);
    console.log(`Natija: ${JSON.stringify(result)}`);
    return result;
  };
  return descriptor;
}

class DataService {
  @LogAsync
  async fetchData(): Promise<{ message: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: "Ma'lumot muvaffaqiyatli olindi" });
      }, 1000);
    });
  }
}

const service = new DataService();
service.fetchData();

// IKKINCHI TOPSHIRIQ

@LogClass
class Fetcher {
  @LogAsync
  async fetchData(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Server javobi 1 soniyadan so'ng keldi");
      }, 1000);
    });
  }
}

const fetcher = new Fetcher();
fetcher.fetchData();

interface UserFull {
  id: number;
  name: string;
  email: string;
  password: string;
}

type UserSafe = ExcludeKeys<UserFull, "password">;

const fullUser: UserFull = {
  id: 1,
  name: "Ali",
  email: "ali@mail.com",
  password: "maxfiy123",
};

const safeUser: UserSafe = {
  id: fullUser.id,
  name: fullUser.name,
  email: fullUser.email,
};

// Unknown parametr qabul qiladigan funksiya

function describeValue(value: unknown): string {
  if (typeof value === "string") {
    return `Bu string: "${value}"`;
  }
  if (typeof value === "number") {
    return `Bu son: ${value}`;
  }
  if (Array.isArray(value)) {
    return `Bu array, uzunligi: ${value.length}`;
  }
  return "Noma'lum turdagi qiymat";
}

// Pick<T, K> orqali id va name bilan ishlaydigan interfeys
type UserBasicInfo = Pick<UserFull, "id" | "name">;

// Timestamp

function Timestamp(target: any) {
  Object.defineProperty(target.prototype, "createdAt", {
    get() {
      return this._createdAt ?? (this._createdAt = new Date());
    },
    configurable: true,
    enumerable: true,
  });
}

@Timestamp
class BasicUser implements UserBasicInfo {
  id: number;
  name: string;
  declare createdAt: Date;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}

const basicUser = new BasicUser(1, "Ali");
console.log(basicUser.id, basicUser.name, basicUser.createdAt);

// Product array'ida generik funksiya: price > 100

function filterByPredicate<T>(
  items: T[],
  predicate: (item: T) => boolean,
): T[] {
  return items.filter(predicate);
}

// Readonly dekoratori

function ReadonlyProp(target: any, propertyKey: string) {
  const backingField = `_${propertyKey}`;
  Object.defineProperty(target, propertyKey, {
    get() {
      return this[backingField];
    },
    set(value: any) {
      if (this[backingField] === undefined) {
        this[backingField] = value;
      } else {
        throw new Error(
          `Xatolik: "${propertyKey}" xususiyati faqat o'qish uchun (readonly)`,
        );
      }
    },
    configurable: true,
    enumerable: true,
  });
}

class Config {
  @ReadonlyProp
  declare appName: string;

  constructor(appName: string) {
    this.appName = appName;
  }
}

const config = new Config("MyApp");
console.log(config.appName);
try {
  config.appName = "NewApp";
} catch (e: any) {
  console.log(e.message);
}

// Namespace

namespace MathOperations {
  export function divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Xatolik: nolga bo'lish mumkin emas");
    }
    return a / b;
  }
}

try {
  MathOperations.divide(10, 0);
} catch (e: any) {
  console.log(e.message);
}