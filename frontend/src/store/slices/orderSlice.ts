import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Order } from "@/types";

interface OrderState {
  orders: Order[];
  loading: boolean;
}

const initialState: OrderState = { orders: [], loading: false };

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setOrders(state, action: PayloadAction<Order[]>) {
      state.orders = action.payload;
      state.loading = false;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    addOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload);
    },
    updateOrderInList(state, action: PayloadAction<{ orderId: number; status: string }>) {
      const order = state.orders.find((o) => o.id === action.payload.orderId);
      if (order) order.status = action.payload.status;
    },
    removeOrderFromList(state, action: PayloadAction<number>) {
      state.orders = state.orders.filter((o) => o.id !== action.payload);
    },
  },
});

export const { setOrders, setLoading, addOrder, updateOrderInList, removeOrderFromList } = orderSlice.actions;
export default orderSlice.reducer;
