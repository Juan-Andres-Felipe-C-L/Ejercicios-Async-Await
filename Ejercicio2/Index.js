
//Nota: Realizado con ayuda de Chat-GPT.

const usuarios = [
    {id: 1, name: "Juan"},
    {id: 2, name: "Andrés"},
    {id: 3, name: "Felipe"}
];

const tasks = [
    {id: 101, userId: 1, task: "Hacer diseño de interfaz."},
    {id: 102, userId: 1, task: "Desarrollar clases de POO."},
    {id: 103, userId: 1, task: "Hacer diagramas UML"},
    {id: 201, userId: 2, task: "Pagar mensualidad de Hosting"},
    {id: 202, userId: 2, task: "Realizar ventanas de mantenimiento"},
    {id: 301, userId: 3, task: "Hacer encuesta de satisfacción al cliente."},
];

function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const indiceAleatorio = Math.floor(Math.random() * usuarios.length);

            const user = usuarios[indiceAleatorio];
            
            resolve(user);
        }, 1500);
    });
}

function getTaskByUser(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const userTasks = tasks.filter(task => task.userId === userId);
            resolve(userTasks);
        }, 1000);
    });
}

async function loadUserTasks() {
    try {
        const user = await getUser();
        
        const userTasks = await getTaskByUser(user.id);
    
        console.log(`Usuario: ${user.name}`);
        
        if (userTasks.length === 0) {
            console.log("No tiene tareas asignadas.");
        } else {
            console.log("Tareas:");
            userTasks.forEach(task => {
                console.log(`- ${task.task}`);
            });
        }

    } catch (error) {
        console.error("Ocurrió un error:", error);
    }
}

loadUserTasks();