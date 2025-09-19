const btn = document.getElementById("btn");
const paraf = document.getElementById("paraf");


btn.addEventListener("click",()=>{
    fetch("https://v2.jokeapi.dev/joke/Any").then((res)=>{

      return res.json();
       
    }).then((data)=>{

        if(!data.joke){
            console.error("error")
            
            
        }else{
            paraf.innerHTML=data.joke
        }
    });
});