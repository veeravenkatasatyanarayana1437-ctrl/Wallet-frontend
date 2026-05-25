import axiosInstance from "./axios";
import { ENDPOINTS } from "./endpoints";
import { AddBeneficiaryRequest } from "../types";

export const addBeneficiary = (payload: AddBeneficiaryRequest) =>
  axiosInstance.post(ENDPOINTS.BENEFICIARY.ADD, payload);

export const getBeneficiariesByUser = (userId: string) =>
  axiosInstance.get(ENDPOINTS.BENEFICIARY.BY_USER(userId));

export const getBeneficiaryById = (id: string) =>
  axiosInstance.get(ENDPOINTS.BENEFICIARY.BY_ID(id));

export const deleteBeneficiary = (id: string) =>
  axiosInstance.delete(ENDPOINTS.BENEFICIARY.BY_ID(id));
