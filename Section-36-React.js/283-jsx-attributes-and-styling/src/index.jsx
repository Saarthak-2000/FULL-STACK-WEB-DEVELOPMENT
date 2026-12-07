import React from "react";
import ReactDOM from "react-dom";


/* const img="https://picsum.photos/200"; */

ReactDOM.render(
  <div>
    <h1 className="heading">My Favourite Foods</h1>
    <img alt="random" src={img + "?grayscale"} />
    
    <img className="food-image" alt="food1" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV78KhmccZFHEo59C_qcWdB68IEt2F0TThpqhX_52miA&s=10"/>

    <img className="food-image" alt="food2" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKgoiL2-OQTWwjJrK8fNWcYoP5cu515ItdEEr6ZCamWg&s=10"/>

    <img className="food-image" alt="food3" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQGi00xq_v_A6KOPSGacy7yS7TkPUW2x04OiT9DkEYX8g-fcTE1Btyw-w&s=10"/>
  </div>,
  document.getElementById("root")
);

// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser
