import { FirebaseProvider } from "../../pkg/email/firebase.js";
import fs from "fs";


const firebaseJson = JSON.parse(fs.readFileSync("src/lib/config/social-app-48-4-72b20-firebase-adminsdk-fbsvc-64e276d1c7.json", "utf-8"));
export const firebaseConfig = new FirebaseProvider(firebaseJson);