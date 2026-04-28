const songs = [
{
title:"Softly",
artist:"Karan Aujla",
img:"https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500",
audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
},
{
title:"On Top",
artist:"Karan Aujla",
img:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
},
{
title:"52 Bars",
artist:"Karan Aujla",
img:"https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?w=500",
audio:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
}
];

let currentSong = 0;
let audio = new Audio(songs[0].audio);

function playSong(index){
currentSong = index;
audio.src = songs[index].audio;
audio.play();

document.getElementById("player-title").innerText = songs[index].title;
document.getElementById("player-artist").innerText = songs[index].artist;
document.getElementById("player-img").src = songs[index].img;
}

function togglePlay(){
if(audio.paused){
audio.play();
}else{
audio.pause();
}
}