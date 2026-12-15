type InvalidAirport = {
  name: string;
  code: string;
  country: string;
};
const invalidAirportsData: Array<InvalidAirport> = [
  { name: "Heathrow", code: "lhr", country: "UK" },
  { name: "JFK", code: "jfk", country: "USA" },
  { name: "Schiphol", code: "ams", country: "Netherlands" },
  { name: "Changi", code: "sin", country: "Singapore" },
  { name: "Dubai", code: "dxb", country: "UAE" },
  { name: "Phnom Penh", code: "khm", country: "Cambodia" },
];

type ValidAirport = InvalidAirport & { original: InvalidAirport };

function transformData<InputType, OutputType>(
  data: InputType[],
  transform: (input: InputType) => OutputType,
) {
  return data.map(transform);
}

// //another style of function
// const transformData = <InputType, OutputType>(
//   data: InputType[],
//   transform: (input: InputType) => OutputType,
// ) => data.map(transform);

/* //Another style too
const transformData = <T, U>(data: T[], transform: (input: T) => U): U[] =>
  data.map(transform);

const lengths = transformData(["a", "bb", "ccc"], (s) => s.length);
// lengths is number[], and `s` is known to be a string */

/* Call transformData */
// const airports = transformData(invalidAirportsData, (airport): ValidAirport => {
//   return { ...airport, code: airport.code.toUpperCase(), original: airport };
// });
const airports = transformData<InvalidAirport, ValidAirport>(
  invalidAirportsData,
  (airport) => ({
    ...airport,
    code: airport.code.toUpperCase(),
    original: airport,
  }),
);
console.table(airports);

/* Create Filter country property with generics */
//T can be anything that has at least has country field
function filterByCountry<T extends { country: string }>(
  items: T[],
  country: string,
): T[] {
  return items.filter((item) => item.country === country);
}

const usValidAirports = filterByCountry(airports, "Cambodia");
console.table(usValidAirports);

/* search Airports*/

function searchAirports<T extends InvalidAirport | ValidAirport>(
  airports: T[],
  query: string,
): T[] {
  const lowerCaseQuery = query.toLocaleLowerCase();
  return airports.filter(
    (airport) =>
      airport.name.toLocaleLowerCase().includes(lowerCaseQuery) ||
      airport.code.toLocaleLowerCase().includes(lowerCaseQuery) ||
      airport.country.toLocaleLowerCase().includes(lowerCaseQuery),
  );
}
const searchResults = searchAirports(airports, "KH");
console.table(searchResults);

/* Building discriminated uniions */

type AirportNotification =
  | {
      type: "departure";
      airport: ValidAirport;
      gate: string;
      time: string;
    }
  | {
      type: "arrival";
      airport: ValidAirport;
      terminal: string;
      time: string;
    }
  | {
      type: "delay";
      airport: ValidAirport;
      newTime: string;
      reason: string;
    }
  | {
      type: "cancellation";
      airport: ValidAirport;
      reason: string;
    };

const notifications: AirportNotification[] = [
  {
    type: "departure",
    airport: airports[0],
    gate: "G42",
    time: "14:30",
  },
  {
    type: "arrival",
    airport: airports[1],
    terminal: "T1",
    time: "14:30",
  },
  {
    type: "delay",
    airport: airports[2],
    newTime: "23:45",
    reason: "weather",
  },
];

// const firstNotification = notifications[0];
// if (firstNotification.type === "departure") {
//   console.log(firstNotification.gate);
// }
function getNotificationDetails(notifications: AirportNotification): string {
  switch (notifications.type) {
    case "departure":
      return `Gate: ${notifications.gate} at ${notifications.time}`;
    case "arrival":
      return `Terminal: ${notifications.terminal} at ${notifications.time}`;
    case "delay":
      return `New Time: ${notifications.newTime}, Reason:${notifications.reason}`;
    case "cancellation":
      return `Reason: ${notifications.reason}`;
  }
}

console.log("Notification Details");

notifications.forEach((notification) => {
  console.log(
    `${notification.type} for ${notification.airport.name} ${getNotificationDetails(notification)}`,
  );
});
