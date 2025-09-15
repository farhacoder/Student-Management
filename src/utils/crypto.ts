import CryptoJS from "crypto-js";

const SECRET_KEY = "Farha_1999";

export function encryptObject(obj: unknown, key = SECRET_KEY): string {
  const text = JSON.stringify(obj);
  return CryptoJS.AES.encrypt(text, key).toString();
}
export function decryptObject<T = any>(ciphertext: string, key = SECRET_KEY): T | null {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, key);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) return null;
    return JSON.parse(decrypted) as T;
  } catch (err) {
    console.error("Decryption error:", err);
    return null;
  }
}
