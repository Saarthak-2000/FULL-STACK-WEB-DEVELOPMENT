import animals,{useAnimals} from "./data";

//Destructuring Arrays
//console.log(animals);

const [cat, dog]= animals;

//var cat=animals[0];

const [animal, makesound] = useAnimals(cat);
console.log(animal);
makesound();


//console.log(cat);

//const{name,sound}=cat;
//const {name:catName, sound:catSound}=cat;

//const{name="Fluffy", sound="Purr"}=cat;

//const{feedingRequirements:{food,water}}=cat;

//console.log(food);









// CHALLENGE: uncomment the code below and see the car stats rendered
// import React from "react";
// import ReactDOM from "react-dom";

// ReactDOM.render(
//   <table>
//     <tr>
//       <th>Brand</th>
//       <th>Top Speed</th>
//     </tr>
//     <tr>
//       <td>{tesla.model}</td>
//       <td>{teslaTopSpeed}</td>
//       <td>{teslaTopColour}</td>
//     </tr>
//     <tr>
//       <td>{honda.model}</td>
//       <td>{hondaTopSpeed}</td>
//       <td>{hondaTopColour}</td>
//     </tr>
//   </table>,
//   document.getElementById("root")
// );

// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
