import React, { useEffect, useState } from "react";

const Products = () => {
  let [products, setProducts] = useState([]);

  useEffect(() => {
    async function getProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=5");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.log(err);
      }
    }
    getProducts();
  }, []);

  return (
    <div className="flex items-stretch justify-between max-w-[1200px] mx-auto gap-4">
      {products?.map((item) => (
        <div key={item.id} className="flex flex-col flex-1 p-2 border">
          <div className="flex items-center justify-center flex-grow">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="max-h-[200px] object-contain"
            />
          </div>
          <div className="mt-4 ">
            <h2 className="text-2xl font-bold leading-tight">{item.title}</h2>
            <p className="text-gray-600">Brand: {item.brand}</p>
            <p className="font-bold text-gray-900 ">${item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
