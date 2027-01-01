import {configureStore} from "@reduxjs/toolkit"
import authReducer from "@/lib/reducer/AuthReducer"

export const store = configureStore({
  reducer: {
    Auth: authReducer
  }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch