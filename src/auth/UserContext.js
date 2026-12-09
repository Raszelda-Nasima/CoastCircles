import { createContext, useContext } from 'react';
import { currentUser } from '../mocks/currentUser';

// Holds the signed-in user (mock for Phase 1). Replaced by the authenticated session once auth is integrated.
const UserContext = createContext(currentUser);

export const UserProvider = UserContext.Provider;

export function useUser() {
  return useContext(UserContext);
}
