/* GRAFICAS */

new Chart(document.getElementById("chart1"),{

    type:"bar",
    
    data:{
    labels:["Aprendizaje","Eficiencia","Errores","Satisfacción"],
    datasets:[{
    label:"Métricas UX",
    data:[90,85,60,88],
    backgroundColor:"#2a5298"
    }]
    }
    
    })
    
    
    new Chart(document.getElementById("chart2"),{
    
    type:"pie",
    
    data:{
    labels:["Usabilidad","Accesibilidad","Diseño"],
    datasets:[{
    data:[40,35,25],
    backgroundColor:["#2a5298","#4CAF50","#ff9800"]
    }]
    }
    
    })
    
    
    new Chart(document.getElementById("chart3"),{
    
    type:"line",
    
    data:{
    labels:["Investigación","Diseño","Prototipo","Testing"],
    datasets:[{
    label:"Evolución UX",
    data:[40,60,80,95],
    borderColor:"#4CAF50"
    }]
    }
    
    })
    
    
    
    /* FORMULARIO */
    
    const form=document.getElementById("formulario")
    
    form.addEventListener("submit",function(e){
    
    e.preventDefault()
    
    let nombre=document.getElementById("nombre")
    let correo=document.getElementById("correo")
    let mensaje=document.getElementById("mensaje")
    let msg=document.getElementById("formMsg")
    
    let valido=true
    
    ;[nombre,correo,mensaje].forEach(campo=>{
    
    if(campo.value===""){
    
    campo.classList.add("error")
    valido=false
    
    }else{
    
    campo.classList.remove("error")
    
    }
    
    })
    
    if(!valido){
    
    msg.style.color="red"
    msg.innerText="Llena todos los campos obligatorios"
    return
    
    }
    
    msg.style.color="green"
    msg.innerText="Mensaje enviado correctamente"
    
    form.reset()
    
    })

    function mostrarProceso(etapa){

        const descripcion=document.getElementById("descripcionProceso")
        
        const textos={
        
        investigacion:
        "La investigación UX consiste en comprender las necesidades, comportamientos y objetivos de los usuarios mediante entrevistas, encuestas y análisis de uso.",
        
        personas:
        "Las personas son representaciones ficticias de los usuarios reales que ayudan a los diseñadores a comprender mejor a su público objetivo.",
        
        wireframes:
        "Los wireframes son esquemas visuales que representan la estructura básica de una interfaz antes de diseñar su aspecto final.",
        
        prototipo:
        "El prototipo es una versión interactiva del diseño que permite simular la experiencia del usuario antes de desarrollar el producto final.",
        
        testing:
        "Las pruebas de usabilidad permiten evaluar cómo interactúan los usuarios con el sistema para detectar problemas y mejorar la experiencia."
        
        }
        
        descripcion.innerText=textos[etapa]
        
    }