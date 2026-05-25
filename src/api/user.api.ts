import axiosInstance from "./axios";
import { ENDPOINTS } from "./endpoints";
import {
  RegisterRequest,
  LoginRequest,
  CreateTpinRequest,
  UpdateTpinRequest,
  VerifyTpinRequest,
} from "../types";

export const registerUser = (payload: RegisterRequest) =>
  axiosInstance.post(ENDPOINTS.USER.REGISTER, payload);

export const login = (payload: LoginRequest) =>
  axiosInstance.post(ENDPOINTS.USER.LOGIN, payload);

export const createTpin = (payload: CreateTpinRequest) =>
  axiosInstance.post(ENDPOINTS.USER.CREATE_TPIN, payload);

export const verifyTpin = (payload: VerifyTpinRequest) =>
  axiosInstance.post(ENDPOINTS.USER.VERIFY_TPIN, payload);

export const updateTpin = (payload: UpdateTpinRequest) =>
  axiosInstance.put(ENDPOINTS.USER.UPDATE_TPIN, payload);
