let joke = document.querySelector("#joke");
let btn = document.querySelector("#btn");

async function getJoke(){
     btn.disabled=true;
     joke.innerText = "Loading joke...";
try {
   
 let response = await fetch("https://official-joke-api.appspot.com/random_joke");
        
           let data = await response.json();
      
        
            joke.innerText = `${data.setup}
                              ${data.punchline}`;
        }
        catch(error){
    joke.innerText = "Unable to load joke. Please try again.";
        }
        finally{
             btn.disabled=false;
        }
                        } 
btn.addEventListener("click", function () {
getJoke();
});