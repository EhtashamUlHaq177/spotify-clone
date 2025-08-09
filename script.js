let songindex=1;
let audioElement=new Audio("1.mp3");
let masterplay=document.getElementById("masterplay");
let forward=document.getElementById("forward");
let backward=document.getElementById("backward");
let myProgressBar=document.getElementById("myProgressBar");
let gif=document.getElementById("gif");
let songsItems=Array.from(document.getElementsByClassName("songItem"));
let title=document.getElementById('title');
let songs=[
    {songname:"Kaun talha",filepath:"songs/1.mp3",coverpath:"covers/1.jpg",timestamp:"4:29"},
    {songname:"Downers At Dust",filepath:"songs/2.mp3",coverpath:"covers/2.jpg",timestamp:"4:50"},
    {songname:"Wish 2 Die",filepath:"songs/3.mp3",coverpath:"covers/3.jpg",timestamp:"2:23"},
    {songname:"Two Tone",filepath:"songs/4.mp3",coverpath:"covers/4.jpg",timestamp:"3:14"},
    {songname:"Happy Hour ",filepath:"songs/5.mp3",coverpath:"covers/5.jpg",timestamp:"4:07"},
    {songname:"Studio Gangsters",filepath:"songs/6.mp3",coverpath:"covers/6.jpg",timestamp:"1:45"},
    // {songname:"Melancholy",filepath:"songs/7.mp3",coverpath:"covers/7.jpg",timestamp:"4:39"}
];


songsItems.forEach((element,i)=>{
    element.getElementsByTagName("img")[0].src=songs[i].coverpath;
    element.getElementsByClassName("songName")[0].innerHTML=songs[i].songname;
    element.getElementsByClassName("timestamp")[0].innerHTML=songs[i].timestamp;

})

masterplay.addEventListener('click',function(){
    if(audioElement.paused ||audioElement.currentTime<=0){
        audioElement.play(); 
        updateSongItemPlayButton(songindex,true);
        masterplay.classList.remove("fa-play");
        masterplay.classList.add("fa-pause");
        gif.style.opacity=1;
    }
    else {
        audioElement.pause(); 
        updateSongItemPlayButton(songindex,false);
        masterplay.classList.remove("fa-pause");
        masterplay.classList.add("fa-play");
        gif.style.opacity=0;
    }
})

audioElement.addEventListener('timeupdate',function(){
     progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
     myProgressBar.value = progress;
})

myProgressBar.addEventListener('change',function(){
    audioElement.currentTime=(myProgressBar.value*audioElement.duration)/100;
})


backward.addEventListener('click',function(){
    if(songindex<=1)
    {
        songindex=1;
    }
    else{
        songindex -= 1;
    }
    audioElement.src="songs/" + songindex +".mp3";
    title.innerText=songs[songindex-1].songname;
    audioElement.currentTime=0;
    audioElement.play();
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
    updateCurrentSong();
})

forward.addEventListener('click',function(){
    if(songindex>=songs.length)
    {
        songindex=1;
    }
    else{
        songindex += 1;
    }
    audioElement.src="songs/" + songindex +".mp3";
    title.innerText=songs[songindex-1].songname;
    audioElement.currentTime=0;
    audioElement.play();
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
    updateCurrentSong();
})





let songitemplay=Array.from(document.getElementsByClassName('songItemPlay'));
songitemplay.forEach((element)=>{
    element.addEventListener('click',(e)=>{
        let selected=parseInt(e.target.id);

        if(selected ===songindex && !audioElement.paused){
            audioElement.pause();
            e.target.classList.remove('fa-pause');
            e.target.classList.add('fa-play');
            gif.style.opacity=0;
            masterplay.classList.remove('fa-pause');
            masterplay.classList.add('fa-play');
        }

        else {
        makeAllPlay();
        e.target.classList.remove('fa-play');
        e.target.classList.add('fa-pause');
        songindex=selected;
        audioElement.src="songs/" + songindex +".mp3";
        title.innerText=songs[songindex-1].songname;
        audioElement.currentTime=0;
        audioElement.play();
        gif.style.opacity=1;
        masterplay.classList.remove('fa-play');
        masterplay.classList.add('fa-pause');
    }
        
    })
})

