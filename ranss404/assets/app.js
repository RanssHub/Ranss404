import{initializeApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import*as A from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,doc,getDoc,setDoc}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// GANTI dengan config dari Firebase Console > Project settings > Your apps (Web)
const firebaseConfig={
  apiKey:"AIzaSyBYEJLMYZDYRLDsrFoFsu0aioggMZtGwe8",
  authDomain:"ranss404.firebaseapp.com",
  projectId:"ranss404",
  appId:"1:226441217244:web:f1ec034c9ad2182e39a019"
};
const app=initializeApp(firebaseConfig);
export const auth=A.getAuth(app);
export const db=getFirestore(app);
export{A};

export const nameOf=e=>(e||"").split("@")[0];
export const msg=t=>{document.getElementById("msg").textContent=t};

function deviceId(){
  let d=localStorage.getItem("did");
  if(!d){d=crypto.randomUUID();localStorage.setItem("did",d)}
  return d;
}
// Kunci akun ke 1 device
export async function bindDevice(user){
  const ref=doc(db,"users",user.uid),s=await getDoc(ref),d=deviceId();
  if(!s.exists()){await setDoc(ref,{email:user.email,deviceId:d,at:Date.now()});return}
  if(s.data().deviceId!==d){
    await A.signOut(auth);
    throw new Error("Akun ini sudah terkunci di device lain.");
  }
}
export const errText=e=>e.code?e.code.replace("auth/","").replace(/-/g," "):e.message;
