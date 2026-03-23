// Video-Datenbank
const videos = [
  {
    video_id: 1,
    title: "Kuscheltier Style",
    genre: "chillout",
    language: "deutsch",
    type: "Chillout",
    url: "videos/DE_Chillout/Kuscheltier Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon1.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 2,
    title: "Großstadt Mädchen Style",
    genre: "chillout",
    language: "deutsch",
    type: "Chillout",
    url: "videos/DE_Chillout/Großstadt Mädchen Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon2.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 3,
    title: "Zuckerguss Style",
    genre: "chillout",
    language: "deutsch",
    type: "Chillout",
    url: "videos/DE_Chillout/Zuckerguss Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon3.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 4,
    title: "Sternenregen Style",
    genre: "chillout",
    language: "deutsch",
    type: "Chillout",
    url: "videos/DE_Chillout/Sternenregen Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon4.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 5,
    title: "Ragga Muffin Style",
    genre: "pop",
    language: "deutsch",
    type: "Pop",
    url: "videos/DE_Pop/Ragga Muffin Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon5.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 6,
    title: "Bubble Gum Style",
    genre: "pop",
    language: "deutsch",
    type: "Pop",
    url: "videos/DE_Pop/Bubble Gum Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon6.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 7,
    title: "Easy Going Style",
    genre: "pop",
    language: "deutsch",
    type: "Pop",
    url: "videos/DE_Pop/Easy Going Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon7.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 8,
    title: "Sonntags-Chor Style",
    genre: "pop",
    language: "deutsch",
    type: "Pop",
    url: "videos/DE_Pop/Sonntags-Chor Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon8.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 9,
    title: "SchneeRoeckchen Style",
    genre: "rock",
    language: "deutsch",
    type: "Rock",
    url: "videos/DE_Rock/SchneeRoeckchen Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon9.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 10,
    title: "Motorschlitten Style",
    genre: "rock",
    language: "deutsch",
    type: "Rock",
    url: "videos/DE_Rock/Motorschlitten Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon10.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 11,
    title: "Soft Cotton Candy",
    genre: "chillout",
    language: "englisch",
    type: "Chillout",
    url: "videos/EN_Chillout/Soft Cotton Candy.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon11.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 12,
    title: "Falling Star Style",
    genre: "chillout",
    language: "englisch",
    type: "Chillout",
    url: "videos/EN_Chillout/Falling Star Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon12.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 13,
    title: "Frozen Window Style",
    genre: "chillout",
    language: "englisch",
    type: "Chillout",
    url: "videos/EN_Chillout/Frozen Window Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon13.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 14,
    title: "Swinging Snowflakes Style",
    genre: "jazz",
    language: "englisch",
    type: "Jazz",
    url: "videos/EN_Jazz/Swinging Snowflakes Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon14.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 15,
    title: "Hot Candy Cane Style",
    genre: "jazz",
    language: "englisch",
    type: "Jazz",
    url: "videos/EN_Jazz/Hot Candy Cane Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon15.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 16,
    title: "Fat Snowcats Style",
    genre: "jazz",
    language: "englisch",
    type: "Jazz",
    url: "videos/EN_Jazz/Fat Snowcats Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon16.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 17,
    title: "Blue Mountain Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Blue Mountain Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon17.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 18,
    title: "Feel Good Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Feel Good Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon18.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 19,
    title: "Cozy Blanket Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Cozy Blanket Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon19.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 20,
    title: "Cinnamon dust Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Cinnamon dust Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon16.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 21,
    title: "Sparkling Broadway Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Sparkling Broadway Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon21.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 22,
    title: "Dreamy Night Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Dreamy Night Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon22.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 23,
    title: "Leaping Reindeers Style",
    genre: "pop",
    language: "englisch",
    type: "Pop",
    url: "videos/EN_Pop/Leaping Reindeers Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon23.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 24,
    title: "Heavy Gifts Style",
    genre: "rock",
    language: "englisch",
    type: "Rock",
    url: "videos/EN_Rock/Heavy Gifts Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon24.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 25,
    title: "Wild Celebration Style",
    genre: "rock",
    language: "englisch",
    type: "Rock",
    url: "videos/EN_Rock/Wild Celebration Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon25.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 26,
    title: "Southern Comfort Style",
    genre: "rock",
    language: "englisch",
    type: "Rock",
    url: "videos/EN_Rock/Southern Comfort Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon26.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 27,
    title: "Ruprecht Park Style",
    genre: "rock",
    language: "englisch",
    type: "Rock",
    url: "videos/EN_Rock/Ruprecht Park Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon27.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 28,
    title: "Snow Cowboy Style",
    genre: "rock",
    language: "englisch",
    type: "Rock",
    url: "videos/EN_Rock/Snow Cowboy Style.mp4",
    song: "This is Christmas in your face",
    icon: "./img/icon28.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 29,
    title: "Dancing Candlelights Style",
    genre: "jazz",
    language: "deutsch",
    type: "Jazz",
    url: "videos/DE_Jazz/Dancing Candlelights Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon29.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 30,
    title: "Smokey Chimney Style",
    genre: "jazz",
    language: "deutsch",
    type: "Jazz",
    url: "videos/DE_Jazz/Smokey Chimney Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon10.jpeg",
    likes: 0,
    plays: 0,
  },
  {
    video_id: 31,
    title: "Snow on the Beach Style",
    genre: "jazz",
    language: "deutsch",
    type: "Jazz",
    url: "videos/DE_Jazz/Snow on the Beach Style.mp4",
    song: "Das Weihnachtslied das jeder mag",
    icon: "./img/icon31.jpeg",
    likes: 0,
    plays: 0,
  },
];





