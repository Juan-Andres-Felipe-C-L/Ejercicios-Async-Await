
//Nota: Realizado con ayuda de Chat-GPT.

const usuarios = [
    {id:1, nombre: "Juan"},
    {id:2, nombre: "Andrés"},
    {id:3, nombre: "Felipe"}
];

function getUsers() {
    return new Promise(function(resolve, reject) {
        setTimeout(() => {
            if(Math.random() < 0.5) {
                reject("No se concretó eficazmente la operación.");
                return;
            } else {
                resolve(usuarios)
            }
        }, 2000);
    });
}

async function loadUsers() {
    try{
        const users = await getUsers();
        console.log("Usuarios cargados: ");
        console.log(users);
    } catch(error) {
        console.error("Error: ", error);
    }
}

loadUsers();