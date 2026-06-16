// Greets with Hello World
console.log("Hello World!");

// Basic function to greet a person
function greet(person: string, date: Date){
    console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}

greet("Brendan", new Date());