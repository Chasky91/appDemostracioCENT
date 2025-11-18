import express from 'express'
import  conexion from './config.db.js'
import { todos } from './modelAlumno.js'
import routerAlumno from './routerAlumnos.js'


const app = express() //creo una  nueva  aplicacion
app.use(express.json()) //para que entienda json
const PORT = 5500

//http://localhost:5500/alumno/
app.use("/alumno",routerAlumno)

//localhost:5500/
app.get("/", (req,res) => {
    res.send(" punto de entrada a la aplicacion")
} )

app.get("/alumno", async (req,res) => {
    const respuesta = await todos()
    console.log(respuesta)
    res.json(respuesta)
})


app.listen(PORT, function() {
    console.log("Servidor andando")
})