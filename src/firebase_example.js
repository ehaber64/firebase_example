// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBlthbB49e75pmIruFbJF-DdlCGpH5DWgA",
    authDomain: "testapp-9e0ad.firebaseapp.com",
    databaseURL: "https://testapp-9e0ad-default-rtdb.firebaseio.com",
    projectId: "testapp-9e0ad",
    storageBucket: "testapp-9e0ad.firebasestorage.app",
    messagingSenderId: "1027293041708",
    appId: "1:1027293041708:web:1a189fa30af72fb0a76d89"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);