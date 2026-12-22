const fs = require('fs-extra');
const path= require('path');

const personas_file = path.join(__dirname, '../../data/personas.json')


async function listarPersonas() {

    const result = fs.readFileSync(personas_file, 'utf8');
    const personas_json = JSON.parse(result);
    return personas_json;
};

async function registrarPersona(persona) {
    
    // 1. Leer archivo
    const result = fs.readFileSync(personas_file, 'utf-8');

    // 2. Convertir texto a arreglo
    const personas_array = JSON.parse(result);

    // 3. Agregar persona
    personas_array.push(persona);

    // 4. Convertir arreglo a JSON
    const personas_json = JSON.stringify(personas_array, null, 2);


    // 5. Guardar archivo
    fs.writeFileSync(personas_file, personas_json, 'utf-8')

    return persona
}

async function actualizarPersona(_id, _persona) {

    // leer archivo
    const readFilePersona = fs.readFileSync(personas_file, 'utf-8');

    // convertir a texto
    const arregloPersona = JSON.parse(readFilePersona);


    let encontrado = false;
    let personaActualizada = null;

    // actualizar el objeto
    for(let i=0; i<arregloPersona.length; i++){
        let persona = arregloPersona[i];
        if(_id === persona.id){

            arregloPersona[i]={
                ..._persona,
                id:_id
            }

            personaActualizada = arregloPersona[i];

            encontrado = true;
            break;
        }
    }


    // devolver el registro
    let result = {};

    if(encontrado){
        result =  {
            actualizado: true,
            data: personaActualizada
        }

        // convertir a json
        const JSON_persona = JSON.stringify(arregloPersona, null, 2);

        // guardar archivo
        fs.writeFileSync(personas_file, JSON_persona, 'utf-8');
    }
    else{
        result =  {
            actualizado: false,
            data: null
        }
    }

    return result


}

async function eliminarPersona(_id) {

    // leer el archivo
    const readFilePersona = fs.readFileSync(personas_file, 'utf-8');

    // convertir a arreglo
    const arrayPersona = JSON.parse(readFilePersona);


    
    // buscar y eliminar el registro
    const indice = arrayPersona.findIndex(persona => persona.id === _id);
    let personaEliminada = {}
    if(indice !== -1){
        personaEliminada = arrayPersona[indice];
        arrayPersona.splice(indice,1)
   
    }

    // convertir a json
    const json_persona = JSON.stringify(arrayPersona, null, 2);



    // devolver una respuesta
    let respuesta = {};

    if(indice !== -1){
        respuesta = {
            eliminado:true,
            persona: personaEliminada
        }

        // actualizar el archivo
        fs.writeFileSync(personas_file, json_persona, 'utf-8')

    }
    else{
        respuesta = {
            eliminado:false,
            persona: null
        }
    }
    
    return respuesta
}

module.exports = {
    listarPersonas, 
    registrarPersona,
    actualizarPersona,
    eliminarPersona
}