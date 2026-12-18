// =============================================
// 책 듣기: [추피] 81권, [페파피그] 50권
// =============================================

// [추피] 추피의 생활이야기 — 출판사(무지개) e-book의 "ebook 듣기" 소리와 표지
// 소리: http://222.231.33.227:5104/taedong_audio/book/bok_001.mp3 (1권) …
// 표지: http://222.231.33.227:5104/taedong_cover/bok_001.png (1권) …
const CHUPI_SERVER = "http://222.231.33.227:5104";
const chupiBooks = [
  "추피는 아기 고양이를 키우고 싶어요",
  "추피는 빌려주는것이 싫대요",
  "추피는 잠이오지 않아요",
  "추피가 정원을 가꿔요",
  "추피가 자전거를 타요",
  "추피는 먹는걸 너무 좋아해요",
  "추피가 화났어요",
  "추피는 비오는게 좋아요",
  "추피가 변장을 했어요",
  "추피가 크리스마스 파티를 해요",
  "추피가 해수욕을 해요",
  "추피가 눈사람을 만들어요",
  "추피가 집을 만들어요",
  "추피가 유치원에 가요",
  "추피는 폭풍우가 무서워요",
  "추피에게 여동생이 생겼어요",
  "추피가 슈퍼마켓에서 엄마를 잃어버렸어요",
  "추피가 기차를 타요",
  "추피가 소풍을 가요",
  "추피가 아파요",
  "추피가 엄마의 선물을 준비했어요",
  "추피의 생일이에요",
  "추피가 두두를 잃어버렸어요",
  "추피의 할로윈 파티",
  "추피가 케이크를 만들어요",
  "추피가 서커스 구경을 가요",
  "추피가족의 연주회",
  "추피는 텔레비전이 보고싶어요",
  "추피가 회전목마를 타요",
  "추피가 여동생을 보살펴요",
  "추피가 낮잠을 자요",
  "추피가 아빠와 다퉜어요",
  "추피에게 변기통이 생겼어요",
  "추피는 강아지가 무서워요",
  "추피가 부활절 달걀을 찾고있어요",
  "추피가 목욕을 해요",
  "추피는 혼자하고 싶어요",
  "추피는 갈레트 과자를 좋아해요",
  "추피는 잠자기가 싫어요",
  "수영장에 간 추피",
  "추피가 장난을 쳐요",
  "추피 가족이 휴가를 떠나요",
  "추피는 예의바른 어린이에요",
  "추피가 혼자서 옷을 입어요",
  "추피가 승마장에 갔어요",
  "추피는 이모를 좋아해요",
  "추피가 수두에 걸렸어요",
  "추피가 할머니 할아버지 집에서 자요",
  "추피 엄마가 아기를 가졌어요",
  "추피네 가족이 이사가요",
  "추피는 멋진 꼬마 선장이에요",
  "추피가 유치원에서 점심을 먹어요",
  "추피가 다쳤어요",
  "추피에게 여자친구가 생겼어요",
  "추피가 농장에 가요",
  "추피는 싸우는게 싫어요",
  "추피가 스키를 배워요",
  "추피는 이제 노리개 젖꼭지가 필요 없어요",
  "추피가 테니스를 배워요",
  "추피는 무조건 싫대요",
  "추피는 깜깜한 밤이 무서워요",
  "추피는 축구 챔피언이에요",
  "추피가 즐거운 캠핑을 가요",
  "추피가 숨바꼭질을 해요",
  "추피가 혼자서 이를 닦아요",
  "추피가 동물원에 가요",
  "추피가 킥보드를 타요",
  "추피가 팬케이크를 만들어요",
  "추피는 이제 이불에 쉬하지 않아요",
  "추피가 수족관에 가요",
  "추피가 강아지를 키워요",
  "추피가 숲에 갔어요",
  "추피가 해변에 갔어요",
  "추피가 농장에 견학을 갔어요",
  "추피가 동물원에 놀러갔어요",
  "추피가 공원에서 놀아요",
  "추피와 교통수단",
  "유치원에 간 추피",
  "추피가 병원에 갔어요",
  "추피의 장난감",
  "추피의 멋진 새옷",
];

