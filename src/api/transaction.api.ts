import axiosInstance from "./axios";
import { ENDPOINTS } from "./endpoints";
import { LoadMoneyRequest, WalletTransferRequest, BankTransferRequest } from "../types";

export const loadMoney = (payload: LoadMoneyRequest) =>
  axiosInstance.post(ENDPOINTS.TRANSACTION.LOAD, payload);

export const walletTransfer = (payload: WalletTransferRequest) =>
  axiosInstance.post(ENDPOINTS.TRANSACTION.WALLET_TRANSFER, payload);

export const bankTransfer = (payload: BankTransferRequest) =>
  axiosInstance.post(ENDPOINTS.TRANSACTION.BANK_TRANSFER, payload);

export const getTransactionsByUser = (userId: string) =>
  axiosInstance.get(ENDPOINTS.TRANSACTION.BY_USER(userId));

export const getTransactionsByWallet = (walletId: string) =>
  axiosInstance.get(ENDPOINTS.TRANSACTION.BY_WALLET(walletId));
