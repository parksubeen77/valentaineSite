const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const heartContainer = document.getElementById("heart-container");

let isHovering = false;
let heartTimeout;

function moveButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("click", function() {

    noBtn.style.animation = "explode 0.5s forwards";

    setTimeout(() => {
        noBtn.remove();
    }, 500);

});


// PC용 (마우스)
noBtn.addEventListener("mouseenter", moveButton);

// 모바일용 (터치)
noBtn.addEventListener("touchstart", moveButton);



yesBtn.addEventListener("click", function() {

    document.getElementById("question").innerHTML = `
        <img src="cat.jpg" id="loveImage">
        <div id="afterText">구랭ㅎ<br>우리 재밋게 놀자!💖</div>
    `;

    noBtn.style.display = "none";
    yesBtn.style.display = "none";
});





let heartInterval;

// 하트 1개만 생성
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const hearts = ["💖", "💘", "💕", "💗"];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    const rect = yesBtn.getBoundingClientRect();

    // 🔥 버튼 가로 범위 안에서 랜덤 위치
    const randomX = rect.left + Math.random() * rect.width;

    // 버튼 세로 중앙 근처
    const randomY = rect.top + rect.height / 2;

    heart.style.position = "fixed";
    heart.style.left = (randomX - 12) + "px";
    heart.style.top = randomY + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1200);
}


// 랜덤 간격으로 계속 실행
function startHearts() {
    if (!isHovering) return;

    createHeart();

    // 🔥 0.5초 ~ 1.5초 사이 랜덤
    const randomDelay = Math.random() * 300 + 100;

    heartTimeout = setTimeout(startHearts, randomDelay);
}

yesBtn.addEventListener("mouseenter", function() {
    isHovering = true;
    startHearts();
});

yesBtn.addEventListener("mouseleave", function() {
    isHovering = false;
    clearTimeout(heartTimeout);
});

