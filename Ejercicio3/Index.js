
//Nota: Realizado con ayuda de Chat-GPT.

const emailCorrecto = "usuario@email.com";
const passwordCorrecto = "123456";

function login(email, password) {
  return new Promise((resolve, reject) => {
    console.log("Verificando credenciales...");

    setTimeout(() => {
      if (email === emailCorrecto && password === passwordCorrecto) {
        resolve("Login exitoso");
      } else {
        reject("Credenciales incorrectas");
      }
    }, 2000);
  });
}

async function startLogin() {
  try {
    const resultado = await login("usuario@email.com", "123456");
    console.log(resultado); // Login exitoso
  } catch (error) {
    console.error(error); // Credenciales incorrectas
  }
}

startLogin();

