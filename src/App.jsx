import { useState } from "react";
import "./App.css";
import { coffees, coffeesNames, ingredients } from "./coffees/coffees";
function App() {
  const [coffee, setCoffee] = useState("Americano");
  const cupCapacity = 300;
  let offset = 0;


  const pickRandomCoffee = () => setCoffee(coffeesNames[Math.floor(Math.random() * coffeesNames.length)]); //pickRandomCoffee
  return (
    <main>
      <svg width="0" height="0">
        <defs>
          <clipPath id="cupClip" clipPathUnits="objectBoundingBox">
            <path d="M0 0 Q0.032 0.94 0.24 1 C0.46 1.05 0.54 1.05 0.76 1 Q0.968 0.94 1 0 C0.85 0.07 0.15 0.07 0 0 Z" />
          </clipPath>
        </defs>
      </svg>

      <h1>{coffee}</h1>

      <div className="cup">
        <div className="cup-body">
          {coffees[coffee].map((ingredient, index) => {
            offset += ingredient === 0 ? 1 : 0;
            return (
              <div
                key={index}
                className="layer"
                style={{
                  transform: `translateY(${(index-offset) * 20}px)`,
                  backgroundColor: ingredients[index].color,
                  height: `${ingredient * cupCapacity}px`,
                  opacity: ingredient === 0 ? 0 : 1
                }}
              >
                <p style={{ opacity: ingredient === 0 ? 0 : 1 }}>{ingredients[index].name}</p>
              </div>
            );
          })}
        </div>
      </div>

      <button className="btn" onClick={pickRandomCoffee}>
        Random Coffee
      </button>
    </main>
  );
}

export default App;
