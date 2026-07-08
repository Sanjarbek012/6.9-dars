"use strict";
// 1. Utility Types bilan ishlash
Object.defineProperty(exports, "__esModule", { value: true });
const sampleProduct = {
    id: 1,
    name: "Noutbuk",
    price: 1500,
    description: "Kuchli va tez noutbuk",
};
function updateProduct(product, updates) {
    return { ...product, ...updates };
}
// 2. Namespace bilan ishlash
var MathOperations;
(function (MathOperations) {
    function add(a, b) {
        return a + b;
    }
    MathOperations.add = add;
    function subtract(a, b) {
        return a - b;
    }
    MathOperations.subtract = subtract;
    function multiply(a, b) {
        return a * b;
    }
    MathOperations.multiply = multiply;
})(MathOperations || (MathOperations = {}));
// 3. Decoratorlar bilan ishlash
function LogClass(constructor) {
    console.log("Class initialized");
}
function LogMethod(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`"${propertyKey}" metodi chaqirildi. Argumentlar: ${JSON.stringify(args)}`);
        return original.apply(this, args);
    };
    return descriptor;
}
@LogClass
class Calculator {
    @LogMethod
    sum(a, b) {
        return a + b;
    }
}
const calc = new Calculator();
calc.sum(4, 6);
// 4. Generics bilan ishlash
function filterByProperty(items, key, value) {
    return items.filter((item) => item[key] === value);
}
const products = [
    { id: 1, name: "Telefon", price: 800, description: "Smartfon" },
    { id: 2, name: "Noutbuk", price: 1500, description: "Kuchli noutbuk" },
    { id: 3, name: "Sichqoncha", price: 20, description: "Simsiz sichqoncha" },
    { id: 4, name: "Klaviatura", price: 20, description: "Mexanik klaviatura" },
];
// 5. Utility Types + Decorators bilan ishlash
function ValidateString(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        for (const arg of args) {
            if (typeof arg !== "string") {
                throw new Error(`Xatolik: "${propertyKey}" metodiga faqat string qiymat berilishi kerak`);
            }
        }
        return original.apply(this, args);
    };
    return descriptor;
}
class User {
    id;
    name;
    email;
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    @ValidateString
    setName(name) {
        this.name = name;
        console.log(`Ism yangilandi: ${name}`);
    }
}
function updateUserData(user, updates) {
    return Object.assign(Object.create(Object.getPrototypeOf(user)), user, updates);
}
const user1 = new User(1, "Ali", "ali@mail.com");
console.log(updateUserData(user1, { name: "Vali" }));
try {
    user1.setName(123); // Xatolik chiqaradi
}
catch (e) {
    console.log(e.message);
}
// 6. Unknown va Never
function doubleIfNumber(value) {
    if (typeof value === "number") {
        return value * 2;
    }
    return "Qiymat son emas";
}
function assertNever(value) {
    throw new Error(`Kutilmagan qiymat: ${JSON.stringify(value)}`);
}
function handleStatus(status) {
    switch (status) {
        case "active":
            return "Faol";
        case "inactive":
            return "Nofaol";
        default:
            return assertNever(status);
    }
}
const userPreview = {
    id: 1,
    name: "Ali",
    setName: user1.setName,
};
// 8. Asinxron generik dekorator
function LogAsync(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = async function (...args) {
        console.log(`Asinxron metod "${propertyKey}" chaqirildi`);
        const result = await original.apply(this, args);
        console.log(`Natija: ${JSON.stringify(result)}`);
        return result;
    };
    return descriptor;
}
class DataService {
    @LogAsync
    async fetchData() {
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
    async fetchData() {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("Server javobi 1 soniyadan so'ng keldi");
            }, 1000);
        });
    }
}
const fetcher = new Fetcher();
fetcher.fetchData();
const fullUser = {
    id: 1,
    name: "Ali",
    email: "ali@mail.com",
    password: "maxfiy123",
};
const safeUser = {
    id: fullUser.id,
    name: fullUser.name,
    email: fullUser.email,
};
// Unknown parametr qabul qiladigan funksiya
function describeValue(value) {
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
// Timestamp
function Timestamp(target) {
    Object.defineProperty(target.prototype, "createdAt", {
        get() {
            return this._createdAt ?? (this._createdAt = new Date());
        },
        configurable: true,
        enumerable: true,
    });
}
@Timestamp
class BasicUser {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
const basicUser = new BasicUser(1, "Ali");
console.log(basicUser.id, basicUser.name, basicUser.createdAt);
// Product array'ida generik funksiya: price > 100
function filterByPredicate(items, predicate) {
    return items.filter(predicate);
}
// Readonly dekoratori
function ReadonlyProp(target, propertyKey) {
    const backingField = `_${propertyKey}`;
    Object.defineProperty(target, propertyKey, {
        get() {
            return this[backingField];
        },
        set(value) {
            if (this[backingField] === undefined) {
                this[backingField] = value;
            }
            else {
                throw new Error(`Xatolik: "${propertyKey}" xususiyati faqat o'qish uchun (readonly)`);
            }
        },
        configurable: true,
        enumerable: true,
    });
}
class Config {
    constructor(appName) {
        this.appName = appName;
    }
}
const config = new Config("MyApp");
console.log(config.appName);
try {
    config.appName = "NewApp";
}
catch (e) {
    console.log(e.message);
}
// Namespace
(function (MathOperations) {
    function divide(a, b) {
        if (b === 0) {
            throw new Error("Xatolik: nolga bo'lish mumkin emas");
        }
        return a / b;
    }
    MathOperations.divide = divide;
})(MathOperations || (MathOperations = {}));
try {
    MathOperations.divide(10, 0);
}
catch (e) {
    console.log(e.message);
}
//# sourceMappingURL=index.js.map