/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { doc, getDoc, setDoc, updateDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";
import { PromptItem } from "./types";

// Unique identifier based on user email or a generated anonymous ID
const USER_EMAIL = "ythoqe@gmail.com";
const USER_DOC_ID = USER_EMAIL.replace(/[^a-zA-Z0-9]/g, "_");

export interface UserData {
  subscriptionTier: string;
  favorites: number[];
  customPrompts: PromptItem[];
  accessedPromptIds?: number[];
  lastSyncedAt: string;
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
  const path = `users/${USER_DOC_ID}`;
  try {
    const docRef = doc(db, "users", USER_DOC_ID);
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
  const path = `users/${USER_DOC_ID}`;
  try {
    const docRef = doc(db, "users", USER_DOC_ID);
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
  const docId = `${USER_DOC_ID}_${Date.now()}`;
  const path = `payment_requests/${docId}`;
  try {
    const docRef = doc(db, "payment_requests", docId);
    await setDoc(docRef, {
      ...request,
      email: USER_EMAIL,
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
  const path = "payment_requests";
  try {
    const q = query(
      collection(db, "payment_requests"),
      where("email", "==", USER_EMAIL)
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
 * Fetch all payment requests (Admin only role sim)
 */
export async function fetchAllPaymentRequests(): Promise<PaymentRequest[]> {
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
