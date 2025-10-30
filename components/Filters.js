"use client";
import { useState } from "react";

export default function Filters({ onSort }) {
  const [selected, setSelected] = useState("");

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSelected(value);
    onSort(value);
  };

  return (
    <div style={{ padding: "1rem 2rem" }}>
      <label htmlFor="sort">Sort by: </label>
      <select id="sort" value={selected} onChange={handleSortChange}>
        <option value="">-- Select --</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
      </select>
    </div>
  );
}
