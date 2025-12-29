const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const game = document.getElementById("game");
const audio = document.getElementById("audio");

let index = 0;
let currentVideo = null;

const stages = [

  // المرحلة 1 — الفيديو الأول في منتصف الشاشة وحجم أصغر
  {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    videoClass: "video-center-small",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.mp3"
  },

  // المرحلة 2
  {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    videoClass: "video-small-right",
    image: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/ankaboot%20black.png",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.mp3"
  },

  // المرحلة 3
  {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    videoClass: "video-small-right",
    image: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/cat%20black.png",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.mp3"
  },

  // المرحلة 4
  {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    videoClass: "video-small-right",
    image: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/glass%20blAck.png",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.mp3"
  },

  // مرحلة الاختيار
  {
    quiz: true,
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4",
    videoClass: "video-small-left",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.mp3",
    correct: "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.png",
    choices: [
      "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/sun%20yallo.png",
      "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/black.png"
    ]
  },

  // شاشة النهاية — الفيديو الأخير في منتصف الشاشة وحجم أصغر
  {
    end: true,
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/fareed%20clab.mp4",
    videoClass: "video-center-small"
  }
];

startBtn.onclick = () => {
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  loadStage();
};

function loadStage() {
  game.innerHTML = "";
  currentVideo = null;

  const stage = stages[index];

  if (!stage) return;

  // إضافة الفيديو
  if (stage.video) {
    const video = document.createElement("video");
    video.src = stage.video;
    video.autoplay = true;
    video.loop = false;
    video.muted = true;
    video.className = stage.videoClass;
    currentVideo = video;
    game.appendChild(video);
  }

  // إضافة الصورة
  if (stage.image) {
    const img = document.createElement("img");
    img.src = stage.image;
    img.className = "main-image";
    game.appendChild(img);
  }

  // مرحلة الاختيار
  if (stage.quiz) {
    const box = document.createElement("div");
    box.className = "choice-container";

    stage.choices.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.className = "choice";
      img.onclick = () => {
        if (src === stage.correct) {
          index++;
          loadStage();
        } else {
          game.classList.add("shake");
          setTimeout(() => game.classList.remove("shake"), 400);
        }
      };
      box.appendChild(img);
    });

    game.appendChild(box);
  }

  // شاشة النهاية
  if (stage.end) {
    const btn = document.createElement("button");
    btn.textContent = "خروج";
    btn.onclick = () => location.reload();
    game.appendChild(btn);
  }

  // تشغيل الصوت
  if (stage.audio) {
    audio.src = stage.audio;
    audio.play();

    audio.onended = () => {
      if (currentVideo) {
        currentVideo.pause();
        currentVideo.currentTime = 0;
      }

      if (!stage.quiz && !stage.end) {
        setTimeout(() => {
          index++;
          loadStage();
        }, 3000);
      }
    };
  }
}
