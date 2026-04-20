import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Product from "../components/Product";
import Spinner from "../components/Spinner";
import { categoriesOf, loadProducts, selectProducts } from "../shop";

const Home = () => {
  const [shop, setShop] = useState(null);
  // Filters live in the address, so Back and shared links keep them
  const [params, setParams] = useSearchParams();
  const wishlist = useSelector((state) => state.wishlist);
  const wishedOnly = params.get("wished") === "1";
  const filters = {
    query: params.get("q") ?? "",
    category: params.get("category") ?? "",
    sort: params.get("sort") ?? "",
    max: Number(params.get("max")) || 0,
    ids: wishedOnly ? wishlist : null,
  };

  useEffect(() => {
    let active = true;
    loadProducts().then((result) => active && setShop(result));
    return () => {
      active = false;
    };
  }, []);

  function change(key, value) {
    setParams(
      (prev) => {
        if (value) prev.set(key, value);
        else prev.delete(key);
        return prev;
      },
      { replace: true }
    );
  }

  if (!shop) return <Spinner />;
  const products = selectProducts(shop.products, filters);
  const field = "border border-gray-400 rounded-md p-2";

  return (
    <main className="max-w-6xl mx-auto p-4">
      <div className="flex flex-wrap gap-3">
        <input type="search" aria-label="Search products" placeholder="Search products" value={filters.query} onChange={(e) => change("q", e.target.value)} className={`${field} grow`} />
        <select aria-label="Category" value={filters.category} onChange={(e) => change("category", e.target.value)} className={`${field} capitalize`}>
          <option value="">All categories</option>
          {categoriesOf(shop.products).map((name) => <option key={name}>{name}</option>)}
        </select>
        <select aria-label="Sort" value={filters.sort} onChange={(e) => change("sort", e.target.value)} className={field}>
          <option value="">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="rating">Best rated</option>
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <label>
          Up to ${" "}
          <input type="number" min="0" value={filters.max || ""} onChange={(e) => change("max", e.target.value)} className={`${field} w-24`} />
        </label>
        <label>
          <input type="checkbox" checked={wishedOnly} onChange={(e) => change("wished", e.target.checked ? "1" : "")} /> Only my wishlist ({wishlist.length})
        </label>
      </div>
      {shop.offline && <p role="status" className="mt-3 text-amber-800">The shop service is not answering. Showing a saved list, prices may be old.</p>}
      <p className="mt-3 text-gray-600" aria-live="polite">{products.length} products</p>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-4">
          {products.map((post) => <Product key={post.id} post={post} />)}
        </div>
      ) : (
        <p className="py-20 text-center">Nothing matches your search.</p>
      )}
    </main>
  );
};

export default Home;
