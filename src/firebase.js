import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyAQ6goqodO2vkGluk7elwZubUX1WhvgEaQ",
  authDomain: "coastal-crave-restaurant-fc1ec.firebaseapp.com",
  projectId: "coastal-crave-restaurant-fc1ec",
  storageBucket: "coastal-crave-restaurant-fc1ec.firebasestorage.app",
  messagingSenderId: "873278216402",
  appId: "1:873278216402:web:ad6d803eb8ea12f61ef50b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
