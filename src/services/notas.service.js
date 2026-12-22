
const fs = require('fs-extra');
const path = require('path');

// encontrar el archivo
const file_notas = path.join(__dirname, '../../data/notas.json');


// listar notas
async function listarNotas() {

    // leer el archivo
    const readFile = fs.readFileSync(file_notas, 'utf-8');

    // convertir el json en arreglo
    const arrayNota = JSON.parse(readFile)

    // devolver el arreglo
    return arrayNota
    
}

// listar notas por alumno
async function listarNotasAlumno(id_alumno) {

    // leer el archivo 
    const readFile = fs.readFileSync(file_notas, 'utf-8');

    // convertir en arreglo
    const arrayNotas = JSON.parse(readFile);

    // filtrar por id_alumno
    const notasAlumno = arrayNotas.filter(nota => nota.id_alumno === id_alumno);

    return notasAlumno
    
}

// crear nota
async function crearNota(nota) {

    // leer el archivo
    const readFile = fs.readFileSync(file_notas, 'utf-8');


    // convertir en arreglo
    const arrayNotas = JSON.parse(readFile);


    // agregar la nota al arreglo
    arrayNotas.unshift(nota)

    
    // convertir a json el arreglo
    const jsonNotas = JSON.stringify(arrayNotas, null, 2);

    
    // actualizar el json 
    fs.writeFileSync(file_notas, jsonNotas, 'utf-8');


    // devolver  una respuesta con la nota que acabo de registrar
    return nota;
}

// actualizar nota
async function actualizarNota(id, _nota) {

    // leer el archivo json
    const readFile = fs.readFileSync(file_notas, 'utf-8');

    // convertir el json en arreglo
    const arrayNotas = JSON.parse(readFile); 

    // buscar el objeto y reemplazarlo por la nota 
    let index = arrayNotas.findIndex(nota=> nota.id === id);

    let encontrado = false
    let notaActualizada = {};
    if(index !== -1){
        encontrado = true;
        arrayNotas[index]= {
            ..._nota,
            id:id
        }
  
        notaActualizada= arrayNotas[index];
    }

    // convertir el arreglo en json
    const jsonNota = JSON.stringify(arrayNotas, null, 2);




    //devolver la respuesta
    if(encontrado){

        // actualizar el json
        fs.writeFileSync(file_notas, jsonNota, 'utf-8')

        return {
            actualizado: true,
            data: notaActualizada
        }

    }
    else{
        return {
            actualizado: false,
            data: null
        }
    }
    
}

// eliminar nota
async function eliminarNota(id) {

    // leer el archivo
    const readFile = fs.readFileSync(file_notas, 'utf-8');

    // convertir a arreglo el json
    const arrayNotas = JSON.parse(readFile);

    // buscar la nota por id y eliminar
    let eliminado= false;
    let notaEncontrada = {}
    let index = arrayNotas.findIndex(nota => nota.id === id);
    if(index !== -1){
        notaEncontrada = arrayNotas[index];
        eliminado=true
        arrayNotas.splice(index,1);

        // convertir el arrego en json
        const jsonNota = JSON.stringify(arrayNotas, null, 2);


        // actualizar el json
        fs.writeFileSync(file_notas, jsonNota, 'utf-8');
    }

    // devolver respuesta
    return {
        eliminado,
        data: eliminado ? notaEncontrada : null
    }
    
}

module.exports = {
    listarNotas,
    listarNotasAlumno,
    crearNota,
    actualizarNota,
    eliminarNota
}