// [페파피그] 컬렉션 (빨강) — 제목 옆 글자는 유튜브 영상 번호예요 (QR 코드에서 가져왔어요)
const peppaBooks = [
  ["Granny's Perfume", "UsNzSdsf7cQ"], ["Paper Plane", "ohruslSyO_s"], ["Christmas", "rnAsh-0mWYA"],
  ["Mummy Birthday", "uw1lGXliQYQ"], ["Pancakes", "Q6dd3EyuJsM"], ["Work and Play", "Dn6mDoJSrHg"],
  ["The Rainy Day", "wLJdSj7U7pY"], ["Granny Chickens", "uFumQ7fTy4E"], ["School Play", "37brU_Ry-yc"],
  ["Captain Dog", "n_JHSNdY2sw"], ["Hide and Seek", "fRhX7MhLDNg"], ["Muddy Car", "GSUaAJ4d_9E"],
  ["The Traffic Jam", "yXsO04168uQ"], ["Daddy Birthday", "cA1MrDGoxw8"], ["The Storm", "HQOQAcHkWiU"],
  ["Bedtime Story", "bYLhuNM_nmE"], ["Grandpa Play", "ga7BI1xpKWk"], ["Daddy's Glasses", "QZKvCz8K7YA"],
  ["Dens", "e1WO60yYBtg"], ["School Camp", "3e_7mZcyGC4"], ["Mr. Scarecrow", "QtGkFe6Wp_A"],
  ["Dressing Up", "mqxNuaK2uZE"], ["Fruit Day", "PFuKpiI3xLY"], ["Kangaroo Kylie", "nYKe1i49_K0"],
  ["Fish Friends", "t0S8KAg9UuI"], ["Gardening", "V-4J_0vpszM"], ["Flying Vet", "3iSOEXNp6Lk"],
  ["George Hiccups", "TT0o8peYZeo"], ["Daddy Exercises", "q0jYUxwUPSk"], ["The Castle", "l-kx1kNzg-0"],
  ["Cuckoo Clock", "gu6PYRquPfw"], ["Champion Daddy", "t740kcPckfg"], ["The Little Boat", "k97pbInKt-o"],
  ["The Picnic", "ckfy0BYB8lU"], ["Captain Daddy", "JjhpTtKMW0I"], ["The Boat Pond", "GCpxM1sn69k"],
  ["Mr. Bull China Shop", "vxorKTDfAQs"], ["Very Hot Day", "0JCWdWCgIcc"], ["Richard Rabbit", "GMtiPpzlPkU"],
  ["The Best Pet", "7_GGQoBA7JA"], ["Grandad Garage", "BybRP6WQsgA"], ["Peppa's Beach", "7OHjX-h0qEY"],
  ["Surprises", "JEzeMV5w6Bk"], ["Flying a Kite", "5L7bAvXLd3w"], ["The Spider's Web", "JhXfg4-_nXE"],
  ["Not Very Well", "JKH7OF8Meq4"], ["Put up a Picture", "3NJhFT_hlQo"], ["Tidying Up", "EfUeH3ZHiBE"],
  ["Mr. Fox's Van", "UmXNRjdG-eY"], ["Theatre Trip", "FwJ6l5a2Cfs"],
];

function chupiCode(number) {
  return "bok_" + String(number).padStart(3, "0"); // 1권 → bok_001
}

// 책 묶음 만들기: 번호, 제목, 표지, 소리
const shelves = {
  chupi: chupiBooks.map((title, i) => ({
    number: i + 1,
    title,
    // 표지 서버가 https를 지원하지 않아서, 그림 중계 서비스(wsrv.nl)를 거쳐 안전하게 불러와요
    cover: `https://wsrv.nl/?url=${CHUPI_SERVER.replace("http://", "")}/taedong_cover/${chupiCode(i + 1)}.png&w=300`,
    audio: `${CHUPI_SERVER}/taedong_audio/book/${chupiCode(i + 1)}.mp3`,
  })),
  peppa: peppaBooks.map(([title, video], i) => ({
    number: i + 1,
    title,
    // 표지를 찾을 수 없어서 유튜브 미리보기 그림을 써요
    cover: `https://i.ytimg.com/vi/${video}/mqdefault.jpg`,
    video,
  })),
};

// =============================================
// 화면 요소
// =============================================
const app         = document.querySelector(".app");
const tabButtons  = document.querySelectorAll(".tab");
const bookList    = document.getElementById("bookList");
const player      = document.getElementById("player");
const playerTitle = document.getElementById("playerTitle");
const playBtn     = document.getElementById("playBtn");

let currentTab = "chupi";
let nowKey = null; // 지금 듣는 책 (예: "peppa-5")

