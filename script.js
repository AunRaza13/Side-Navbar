
let menu =  document.querySelector(".nav i")
let cross =  document.querySelector(".full i")

let tl1 = gsap.timeline()
tl1.from(".nav",{
    y:-20,
    opacity:0,
    duration:1,
})


let tl = gsap.timeline()
tl.to(".full",{
    right:0,
    duration:0.4,
})
tl.from(".full h4",{
    x:150,
    opacity:0,
    duration:0.5,
    stagger:0.3,
})
tl.from(".full i",{
    opacity:0,
})
tl.pause()

menu.addEventListener("click",function () {
   tl.play() 
})
cross.addEventListener("click",function () {
   tl.reverse() 
})