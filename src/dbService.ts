/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { doc, getDoc, setDoc, updateDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "./firebase";
import { PromptItem } from "./types";

let mockUserEmail: string | null = localStorage.getItem("demo_user_email");
let mockUserDisplayName: string | null = localStorage.getItem("demo_user_name");

export function setMockActiveUser(email: string | null, displayName: string | null = null) {
  mockUserEmail = email;
  mockUserDisplayName = displayName;
  if (email) {
    localStorage.setItem("demo_user_email", email);
  } else {
    localStorage.removeItem("demo_user_email");
  }
  if (displayName) {
    localStorage.setItem("demo_user_name", displayName);
  } else {
    localStorage.removeItem("demo_user_name");
  }
}

export function getMockActiveUser() {
  if (mockUserEmail) {
    return {
      email: mockUserEmail,
      displayName: mockUserDisplayName || "Demo User"
    };
  }
  return null;
}

// Dynamic helpers to get current active authenticated user
export function getCurrentUserEmail(): string {
  if (mockUserEmail) return mockUserEmail;
  return auth.currentUser?.email || "ythoqe@gmail.com";
}

export function getCurrentUserDocId(): string {
  const email = getCurrentUserEmail();
  return email.replace(/[^a-zA-Z0-9]/g, "_");
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const cleanEmail = email.toLowerCase().trim();
  return (
    cleanEmail === "ythoqe@gmail.com" || 
    cleanEmail === "admin@thinkhub.com" || 
    cleanEmail.startsWith("admin@") || 
    cleanEmail.endsWith(".admin") ||
    cleanEmail.includes("+admin")
  );
}

export interface UserData {
  subscriptionTier: string;
  favorites: number[];
  customPrompts: PromptItem[];
  accessedPromptIds?: number[];
  lastSyncedAt: string;
  isSuspended?: boolean;
  suspensionReason?: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  role?: "admin" | "customer";
  bio?: string;
  phone?: string;
  occupation?: string;
  institution?: string;
  linkedin?: string;
  facebook?: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

/**
 * Handle and structure Firestore errors with detailed metadata
 */
function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Fetch all synchronized user data from Firestore
 */
export async function fetchUserData(): Promise<UserData | null> {
  if (!auth.currentUser) {
    const userDocId = getCurrentUserDocId();
    const key = `demo_user_data_${userDocId}`;
    const local = localStorage.getItem(key);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {}
    }
    return null;
  }
  const userDocId = getCurrentUserDocId();
  const path = `users/${userDocId}`;
  try {
    const docRef = doc(db, "users", userDocId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data() as UserData;
    }
    return null;
  } catch (error) {
    if (error instanceof Error && error.message.includes("permission")) {
      handleFirestoreError(error, OperationType.GET, path);
    }
    console.error("Error fetching user data from Firestore:", error);
    return null;
  }
}

/**
 * Save / update the full set of user states in Firestore
 */
export async function saveUserData(data: Partial<UserData>): Promise<boolean> {
  if (!auth.currentUser) {
    const userDocId = getCurrentUserDocId();
    const key = `demo_user_data_${userDocId}`;
    const local = localStorage.getItem(key);
    let currentData: any = {
      subscriptionTier: "Free",
      favorites: [],
      customPrompts: [],
      accessedPromptIds: [],
    };
    if (local) {
      try {
        currentData = JSON.parse(local);
      } catch (e) {}
    }
    const merged = {
      ...currentData,
      ...data,
      lastSyncedAt: new Date().toISOString()
    };
    localStorage.setItem(key, JSON.stringify(merged));
    return true;
  }
  const userDocId = getCurrentUserDocId();
  const path = `users/${userDocId}`;
  try {
    const docRef = doc(db, "users", userDocId);
    const currentDataSnap = await getDoc(docRef);
    const timestamp = new Date().toISOString();

    if (currentDataSnap.exists()) {
      await updateDoc(docRef, {
        ...data,
        lastSyncedAt: timestamp,
      });
    } else {
      await setDoc(docRef, {
        subscriptionTier: "Free",
        favorites: [],
        customPrompts: [],
        lastSyncedAt: timestamp,
        ...data,
      });
    }
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("permission")) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
    console.error("Error saving user data to Firestore:", error);
    return false;
  }
}

/**
 * Sync individual subscription tier
 */
export async function syncSubscriptionTier(tier: string): Promise<boolean> {
  return saveUserData({ subscriptionTier: tier });
}

/**
 * Sync the array of favorite prompt IDs
 */
