"use strict";
// type Country={
//   name: string;
//   capital: string;
// }
// const country: Country = {
//   name: "Cambodia",
//   capital: "Phnom Penh",
// };
/* Type generic for more than one argument*/
// type Country<TypeName, TypeCapital> = {
//   name: TypeName;
//   capital: TypeCapital;
// };
// const country: Country<string, number> = {
//   name: "Cambodia",
//   capital: 3,
// };
/* Type generic for Muiltiple types*/
// type Country<TypeName, TypeCapital> = {
//   name: TypeName;
//   capital: TypeCapital;
// };
// type Capital = {
//   name: string;
// };
// const country: Country<string, Capital> = {
//   name: "Cambodia",
//   capital: {
//     name: "Siem Reap",
//   },
// };
// console.log(country.name);
// console.log(country.capital.name);
/*Generic with funcitons combination*/
const logValue = (city) => {
    console.log(city);
};
//value of  type rely on value we assigned
logValue("444");
logValue(666);
//value type rely on what type we assign
logValue("Phnom");
logValue(43277);
// More than one type
const valueTesting = (value1, value2) => {
    console.log(value1);
    console.log(value2);
};
valueTesting(400, "Protland");
const logAnimalName = (animal) => {
    console.log(animal.name);
    console.log(animal.specices);
};
logAnimalName({
    name: "Pet",
    specices: "cat",
});
// /* Array  */
const numbers = [1, 2, 3, 4, 5];
const string = ["a", "b", "c", "d"];
const animals = [
    {
        name: "Pet",
        specices: "Dog",
    },
];
console.log(animals);
console.log(numbers);
console.log(string);
/*
const showAnimal: NewAnimals[] = [
  {
    name: "Wild",
    specices: "Tiger",
    color: "red",
  },
];
 */
// The same style of declare with NewAnimals Above.
const showAnimal = [
    {
        name: "Wild",
        specices: "Tiger",
        color: "red",
    },
];
console.log(showAnimal);
/* for every filed optional with old syntax
we want to change animal property */
// function updateAnimalOld(
//   animal: Animal,
//   newName?: string,
//   newSpecies?: string,
// ) {
//   return {
//     name: newName ?? animal.name,
//     specices: newSpecies ?? animal.specices,
//   };
// }
// Partail is good to update the field to make certain property optional
function updateAnimalOld(animal, fildsToUpdate) {
    return Object.assign(Object.assign({}, animal), fildsToUpdate);
}
const biscuit = {
    name: "Biscuit",
    specices: "cat",
};
console.log("Before Update: ", biscuit);
const updateBiscut = updateAnimalOld(biscuit, {
    name: "hello",
    specices: "Rabbit",
});
console.log(updateBiscut);
/*ReadOnly */
//if we tried to update the property, typescript will prevent it
const readOnlyBiscuit = {
    name: "Biscuit",
    specices: "cat",
    age: 17,
};
//readOnlyBiscuit.age = 40;
//const readOnlyAnimals: readonly Animal[]=[]
// OR
const readOnlyAnimals = [
    {
        name: "Oatmeal",
        specices: "Guinea pig",
        age: 4,
    },
    { name: "Milton", specices: "horse", age: 10 },
];
//show error with readonly property
//readOnlyAnimals.push({ name: "fluffy", species: "rabbit" });
