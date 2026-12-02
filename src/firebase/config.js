// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
//import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDiarGPbSIBYvcaMys1hBGE31lfUpwfdvo",
    authDomain: "ejemplo-7ee19.firebaseapp.com",
    projectId: "ejemplo-7ee19",
    storageBucket: "ejemplo-7ee19.firebasestorage.app",
    messagingSenderId: "355419270253",
    appId: "1:355419270253:web:ffb41c8445c8caf10da364"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// Para el login
const auth = getAuth(app);

export { db, auth };