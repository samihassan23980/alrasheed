// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSZe4oEaRpMO7K8XUXbSPrwl8LUpERZEo",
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