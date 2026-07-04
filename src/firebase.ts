/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyANnSIWiJOFMpx-P9xseIS8mkDkzTjvZa0",
  authDomain: "gen-lang-client-0196493200.firebaseapp.com",
  projectId: "gen-lang-client-0196493200",
  storageBucket: "gen-lang-client-0196493200.firebasestorage.app",
  messagingSenderId: "399807437677",
  appId: "1:399807437677:web:9c4f7e900b7ebda4b81864"
};

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore targeting the specific database id with long-polling
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
}, "ai-studio-criticalthinking-4485b563-92f9-47dd-9786-8d7ea5d082c9");

// Initialize Auth
export const auth = getAuth(app);
