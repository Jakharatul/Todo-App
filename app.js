let inp = document.querySelector("input");
let ul = document.querySelector("ul");

let btn = document.querySelector("button");

btn.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

     let btn2 = document.createElement("button");
    btn2.innerText = "Delete";
    item.appendChild(btn2);


    ul.appendChild(item);
    inp.value=""

    
})
ul.addEventListener("click",function(event){
        if(event.target.nodeName == "BUTTON"){
            let listItem = event.target.parentElement;
            listItem.remove();
            console.log("delete")
        }
        
    })
