type UserInputSanitisedString = string;

function sanitizeInput(str: string): UserInputSanitisedString {
    return sanitize(str);
}

// Create a sanitised input
let userInput = sanitizeInput(getInput());

userInput = "new input";

type Animal = {
    name: string;
}

type Bear = Animal & {
    honey: boolean;
}

interface Animal {
    name: string;
}

interface Bear extends Animal {
    honey: boolean;
}