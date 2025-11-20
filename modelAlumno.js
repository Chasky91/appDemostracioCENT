import  conexion  from "./config.db.js";

export async function uno(dniA) {
    const [result] = await conexion.query("SELECT * FROM alumno WHERE dni=? ", [dniA])
    return result
}

export const  todos = async () => {
    const [result] = await conexion.query("SELECT * FROM alumno")
    return result
}

export const  elimininarUNO = async function(dni) {
    const [resultadoDeConsulta] = await conexion.query("DELETE FROM alumno WHERE dni=?",[dni])
    return resultadoDeConsulta
}

export const actualizar = async function(dni, nombre, apellido,telefono) {
    const [resultadoConsulta] = await conexion.query(
        "UPDATE alumno SET nombre=? ,  apellido = ? ,  telefono = ? WHERE  dni = ?", [nombre,apellido,telefono, dni ]
    )
    return  resultadoConsulta
}

export const eliminarUNO = async function(dni) {
    const [resultadoConsulta] = await conexion.query(
        "DELETE  FROM alumno  WHERE dni =?", [dni ]
    )
    return  resultadoConsulta
}

export const  insertar= () => {

}