const makeAllPlay=()=>{

    songitemplay.forEach((element)=>{
        
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
        
            
        })
    }




// Function to update the song item play button based on song index and play/pause state
function updateSongItemPlayButton(index, isPlaying) {
    songitemplay.forEach((element, i) => {
        if (i === index - 1) {
            if (isPlaying) {
                element.classList.remove('fa-play');
                element.classList.add('fa-pause');
            } else {
                element.classList.remove('fa-pause');
                element.classList.add('fa-play');
            }
        } else {
            element.classList.remove('fa-pause');
            element.classList.add('fa-play');
        }
    });
}
    
// Function to update the currently playing song and UI elements
function updateCurrentSong() {
    audioElement.src = "songs/" + songindex +".mp3";
    title.innerText = songs[songindex - 1].songname;
    audioElement.currentTime = 0;
    audioElement.play();
    updateSongItemPlayButton(songindex, true);
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
}




// Ensure the song item buttons are updated when a new song is played
audioElement.addEventListener('play', function() {
    updateSongItemPlayButton(songindex, true);
});

audioElement.addEventListener('pause', function() {
    updateSongItemPlayButton(songindex, false);
});



// Function to update the total duration of the song
audioElement.addEventListener('loadedmetadata', function() {
    let totalMinutes = Math.floor(audioElement.duration / 60);
    let totalSeconds = Math.floor(audioElement.duration % 60);
    let totalDuration = `${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}`;
    document.getElementById('totalDuration').textContent = totalDuration;
});

// Update current time during playback
audioElement.addEventListener('timeupdate', function() {
    let currentMinutes = Math.floor(audioElement.currentTime / 60);
    let currentSeconds = Math.floor(audioElement.currentTime % 60);
    let currentTime = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
    document.getElementById('currentTime').textContent = currentTime;

    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

// Update progress bar based on user interaction
myProgressBar.addEventListener('input', function() {
    let seekTime = (myProgressBar.value / 100) * audioElement.duration;
    audioElement.currentTime = seekTime;
});




// Function to handle keyboard events
document.addEventListener('keydown', function(event) {
    // Play/pause toggle with space bar
    if (event.code === 'Space') {
        togglePlayPause();
    }

    // Navigate to next song with Shift + Right Arrow
    if (event.shiftKey && event.code === 'ArrowRight') {
        nextSong();
        
    }

    // Navigate to previous song with Shift + Left Arrow
    if (event.shiftKey && event.code === 'ArrowLeft') {
        previousSong();
    }
     // Move forward by 20 seconds with Right Arrow
     if (event.code === 'ArrowRight') {
        moveForward();
    }

    // Move backward by 20 seconds with Left Arrow
    if (event.code === 'ArrowLeft') {
        moveBackward();
    }
});

// Function to toggle play/pause
function togglePlayPause() {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        updateSongItemPlayButton(songindex, true);
        masterplay.classList.remove('fa-play');
        masterplay.classList.add('fa-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        updateSongItemPlayButton(songindex, false);
        masterplay.classList.remove('fa-pause');
        masterplay.classList.add('fa-play');
        gif.style.opacity = 0;
    }
}

// Function to play next song
function nextSong() {
    if (songindex < songs.length) {
        songindex++;
        playCurrentSong();
        audioElement.currentTime = 0;
        
    }
}

// Function to play previous song
function previousSong() {
    if (songindex > 1) {
        songindex--;
        playCurrentSong();

    }
}

// Function to play the current song
function playCurrentSong() {
    audioElement.src = "songs/" + songindex + ".mp3";
    title.innerText = songs[songindex - 1].songname;
    audioElement.currentTime = 0;
    audioElement.play();
    updateSongItemPlayButton(songindex, true);
    masterplay.classList.remove('fa-play');
    masterplay.classList.add('fa-pause');
}

function moveForward() {
    audioElement.currentTime += 20;
}

// Function to move backward by 20 seconds
function moveBackward() {
    audioElement.currentTime -= 20;
}












