import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "process.env.",
  authDomain:   "process.env.",
  projectId:   "process.env.",
  storageBucket:   "process.env.",

  messagingSenderId:   "process.env.",

  appId:   "process.env."  ,
  measurementId:   "process.env."
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);