import React from "react";

import bakery from "../assets/bakery.png";
import beverages from "../assets/beverages.png";
import dairy from "../assets/dairy.png";
import fruits from "../assets/fruits.png";
import meat from "../assets/meat.png";
import vegetables from "../assets/vegetables.png";
import CardCat from "./CardCat";

const cat = [
  {
    name: "Fruits",
    image: fruits,
  },
  {
    name: "Vegetables",
    image: vegetables,
  },
  {
    name: "Dairy",
    image: dairy,
  },
  {
    name: "Bakery",
    image: bakery,
  },
  {
    name: "Meat",
    image: meat,
  },
  {
    name: "Beverages",
    image: beverages,
  },
];

function Category() {
  return (
    <section className="py-12 bg-gray-50 px-6 md:px-0">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cat.map((item, index) => {
            return <CardCat key={index} name={item.name} image={item.image} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Category;
