import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState } from "@/types";
import { storage } from "@/lib/storage";

const initialState: AuthState = {
  token: storage.get<string | null>("admin_token", null),
  storeId: storage.get<number | null>("store_id", null),
  tableId: storage.get<number | null>("table_id", null),
  tableNumber: storage.get<number | null>("table_number", null),
  sessionId: storage.get<string | null>("session_id", null),
  isAdmin: storage.get<boolean>("is_admin", false),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAdminAuth(state, action: PayloadAction<{ token: string; storeId: number }>) {
      state.token = action.payload.token;
      state.storeId = action.payload.storeId;
      state.isAdmin = true;
      storage.set("admin_token", action.payload.token);
      storage.set("store_id", action.payload.storeId);
      storage.set("is_admin", true);
    },
    setTableAuth(state, action: PayloadAction<{ storeId: number; tableId: number; tableNumber: number; sessionId: string | null }>) {
      state.storeId = action.payload.storeId;
      state.tableId = action.payload.tableId;
      state.tableNumber = action.payload.tableNumber;
      state.sessionId = action.payload.sessionId;
      state.isAdmin = false;
      storage.set("store_id", action.payload.storeId);
      storage.set("table_id", action.payload.tableId);
      storage.set("table_number", action.payload.tableNumber);
      storage.set("session_id", action.payload.sessionId);
      storage.set("is_admin", false);
    },
    setSessionId(state, action: PayloadAction<string>) {
      state.sessionId = action.payload;
      storage.set("session_id", action.payload);
    },
    logout(state) {
      Object.assign(state, { token: null, storeId: null, tableId: null, tableNumber: null, sessionId: null, isAdmin: false });
      ["admin_token", "store_id", "table_id", "table_number", "session_id", "is_admin"].forEach(storage.remove);
    },
  },
});

export const { setAdminAuth, setTableAuth, setSessionId, logout } = authSlice.actions;
export default authSlice.reducer;
