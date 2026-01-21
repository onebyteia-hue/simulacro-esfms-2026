import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDC9DDyJfTuohHH8cKA10TsOuNXAvOt_10",
  authDomain: "simulacroesfms2026.firebaseapp.com",
  projectId: "simulacroesfms2026",
  storageBucket: "simulacroesfms2026.firebasestorage.app",
  messagingSenderId: "1076674602133",
  appId: "1:1076674602133:web:e7d8fd327a584213d7e79c",
  measurementId: "G-6P5J53P8HN"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
