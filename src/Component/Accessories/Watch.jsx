import React from "react";
import watches from "./watches";
function Watch() {
  return (
    <div>
      <h2 className="title">Watches</h2>
      <div className="card-container">
        {watches.map((item, index) => (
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

export default Watch;