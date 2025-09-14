/*1.Según el siguiente código html, cree desde javascript una etiqueta h1 con el texto “my presentation” y ubicarla antes del div.*/

let div = document.querySelector("div");
let h1= document.createElement("h1");
h1.textContent="My presentation";
div.insertAdjacentElement("beforebegin", h1);

/*2.Con el código del ejercicio anterior, cree desde javascript una etiqueta p con el texto “my best friend is mickey” y ubicarla  después de la p que está dentro del div.*/

let pExistente= document.querySelector("div p");
let pNueva= document.createElement("p");
pNueva.textContent="My best friend is mickey";
pExistente.insertAdjacentElement("afterend", pNueva);

/*3.Con el código anterior, desde javascript seleccione el título (etiqueta h1), y agregue un color a la letra, también seleccione la última p y póngale la letra en negrita y el color de fondo que desee. */
h1.style.color="purple";
pNueva.style.fontWeight="bold";
pNueva.style.backgroundColor="pink";   



