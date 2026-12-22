const personaService= require('../services/personas.service');


async function listarPersonas(req, res) {

    try {
        const personas = await personaService.listarPersonas();
        return res.status(200).json({
            message: 'Personas encontradas',
            data: personas
        });
    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || 'Ocurrio en el servidor'
        })
    }


}

async function registrarPersona(req, res) {

    const persona_body = req.body;

    try {
        const persona = await personaService.registrarPersona(persona_body);
        res.status(201).json({
            message: 'Persona registrada exitosamente',
            data: persona
        })


    } catch (error) {
        res.status(error.status || 500).json({
            message: error.message || 'Ocurrio un error en el servidor'
        })
        
    }

}

async function actualizarPersona(req, res) {

    let persona = req.body;
    let id = Number(req.params.id);

    try {
        let result = await personaService.actualizarPersona(id, persona);
        return res.status(200).json(result);


    } catch (error) {
        return res.status(error.status || 500).json({
            message: error.message || 'Ocurrio un error en el servidor'
        })
        
    }
}

async function eliminarPersona(req, res) {
    
    let id = Number(req.params.id);

    try {
        let result = await personaService.eliminarPersona(id);
        return res.status(result.eliminado ? 200 : 404).json(result);
    } catch (error) {
         return res.status(error.status || 500).json({
            message: error.message || 'Ocurrio un error en el servidor'
        })
    }

}



module.exports = {
    listarPersonas,
    registrarPersona,
    actualizarPersona,
    eliminarPersona
}