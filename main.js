var video = document.getElementById("myVideo");

function myFunction() {
    if (video.paused) {
        video.play();
        btn.innerHTML = "Pause";
    } else {
        video.pause();
        btn.innerHTML = "Play";
    }
}

var typed = new Typed('#element', {
    strings: ['WELCOME TO ', 'MY PORTFOLIO'],
    typeSpeed: 70,
});

