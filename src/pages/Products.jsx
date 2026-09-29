
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";
import { useSearchParams } from "react-router-dom";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  // Home categories → DummyJSON categories
  const categoryMap = {
    electronics: [
      "smartphones",
      "laptops",
      "tablets",
      "mobile-accessories"
    ],

    fashion: [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "womens-dresses",
      "womens-shoes",
      "womens-watches",
      "womens-bags",
      "womens-jewellery",
      "tops"
    ],

    home: [
      "furniture",
      "home-decoration",
      "kitchen-accessories"
    ],

    beauty: [
      "beauty",
      "fragrances",
      "skin-care"
    ]
  };

  const filteredProducts = products.filter((product) => {

    // Search filter
    const matchesSearch =
      product.title
        ?.toLowerCase()
        .includes(search.toLowerCase());

    // Category filter
    const matchesCategory =
      !category ||
      categoryMap[category]?.includes(product.category);

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">

      <h1>
        {search
          ? `Search results for "${search}"`
          : category
          ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products`
          : "Products"}
      </h1>

      <div className="products-grid">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

      {filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}

    </div>
  );
}

export default Products;