export async function syncFavorites(favorites: number[]): Promise<boolean> {
  return saveUserData({ favorites });
}

/**
 * Sync custom added prompts list
 */
export async function syncCustomPrompts(customPrompts: PromptItem[]): Promise<boolean> {
  return saveUserData({ customPrompts });
}

/**
 * Sync the array of accessed prompt IDs
 */
export async function syncAccessedPromptIds(accessedPromptIds: number[]): Promise<boolean> {
  return saveUserData({ accessedPromptIds });
}

export interface PaymentRequest {
  id?: string;
  email?: string;
  plan: string;
  cycle: string;
  amount: number;
  paymentMethod: string;
  operator: string;
  senderNumber: string;
  transactionId: string;
  status: "pending" | "approved" | "rejected";
  timestamp: string;
}

/**
 * Save manual payment request to Firestore
 */
export async function savePaymentRequest(request: Omit<PaymentRequest, "timestamp">): Promise<boolean> {
  const userDocId = getCurrentUserDocId();
  const userEmail = getCurrentUserEmail();
  const docId = `${userDocId}_${Date.now()}`;
  
  if (!auth.currentUser) {
    const localStr = localStorage.getItem("demo_payment_requests") || "[]";
    let requests: any[] = [];
    try {
      requests = JSON.parse(localStr);
    } catch (e) {}
    
    const newReq = {
      ...request,
      id: docId,
      email: userEmail,
      timestamp: new Date().toISOString()
    };
    requests.push(newReq);
    localStorage.setItem("demo_payment_requests", JSON.stringify(requests));
    return true;
  }

  const path = `payment_requests/${docId}`;
  try {
    const docRef = doc(db, "payment_requests", docId);
    await setDoc(docRef, {
      ...request,
      email: userEmail,
      timestamp: new Date().toISOString(),
    });
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("permission")) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
    console.error("Error saving payment request:", error);
    return false;
  }
}

/**
 * Fetch current user's payment requests
 */
