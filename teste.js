
//async / aawait
//Mais moderna e fácil de usar
//vamos criar uma função assincrona
//Funções async permitem usar "await"

async function husky(){
    //await significa esperar a resposta antes de continuar
    const resposta = await fetch('https://dog.ceo/api/breed/husky/images/random')

    //converter em JSON
    const dados = await resposta.json()

    console.log('📥 resposta da API', dados)
}

// chamar a função
husky();