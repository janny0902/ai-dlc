import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Category, Menu } from "@/types";

interface MenuState {
  menus: Menu[];
  categories: Category[];
  loading: boolean;
}

const initialState: MenuState = { menus: [], categories: [], loading: false };

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setMenus(state, action: PayloadAction<Menu[]>) {
      state.menus = action.payload;
      state.loading = false;
    },
    setCategories(state, action: PayloadAction<Category[]>) {
      state.categories = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
});

export const { setMenus, setCategories, setLoading } = menuSlice.actions;
export default menuSlice.reducer;
