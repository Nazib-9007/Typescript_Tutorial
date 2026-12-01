//arrays in typescript
const names = [];
names.push("John Doe");
names.push("Mosh");
console.log(names);
//If want to there is no other mutable of any array then use "readonly" function.
const people = ["Mr X"];
names.push("John Doe");
names.push("Mosh");
console.log(people);
let infoPeople = [1001, 90];
console.log(infoPeople);
let inFo = {
    data: [9000, 70],
    course: ["Optical Communication", "Software Engineering"]
};
console.log(inFo);
export {};
