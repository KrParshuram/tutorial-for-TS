# 📘 TypeScript Complete Revision Guide

> A comprehensive TypeScript revision guide covering the most important concepts required for **React**, **Node.js**, **Express**, **Next.js**, and **Full Stack Developer Interviews**.

---

## 📑 Table of Contents

* [Why TypeScript?](#-why-typescript)
* [Basic Types](#-basic-types)
* [Functions](#-functions)
* [Interfaces](#-interfaces)
* [Type Aliases](#-type-aliases)
* [Union & Intersection Types](#-union--intersection-types)
* [Generics](#-generics)
* [Utility Types](#-utility-types)
* [Mapped Types](#-mapped-types)
* [Discriminated Unions](#-discriminated-unions)
* [Type Narrowing](#-type-narrowing)
* [Custom Type Guards](#-custom-type-guards)
* [Typed Express Routes](#-typed-express-routes)
* [Common Interview Questions](#-common-interview-questions)
* [Cheat Sheet](#-cheat-sheet)
* [Next Topics to Learn](#-next-topics-to-learn)

---

# 🚀 Why TypeScript?

TypeScript is a **superset of JavaScript** that adds **static typing**.

Instead of finding errors while your application is running, TypeScript catches many of them during development.

## Advantages

* Better IntelliSense
* Compile-time error checking
* Easier refactoring
* Self-documenting code
* Better collaboration in teams
* Excellent support for React and Node.js

Example:

```ts
let score: number = 95;
```

Instead of

```js
let score = 95;
```

TypeScript now guarantees that `score` will always be a number.

---

# 📝 Basic Types

## Number

```ts
let score: number = 90;
```

---

## String

```ts
let username: string = "Parshuram";
```

---

## Boolean

```ts
let isLoggedIn: boolean = true;
```

---

## Arrays

### Syntax 1

```ts
let tags: string[] = ["React", "Node"];
```

### Syntax 2

```ts
let tags: Array<string> = ["React", "Node"];
```

Both are exactly the same.

---

# 🔧 Functions

Always specify parameter types and return types.

```ts
function greet(name: string): string {
    return `Hello ${name}`;
}
```

Usage

```ts
console.log(greet("Parshuram"));
```

Output

```
Hello Parshuram
```

---

### Void Functions

Functions that don't return anything.

```ts
function printMessage(message: string): void {
    console.log(message);
}
```

---

# 📦 Interfaces

Interfaces define the **shape of an object**.

```ts
interface Product {
    id: number;
    title: string;
    price: number;
    inStock: boolean;
}
```

Example

```ts
const shirt: Product = {
    id: 1,
    title: "Shirt",
    price: 499,
    inStock: true
};
```

---

## Optional Properties

```ts
interface BlogPost {
    title: string;
    author?: string;
}
```

The `?` means the property is optional.

Valid:

```ts
{
    title: "TypeScript Guide"
}
```

Also valid:

```ts
{
    title: "TypeScript Guide",
    author: "Parshuram"
}
```

---

## Readonly Properties

```ts
interface BlogPost {
    readonly id: number;
}
```

Cannot be modified.

```ts
blog.id = 10;
```

❌ Compile Error

---

# 🏷 Type Aliases

Sometimes we don't want an interface.

Instead, we use a type.

```ts
type Status =
    | "loading"
    | "success"
    | "error";
```

Usage

```ts
let state: Status = "loading";
```

---

## Multiple Types

```ts
type ID = string | number;
```

Valid

```ts
let id: ID = 10;
```

or

```ts
let id: ID = "abc";
```

---

# ➕ Union & Intersection Types

## Union

One of multiple possible types.

```ts
type ID = string | number;
```

---

## Intersection

Merge multiple types together.

```ts
type User = {
    name: string;
    isActive: boolean;
};

type Admin = User & {
    role: string;
};
```

Result

```ts
{
    name,
    isActive,
    role
}
```

---

# 🎯 Generics

Generics make code reusable.

Instead of writing

```ts
function getFirstString(arr: string[]) {}
```

and

```ts
function getFirstNumber(arr: number[]) {}
```

we write one generic function.

```ts
function getFirst<T>(arr: T[]): T {
    return arr[0];
}
```

Usage

```ts
getFirst(["A", "B"]);
```

returns

```
"A"
```

---

```ts
getFirst([1, 2, 3]);
```

returns

```
1
```

---

## Generic Interfaces

```ts
interface ApiResponse<T> {
    data: T;
    status: number;
    message: string;
}
```

Example

```ts
const response: ApiResponse<Product> = {
    data: shirt,
    status: 200,
    message: "Success"
};
```

---

# 🧰 Utility Types

TypeScript ships with many useful utility types.

---

## Partial<T>

Makes every property optional.

```ts
type UpdateProduct = Partial<Product>;
```

Equivalent to

```ts
{
    id?;
    title?;
    price?;
    inStock?;
}
```

Useful for PATCH APIs.

Example

```ts
const update: Partial<Product> = {
    price: 500
};
```

---

## Required<T>

Makes every property required.

```ts
type RequiredProduct = Required<Product>;
```

---

## Readonly<T>

Makes every property readonly.

```ts
type ReadonlyProduct = Readonly<Product>;
```

---

## Pick<T, K>

Select only required properties.

```ts
type ProductCard = Pick<Product, "title" | "price">;
```

Result

```ts
{
    title;
    price;
}
```

---

## Omit<T, K>

Remove unwanted properties.

```ts
type ProductWithoutId = Omit<Product, "id">;
```

---

## Record<K, V>

Creates an object whose keys are known.

```ts
type Products = Record<string, Product>;
```

Example

```ts
const products: Products = {
    online: shirt
};
```

---

# 🗺 Mapped Types

Mapped Types allow us to transform existing types.

General syntax

```ts
type Example<T> = {
    [K in keyof T]: T[K];
};
```

---

## Implement Partial

```ts
type MyPartial<T> = {
    [K in keyof T]?: T[K];
};
```

---

## Implement Required

```ts
type MyRequired<T> = {
    [K in keyof T]-?: T[K];
};
```

Notice

```ts
-?
```

removes optionality.

---

## Implement Readonly

```ts
type MyReadonly<T> = {
    readonly [K in keyof T]: T[K];
};
```

---

# 🔄 Discriminated Unions

One of the most powerful TypeScript features.

```ts
type ApiState<T> =
    | { status: "loading" }
    | { status: "success"; data: T }
    | { status: "error"; error: string };
```

Usage

```ts
switch (state.status) {
    case "loading":
        break;

    case "success":
        console.log(state.data);
        break;

    case "error":
        console.log(state.error);
        break;
}
```

TypeScript automatically knows which properties exist for each case.

---

# 🎯 Type Narrowing

Sometimes a variable can hold multiple types.

```ts
string | number
```

Before using it, TypeScript needs to know its exact type.

---

## typeof

Used for primitive types.

```ts
function formatId(id: string | number) {
    if (typeof id === "string") {
        return id.toUpperCase();
    }

    return id * 10;
}
```

---

## in Operator

Useful for objects.

```ts
if ("type" in vehicle) {
}
```

---

## instanceof

Useful for classes.

```ts
if (date instanceof Date) {
}
```

---

# 🛡 Custom Type Guards

A custom type guard tells TypeScript the exact type after validation.

```ts
function isProduct(obj: unknown): obj is Product {
    return (
        typeof obj === "object" &&
        obj !== null &&
        "id" in obj &&
        "title" in obj &&
        "price" in obj &&
        "inStock" in obj
    );
}
```

Usage

```ts
if (isProduct(data)) {
    console.log(data.title);
}
```

No type casting required.

---

# 🌐 Typed Express Routes

Express Request accepts four generic parameters.

```ts
Request<
    Params,
    ResponseBody,
    RequestBody,
    Query
>
```

---

## Typing Route Parameters

```ts
interface UserParams {
    id: string;
}

const getUser = (
    req: Request<UserParams>,
    res: Response
) => {
    res.json(req.params.id);
};
```

---

## Typing Request Body

```ts
interface LoginBody {
    email: string;
    password: string;
}
```

```ts
const login = (
    req: Request<{}, {}, LoginBody>,
    res: Response
) => {
    const { email, password } = req.body;

    res.json({
        email,
        password
    });
};
```

Now your editor provides autocomplete for `req.body.email` and `req.body.password`.

---

# 💼 Real-World Use Cases

| Feature             | Real World Example      |
| ------------------- | ----------------------- |
| Partial             | PATCH API               |
| Required            | Validation Layer        |
| Readonly            | Immutable State         |
| Pick                | Product Cards           |
| Omit                | Remove Sensitive Fields |
| Record              | Dictionary Objects      |
| Generics            | API Responses           |
| Type Guards         | API Validation          |
| Discriminated Union | React State             |

---

# ❓ Common Interview Questions

### Interface vs Type?

| Interface                    | Type                                  |
| ---------------------------- | ------------------------------------- |
| Object shapes                | Any type                              |
| Supports declaration merging | No declaration merging                |
| Preferred for APIs           | Preferred for unions & advanced types |

---

### Why Generics?

To write reusable and type-safe code.

---

### Why Partial?

To update only changed fields.

---

### Why Pick?

To send only required properties.

---

### Why Omit?

To remove sensitive or unnecessary fields.

---

### What is Type Narrowing?

Reducing a broader type into a more specific type.

---

### What is a Type Guard?

A function that tells TypeScript exactly what type an object is.

---

# 📚 Cheat Sheet

```text
number
string
boolean

Array<T>

interface

type

Union |

Intersection &

Generics <T>

Partial<T>

Required<T>

Readonly<T>

Pick<T, K>

Omit<T, K>

Record<K, V>

keyof

typeof

instanceof

in

Mapped Types

[K in keyof T]

Discriminated Unions

status:"loading"

status:"success"

status:"error"

Custom Type Guard

obj is Product

Express Request

Request<
Params,
ResBody,
ReqBody,
Query
>
```

---

# 📖 Next Topics to Learn

* Enums
* const enum
* unknown
* any
* never
* as const
* keyof
* indexed access types (`User["name"]`)
* Conditional Types
* Infer Keyword
* Template Literal Types
* Declaration Merging
* Module Augmentation
* Decorators (NestJS)
* Advanced Generic Constraints
* Generic Defaults

---



Happy Coding! 🚀
