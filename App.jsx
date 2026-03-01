import React, { useState } from "react";

export default function App() {
  const [productCost, setProductCost] = useState(100);

  const calculatePrice = () => {
    const shipping = 65;
    const packaging = 6;
    const commission = 15;
    const returns = 10;
    const promo = 5;
    const gst = 12;
    const margin = 20;

    const baseCost = productCost + shipping + packaging;
    const marginAmount = (margin / 100) * productCost;
    const costWithMargin = baseCost + marginAmount;
    const variablePercent = commission + returns + promo;
    const priceBeforeGST = costWithMargin / (1 - variablePercent / 100);
    const finalPrice = priceBeforeGST * (1 + gst / 100);

    return Math.round(finalPrice);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Marketplace Pricing Calculator</h2>
      <input
        type="number"
        value={productCost}
        onChange={(e) => setProductCost(Number(e.target.value))}
      />
      <h3>Selling Price: ₹ {calculatePrice()}</h3>
    </div>
  );
}
