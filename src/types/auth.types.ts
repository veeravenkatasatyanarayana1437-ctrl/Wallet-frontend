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
  conformTpin: string;
}

export interface UpdateTpinRequest {
  userId: string;
  oldTpin: string;
  newTpin: string;
}

export interface ValidateTpinRequest {
  userId: string;
  tpin: string;
}

export interface VerifyTpinRequest {
  userId: string;
  tpin: string;
}
