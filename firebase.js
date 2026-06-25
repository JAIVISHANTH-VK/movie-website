const firebaseConfig = {
  apiKey: "AIzaSyBZOCzD1m-qsfjDgV3IGYA-M4Lezt_ilvI",
  authDomain: "cine-info-ded9e.firebaseapp.com",
  projectId: "cine-info-ded9e",
  storageBucket: "cine-info-ded9e.firebasestorage.app",
  messagingSenderId: "491654110403",
  appId: "1:491654110403:web:b084dbb93297c3762e5676",
  measurementId: "G-4KTJWBL799"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

function signup(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(email,password)

    .then(()=>{

        alert("Signup Success");

    })

    .catch(error =>{

        alert(error.message);

    });
}

function login(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    auth.signInWithEmailAndPassword(email,password)

    .then(()=>{

        alert("Login Success");

        window.location = "index.html";

    })

    .catch(error =>{

        alert(error.message);

    });
}