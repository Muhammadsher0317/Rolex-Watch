const  btn=document.querySelector(".btn");
const body=document.querySelector("body");
let darkmode=localStorage.getItem("darkmode")
?localStorage.getItem("darkmode")
:"light";


btn.addEventListener("click",()=>{
   if(darkmode=="light"){
      darkmode="dark"
   }else{
      darkmode="light"
   }darkmodefunction(darkmode);
   localStorage.setItem("darkmode", darkmode);
}
)


const darkmodefunction=(mode)=>{
if(mode=="dark"){
   body.classList.add("active")
   btn.textContent="Dark" 

}else{
   body.classList.remove("active")
   btn.textContent="Light"
}
}
darkmodefunction(darkmode)