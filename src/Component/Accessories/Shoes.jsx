import React from "react";
import shoe from "./shoe";

function Shoes() {
  return (
    <div>
      <h2 className="title">Shoes</h2>
      <div className="card-container">
        {shoe.map((item, index) => (
          <div key={index} className="card">
            <img src={item.url} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shoes;