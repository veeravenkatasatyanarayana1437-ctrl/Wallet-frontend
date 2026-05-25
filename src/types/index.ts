// Auth
export interface RegisterRequest {
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  mobileNo: string;
  email: string;
  nationality: string;
  countryCode: string;
  country: string;
  gender: string;
  dateOfBirth: string;
  nationalId: string;
}

export interface LoginRequest {
  mobileNumber: string;
  otp: string;
}

export interface CreateTpinRequest {
  userId: string;
  tpin: string;
  confirmTpin: string;
}

export interface UpdateTpinRequest {
  userId: string;
  oldTpin: string;
  newTpin: string;
}

export interface VerifyTpinRequest {
  userId: string;
  tpin: string;
}

// User
export interface UserDetails {
  userId: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  mobileNo: string;
  email: string;
  nationality: string;
  countryCode: string;
  country: string;
  gender: string;
  dateOfBirth: string;
  nationalId: string;
  walletId: string;
  tpinSet?: boolean;
  kycStatus?: string;
  createdAt?: string;
}

// Wallet
export interface WalletDTO {
  walletId: string;
  userId: string;
  balance: number;
  currency: string;
  status: string;
  createdAt?: string;
}

// Transaction
export interface TransactionDTO {
  transactionId: string;
  walletId?: string;
  userId?: string;
  type: string;
  amount: number;
  currency?: string;
  description?: string;
  status: string;
  createdAt: string;
  senderWalletId?: string;
  receiverWalletId?: string;
}

export interface LoadMoneyRequest {
  walletId: string;
  userId: string;
  amount: number;
  currency: string;
  description?: string;
}

export interface WalletTransferRequest {
  senderWalletId: string;
  receiverWalletId: string;
  userId: string;
  amount: number;
  description?: string;
}

export interface BankTransferRequest {
  senderWalletId: string;
  userId: string;
  bankAccountNumber: string;
  bankId: string;
  amount: number;
  description?: string;
}

// BBPS
export interface BBPSCategory {
  categoryCode: string;
  categoryName: string;
}

export interface BBPSProvider {
  providerId: string;
  providerName: string;
  categoryCode: string;
}

export interface FetchBillRequest {
  providerId: string;
  consumerNumber: string;
}

export interface BillDetails {
  consumerNumber: string;
  consumerName: string;
  billAmount: number;
  billPeriod?: string;
  dueDate?: string;
  providerId: string;
  providerName?: string;
}

export interface PayBillRequest {
  userId: string;
  walletId: string;
  providerId: string;
  consumerNumber: string;
  amount: number;
}

export interface BBPSHistoryItem {
  id: string;
  userId: string;
  walletId: string;
  providerId: string;
  providerName?: string;
  consumerNumber: string;
  amount: number;
  status: string;
  createdAt: string;
  categoryCode?: string;
  transactionId?: string;
}

// Beneficiary
export interface BeneficiaryDTO {
  beneficiaryId: string;
  userId: string;
  name: string;
  nickName?: string;
  accountName: string;
  bankAccountNumber: string;
  bankName: string;
  ifscCode: string;
  createdAt?: string;
}

export interface AddBeneficiaryRequest {
  userId: string;
  name: string;
  nickName?: string;
  accountName: string;
  bankAccountNumber: string;
  bankName: string;
  ifscCode: string;
}
