import axiosInstance from "./axios";
import { ENDPOINTS } from "./endpoints";
import { FetchBillRequest, PayBillRequest } from "../types";

export const getBBPSCategories = () =>
  axiosInstance.get(ENDPOINTS.BBPS.CATEGORIES);

export const getProvidersByCategory = (categoryCode: string) =>
  axiosInstance.get(ENDPOINTS.BBPS.PROVIDERS(categoryCode));

export const fetchBill = (payload: FetchBillRequest) =>
  axiosInstance.post(ENDPOINTS.BBPS.FETCH_BILL, payload);

export const payBill = (payload: PayBillRequest) =>
  axiosInstance.post(ENDPOINTS.BBPS.PAY_BILL, payload);

export const getBBPSHistoryByUser = (userId: string) =>
  axiosInstance.get(ENDPOINTS.BBPS.HISTORY_USER(userId));

export const getBBPSHistoryByWallet = (walletId: string) =>
  axiosInstance.get(ENDPOINTS.BBPS.HISTORY_WALLET(walletId));
