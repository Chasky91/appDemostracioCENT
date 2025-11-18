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

const mensaje = await elimininarUNO("123456789")
console.log( mensaje)

