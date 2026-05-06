// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD8-upMtwhr35dY0d3YiK7z7EsGf81RawE",
  authDomain: "fir-app-8eb29.firebaseapp.com",
  projectId: "fir-app-8eb29",
  storageBucket: "fir-app-8eb29.firebasestorage.app",
  messagingSenderId: "587086526583",
  appId: "1:587086526583:web:274afd0f7e458e1640ae72",
  measurementId: "G-8X1KW04KW5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
