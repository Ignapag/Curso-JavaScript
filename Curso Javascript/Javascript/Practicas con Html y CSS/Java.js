const modcolor = document.querySelector(".inputclass");
modcolor.setAttribute("type","range") 
//modifica el input y ahora el type es range y no number como aparece en el html

color = modcolor.getAttribute("type");
document.write("<br>" + color + "<br>");
//muestra en pantalla el atributo type de modcolor es decir el input

modcolor.removeAttribute("type");

const input = document.querySelector(".inputclass");
const clase = input.className;
document.write(clase); //muestra el nombre de la clase input
input.type = "text"; //modifica el atributo type de input
input.placeholder="holaaaa";//coloca un place holder que dice holaaaa
input.style.color = "#f00";//le cambia el color al texto dentro del input