// Globale Variablen für Filter
let currentLanguage = "deutsch"; // Standard: Deutsch
let currentGenre = "all"; // Standard: Alle Genres

function applyFilters() {
  const videoList = document.getElementById("video-list");
  videoList.innerHTML = ""; // Liste zurücksetzen



  const filteredVideos = videos.filter(
    (video) =>
      ( video.language === currentLanguage) &&
      (currentGenre === "all" || video.genre === currentGenre)
      
  );






  // SHOWCASE: Initialize with random data if 0 to look alive
  videos.forEach(v => {
      if (v.likes === 0) v.likes = Math.floor(Math.random() * 200) + 10;
      if (v.plays === 0) v.plays = Math.floor(Math.random() * 5000) + 100;
  });

  filteredVideos.forEach((video, index) => { // Index hinzufügen
    const item = document.createElement("div");
    item.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center", "song", "mb-3");
    item.setAttribute("data-id", video.video_id);

    // Container für Icon, Genre und Titel
    const contentContainer = document.createElement("div");
    contentContainer.classList.add("d-flex", "align-items-center", "me-md-5", "test");
    

    // Icon
    const icon = document.createElement("img");
    icon.src = video.icon;
    icon.alt = "Icon";
    icon.style.width = "100px";
    icon.style.height ="130px";
    icon.style.borderRadius = "10px";

    
    

    // Titel und Genre
    const titleContainer = document.createElement("div");
    titleContainer.classList.add("ms-2", "ms-md-3"); // Abstand zwischen Icon und Titel/Genre

    const title = document.createElement("span");
    title.textContent = video.title;
    title.classList.add("d-flex");
    title.style.fontWeight = "bold";


   

    // Extrahiere den Teil nach dem letzten "/"
    const fullSong = video.song;
    const subLine = document.createElement("span");
    subLine.textContent = fullSong;
    subLine.style.color = "#b6b2b2";
  


    titleContainer.appendChild(title);
    titleContainer.appendChild(subLine);


    // Füge Icon und Titel/Genre zum Content-Container hinzu
    contentContainer.appendChild(icon);
    contentContainer.appendChild(titleContainer);

    // Container für Likes und Plays
    const statsContainer = document.createElement("div");
    statsContainer.classList.add(
      "d-flex",
      "flex-row-reverse",
      "align-items-center",
      "pe-md-4"
    );

    // Plays anzeigen
    const playCount = document.createElement("span");

    // SHOWCASE MODE: Use local data
    playCount.textContent = `Plays: ${video.plays}`;
 
    playCount.id = `playCount-${video.video_id}`;
    playCount.classList.add("playCounter")
    playCount.style = "pt-5";

    // Like-Button mit SVG
    const likeBtn = document.createElement("button");
    likeBtn.classList.add("changeHeart");
    likeBtn.style.border = "none"; // Optional: Button ohne Rahmen
    likeBtn.style.background = "transparent"; // Button-Hintergrund transparent
    likeBtn.style.marginRight = "1rem";
    likeBtn.setAttribute("id", "likeCount")

    // SHOWCASE MODE: Use local data
    likeBtn.innerHTML  = `<img src="thumps_up.png" alt="Like" style="width: 24px; cursor: pointer;"> <span class="like-count">${video.likes}</span>`;
        
   
      // Event-Listener für Likes
      likeBtn.addEventListener("click", (event) => {
        event.stopPropagation(); // Verhindert, dass das Video startet
        
        // SHOWCASE MODE: Local update
        video.likes++;
        
        const likeCount = likeBtn.querySelector(".like-count");
        likeCount.textContent = video.likes;
        
        // Optional: Visual feedback
        const img = likeBtn.querySelector("img");
        // img.src = "thumps_up_filled.png"; // Falls du ein gefülltes Icon hast
      });

    

    statsContainer.appendChild(playCount);
    statsContainer.appendChild(likeBtn);

    // Event-Handler für das Abspielen
    item.addEventListener("click", () => {
      playVideo(video.video_id); // Video abspielen
    });

    // Elemente zusammenfügen
    item.appendChild(contentContainer); // Icon
    item.appendChild(statsContainer); // Likes + Plays
    videoList.appendChild(item); // Zur Liste hinzufügen
  });
}

