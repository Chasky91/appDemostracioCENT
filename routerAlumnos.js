import  {Router} from "express"
import {todosLosAlumnos, unAlumno} from "./alumnoController.js"

const routerAlumno = Router()

//get
//post
//put
//delete
// HTTP METHODS

routerAlumno.get("/",todosLosAlumnos) 
routerAlumno.get("/:dni",unAlumno )
/*routerAlumno.post("/",)
routerAlumno.put("/:dni",)
routerAlumno.delete(/:dni,)*/

export default routerAlumno
