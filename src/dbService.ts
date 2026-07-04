/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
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

/**
 * Fetch all synchronized user data from Firestore
 */
export async function fetchUserData(): Promise<UserData | null> {
  try {
    const docRef = doc(db, "users", USER_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data() as UserData;
    }
    return null;
  } catch (error) {
    console.error("Error fetching user data from Firestore:", error);
    return null;
  }
}

/**
 * Save / update the full set of user states in Firestore
 */
export async function saveUserData(data: Partial<UserData>): Promise<boolean> {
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
