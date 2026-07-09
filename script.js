const form= 
document.getElementById("form")

form.addEventListener("submit", function(event){
  event.preventDefault();
  
  const email=
  document.querySelector('input[type="email"]').value;
  const senha=
  document.querySelector
  ('input[type="password"]').value;
  
  if (email === ""||senha === "")
  {
    alert("Preencha todos os campos!.");
    return;
  }
    
    if (email === "miqueiassantos134577@gmail.com" && senha === "03102008")
    {
      alert ("Login realizado com sucesso!");
    }

      else {
      alert ("Email ou Senha incorretos!!");
      }
    
});