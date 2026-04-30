export function selectProducts(products, { query, category, sort, max = 0, ids = null }) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = products.filter((product) => {
    const text = `${product.title} ${product.description}`.toLowerCase();
    return (
      (!category || product.category === category) &&
      (!max || product.price <= max) &&
      (!ids || ids.includes(product.id)) &&
      words.every((word) => text.includes(word))
    );
  });
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0));
  return list;
}

export const categoriesOf = (products) => [...new Set(products.map((product) => product.category))].sort();

const API_URL = "https://fakestoreapi.com/products";
let loading;

/** Loads the products once. When the shop API is down, the list that ships with the app is used. */
export function loadProducts(fetcher = fetch) {
  loading ??= (async () => {
    try {
      const res = await fetcher(API_URL, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      return { products: await res.json(), offline: false };
    } catch {
      loading = undefined; // ask the API again on the next visit
      return { products: (await import("./data")).products, offline: true };
    }
  })();
  return loading;
}

const SEEN = "seenProducts";

export function readSeen(storage = localStorage) {
  try {
    const list = JSON.parse(storage.getItem(SEEN));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** Puts a product in front of the list and returns the others that were seen before. */
export function rememberSeen(id, storage = localStorage) {
  const others = readSeen(storage).filter((other) => other !== id);
  storage.setItem(SEEN, JSON.stringify([id, ...others].slice(0, 9)));
  return others;
}
