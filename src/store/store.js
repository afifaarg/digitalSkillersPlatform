import { configureStore } from '@reduxjs/toolkit';
import  userReducer  from './features/gestionUtilisateurs/gestionUsersSlice';
import offersReducer from './features/gestionOffres/gestionOffresSlice';
import gestionProfileReducer from './features/gestionProfileFreelancer/profileFreelancerSlice';
import logger from "redux-logger";
export const store = configureStore({
  reducer: {
    gestionUtilisateurs : userReducer,
    gestionProfileFreelancer: gestionProfileReducer,
    gestionOffers: offersReducer,
  },
  middleware: (getDefaultMiddleware) => {
    if (process.env.NODE_ENV === "production") {
      return getDefaultMiddleware();
    }
    return getDefaultMiddleware({ serializableCheck: false }).concat(logger);
  },
});