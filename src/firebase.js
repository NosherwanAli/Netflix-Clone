import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBxhmmvRrdP2mqoRcIkWksyQr35wPcgeO0",
  authDomain: "netflix-clone-25e90.firebaseapp.com",
  projectId: "netflix-clone-25e90",
  storageBucket: "netflix-clone-25e90.firebasestorage.appspot.com",
  messagingSenderId: "925122660444",
  appId: "1:925122660444:web:56f6b3d886830d138ebe99"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try{
     const  res = await createUserWithEmailAndPassword(auth, email, password);
     const user = res.user;
     await addDoc(collection(db, "users"), {
        uid: user.uid, name, authProvider: "local", email
     })
    }catch (error){
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}
const login = async (email, password) => {
    try{
      await  signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" ") )
    }
}
const logout = () => {
    signOut(auth)
}
export { auth, db, signup, login, logout };