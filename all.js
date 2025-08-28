const smallStory = document.querySelector(".smallStory");
const part = document.querySelector(".part");
const footer = document.querySelector("footer");

gsap.registerPlugin(ScrollTrigger);

gsap.to(smallStory, {
    duration: 3,
    rotation: 360,
    backgroundColor: "pink",
    scrollTrigger: smallStory
})


gsap.to(".part", {
    scrollTrigger: part,
    duration: 5,
    y: 100,
});
gsap.to(footer, {
    scrollTrigger: footer,
    duration: 5,
    y: 100,
    backgroundColor: "yellow",
});