import { configureStore } from '@reduxjs/toolkit';
import  userReducer  from './features/gestionUtilisateurs/gestionUsersSlice';
import logger from "redux-logger";
export const store = configureStore({
  reducer: {
    gestionUtilisateurs : userReducer
  },
  middleware: (getDefaultMiddleware) => {
    if (process.env.NODE_ENV === "production") {
      return getDefaultMiddleware();
    }
    return getDefaultMiddleware({ serializableCheck: false }).concat(logger);
  },
});