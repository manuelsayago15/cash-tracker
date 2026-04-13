import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAYUqV8A03TGEGJiV4MqRIYV-IipjEd0hM",
  authDomain: "cash-tracker-fd2a3.firebaseapp.com",
  projectId: "cash-tracker-fd2a3",
  storageBucket: "cash-tracker-fd2a3.firebasestorage.app",
  messagingSenderId: "72996620562",
  appId: "1:72996620562:web:9e1326444e2aec81d70bcb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)