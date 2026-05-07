# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

## Introduction
In TypeScript generics play a crucial role. They allow us to write reusable functions, classes and interfaces without sacrificing type safety. Rather than needing to write the same logic for a lot of types, we can write one generic one.

If we do not use generics, then we need to write separate functions for different data types.

Let's write a function that will return the first element of an array, if we want to.

```ts
function getFirstNumber(numbers: number[]): number {
  return numbers[0];
}
```

However, this can only be used with numbers. But if we do the same for strings, then we must write another function.

```ts
function getFirstString(strings: string[]): string {
  return strings[0];
}
```

This results in duplicate code.

## Using Generics

The use of a type variable is made possible with generics. Generics allow us to use a type variable. The type is chosen automatically when we call the function.


```ts
function getFirstItem<T>(items: T[]): T {
  return items[0];
}
const firstNumber = getFirstItem([10, 20, 30]);
const firstName = getFirstItem(["Alice", "Bob"]);
```

In the first call, the value of the 'T' type is 'number'; in the second call, the value of the 'T' type is 'string'. TypeScript will still be able to identify the proper return type.

## Generics With Objects

Generics can also be used with objects. We can make sure that a key really exists in an object.

```ts
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const user = {
  id: 1,
  name: "John Doe",
};
const userName = getProperty(user, "name");
```

It is safe and can be used more than once. TypeScript will throw an error if we attempt to use a key that doesn't exist.

## Conclusion
Generics helps us to write strongly typed code that can be used with multiple types. They eliminate redundant code and make functions more flexible. Generics are a valuable tool for the TypeScript developer to make code cleaner and safer.