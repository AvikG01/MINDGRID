import axios from "axios";

// Retain exact backend REST contract at /api/v1 with credentials
axios.defaults.baseURL = "http://localhost:5000/api/v1";
axios.defaults.withCredentials = true;

export interface AuthResponse {
  message: string;
  name: string;
  email: string;
}

export interface ValidationErrorDetail {
  type?: string;
  value?: any;
  msg: string;
  path?: string;
  param?: string;
  location?: string;
}

export class ApiError extends Error {
  status?: number;
  validationErrors?: ValidationErrorDetail[];
  constructor(message: string, status?: number, validationErrors?: ValidationErrorDetail[]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.validationErrors = validationErrors;
  }
}

/**
 * Authenticates user credentials via POST /api/v1/user/login
 * Sets signed HTTP-only auth_token cookie on success
 * Handles 422 express-validator errors
 */
export const loginUser = async (email: string, password: string): Promise<AuthResponse> => {
  try {
    const res = await axios.post("/user/login", { email, password });
    if (res.status !== 200 || !res.data) {
      throw new ApiError(res.data?.message || "AUTHENTICATION_FAILED: Unable to login", res.status);
    }
    return res.data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      if (status === 422 && data?.errors) {
        const messages = data.errors.map((e: ValidationErrorDetail) => e.msg).join(" • ");
        throw new ApiError(messages || "VALIDATION_ERROR: Invalid credentials", 422, data.errors);
      }
      const message = typeof data === 'string' ? data : (data?.message || "AUTHENTICATION_FAILED");
      throw new ApiError(message, status);
    }
    throw new ApiError(error.message || "NETWORK_TRANSMISSION_ERROR");
  }
};

/**
 * Registers new operator credentials via POST /api/v1/user/signup
 * Sets signed HTTP-only auth_token cookie on success
 * Handles 422 express-validator errors
 */
export const SignupUser = async (name: string, email: string, password: string): Promise<AuthResponse> => {
  try {
    const res = await axios.post("/user/signup", { name, email, password });
    if (res.status !== 201 || !res.data) {
      throw new ApiError(res.data?.message || "REGISTRATION_FAILED: Unable to signup", res.status);
    }
    return res.data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      if (status === 422 && data?.errors) {
        const messages = data.errors.map((e: ValidationErrorDetail) => e.msg).join(" • ");
        throw new ApiError(messages || "VALIDATION_ERROR: Incomplete or invalid registration fields", 422, data.errors);
      }
      const message = typeof data === 'string' ? data : (data?.message || "REGISTRATION_FAILED");
      throw new ApiError(message, status);
    }
    throw new ApiError(error.message || "NETWORK_TRANSMISSION_ERROR");
  }
};

/**
 * Verifies signed session cookie via GET /api/v1/user/auth-status
 * Safely resolves null on 401/unauthorized without throwing unhandled exceptions
 */
export const checkAuthStatus = async (): Promise<AuthResponse | null> => {
  try {
    const res = await axios.get("/user/auth-status");
    if (res.status === 200 && res.data && res.data.message === "OK") {
      return res.data;
    }
    return null;
  } catch (error) {
    // 401 Unauthorized is expected when no valid signed cookie exists
    return null;
  }
};

/**
 * Sends conversation payload via POST /api/v1/chat/new
 */
export const sendChatRequest = async (message: string) => {
  try {
    const res = await axios.post("/chat/new", { message });
    if (res.status !== 200 || !res.data) {
      throw new ApiError("TRANSMISSION_ERROR: Unable to communicate with AI Core", res.status);
    }
    return res.data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      if (status === 422 && data?.errors) {
        const messages = data.errors.map((e: ValidationErrorDetail) => e.msg).join(" • ");
        throw new ApiError(messages || "VALIDATION_ERROR: Empty transmission payload", 422, data.errors);
      }
      const message = typeof data === 'string' ? data : (data?.message || "TRANSMISSION_ERROR");
      throw new ApiError(message, status);
    }
    throw new ApiError(error.message || "NETWORK_TRANSMISSION_ERROR");
  }
};

/**
 * Retrieves all stored messages via GET /api/v1/chat/all-chats
 */
export const getUserChats = async () => {
  try {
    const res = await axios.get("/chat/all-chats");
    if (res.status !== 200 || !res.data) {
      throw new ApiError("TELEMETRY_ERROR: Unable to load conversation history", res.status);
    }
    return res.data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error.response) {
      throw new ApiError(error.response.data?.message || "TELEMETRY_ERROR", error.response.status);
    }
    throw new ApiError(error.message || "NETWORK_TRANSMISSION_ERROR");
  }
};

/**
 * Clears conversation buffer via DELETE /api/v1/chat/delete
 */
export const deleteUserChats = async () => {
  try {
    const res = await axios.delete("/chat/delete");
    if (res.status !== 200 || !res.data) {
      throw new ApiError("PURGE_ERROR: Unable to clear conversation buffer", res.status);
    }
    return res.data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    if (error.response) {
      throw new ApiError(error.response.data?.message || "PURGE_ERROR", error.response.status);
    }
    throw new ApiError(error.message || "NETWORK_TRANSMISSION_ERROR");
  }
};

/**
 * Terminates session via GET /api/v1/user/logout
 * Clears signed HTTP-only auth_token cookie on the server
 */
export const logoutUser = async () => {
  try {
    const res = await axios.get("/user/logout");
    return res.data;
  } catch (error) {
    console.warn("Logout request completed with non-200 code");
    return null;
  }
};
