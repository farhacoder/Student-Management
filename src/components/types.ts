
export interface StudentPayload {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender?: string;
  address?: string;
  course?: string;
  password: string; // you can also hash password before encrypting (optional)
}

export interface StudentRecord {
  id?: number;
  payload: string; // encrypted payload
}
