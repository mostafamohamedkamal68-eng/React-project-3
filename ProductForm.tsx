import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ShopProduct } from "../../types";
import { useShopStore } from "../zustand/Zustand";

const emptyProduct = { name: "", category: "T-shirts", price: "", originalPrice: "", image: "" };

type Props = { product?: ShopProduct; onCancel?: () => void; onDone?: () => void };

export default function ProductForm({ product: original, onCancel, onDone }: Props) {
  const addProduct = useShopStore((state) => state.addProduct);
  const updateProduct = useShopStore((state) => state.updateProduct);
  const [product, setProduct] = useState<any>(original || emptyProduct);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setProduct((current: any) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    original ? updateProduct(original.id, product) : addProduct(product);
    onDone?.();
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label>Product name<input name="name" value={product.name} onChange={handleChange} required maxLength={80} /></label>
      <div className="product-form__row">
        <label>Category<input name="category" value={product.category} onChange={handleChange} required maxLength={40} /></label>
        <label>Price (USD)<input name="price" type="number" value={product.price} onChange={handleChange} min="1" step="1" required /></label>
      </div>
      <div className="product-form__row">
        <label>Old price USD (optional)<input name="originalPrice" type="number" value={product.originalPrice ?? ""} onChange={handleChange} min="0" step="1" /></label>
        <label>Image URL (optional)<input name="image" type="url" value={product.image ?? ""} onChange={handleChange} placeholder="https://..." /></label>
      </div>
      <div className="product-form__actions">
        <button className="button button--dark" type="submit">{original ? "Save changes" : "Add product"}</button>
        <button className="button button--light" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
