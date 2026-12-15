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

const logValue = <ValueType>(city: ValueType) => {
  console.log(city);
};
//value of  type rely on value we assigned
logValue("444");
logValue(666);

//value type rely on what type we assign
logValue<string>("Phnom");
logValue<number>(43277);

// More than one type

const valueTesting = <Type1, Type2>(value1: Type1, value2: Type2) => {
  console.log(value1);
  console.log(value2);
};
valueTesting(400, "Protland");

/* Type with function */

type Animal = {
  name: string;
  specices: string;
  age?: number;
};

const logAnimalName = <AnimalType extends Animal>(animal: AnimalType) => {
  console.log(animal.name);
  console.log(animal.specices);
};

logAnimalName({
  name: "Pet",
  specices: "cat",
});

// /* Array  */

const numbers: Array<number> = [1, 2, 3, 4, 5];
const string: Array<string> = ["a", "b", "c", "d"];

const animals: Array<Animal> = [
  {
    name: "Pet",
    specices: "Dog",
  },
];
console.log(animals);
console.log(numbers);
console.log(string);

/* use NewAnimals type extends from Animal type */
type NewAnimals = Animal & { color: string }; //extends from Animal by add color property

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
const showAnimal: Array<NewAnimals> = [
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
function updateAnimalOld(
  animal: Animal,
  fildsToUpdate: Partial<Animal>,
): Animal {
  return { ...animal, ...fildsToUpdate };
}

const biscuit: Animal = {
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
const readOnlyBiscuit: Readonly<Animal> = {
  name: "Biscuit",
  specices: "cat",
  age: 17,
};
//readOnlyBiscuit.age = 40;
//const readOnlyAnimals: readonly Animal[]=[]
// OR
const readOnlyAnimals: ReadonlyArray<Animal> = [
  {
    name: "Oatmeal",
    specices: "Guinea pig",
    age: 4,
  },
  { name: "Milton", specices: "horse", age: 10 },
];
//show error with readonly property
//readOnlyAnimals.push({ name: "fluffy", species: "rabbit" });
