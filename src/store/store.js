import { configureStore } from '@reduxjs/toolkit';
import  userReducer  from './features/gestionUtilisateurs/gestionUsersSlice';
export const store = configureStore({
  reducer: {
    utilisateur : userReducer
  },
  middleware: (getDefaultMiddleware) => {
    if (process.env.NODE_ENV === "production") {
      return getDefaultMiddleware();
    }
    return getDefaultMiddleware({ serializableCheck: false }).concat(logger);
  },
});