// Sprachfilter
function filterByLanguage(language) {
  currentLanguage = language; // Speichere aktuelle Sprache
  applyFilters(); // Wende Filter an

  
  const textEnglisch = document.getElementById("typewriter-text");  

  if (language === "englisch") {
    textEnglisch.innerHTML = "Create a cheesy Christmas Song about Regelmann, advertising, Mistletoes, Reindeers, Elves, Santa Clause, Candy Canes, Sleighs, Bells, Snowflakes and Candlelights."
  } else {
    textEnglisch.innerHTML = "Komponiere ein Weihnachtslied über Regelmann, Goldstadt, Geschenke, Kerzen, Lichterschein, Mistelzweig, Lebkuchen, Glühwein, Punsch, Weihnachtsmann."
  }

   // Zeichenzähler aktualisieren
   updateCharCount();

  

  // Entferne 'active' von allen Sprach-Buttons und setze es nur auf den geklickten Button
  const languageButtons = document.querySelectorAll(".language-filters button");
  languageButtons.forEach((button) => {
    button.classList.remove("active"); // Entferne 'active' von allen Buttons
  });

  // Setze 'active' auf den Button mit der passenden Sprache
  const activeButton = Array.from(languageButtons).find(
    (button) =>
      button.textContent.trim().toLowerCase() === language.toLowerCase()
  );
  if (activeButton) activeButton.classList.add("active");

}



window.onload = function () {
  const text =
    `Komponiere ein Weihnachtslied über Regelmann, Goldstadt, Geschenke, Kerzen, Lichterschein, Mistelzweig, Lebkuchen, Glühwein, Punsch, Weihnachtsmann.`;

  const textElement = document.getElementById("typewriter-text");
  const charCountElement = document.getElementById("charCount");
  let index = 0;

  // Funktion, die Buchstabe für Buchstabe den Text anzeigt
  function typeText() {
    if (index < text.length) {
      textElement.innerHTML += text.charAt(index); // Füge Buchstaben hinzu
      index++;

      // Zeichenzähler aktualisieren
      charCountElement.textContent = `${index}/500 Zeichen`;

      setTimeout(typeText, 50); // Verzögerung von 50ms pro Buchstabe
    }
  }

  typeText(); // Start der Animation
};


// Genrefilter
function filterByGenre(genre) {
  currentGenre = genre; // Speichere aktuelles Genre
  applyFilters(); // Wende Filter an

  // Entferne 'active' von allen Genre-Buttons und setze es nur auf den geklickten Button
  const genreButtons = document.querySelectorAll(".genre-filters button");
  genreButtons.forEach((button) => {
    button.classList.remove("active"); // Entferne 'active' von allen Buttons
  });

  // Setze 'active' auf den Button mit dem passenden Genre
  const activeButton = Array.from(genreButtons).find(
    (button) =>
      button.textContent.trim().toLowerCase() === genre.toLowerCase() ||
      genre === "all"
  );
  if (activeButton) activeButton.classList.add("active");
}

// Beim Laden der Seite alle Videos anzeigen und den ersten Button aktiv setzen
document.addEventListener("DOMContentLoaded", function () {
  currentLanguage = "deutsch";
  applyFilters();
});

