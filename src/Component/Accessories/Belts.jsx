import React from "react";

import bag from "./belt";
import belt from "./belt";
function Bags() {
  return (
    <div>
      <h2 className="title">Belts</h2>
      <div className="card-container">
        {belt.map((item, index) => (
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

export default Bags;