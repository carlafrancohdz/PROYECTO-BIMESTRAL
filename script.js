import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getFirestore,
collection,
addDoc,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyCoGsGPMGXrGiT-AIXbh0KneFYDeF7i7W4",
authDomain: "proyecto-bimestral-5fdef.firebaseapp.com",
projectId: "proyecto-bimestral-5fdef",
storageBucket: "proyecto-bimestral-5fdef.firebasestorage.app",
messagingSenderId: "702469319986",
appId: "1:702469319986:web:36d2880fe0e8f6f6d0bb2b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const btnGuardar = document.getElementById("btnGuardar");
const btnConsultar = document.getElementById("btnConsultar");
const salida = document.getElementById("salida");

btnGuardar.addEventListener("click", async()=>{

const autor = document.getElementById("autor").value;
const sala = document.getElementById("sala").value;
const descubrimiento = document.getElementById("descubrimiento").value;
const fecha = document.getElementById("fecha").value;
const locacion = document.getElementById("locacion").value;
const descripcion = document.getElementById("descripcion").value;

if(
autor=="" ||
sala=="" ||
descubrimiento=="" ||
fecha=="" ||
locacion=="" ||
descripcion==""
){
alert("Completa todos los campos");
return;
}

await addDoc(collection(db,"bitacora"),{
autor,
sala,
descubrimiento,
fecha,
locacion,
descripcion
});

alert("Registro guardado");

document.getElementById("autor").value="";
document.getElementById("sala").value="";
document.getElementById("descubrimiento").value="";
document.getElementById("fecha").value="";
document.getElementById("locacion").value="";
document.getElementById("descripcion").value="";

});

btnConsultar.addEventListener("click", async()=>{

salida.innerHTML="";

const querySnapshot = await getDocs(collection(db,"bitacora"));

querySnapshot.forEach((doc)=>{

const data = doc.data();

salida.innerHTML += `
<div class="tarjeta">
<h3>${data.descubrimiento}</h3>
<p><strong>Autor:</strong> ${data.autor}</p>
<p><strong>Sala:</strong> ${data.sala}</p>
<p><strong>Fecha:</strong> ${data.fecha}</p>
<p><strong>Locación:</strong> ${data.locacion}</p>
<p><strong>Descripción:</strong> ${data.descripcion}</p>
</div>
`;

});

});