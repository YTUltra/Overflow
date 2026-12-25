import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAP7iLnKOI0dn2gPCCUbn_-piHhenhksfw",
    authDomain: "siteoverflow.firebaseapp.com",
    projectId: "siteoverflow",
    storageBucket: "siteoverflow.firebasestorage.app",
    messagingSenderId: "518575196523",
    appId: "1:518575196523:web:2cbcbcfebf171a4cf9a42e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);