// Funktion: Video abspielen
function playVideo(videoId) {
  const video = videos.find((v) => v.video_id === videoId);

  // Videoquelle setzen
  const videoElement = document.getElementById("videoElement");
  videoElement.src = video.url;

  // Videoplayer und Bottom Bar sichtbar machen
  videoElement.style.display = "block";
  // document.querySelector(".bottom-bar").style.display = "flex";

  // Abspielanzahl erhöhen
  video.plays++;
  // SHOWCASE MODE: Local update only
  // video.plays++;Already incremented above
  const playCountDisplay = document.getElementById(`playCount-${videoId}`);
  if (playCountDisplay) {
      playCountDisplay.textContent = `Plays: ${video.plays}`;
  }

  // Video abspielen
  videoElement.play();
}



// Like-Funktion für das aktuelle Video
function increaseLike(currentVideoId) {
  const video = videos.find(v => v.video_id === currentVideoId);
  if(video) {
      video.likes++;
      updateLikeDisplay(currentVideoId);
  }
}

// Aktualisiere die Like-Anzeige
function updateLikeDisplay(videoId) {
  let video = videos.find(v => v.video_id === videoId);
  if(video) {
      const likeCountEl = document.getElementById("likeCount");
      if(likeCountEl) likeCountEl.textContent = video.likes;
  }
 currentVideoId = videoId;
}

// Zeichenzähler-Funktion
function updateCharCount() {
  const promptText = document.getElementById("typewriter-text");
  const charCount = document.getElementById("charCount");

  const textLength = promptText.textContent.length;
  charCount.textContent = `${textLength}/500 Zeichen`;
}


////////////////////
   //SNOW
///////////////////

