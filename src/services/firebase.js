import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBuFEmAx3EE6fgXOJHd4CdY3yNud58r-hg",
  authDomain: "creator-verse-4078c.firebaseapp.com",
  projectId: "creator-verse-4078c",
  storageBucket: "creator-verse-4078c.appspot.com",
  messagingSenderId: "765073812890",
  appId: "1:765073812890:web:5515b1c8c4801ef534de23",
  measurementId: "G-KPHN69HY36"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
