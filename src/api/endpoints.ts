export const ENDPOINTS = {
  USER: {
    REGISTER: "user-service/api/users/register",
    LOGIN: "user-service/api/users/login",
    CREATE_TPIN: "user-service/api/users/tpin/create",
    VERIFY_TPIN: "user-service/api/users/tpin/verify",
    UPDATE_TPIN: "user-service/api/users/tpin/update",
  },
  WALLET: {
    GET_BY_USER: (userId: string) => `wallet-service/api/wallet/user/${userId}`,
    GET_BY_ID: (walletId: string) => `wallet-service/api/wallet/${walletId}`,
  },
  TRANSACTION: {
    LOAD: "transaction-service/api/transactions/load",
    WALLET_TRANSFER: "transaction-service/api/transactions/wallet-transfer",
    BANK_TRANSFER: "transaction-service/api/transactions/bank-transfer",
    BY_WALLET: (walletId: string) => `transaction-service/api/transactions/wallet/${walletId}`,
    BY_USER: (userId: string) => `transaction-service/api/transactions/user/${userId}`,
  },
  BBPS: {
    CATEGORIES: "bbps-service/api/bbps/categories",
    PROVIDERS: (category: string) => `bbps-service/api/bbps/providers/${category}`,
    FETCH_BILL: "bbps-service/api/bbps/fetch-bill",
    PAY_BILL: "bbps-service/api/bbps/pay-bill",
    HISTORY_USER: (userId: string) => `bbps-service/api/bbps/history/user/${userId}`,
    HISTORY_WALLET: (walletId: string) => `bbps-service/api/bbps/history/wallet/${walletId}`,
  },
  BENEFICIARY: {
    ADD: "beneficiary-service/api/beneficiaries",
    BY_USER: (userId: string) => `beneficiary-service/api/beneficiaries/user/${userId}`,
    BY_ID: (id: string) => `beneficiary-service/api/beneficiaries/${id}`,
  },
};
