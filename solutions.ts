//problem 01
function filterEvenNumbers(numbers: number[]): number[] {
   return numbers.filter(num => num % 2 == 0);
} 

//problem 02
function reverseString(str: string) : string {
    let result: string = '';
    for(let i = str.length - 1; i >= 0; i--){
        result = result + str[i];
    }
    return result;
}

//problem 03
type StringOrNumber = string | number;
function checkType (input: StringOrNumber): void {
    if(typeof input === "string"){
        return (console.log(`"String"`));
    }
    else{
        return (console.log(`"Number"`));
    }
}

//problem 04
const getProperty = <T, K extends keyof T> (object: T, key: K): T[K] => object[key];
const user = {
    id: 1,
    name: 'Atik',
    age: 21
}

console.log(getProperty(user, "name"));


//problem 05
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const myBook: Book = {
     title: "TypeScript Guide",
    author: "Jane Doe",
    publishedYear: 2024 
}

interface IBook extends Book{
    isRead: boolean
}

function toggleReadStatus(book: Book): IBook{
    return{
        title:  book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        isRead: true
    }
    
}

const result = toggleReadStatus(myBook);


//problem 06
class Person{
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;
    constructor(name: string, age: number, grade: string){
        super(name, age)
        this.grade = grade;
    }
    getDetails(){
        console.log(`"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`)
    }

}


//problem 07
function getIntersection(arr1: number[], arr2: number[]):number[] {
    const result: number[] = [];

    for(let i = 0; i < arr1.length; i++){
        for(let j = 0; j < arr2.length; j++){
            if (arr1[i] === arr2[j]){
                result.push(arr1[i]);
            }
        }
    }
    return result;
}

const a: number[] = [1, 2, 3, 4, 5, 6];
const b: number[] = [3, 4, 5, 6, 7, 8];

const result = getIntersection(a, b);