export async function fetchUserPaymentRequests(): Promise<PaymentRequest[]> {
  const userEmail = getCurrentUserEmail();

  if (!auth.currentUser) {
    const localStr = localStorage.getItem("demo_payment_requests") || "[]";
    let requests: PaymentRequest[] = [];
    try {
      requests = JSON.parse(localStr);
    } catch (e) {}
    
    const filtered = requests.filter((r) => r.email === userEmail);
    return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  const path = "payment_requests";
  try {
    const q = query(
      collection(db, "payment_requests"),
      where("email", "==", userEmail)
    );
    const querySnapshot = await getDocs(q);
    const requests: PaymentRequest[] = [];
    querySnapshot.forEach((docSnap) => {
      requests.push({
        id: docSnap.id,
        ...docSnap.data() as Omit<PaymentRequest, "id">
      });
    });
    // Sort by timestamp descending
    return requests.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (error) {
    if (error instanceof Error && error.message.includes("permission")) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    console.error("Error fetching user payment requests:", error);
    return [];
  }
}

/**
 * Detect disposable/temporary email provider domains
 */
export function isDisposableEmail(email: string): boolean {
  if (!email) return false;
  const cleanEmail = email.trim().toLowerCase();
  const domain = cleanEmail.split("@")[1];
  if (!domain) return false;

  const disposableDomains = [
    "yopmail.com", "tempmail.com", "mailinator.com", "guerrillamail.com", 
    "temp-mail.org", "10minutemail.com", "dispostable.com", "sharklasers.com",
    "getairmail.com", "maildrop.cc", "mintemail.com", "getnada.com", 
    "boun.cr", "temp-mail.ru", "crazymailing.com", "fakeinbox.com", 
    "throwawaymail.com", "mailnesia.com", "mailcatch.com", "odgcb.com", 
    "disposable.com", "disposable.org", "disposable.co", "tempmailaddress.com", 
    "tempinbox.com", "generator.email", "tempail.com", "guerrillamailblock.com", 
    "guerrillamail.net", "guerrillamail.org", "guerrillamail.biz", "grr.la",
    "trashmail.com", "tempmail.net", "dispostable.com", "disposable.com"
  ];

  if (disposableDomains.some(dis => domain === dis || domain.endsWith("." + dis))) {
    return true;
  }

  // Suspicious keywords matching typical temp emails
  const suspiciousKeywords = ["temp", "disposable", "fake", "throwaway", "mailinator", "yopmail", "sharklasers", "guerrilla"];
  if (suspiciousKeywords.some(keyword => domain.includes(keyword))) {
    return true;
  }

  return false;
}

/**
 * Detect bot/automation tool characteristics or temp-mails during signup/login
 */
export function isSuspiciousSignup(email: string): { suspicious: boolean; reason: string } {
  if (isDisposableEmail(email)) {
    return { suspicious: true, reason: "disposable_email_detected" };
  }

  // 1. Detect if webdriver automation tool is active
  if (typeof window !== "undefined" && window.navigator && window.navigator.webdriver) {
    return { suspicious: true, reason: "automation_tool_webdriver_detected" };
  }

  // 2. Detect high-entropy numeric/bot emails
  const username = email.split("@")[0] || "";
  const hasTooManyNumbers = (username.match(/\d/g) || []).length > 6;
  const isTooRandom = /^[a-z0-9]{12,}$/.test(username) && hasTooManyNumbers;
  if (isTooRandom) {
    return { suspicious: true, reason: "high_entropy_bot_pattern" };
  }

  return { suspicious: false, reason: "" };
}

/**
 * Fetch all payment requests (Admin only role sim)
 */
export async function fetchAllPaymentRequests(): Promise<PaymentRequest[]> {
  if (!auth.currentUser) {
    const localStr = localStorage.getItem("demo_payment_requests") || "[]";
    let requests: PaymentRequest[] = [];
    try {
      requests = JSON.parse(localStr);
    } catch (e) {}
    return requests.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  const path = "payment_requests";
  try {
    const q = collection(db, "payment_requests");
    const querySnapshot = await getDocs(q);
    const requests: PaymentRequest[] = [];
    querySnapshot.forEach((docSnap) => {
      requests.push({
        id: docSnap.id,
        ...docSnap.data() as Omit<PaymentRequest, "id">
      });
    });
    // Sort by timestamp descending
    return requests.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (error) {
    if (error instanceof Error && error.message.includes("permission")) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
    console.error("Error fetching all payment requests:", error);
    return [];
  }
}

/**
 * Update the status of a payment request (Approve/Reject)
 * If approved, update the corresponding user's subscriptionTier
 */
export async function updatePaymentRequestStatus(
  requestId: string,
  status: "approved" | "rejected",
  userEmail: string,
  plan: string
): Promise<boolean> {
  if (!auth.currentUser) {
    const localStr = localStorage.getItem("demo_payment_requests") || "[]";
    let requests: PaymentRequest[] = [];
    try {
      requests = JSON.parse(localStr);
    } catch (e) {}
    
    const updated = requests.map((req) => {
      if (req.id === requestId) {
        return { ...req, status };
      }
      return req;
    });
    localStorage.setItem("demo_payment_requests", JSON.stringify(updated));
    
    // Update user sub tier locally
    if (status === "approved" && userEmail) {
      const userDocId = userEmail.replace(/[^a-zA-Z0-9]/g, "_");
      const key = `demo_user_data_${userDocId}`;
      const local = localStorage.getItem(key);
      let userData: any = {
        subscriptionTier: "Free",
        favorites: [],
        customPrompts: [],
        accessedPromptIds: [],
      };
      if (local) {
        try {
          userData = JSON.parse(local);
        } catch (e) {}
      }
      userData.subscriptionTier = plan;
      localStorage.setItem(key, JSON.stringify(userData));
      
      // If the current logged in mock user is this user, also update current active tier in localStorage
      if (getCurrentUserEmail() === userEmail) {
        localStorage.setItem("prompt_subscription_tier", plan);
      }
    }
    return true;
  }

  try {
    // 1. Update the payment request document
    const reqDocRef = doc(db, "payment_requests", requestId);
    await updateDoc(reqDocRef, { status });

    // 2. If approved, update the corresponding user's subscriptionTier
    if (status === "approved" && userEmail) {
      const userDocId = userEmail.replace(/[^a-zA-Z0-9]/g, "_");
      const userDocRef = doc(db, "users", userDocId);
      
      // Get current user document if it exists, otherwise setDoc
      const userSnap = await getDoc(userDocRef);
      if (userSnap.exists()) {
        await updateDoc(userDocRef, { subscriptionTier: plan });
      } else {
        await setDoc(userDocRef, {
          subscriptionTier: plan,
          favorites: [],
          customPrompts: [],
          accessedPromptIds: [],
          lastSyncedAt: new Date().toISOString()
        });
      }
    }
    return true;
  } catch (error) {
    console.error("Error updating payment request status:", error);
    return false;
  }
}
