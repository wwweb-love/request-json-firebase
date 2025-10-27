import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyCyeOCpUArnxso7v_n26Hy9PMkxt0A1Xis",
  authDomain: "productsproject-682ac.firebaseapp.com",
  projectId: "productsproject-682ac",
  storageBucket: "productsproject-682ac.firebasestorage.app",
  messagingSenderId: "673111026823",
  appId: "1:673111026823:web:74dc0a6eab550bbd611c22",
  databaseURL: "https://productsproject-682ac-default-rtdb.europe-west1.firebasedatabase.app/"
};

const app = initializeApp(firebaseConfig);
    
export const db = getDatabase(app)