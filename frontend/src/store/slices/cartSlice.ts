import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "@/types";
import { storage } from "@/lib/storage";

interface CartState {
  items: CartItem[];
  totalAmount: number;
}

const initialState: CartState = {
  items: storage.get<CartItem[]>("cart_items", []),
  totalAmount: 0,
};
initialState.totalAmount = initialState.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find((i) => i.menuId === action.payload.menuId);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push({ ...action.payload });
      }
      state.totalAmount = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      storage.set("cart_items", state.items);
    },
    updateQuantity(state, action: PayloadAction<{ menuId: number; quantity: number }>) {
      const item = state.items.find((i) => i.menuId === action.payload.menuId);
      if (item) {
        if (action.payload.quantity <= 0) {
          state.items = state.items.filter((i) => i.menuId !== action.payload.menuId);
        } else {
          item.quantity = action.payload.quantity;
        }
      }
      state.totalAmount = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      storage.set("cart_items", state.items);
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.menuId !== action.payload);
      state.totalAmount = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      storage.set("cart_items", state.items);
    },
    clearCart(state) {
      state.items = [];
      state.totalAmount = 0;
      storage.remove("cart_items");
    },
  },
});

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
