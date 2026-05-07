// Problem 1
function filterEvenNumbers(numbers: number[]): number[] {
  const evenNumbers: number[] = [];

  for (const number of numbers) {
    if (number % 2 === 0) {
      evenNumbers[evenNumbers.length] = number;
    }
  }

  return evenNumbers;
}

// Problem 2
function reverseString(text: string): string {
  let reversedText = "";

  for (let index = text.length - 1; index >= 0; index--) {
    reversedText = reversedText + text[index];
  }

  return reversedText;
}

// Problem 3
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  }

  return "Number";
}

// Problem 4
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(book: Book): Book & { isRead: boolean } {
  return {
    title: book.title,
    author: book.author,
    publishedYear: book.publishedYear,
    isRead: true,
  };
}

// Problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7
function getIntersection(firstNumbers: number[], secondNumbers: number[]): number[] {
  const commonNumbers: number[] = [];

  for (const firstNumber of firstNumbers) {
    for (const secondNumber of secondNumbers) {
      if (firstNumber === secondNumber) {
        commonNumbers[commonNumbers.length] = firstNumber;
        break;
      }
    }
  }

  return commonNumbers;
}

