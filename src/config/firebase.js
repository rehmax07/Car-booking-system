// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth, signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,onAuthStateChanged} from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBIfXYKNae95fauKimQ-w5m8XlQjBgF3yA",
  authDomain: "car-booking-system-ff467.firebaseapp.com",
  projectId: "car-booking-system-ff467",
  storageBucket: "car-booking-system-ff467.firebasestorage.app",
  messagingSenderId: "1098899845159",
  appId: "1:1098899845159:web:6c56457c7852db0c421e02",
  measurementId: "G-XVQDXPCJ3M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);

// Signup function
export const signup = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Login function
export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Logout function
export const logout = () => {
  return signOut(auth);
};

// Export auth state listener
export { onAuthStateChanged };