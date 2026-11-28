let head=document.querySelector('h1');
let body=document.querySelector('p');
const button=document.querySelector('#btn');
button.addEventListener ("click", function(){
    head.style.color="blue";
    body.textContent="You clicked the button!";
    button.style.backgroundColor="lightgreen";
    button.textContent="Clicked!";
    
});





const count=document.querySelector("#count");


