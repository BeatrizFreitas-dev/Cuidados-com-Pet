/*  Criação de lista -> Array*/
const imagens =[
   "imagens/Bulldog ingles.jpg",
   "imagens/Golden Retriever.jpg",
   "imagens/Labrador Retriever.jpg",
   "imagens/pastoralemaodeitado.jpg",
   
];
// addEventListiner("evento", uma função)
// (e) => {}  Arrow Function (função de seta), introduzida no ES6 (ECMAScript 2015). Ela é uma forma mais curta e concisa de escrever funções, substituindo a forma tradicional (function() {}).
// () (Parênteses): É onde você define os parâmetros da função. Quando está vazio, significa que a função não recebe nenhum argumento.
// => (Arrow/Seta): Separa os parâmetros do corpo da função. É o que define que é uma arrow function.
// {} (Chaves): É o corpo da função, onde você coloca as instruções (o código que será executado). 

document.getElementById("btn-galeria").addEventListener("click", () =>{
  const galeria= document.getElementById("imagens-galeria");
  galeria.innerHTML =""; // limpa conteudo anterior
  
  imagens.forEach((src)=>{
    const img = document.createElement("img")
    img.src = src; // Define o atributo src da imagem para o caminho fornecido.
    img.alt = "Foto de um cachorro";
    galeria.appendChild (img);

  })

})