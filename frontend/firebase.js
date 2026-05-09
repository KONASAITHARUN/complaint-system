import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCkjDD45KmfUKyuxPUYx32z9mhNkL17joM",
  authDomain: "complaint-system-a2a1e.firebaseapp.com",
  projectId: "complaint-system-a2a1e",
  storageBucket: "complaint-system-a2a1e.firebasestorage.app",
  messagingSenderId: "303496518552",
  appId: "1:303496518552:web:455449863675de862c29ed",
  measurementId: "G-TQ3FCM1KSZ"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
};