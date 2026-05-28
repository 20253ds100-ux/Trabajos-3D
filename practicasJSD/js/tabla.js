var yo= {
    nombre: "Monserrath Anzurez",
        edad: "18",
    matricula: "20253ds100",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ5dG-iLbEDfkvE3MGqpan_AqF4qLbdVNgdg&s"
}
var bd_alumnos=[
    yo,
    {nombre:"Francisco", edad:"18",matricula:"20253ds107", imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE-f7XnOLNFue0Wwv9NUtYFRjCcLnQGms1sQ&s"},
    {nombre:"Alexa", edad:19, matricula:"20253ds109", imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOBFPNSbcD__-TnNxifmlqWrsmlqDFxvn9Ew&s"},
    {nombre:"Yolo", edad:18, matricula:"20253ds154", imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTujldSVX6IpUcjkPN-DiKsBv6cvY8RtvzWOQ&s"},
    {nombre:"Santiago", edad:18, matricula:"20253ds099", imagen:"https://static.nationalgeographicla.com/files/styles/image_3200/public/75552.webp?w=1600&h=900"},
    {nombre:"Irvin", edad:18, matricula:"20253ds103", imagen:"https://unamglobal.unam.mx/wp-content/uploads/2025/08/GATO_UNAM-1024x768.jpg"},
    {nombre:"Manuel", edad:19, matricula:"20253ds106", imagen:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGHcJLzr_MKK-6WUSKY0wEjd0eof09OWvjw&s"}
];

function add_alumno(){
    let tabla = document.getElementById("tabla_alumnos");

    let fila = document.createElement("tr");
    let alumno = bd_alumnos.pop();

    fila.innerHTML = `
    <td>${alumno.nombre}</td>
    <td>${alumno.edad}</td>
    <td>${alumno.matricula}</td>
    <td><img src="${alumno.imagen}"</td>`;

    tabla.appendChild(fila);
}
document.getElementById("agregar").addEventListener("click", add_alumno);

funtion create_alumno(){
    let nombre = document.getElementById("nombre").value;
    let nuevo_alumno = {nombe: nombre, edad:0, matricula:"", imagen:""};
    bd_alumnos.push(nuevo_alumno);

}