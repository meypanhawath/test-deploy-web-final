// src/utils/auth.js
import CryptoJS from "crypto-js";

const SECRET_KEY = "MySuperSecretKey123"; // Change this to your own secure key

export const encryptToken = (token) => {
  if (!token) return null;
  return CryptoJS.AES.encrypt(token, SECRET_KEY).toString();
};

export const decryptToken = (cipherText) => {
  if (!cipherText) return null;
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return null;
  }
};

export const saveAuthData = (token, user) => {
  if (token) localStorage.setItem("token", encryptToken(token));
  if (user) localStorage.setItem("user", JSON.stringify(user));
};

export const getAuthData = () => {
  const encrypted = localStorage.getItem("token");
  const token = decryptToken(encrypted);
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  return { token, user };
};

export const clearAuthData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const isAuthenticated = () => {
  const { token } = getAuthData();
  return !!token;
};
