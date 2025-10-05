import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts, createProduct, editProduct, removeProduct } from "../../services/productsApi";

export const getProducts = createAsyncThunk("products/getAll", async () => fetchProducts());
export const addProduct = createAsyncThunk("products/add", async (product) => createProduct(product));
export const updateProduct = createAsyncThunk("products/update", async ({ id, data }) => editProduct(id, data));
export const deleteProduct = createAsyncThunk("products/delete", async (id) => removeProduct(id));

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => { state.loading = true; })
      .addCase(getProducts.fulfilled, (state, action) => { state.items = action.payload; state.loading = false; })
      .addCase(getProducts.rejected, (state, action) => { state.error = action.error.message; state.loading = false; })
      .addCase(addProduct.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => { state.items = state.items.filter((p) => p.id !== action.payload); });
  },
});

export default productsSlice.reducer;