// =============================================
// 책 목록 그리기
// =============================================
function render() {
  app.dataset.tab = currentTab;
  tabButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === currentTab));
  bookList.innerHTML = "";
  bookList.scrollTop = 0;

  shelves[currentTab].forEach((book) => {
    const key = `${currentTab}-${book.number}`;
    let item;
    if (book.audio) {
      // 추피: 누르면 새 창에서 소리만 나와요 (출판사 서버가 https가 아니라서 이 페이지 안에서는 틀 수 없어요)
      item = document.createElement("a");
      item.href = book.audio;
      item.target = "_blank";
      item.rel = "noopener";
      item.addEventListener("click", () => markNow(key));
    } else {
      // 페파피그: 누르면 아래 작은 플레이어에서 소리가 나와요
      item = document.createElement("button");
      item.addEventListener("click", () => playPeppa(book, key));
    }
    item.className = "book";
    item.dataset.key = key;

    const img = document.createElement("img");
    img.className = "cover";
    img.src = book.cover;
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => img.classList.add("broken"); // 표지가 안 열리면 빈 칸으로

    const label = document.createElement("span");
    label.className = "book-label";
    const num = document.createElement("span");
    num.className = "book-num";
    num.textContent = book.number;
    const title = document.createElement("span");
    title.className = "book-title";
    title.textContent = book.title;
    label.append(num, title);

    item.append(img, label);
    bookList.append(item);
  });

  markNow(nowKey);
  fitTitles();
  player.hidden = !(currentTab === "peppa" && nowKey && nowKey.startsWith("peppa"));
}

// 추피 제목을 한 줄에 맞추기: 넘치면 글자를 조금씩 줄여요 (너무 작아지면 두 줄로)
const TITLE_MIN = 11; // 이보다 작게는 줄이지 않아요
function fitTitles() {
  if (currentTab !== "chupi") return;
  bookList.querySelectorAll(".book-title").forEach((title) => {
    title.style.fontSize = "";
    title.style.whiteSpace = "";
    let size = parseFloat(getComputedStyle(title).fontSize);
    while (title.scrollWidth > title.clientWidth && size > TITLE_MIN) {
      size -= 0.5;
      title.style.fontSize = size + "px";
    }
    if (title.scrollWidth > title.clientWidth) title.style.whiteSpace = "normal";
  });
}
// 글꼴을 다 받은 뒤, 화면 크기가 바뀔 때 다시 맞추기
document.fonts.ready.then(fitTitles);
window.addEventListener("resize", fitTitles);

// 지금 듣는 책 표시하기
function markNow(key) {
  nowKey = key;
  bookList.querySelectorAll(".book").forEach((b) => b.classList.toggle("now", b.dataset.key === key));
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.tab === currentTab) return;
    if (ytReady) yt.pauseVideo(); // 탭을 바꾸면 페파피그 소리 멈추기
    currentTab = btn.dataset.tab;
    render();
  });
});

// =============================================
// 페파피그: 작은 유튜브 플레이어
// =============================================
let yt = null;
let ytReady = false;
let waitingVideo = null; // 플레이어가 준비되기 전에 누른 책

function loadYouTube() {
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player("ytPlayer", {
      width: 128,
      height: 72,
      playerVars: { playsinline: 1, rel: 0, controls: 0, disablekb: 1 },
      events: {
        onReady: () => {
          ytReady = true;
          if (waitingVideo) yt.loadVideoById(waitingVideo);
          waitingVideo = null;
        },
        onStateChange: (event) => {
          const playing = event.data === YT.PlayerState.PLAYING || event.data === YT.PlayerState.BUFFERING;
          playBtn.textContent = playing ? "⏸" : "▶";
          bookList.classList.toggle("is-playing", playing);
        },
      },
    });
  };
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.append(tag);
}

function playPeppa(book, key) {
  if (!navigator.onLine) {
    alert("인터넷이 연결되어 있어야 들을 수 있어요.");
    return;
  }
  markNow(key);
  playerTitle.textContent = book.title;
  player.hidden = false;
  playBtn.textContent = "⏸";
  if (ytReady) yt.loadVideoById(book.video);
  else waitingVideo = book.video;
}

playBtn.addEventListener("click", () => {
  if (!ytReady) return;
  const state = yt.getPlayerState();
  if (state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING) yt.pauseVideo();
  else if (state === YT.PlayerState.ENDED) { yt.seekTo(0); yt.playVideo(); } // 끝까지 들었으면 처음부터 다시
  else yt.playVideo();
});

// 처음 화면 그리기
render();
loadYouTube();
