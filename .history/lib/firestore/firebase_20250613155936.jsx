import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID.env.",
  authDomain: "alrasheedsons2.firebaseapp.com",
  projectId: "alrasheedsons2",
  storageBucket: "alrasheedsons2.firebasestorage.app",
  messagingSenderId: "19332932317",
  appId: "1:19332932317:web:6ae651d6ab1d55ccc83134",
  measurementId: "G-DH25F4W1Y2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);