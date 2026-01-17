import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🔹 Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAPYaW2OxT8IvoTECRBR1iQOXN1-r5V4oU",
  authDomain: "protraderapp-50df8.firebaseapp.com",
  projectId: "protraderapp-50df8",
  storageBucket: "protraderapp-50df8.appspot.com",
  messagingSenderId: "843172614232",
  appId: "1:843172614232:web:67b980fb31051be7097a2d",
};

// 🔹 Initialize Firebase APP (THIS WAS MISSING)
export const app = initializeApp(firebaseConfig);

// 🔹 Initialize Auth with persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
