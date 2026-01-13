let slides=document.querySelectorAll(".slides img");
let slideIndex=0;
let interval=null;

document.addEventListener("DOMContentLoaded",init);

function init(){
   if(slides.length>0){
        slides[slideIndex].classList.add("display");
   }
    interval=setInterval(nxt,3000);
}
function show(index){
    if(index>=slides.length){
        slideIndex=0;
   }
   else if(index<0){
        slideIndex=slides.length-1;
   }
   slides.forEach(slide=>{
    slide.classList.remove("display");
   })
   slides[slideIndex].classList.add("display")
}
function nxt(){
    slideIndex++;
    show(slideIndex);    
}
function prev(){
    clearInterval(interval);
    slideIndex--;
    show(slideIndex);
}
