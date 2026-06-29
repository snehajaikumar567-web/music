// ==============================
// VIBE MUSIC PLAYER JAVASCRIPT
// ==============================

// Get Elements
const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress-bar");
const volume = document.getElementById("volume");

const title = document.getElementById("song-title");
const artist = document.getElementById("artist-name");
const cover = document.getElementById("cover");

const search = document.getElementById("search");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const shuffle = document.getElementById("shuffle");
const repeat = document.getElementById("repeat");


// ==============================
// SONG DATA
// ==============================

const songs = [

{
    name: "Perfect",
    artist: "Ed Sheeran",
    file: "Edd Sheeran.mp3",
    image: "precfect.jpg"
},

{
    name: "Arabic Kuthu",
    artist: "Anirudh Ravichander",
    file: "Jolly O Gymkhana.mp3",
    image: "ani.jpeg"
},

{
    name: "Arabic Kuthu",
    artist: "Anirudh Ravichander",
    file: "Beast Mode.mp3",
    image: "ani.jpeg"
},

{
    name: "Roja Melody",
    artist: "A.R. Rahman",
    file: "audio/roja.mp3",
    image: "ar.jpg"
},

{
    name: "Samajavaragamana",
    artist: "Telugu Hits",
    file: "Samajavaragamana.mp3",
    image: "sama.jpeg"
},

{
    name: "Hindi Love Song",
    artist: "Bollywood",
    file: "audio/hindi.mp3",
    image: "precfect.jpg"
}

];


// Current Song
let songIndex = 0;

let isPlaying = false;
let repeatMode = false;


// ==============================
// LOAD SONG
// ==============================

function loadSong(index){

    audio.src = songs[index].file;

    title.innerText = songs[index].name;

    artist.innerText = songs[index].artist;

    cover.src = songs[index].image;
}


// Load first song
loadSong(songIndex);


// ==============================
// PLAY SONG
// ==============================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';
}


// ==============================
// PAUSE SONG
// ==============================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';
}


// Play / Pause Button

playBtn.addEventListener("click", ()=>{

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});


// ==============================
// NEXT SONG
// ==============================

function nextSong(){

    songIndex++;

    if(songIndex >= songs.length){

        songIndex = 0;
    }

    loadSong(songIndex);

    playSong();

}


nextBtn.addEventListener("click", nextSong);




// ==============================
// PREVIOUS SONG
// ==============================

function prevSong(){

    songIndex--;


    if(songIndex < 0){

        songIndex = songs.length - 1;

    }

    loadSong(songIndex);

    playSong();

}


prevBtn.addEventListener("click", prevSong);




// ==============================
// PROGRESS BAR
// ==============================

audio.addEventListener("timeupdate", ()=>{

    const percentage =
    (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;


    currentTime.innerText =
    formatTime(audio.currentTime);


    duration.innerText =
    formatTime(audio.duration);


});


// Change song position

progress.addEventListener("input", ()=>{

audio.currentTime =
(progress.value / 100) *
audio.duration;

});




// ==============================
// VOLUME CONTROL
// ==============================


volume.addEventListener("input", ()=>{

audio.volume =
volume.value / 100;

});



// Default volume

audio.volume = 1;



// ==============================
// TIME FORMAT
// ==============================

function formatTime(time){


if(isNaN(time)) return "0:00";


let minutes =
Math.floor(time / 60);


let seconds =
Math.floor(time % 60);


if(seconds < 10){

seconds = "0" + seconds;

}


return `${minutes}:${seconds}`;

}




// ==============================
// AUTO NEXT SONG
// ==============================


audio.addEventListener("ended", ()=>{


if(repeatMode){

playSong();

}


else{

nextSong();

}


});




// ==============================
// REPEAT BUTTON
// ==============================


repeat.addEventListener("click", ()=>{


repeatMode = !repeatMode;


if(repeatMode){


repeat.style.color = "#1db954";


}

else{


repeat.style.color = "white";


}


});




// ==============================
// SHUFFLE BUTTON
// ==============================


shuffle.addEventListener("click", ()=>{


songIndex =
Math.floor(
Math.random() * songs.length
);


loadSong(songIndex);


playSong();


});




// ==============================
// SEARCH FUNCTION
// ==============================


search.addEventListener("keyup", ()=>{


let value =
search.value.toLowerCase();


let cards =
document.querySelectorAll(".card, .song, .artist");


cards.forEach((item)=>{


let text =
item.innerText.toLowerCase();


if(text.includes(value)){


item.style.display = "";


}

else{


item.style.display = "none";


}


});


});




// ==============================
// LIKE BUTTON
// ==============================


const likeBtn =
document.querySelector(".left-player .fa-heart");


likeBtn.addEventListener("click", ()=>{


likeBtn.classList.toggle("liked");


if(likeBtn.classList.contains("liked")){


likeBtn.style.color =
"#1db954";


}

else{


likeBtn.style.color =
"white";


}


});


// ==============================
// CLICK PLAY ON SONG CARDS
// ==============================


const cardButtons =
document.querySelectorAll(".play-btn");


cardButtons.forEach((button,index)=>{


button.addEventListener("click", ()=>{


songIndex = index;


loadSong(songIndex);


playSong();


});


});


// ==============================
// END OF VIBE MUSIC PLAYER
// ==============================