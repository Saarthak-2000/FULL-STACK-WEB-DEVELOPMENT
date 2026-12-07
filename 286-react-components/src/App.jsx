import React from "react";
import Heading from "./Heading";
import List from "./List";

function App() {
  return (
    <div>
      <Heading />
      <List />
    </div>
  );
}

export default App;

//split into two components, Heading and List, and import them into App.jsx. Then render them inside the App component.