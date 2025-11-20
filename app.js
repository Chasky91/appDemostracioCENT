import express from 'express'
import {actualizar , uno, eliminarUNO} from "./modelAlumno.js"

const app = express() //creo una  nueva  aplicacion
app.use(express.json())
const PORT = 5500

//http://localhost:5500/alumno/

//localhost:5500/
app.get("/", (req,res) => {
    res.send(" punto de entrada a la aplicacion")
})

app.get("/alumno", async (req,res) => {
    
    res.json("todos los alumnos")
})

app.post("/alumno", (req, res) => {
    const   alumnoNuevo = req.body
    let nombre
    let apellido
    let telefono
    let dni
    const  resultado = insertar(dni, nombre, apellido, telefono)
    console.log(alumnoNuevo)

    res.send("Usuario creado")
})

app.put("/alumno/:dni", async (req, res) => {

    const actualizarAlumno = req.body
    const dni = req.params.dni

    let nombre = actualizarAlumno.nombre
    let apellido = actualizarAlumno.apellido
    let telefono = actualizarAlumno.telefono

    const resultado = await actualizar(dni, nombre, apellido,telefono )
    const alumnoConDatosActualizados = await uno(dni)

    res.json({
        mensaje: resultado
    })
})

app.delete("/alumno/:dni", async (req, res) => {

    const dni = req.params.dni
    const resultado = await eliminarUNO(dni)
    res.json({
        mensaje:resultado
    })
})


app.listen(PORT, () => {
    console.log("Servidor andando")
})