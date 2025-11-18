import { todos, uno  } from "./modelAlumno.js"

 export const todosLosAlumnos = async function(req,res){ 
    
    const respuesta = await todos()
    console.log(respuesta)
    res.json(respuesta)
}


 export const unAlumno = async function(req,res){ 

    const dni = req.params.dni
    console.log( dni, " Este es el dNI")
    
    const respuesta = await uno(dni)
    console.log(respuesta)
    res.json(respuesta)
}


