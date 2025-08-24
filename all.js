const smallStory= document.querySelector(".smallStory");
const part=document.querySelector(".part");



gsap.to(smallStory,{
    duration:3,
    rotation:360,
    backgroundColor:"pink",
    ease:"bounce.in"
})


gsap.to('.part', {
	scrollTrigger: '.part', 
    duration:10,
	y: 50
});