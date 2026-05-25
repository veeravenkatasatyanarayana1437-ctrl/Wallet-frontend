import { create } from "zustand";
import { UserDetails, WalletDTO } from "../types";

interface AppState {
  token: string | null;
  userId: string | null;
  walletId: string | null;
  user: UserDetails | null;
  wallet: WalletDTO | null;
  tpinVerifiedInSession: boolean;

  setAuth: (token: string, userId: string, walletId: string, user: UserDetails) => void;
  setWallet: (wallet: WalletDTO) => void;
  setTpinVerified: (val: boolean) => void;
  logout: () => void;
}

const useAppStore = create<AppState>((set) => ({
  token: localStorage.getItem("jwt_token"),
  userId: localStorage.getItem("userId"),
  walletId: localStorage.getItem("walletId"),
  user: (() => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  })(),
  wallet: null,
  tpinVerifiedInSession: false,

  setAuth: (token, userId, walletId, user) => {
    localStorage.setItem("jwt_token", token);
    localStorage.setItem("userId", userId);
    localStorage.setItem("walletId", walletId);
    localStorage.setItem("user", JSON.stringify(user));
    set({ token, userId, walletId, user });
  },

  setWallet: (wallet) => set({ wallet }),

  setTpinVerified: (val) => set({ tpinVerifiedInSession: val }),

  logout: () => {
    localStorage.clear();
    set({ token: null, userId: null, walletId: null, user: null, wallet: null, tpinVerifiedInSession: false });
  },
}));

export default useAppStore;