document.addEventListener("DOMContentLoaded", function () {
  const snowflakeContainer = document.getElementById("snow");
  const snowflakeCount = 5;

  const svgTemplate = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" fill="#fff">
      <path d="M41.36,30.4l-4.55.9,5.06,2.91c.42.24.68.59.8,1.05.12.46.06.9-.18,1.32-.25.42-.61.68-1.06.8-.45.12-.89.06-1.31-.18l-5.06-2.88,1.5,4.35c.24.69.13,1.27-.33,1.73-.45.46-1,.65-1.65.56s-1.08-.47-1.32-1.14l-2.78-8.16-7.38-4.25v8.52l5.66,6.48c.29.33.44.68.46,1.06.02.38-.08.71-.3.99s-.48.51-.78.68c-.3.17-.64.22-1.01.15-.37-.07-.7-.27-.99-.6l-3.05-3.48v5.82c0,.47-.17.88-.52,1.22-.34.34-.75.52-1.22.52s-.88-.17-1.22-.52c-.34-.34-.52-.75-.52-1.22v-5.82l-3.05,3.48c-.29.33-.62.53-.99.6-.37.07-.71.02-1.01-.15-.3-.17-.56-.4-.78-.68-.22-.28-.32-.61-.3-.99.02-.38.17-.73.46-1.06l5.66-6.48v-8.52l-7.38,4.25-2.78,8.16c-.24.67-.68,1.05-1.32,1.14-.64.09-1.19-.1-1.65-.56-.45-.46-.56-1.04-.33-1.73l1.5-4.35-5.06,2.88c-.42.24-.85.29-1.31.18-.45-.12-.81-.39-1.06-.8-.24-.42-.29-.86-.18-1.32.12-.46.39-.81.8-1.05l5.06-2.91-4.55-.9c-.53-.11-.91-.37-1.14-.79-.24-.42-.31-.84-.23-1.27.08-.43.31-.79.69-1.09.38-.3.83-.39,1.36-.29l8.44,1.69,7.38-4.27-7.38-4.27-8.44,1.69c-.07.02-.19.03-.35.03-.49,0-.89-.16-1.2-.49s-.48-.69-.52-1.09c-.04-.4.06-.79.3-1.17.24-.38.6-.62,1.09-.71l4.55-.9L.89,14.56c-.42-.24-.68-.59-.8-1.05-.12-.46-.06-.9.18-1.32.24-.42.59-.69,1.06-.82.47-.13.91-.06,1.31.19l5.06,2.88-1.5-4.35c-.24-.69-.13-1.27.33-1.73.45-.46,1-.65,1.65-.56.64.09,1.08.47,1.32,1.14l2.78,8.16,7.38,4.25v-8.52l-5.66-6.48c-.29-.33-.44-.68-.46-1.06-.02-.38.08-.71.3-.99.22-.28.48-.51.78-.68.3-.17.64-.22,1.01-.15.37.07.7.27.99.6l3.05,3.48V1.74c0-.47.17-.88.52-1.22.34-.34.75-.52,1.22-.52s.88.17,1.22.52c.34.34.52.75.52,1.22v5.82l3.05-3.48c.29-.33.62-.53.99-.6.37-.07.71-.02,1.01.15.3.17.56.4.78.68.22.28.32.61.3.99-.02.38-.17.73-.46,1.06l-5.66,6.48v8.52l7.38-4.25,2.78-8.16c.24-.67.68-1.05,1.32-1.14s1.19.1,1.65.56c.45.46.56,1.04.33,1.73l-1.5,4.35,5.06-2.88c.42-.24.85-.29,1.31-.18.45.12.81.39,1.06.8.24.42.29.86.18,1.32-.12.46-.39.81-.8,1.05l-5.06,2.91,4.55.9c.49.09.85.33,1.09.71.24.38.34.77.3,1.17-.04.4-.21.76-.52,1.09-.31.33-.71.49-1.2.49-.16,0-.28,0-.35-.03l-8.44-1.69-7.38,4.27,7.38,4.27,8.44-1.69c.53-.11.98-.01,1.36.29s.61.66.69,1.09c.08.43,0,.85-.23,1.27-.24.42-.62.68-1.14.79Z"/></svg>
  `;

  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.innerHTML = svgTemplate;

    // Zufällige Position und Animation
    const size = Math.random() * 10 + 15; // Größe zwischen 10px und 20px
    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;

    // Zufällige Position und Animation
    snowflake.style.left = `${Math.random() * 100}vw`;
    snowflake.style.top = `-${Math.random() * 10}vh`;
    snowflake.style.animationDuration = `${Math.random() * 5 + 5}s`;
    snowflake.style.animationDelay = `${Math.random() * 3}s`;

    snowflakeContainer.appendChild(snowflake);
  }
});


////////////////////
//section-2 zentrieren
///////////////////

const box = document.getElementById("video-list")
const zentriert = document.getElementById("zentriert")

box.addEventListener("click", function() {
  
  // if (box.classList.contains("zweiSpalten")) {
    zentriert.classList.remove("zweiSpalten")
  // }
  zentriert.classList.add("dreiSpalten")
/*
  if (zentriert.classList.contains("dreiSpalten")) {
    zentriert.classList.remove("justify-content-center")
    zentriert.classList.add("justify-content-between")
  }
*/
});

const selectContainer = document.getElementById("songtitel")

videos.forEach(video => {
  const createOption = document.createElement("option")
  createOption.textContent = `${video.title}`; 
  selectContainer.appendChild(createOption)
});








/*
const box = document.getElementById("video-list")
const player = document.getElementById("player-div")
const playList = document.getElementById("playList")
const prompts = document.getElementById("prompt")

box.addEventListener("click", function zentrieren() {
  box.classList.add("show")

  if (box.classList.contains('show') ) {
    player.classList.remove("col-12")
    player.classList.add("col-3")
    playList.classList.remove("col-xxxl-4")
    playList.classList.add("col-xxl-5")
    playList.classList.remove("col-xxl-7")
    prompts.classList.remove("me-10")
    
  }
  else {
    player.classList.add("col-12")
    player.classList.remove("col-3")
    playList.classList.add("col-xxxl-4")
    playList.classList.remove("col-xxl-5")
    playList.classList.add("col-xxl-7")
    prompts.classList.add("me-10")
    
  }
  
})

*/

// SHOWCASE MODE: Form Handling
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form.form");
    if (form) {
        form.setAttribute("action", "#"); 
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            // Simple visual feedback
            const btn = form.querySelector("button[type='submit']");
            const originalText = btn.textContent;
            
            btn.textContent = "Gesendet! (Demo)";
            alert("Vielen Dank! Dies ist eine Portfolio-Demo. Es wurden keine Daten gespeichert.");
            
            setTimeout(() => {
                btn.textContent = originalText;
                form.reset();
            }, 3000);
        });
    }
});
