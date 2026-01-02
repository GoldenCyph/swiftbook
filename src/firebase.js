import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA5AfqrmCMFuLJSHi3S9Q4k-_EG3ljbD94",
  authDomain: "swiftbook-23967.firebaseapp.com",
  projectId: "swiftbook-23967",
  storageBucket: "swiftbook-23967.firebasestorage.app",
  messagingSenderId: "197199167546",
  appId: "1:197199167546:web:e1573d23879d4b3042b503"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

