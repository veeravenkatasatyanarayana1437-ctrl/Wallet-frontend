import axiosInstance from "./axios";
import { ENDPOINTS } from "./endpoints";

export const getWalletByUser = (userId: string) =>
  axiosInstance.get(ENDPOINTS.WALLET.GET_BY_USER(userId));

export const getWalletById = (walletId: string) =>
  axiosInstance.get(ENDPOINTS.WALLET.GET_BY_ID(walletId));
