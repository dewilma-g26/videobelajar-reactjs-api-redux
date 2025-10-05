import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../store/redux/productsSlice";

export default function useProducts() {
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const add = async (product) => {
    try {
      await dispatch(addProduct(product)).unwrap();
    } catch (err) {
      console.error("Gagal menambahkan produk:", err);
    }
  };

  const edit = async (id, updatedData) => {
    try {
      await dispatch(updateProduct({ id, data: updatedData })).unwrap();
    } catch (err) {
      console.error("Gagal memperbarui produk:", err);
    }
  };

  const remove = async (id) => {
    try {
      await dispatch(deleteProduct(id)).unwrap();
    } catch (err) {
      console.error("Gagal menghapus produk:", err);
    }
  };

  return { products, loading, add, edit, remove };
}