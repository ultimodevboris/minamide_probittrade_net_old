import { combineReducers, configureStore } from '@reduxjs/toolkit';

import themeConfigSlice from '@/store/themeConfigSlice';
import authConfigSlice from '@/store/authConfigSlice';

const rootReducer = combineReducers({
  themeConfig: themeConfigSlice,
  authConfig: authConfigSlice,
});

export default configureStore({
  reducer: rootReducer,
});

export type IRootState = ReturnType<typeof rootReducer>;
