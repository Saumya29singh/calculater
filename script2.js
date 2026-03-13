let input = document.getElementById("inputBox");
let button  = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener('click', (e) =>{
        if(e.target.innerHTML2 == '='){
            string = eval(string);
            input.value = string;     
           }
         
        else if(e.target.innerHTML2 == 'AC'){
        string = "";
        input.value= string;
    }
     else if(e.target.innerHTML2 == 'DEL'){
        string = string.substring(0, string.length-1);
        input.value = string;
     }

        string += e.target.innerHTML2;
        input.value = string;
    })
})