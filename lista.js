/*4.Según el siguiente código html, desde javascript modifique la etiqueta ol por ul,(función replaceWith) agregue un atributo class con el nombre listado.*/
let ol= document.querySelector("ol");
let ul= document.createElement("ul");
ol.querySelectorAll("li").forEach(li=>{ul.appendChild(li)})
ul.className="listado";
ol.replaceWith(ul);


/*5.Utilizando el código anterior, cree un archivo de css, enlace con el HTML y después cree una clase en css con estilos para cambiar el color y cambiar la letra a cursiva, desde javascript agregale esa clase al elemento h2.*/
let h2 = document.querySelector('h2');
h2.classList.add('Quehaceres');

/*6.Utilizando el código anterior, desde javascript agregue un ítem al listado que tenga como texto “Recoger a los niños” y ubiquelo después del item “preparar almuerzo”; cree en css 2 clases, una con nombre cumplido y la otra con el nombre fallido, en cumplido agregue como estilo color de fondo verde y en fallido color de fondo rojo, agregue la clase cumplido a los ítems ”desayunar”, “hacer almuerzo” y “recoger a los niños”, y la clase fallido agregarla a los ítems “ir al banco” y “recoger a los niños”, lo anterior debe hacerse desde javascript.*/

let liNuevo= document.createElement("li");
liNuevo.textContent="Recoger a los niños";
let liPrepararAlmuerzo= ul.querySelectorAll("li")[3];
liPrepararAlmuerzo.insertAdjacentElement("afterend", liNuevo);

let lista = document.querySelectorAll("li");
lista[0].classList.add("cumplido")
lista[1].classList.add("fallido")
lista[2].classList.add("fallido")
lista[3].classList.add("cumplido")
lista[4].classList.add("cumplido", "fallido");

/*7. según el siguiente código en HTML, desde javascript seleccionar las etiquetas p que tienen la clase ps y agregarles un color y un tamaño de letra.*/

let ps=document.getElementsByClassName("ps");

for(let i=0; i<ps.length; i++){
    ps[i].style.color="orange";
    ps[i].style.fontSize="20px";
}