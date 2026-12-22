import React from "react";
import "./Products.css";

function RightSection({ 
  imageURL,
  productName, 
  productDesription, 
  learnMore 
}) {
  return (
    <div className="product-container">
      <div className="product-row">
        <div className="product-text">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>
        <div className="product-image">
          <img src={imageURL} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;