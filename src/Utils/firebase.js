// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCt5vsB3aJgtGtHa82UkydVp71k2-QH_7g",
  authDomain: "netflixgpt-258b2.firebaseapp.com",
  projectId: "netflixgpt-258b2",
  storageBucket: "netflixgpt-258b2.firebasestorage.app",
  messagingSenderId: "741943150293",
  appId: "1:741943150293:web:953800d54f3402849b045c",
  measurementId: "G-9P0BF09L0H",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
