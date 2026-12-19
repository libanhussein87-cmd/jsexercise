const people = [
  { name: "Alice", age: 25, city: "Wonderland" },
  { name: "Bob", age: 30, city: "Builderland" },
  { name: "Charlie", age: 35, city: "Chocolate Factory" }
];
console.log("properties and values of each person:")

for (const person of people) {
    console.log("Name:", person.name);
    console.log("Age:", person.age);
    console.log("City:", person.city);
}
for (const person of people) {
    for(const person in people){
        console.log(key + ": " + person[key]);

    }
    console.log("-----");
}