
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "crackit-bbf0b.firebaseapp.com",
  projectId: "crackit-bbf0b",
  storageBucket: "crackit-bbf0b.firebasestorage.app",
  messagingSenderId: "268604761469",
  appId: "1:268604761469:web:3d1de42be79473f53b9814"
};


const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);
export const googleProvider=new GoogleAuthProvider();