const notasService = require('../services/notas.service')

async function listarNotas(req, res) {

  
    try {
        const notas = await notasService.listarNotas();
        return responderExito(res, 200, 'Listado de notas', notas);
        
    } catch (error) {
        return responderError(res, error);
    }
    
}

async function listarNotasAlumno(req, res) {
    let id = Number(req.params.id);
    try {
        const notasAlumno = await notasService.listarNotasAlumno(id);
        return responderExito(res, 200, 'Lista de notas del alumno', notasAlumno);
    } catch (error) {
        return responderError(res, error);
    }
}

async function crearNota(req, res) {

    const nota = req.body;

    try {
        const notaCreada = await notasService.crearNota(nota);
        return responderExito(res, 201, 'Nota creada exitosamente', notaCreada);

    } catch (error) {
         return responderError(res, error);
    }
    
}

async function actualizarNota(req, res) {

    const id = Number(req.params.id);
    const nota =  req.body;

    try {
        const notaActualizada = await notasService.actualizarNota(id, nota);
        return notaActualizada.actualizado 
        ?responderExito(res, 200, 'Nota actualizada', notaActualizada.data)
        :responderError(res, {status:404, message: 'No se encontro la nota'});

        
    } catch (error) {
        return responderError(res, error);
    }
}

async function eliminarNota(req, res) {

    const id = Number(req.params.id);
    
    try {

        const notaEliminada = await notasService.eliminarNota(id);
        return responderExito(
            res, 
            notaEliminada.eliminado ? 200: 404, 
            notaEliminada.eliminado ? 'Nota eliminada correctamente': 'No se encontro el registro',
            notaEliminada
        )
        
    } catch (error) {
        return responderError(res, error);
    }

}


function responderExito(res, status, message, dato){
    return res.status(status).json({
        message,
        dato
    })
}

function responderError(res, error){
    return res.status(error.status || 500).json({
        message: error.message || 'Ocurrio un error en el servidor'
    })
}

module.exports = {
    listarNotas,
    listarNotasAlumno,
    crearNota,
    actualizarNota,
    eliminarNota
};