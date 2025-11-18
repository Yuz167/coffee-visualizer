const coffees = {
  Americano: [0.3, 0, 0, 0.7],
  "Flat White": [0.5, 0, 0.5, 0],
  Mocha: [0.4, 0, 0.5, 0.1],
  Espresso: [1, 0, 0, 0],
  "Irish Coffee": [0.4, 0.3, 0, 0.3],
  Cappuccino: [0.4, 0, 0.4, 0.2],
  "Long Black": [0.3, 0, 0, 0.7]
};

const coffeesNames = Object.keys(coffees);

const ingredients = [
  { name: "espresso", color: "rgba(111, 78, 55, 0.8)" },   // dark brown
  { name: "whisky", color: "rgba(222, 170, 85, 0.8)" },    // amber/golden
  { name: "chocolate", color: "rgba(123, 63, 0, 0.8)" },   // rich chocolate
  { name: "water", color: "rgba(173, 216, 230, 0.8)" }     // light blue
];

export { coffees, coffeesNames, ingredients };