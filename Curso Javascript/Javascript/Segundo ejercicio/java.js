//a) Terminó el primer semestre y cofla no sabe aprobar o no las materias, para lograrlo necesitará:
//Contar con al menos el 90% de asistencia.
//El promedio por materia debe ser de al menos 7 / 10.
//Debe tener al menos el 75% de los trabajos prácticos entregados.
//Solicitar los datos y decirle si aprueba o no.
//Mostrar todo esto con colores representativos en consola (ej: no aprobar en rojo).


const materias = {
    fisica: [90,6,4,"Fisica"],
    matematica: [83, 4, 1,"Matematica"],
    biologia: [100, 9, 2,"Biologia"],   
    historia: [93, 8, 3,"Historia"],
    lengua: [60, 9, 4,"Lengua"],
    ingles: [40, 7, 3, "Ingles"],
    logistica: [90, 10, 4, "Logistica"],
    computacion: [120, 5, 3, "Computacion"],
    educacionfisica: [90, 7, 2,"Eduacion Fisica"],
}

const asistencia= ()=>{
for (materia in materias){
    let asistencias=materias[materia][0];
    console.log(materias[materia][3])
    if (asistencias >= 90){
        console.log("%cAsistencias suficientes", "color:green")
    }else{
        console.log("%cAlumno libre", "color:red");
    }
}
}

const promedio= ()=>{
for (materia in materias){
    let promedios=materias[materia][1];
    console.log(materias[materia][3])
    if (promedios >= 7){
        console.log("%cAprobado", "color:green")
    }else{
        console.log("%cDesaprobado", "color:red");
    }
}
}

const tp=()=>{
    for (materia in materias){
        cantidad=materias[materia][2];
        console.log(materias[materia][3])
        if (cantidad >=3){
            console.log("%cSuficientes", "color:green")
        }else{
            console.log("%cFaltan trabajos practicos", "color:red")
        }
    }
}

const totalidad=()=>{
for (materia in materias){
    let asistencias=materias[materia][0];
    let promedios=materias[materia][1];
    let cantidad=materias[materia][2];
    console.log(materias[materia][3] + ":")
    if (asistencias >= 90){
        console.log("%c  Asistencias suficientes", "color:green")
    }else{
        console.log("%c  Alumno libre", "color:red");
    }
    if (promedios >= 7){
        console.log("%c  Aprobado", "color:green")
    }else{
        console.log("%c  Desaprobado", "color:red");
    }
    if (cantidad >=3){
            console.log("%c  Suficientes", "color:green")
    }else{
            console.log("%c  Faltan trabajos practicos", "color:red")
    }
}
}

totalidad();