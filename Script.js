window.addEventListener("load",function(){
    let loader = document.getElementById("loader");

    loader.style.opacity = "0";
    setTimeout(function(){
        loader.style.display = "none";
    },500);
});

window.addEventListener("scroll",function (){
    const header = document.querySelector("header");
    if (window.scrollY > 50){
        header.style.background = "#111";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.4)";
    }else{
        header.style.background = "#1a1a1a";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.4)";
    }
})

const cards = document.querySelectorAll(".card, .category");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {
        if (entry.intersectionRatio){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";
    observer.observe(card);
});