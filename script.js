console.log("connected");
let btn=document.querySelector("#btn");
 btn.addEventListener("click",()=>{
    let btn=document.body.style.backgroundColor;
    if(btn==="black")
    {
    document.body.style.backgroundColor="white";
    document.body.style.color="black";
    }
    else{
        document.body.style.backgroundColor="black";
        document.body.style.color="white";
    }
})
