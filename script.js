// =============================================
// 1. 카드 내용 (낱말을 바꾸고 싶으면 여기만 고치면 돼요)
// =============================================

// 자음 14장: 글자, 이름, 자음+ㅏ 글자, 예시 낱말, 이모지
const consonants = [
  { letter: "ㄱ", name: "기역", syllable: "가", word: "가방",       emoji: "🎒" },
  { letter: "ㄴ", name: "니은", syllable: "나", word: "나비",       emoji: "🦋" },
  { letter: "ㄷ", name: "디귿", syllable: "다", word: "다람쥐",     emoji: "🐿️" },
  { letter: "ㄹ", name: "리을", syllable: "라", word: "라면",       emoji: "🍜" },
  { letter: "ㅁ", name: "미음", syllable: "마", word: "마이크",     emoji: "🎤" },
  { letter: "ㅂ", name: "비읍", syllable: "바", word: "바나나",     emoji: "🍌" },
  { letter: "ㅅ", name: "시옷", syllable: "사", word: "사과",       emoji: "🍎" },
  { letter: "ㅇ", name: "이응", syllable: "아", word: "아이스크림", emoji: "🍦",
    note: "맨 앞의 ㅇ은 소리가 나지 않아요" },
  { letter: "ㅈ", name: "지읒", syllable: "자", word: "자전거",     emoji: "🚲" },
  { letter: "ㅊ", name: "치읓", syllable: "차", word: "차례",       emoji: "🙋",
    note: "“내 차례!” 하고 손을 들어 봐요" },
  { letter: "ㅋ", name: "키읔", syllable: "카", word: "카메라",     emoji: "📷" },
  { letter: "ㅌ", name: "티읕", syllable: "타", word: "타조",       emoji: "🐦" },
  { letter: "ㅍ", name: "피읖", syllable: "파", word: "파인애플",   emoji: "🍍" },
  { letter: "ㅎ", name: "히읗", syllable: "하", word: "하마",       emoji: "🦛" },
];

// 모음 10장: 글자, 이름, 예시 낱말, 이모지
const vowels = [
  { letter: "ㅏ", name: "아", word: "아기",   emoji: "👶" },
  { letter: "ㅑ", name: "야", word: "야구",   emoji: "⚾" },
  { letter: "ㅓ", name: "어", word: "엄마",   emoji: "👩" },
  { letter: "ㅕ", name: "여", word: "여우",   emoji: "🦊" },
  { letter: "ㅗ", name: "오", word: "오리",   emoji: "🦆" },
  { letter: "ㅛ", name: "요", word: "요리",   emoji: "🍳" },
  { letter: "ㅜ", name: "우", word: "우유",   emoji: "🥛" },
  { letter: "ㅠ", name: "유", word: "유치원", emoji: "🏫" },
  { letter: "ㅡ", name: "으", word: "음악",   emoji: "🎵" },
  { letter: "ㅣ", name: "이", word: "이불",   emoji: "🛏️" },
];

// [기타] 탭 기본 카드 (자음+모음은 낱말 첫 글자에서 자동으로 나눠요)
// 사진·그림과 새 낱말은 ⚙️ 설정에서 넣고, "이 기기 안에만" 저장돼요 (인터넷에 올라가지 않아요)
const builtinFamily = [
  // 가족
  { word: "엄마",       emoji: "👩" },
  { word: "아빠",       emoji: "👨" },
  { word: "할머니",     emoji: "👵" },
  { word: "할아버지",   emoji: "👴" },
  // 좋아하는 친구들
  { word: "뽀로로",     emoji: "🐧" },
  { word: "까투리",     emoji: "🐦", note: "엄마까투리" },
  { word: "쥬쥬",       emoji: "👸", note: "시크릿쥬쥬" },
  { word: "로사",       emoji: "💃", note: "시크릿쥬쥬" },
  { word: "콩순이",     emoji: "🫘" },
  { word: "똘똘이",     emoji: "🐶" },
  { word: "베베핀",     emoji: "👶" },
  { word: "넘버블럭스", emoji: "🔢" },
  // 주변 낱말
  { word: "공항",       emoji: "✈️" },
  { word: "산타",       emoji: "🎅" },
  { word: "크리스마스", emoji: "🎁" },
  { word: "드레스",     emoji: "👗" },
  { word: "거품",       emoji: "🫧" },
  { word: "시계",       emoji: "⏰" },
  { word: "노트북",     emoji: "💻" },
  { word: "휴대폰",     emoji: "📱" },
  { word: "트리",       emoji: "🎄" },
  { word: "수영장",     emoji: "🏊" },
];

// [책] 탭: 페파피그 컬렉션 (빨강) 50권 — 제목을 누르면 BabychoTV 책 읽기 영상의 소리가 나와요
// 뒤의 글자는 유튜브 영상 번호예요 (QR 코드 주소에서 가져왔어요)
const books = [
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
].map(([title, video]) => ({ title, video }));

// 이 기기에 저장되는 것: 낱말별 사진, 직접 추가한 낱말, 지운 기본 카드
let familyData = { photos: {}, custom: [], hidden: [] };

// 지금 보여줄 [기타] 카드 목록 만들기
function getFamilyCards() {
  const builtins = builtinFamily
    .filter((card) => !familyData.hidden.includes(card.word))
    .map((card) => ({ ...card, builtin: true }));
  return [...builtins, ...familyData.custom].map((card) => ({
    ...card,
    photos: familyData.photos[card.word] || [],
  }));
}

// 낱말 첫 글자를 자음과 모음으로 나누기  예) 엄마 → ㅇ + ㅓ = 어
const CHO  = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const JUNG = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];

function splitFirst(word) {
  const code = word.charCodeAt(0) - 0xAC00; // 한글 글자는 '가'부터 순서대로 번호가 있어요
  if (Number.isNaN(code) || code < 0 || code > 11171) return null;
  const cho = Math.floor(code / 588);
  const jung = Math.floor((code % 588) / 28);
  return {
    consonant: CHO[cho],
    vowel: JUNG[jung],
    syllable: String.fromCharCode(0xAC00 + cho * 588 + jung * 28), // 받침 뺀 글자
  };
}

// 탭마다 쓸 카드 묶음 (합치기는 자음 카드를 다시 써요)
function getDeck(tab) {
  if (tab === "consonant") return consonants;
  if (tab === "vowel") return vowels;
  if (tab === "merge") return consonants;
  return getFamilyCards().map((card) => ({ ...splitFirst(card.word), ...card }));
}

// 합치기 화면을 쓰는 탭
const mergeTabs = ["merge", "family"];

// =============================================
// 2. 지금 상태 기억하기
// =============================================
let currentTab = "consonant"; // 지금 보고 있는 탭
let currentIndex = 0;         // 지금 몇 번째 카드인지 (0부터 시작)

// =============================================
// 3. 화면 요소 찾아두기
// =============================================
const app        = document.querySelector(".app");
const tabButtons = document.querySelectorAll(".tab");
const flipCard   = document.getElementById("flipCard");
const mergeCard  = document.getElementById("mergeCard");
const counter    = document.getElementById("counter");

// =============================================
// 4. 낱말의 첫 글자에 색 칠하기  예) 가방 → [가]방
// =============================================
function setWord(element, word) {
  element.innerHTML = "";
  const first = document.createElement("span");
  first.className = "first";
  first.textContent = word[0];
  element.append(first, word.slice(1));
}

// 그림 넣기: 사진이 있으면 사진(작게), 없으면 이모지
function setPicture(element, item) {
  element.innerHTML = "";
  const hasPhotos = Boolean(item.photos && item.photos.length);
  element.classList.toggle("photos", hasPhotos);
  if (hasPhotos) {
    item.photos.forEach((blob) => element.append(makePhoto(blob, item.word)));
  } else {
    element.textContent = item.emoji;
  }
}

// 저장된 사진(Blob)을 화면에 보여줄 <img> 만들기
const photoUrls = new WeakMap();
function makePhoto(blob, alt) {
  if (!photoUrls.has(blob)) photoUrls.set(blob, URL.createObjectURL(blob));
  const img = document.createElement("img");
  img.src = photoUrls.get(blob);
  img.alt = alt;
  return img;
}

// 움직임 없이 카드를 처음 상태로 되돌리기 (다음 카드 뒷면이 잠깐 보이는 걸 막아요)
function resetWithoutAnimation(card, className) {
  card.classList.add("no-anim");
  card.classList.remove(className);
  void card.offsetWidth; // 브라우저가 바뀐 상태를 바로 반영하게 함
  card.classList.remove("no-anim");
}

// =============================================
// 5. 지금 카드를 화면에 그리기
// =============================================
function render() {
  // [책] 탭은 카드 대신 책 목록을 보여줘요
  if (currentTab === "books") {
    app.dataset.tab = currentTab;
    tabButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === currentTab));
    settingsBtn.hidden = true;
    clearTyping();
    typeInput.blur();
    showBooks();
    return;
  }
  hideBooks();

  const deck = getDeck(currentTab);
  if (currentIndex >= deck.length) currentIndex = 0;
  const item = deck[currentIndex];

  app.dataset.tab = currentTab;
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === currentTab);
  });
  settingsBtn.hidden = currentTab !== "family";
  clearTyping(); // 카드가 바뀌면 따라 쓰기 칸 비우고 숨기기
  typeInput.blur();
  typeForm.classList.remove("ready");

  if (!item) {
    // 가족 카드를 모두 지운 경우
    flipCard.hidden = true;
    mergeCard.hidden = false;
    resetWithoutAnimation(mergeCard, "merged");
    ["mergeC", "mergeV", "mergeResult"].forEach((id) => (document.getElementById(id).textContent = ""));
    document.getElementById("mergeEmoji").textContent = "⚙️";
    document.getElementById("mergeWord").textContent = "카드를 추가해 주세요";
    document.getElementById("mergeNote").textContent = "";
    mergeCard.classList.add("merged");
    counter.textContent = "0 / 0";
    return;
  }

  if (mergeTabs.includes(currentTab)) {
    flipCard.hidden = true;
    mergeCard.hidden = false;
    resetWithoutAnimation(mergeCard, "merged");

    document.getElementById("mergeC").textContent = item.consonant || item.letter;
    document.getElementById("mergeV").textContent = item.vowel || "ㅏ";
    document.getElementById("mergeResult").textContent = item.syllable;
    setPicture(document.getElementById("mergeEmoji"), item);
    setWord(document.getElementById("mergeWord"), item.word);
    document.getElementById("mergeNote").textContent = item.note || "";
  } else {
    mergeCard.hidden = true;
    flipCard.hidden = false;
    resetWithoutAnimation(flipCard, "flipped");

    document.getElementById("bigLetter").textContent = item.letter;
    document.getElementById("backEmoji").textContent = item.emoji;
    document.getElementById("backName").textContent = item.name;
    setWord(document.getElementById("backWord"), item.word);
    document.getElementById("backNote").textContent = item.note || "";
  }

  counter.textContent = `${currentIndex + 1} / ${deck.length}`;
}

// =============================================
// 6. 누르면 일어나는 일
// =============================================

// 탭 누르기 → 그 탭의 첫 카드부터
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentTab = btn.dataset.tab;
    currentIndex = 0;
    render();
  });
});

// 카드 누르기 → 뒤집기
flipCard.addEventListener("click", () => {
  flipCard.classList.toggle("flipped");
  updateTyping();
});

// 합치기 카드 누르기 → 합치기 / 다시 처음으로
mergeCard.addEventListener("click", () => {
  if (!getDeck(currentTab)[currentIndex]) return; // 카드가 하나도 없을 때
  mergeCard.classList.toggle("merged");
  updateTyping();
});

// 이전 / 다음 (끝에서 넘기면 처음으로 돌아가요)
function move(step) {
  if (currentTab === "books") return;
  const length = getDeck(currentTab).length;
  if (length === 0) return;
  currentIndex = (currentIndex + step + length) % length;
  render();
}

document.getElementById("prevBtn").addEventListener("click", () => move(-1));
document.getElementById("nextBtn").addEventListener("click", () => move(1));

// 컴퓨터에서 확인할 때: 왼쪽/오른쪽 화살표 키, 스페이스 키
document.addEventListener("keydown", (event) => {
  if (!settings.hidden) return; // 설정 화면에서 글자를 칠 때는 무시
  if (event.target === typeInput) return; // 따라 쓰기 칸에 글자를 칠 때도 무시
  if (currentTab === "books") return; // [책] 탭에서는 카드 넘기기 없음
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
  if (event.key === " ") {
    event.preventDefault();
    (mergeTabs.includes(currentTab) ? mergeCard : flipCard).click();
  }
});

// =============================================
// 6-1. 따라 쓰기: 맞았는지 확인하고 소리로 알려주기
// =============================================
const typeForm   = document.getElementById("typeForm");
const typeInput  = document.getElementById("typeInput");
const typeResult = document.getElementById("typeResult");
let resultTimer;

// 기기에 들어 있는 한국어 목소리로 읽어주기 (인터넷 필요 없음)
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "ko-KR";
  voice.rate = 0.9;  // 조금 천천히
  voice.pitch = 1.1; // 조금 밝게
  speechSynthesis.speak(voice);
}

function showResult(message, kind) {
  clearTimeout(resultTimer);
  typeResult.textContent = message;
  typeResult.className = `type-result ${kind} show`;
  resultTimer = setTimeout(() => typeResult.classList.remove("show"), 2500);
}

let nextTimer;

function clearTyping() {
  typeInput.value = "";
  clearTimeout(resultTimer);
  clearTimeout(nextTimer);
  typeResult.classList.remove("show");
}

// 카드를 합치거나 뒤집어서 낱말이 보일 때만 따라 쓰기 칸 보여주기
function updateTyping() {
  const isMerge = mergeTabs.includes(currentTab);
  const open = isMerge ? mergeCard.classList.contains("merged") : flipCard.classList.contains("flipped");
  const hasCard = Boolean(getDeck(currentTab)[currentIndex]);
  typeForm.style.setProperty("--delay", isMerge ? "1.3s" : "0.5s"); // 합치기는 낱말이 늦게 나와요
  typeForm.classList.toggle("ready", open && hasCard);
  if (!open) {
    typeInput.blur();
    clearTyping();
  }
}

typeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = getDeck(currentTab)[currentIndex];
  if (!item) return;
  const typed = typeInput.value.trim().normalize("NFC");

  if (!typed) {
    showResult("✏️ 낱말을 써 볼까요?", "bad");
    speak("낱말을 써 볼까요?");
    typeInput.focus();
    return;
  }

  if (typed === item.word) {
    showResult("🎉 정답! 잘했어요!", "good");
    speak(`정답! ${item.word}! 잘했어요!`);
    typeInput.blur(); // 키보드 닫기
    // 칭찬을 듣고 나서 다음 카드로 넘어가기
    nextTimer = setTimeout(() => move(1), 2200);
  } else {
    showResult("🤔 다시 한번 해볼까요?", "bad");
    speak("다시 한번 해볼까요?");
    typeForm.classList.remove("shake");
    void typeForm.offsetWidth; // 흔들기 효과를 다시 시작하게
    typeForm.classList.add("shake");
    typeInput.select();
  }
});

// =============================================
// 7. 가족 카드 저장하기 (이 기기의 브라우저 안에만 저장)
// =============================================
const DB_NAME = "hangul-cards";
const STORE = "family";
let storageWorks = true;

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function readKey(db, key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE).objectStore(STORE).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// 예전 방식("cards" 목록)으로 저장된 사진을 새 방식으로 옮기기
const oldDefaultWords = ["엄마", "아빠", "할머니", "할아버지"];
function convertOldCards(cards) {
  const data = { photos: {}, custom: [], hidden: [] };
  const builtinWords = builtinFamily.map((card) => card.word);
  cards.forEach((card) => {
    if (card.photos && card.photos.length) data.photos[card.word] = card.photos;
    if (!builtinWords.includes(card.word)) data.custom.push({ word: card.word, emoji: card.emoji || "🙂" });
  });
  const kept = cards.map((card) => card.word);
  data.hidden = oldDefaultWords.filter((word) => !kept.includes(word));
  return data;
}

async function loadFamily() {
  try {
    const db = await openDB();
    const saved = await readKey(db, "data");
    if (saved) {
      familyData = { photos: {}, custom: [], hidden: [], ...saved };
    } else {
      const oldCards = await readKey(db, "cards");
      if (Array.isArray(oldCards)) {
        familyData = convertOldCards(oldCards);
        await saveFamily();
      }
    }
  } catch (error) {
    storageWorks = false;
  }
}

async function saveFamily() {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(familyData, "data");
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    // 기기가 저장 공간이 부족할 때도 지우지 말아 달라고 부탁하기
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  } catch (error) {
    storageWorks = false;
  }
  storageWarning.hidden = storageWorks;
}

// 고른 사진을 긴 쪽 480픽셀로 줄이기 (용량을 줄여서 빠르게)
async function shrinkImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });
    const scale = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  } finally {
    URL.revokeObjectURL(url);
  }
}

// =============================================
// 8. ⚙️ 설정 화면
// =============================================
const settingsBtn    = document.getElementById("settingsBtn");
const settings       = document.getElementById("settings");
const familyList     = document.getElementById("familyList");
const addForm        = document.getElementById("addForm");
const newWord        = document.getElementById("newWord");
const storageWarning = document.getElementById("storageWarning");

function renderSettings() {
  familyList.innerHTML = "";

  // 지운 기본 카드가 있으면 되돌리기 버튼
  if (familyData.hidden.length) {
    const restore = document.createElement("button");
    restore.className = "small-btn";
    restore.textContent = `지운 기본 카드 되돌리기 (${familyData.hidden.length}개)`;
    restore.addEventListener("click", async () => {
      familyData.hidden = [];
      await saveFamily();
      renderSettings();
    });
    familyList.append(restore);
  }

  getFamilyCards().forEach((card) => {
    const parts = splitFirst(card.word);
    const row = document.createElement("div");
    row.className = "family-row";

    // 윗줄: 낱말, ㅇ + ㅓ = 어, 카드 지우기
    const top = document.createElement("div");
    top.className = "row-top";
    const title = document.createElement("strong");
    title.textContent = card.word;
    const split = document.createElement("span");
    split.className = "row-split";
    split.textContent = `${parts.consonant} + ${parts.vowel} = ${parts.syllable}`;
    const delCard = document.createElement("button");
    delCard.className = "small-btn danger";
    delCard.textContent = "카드 지우기";
    delCard.addEventListener("click", async () => {
      if (!confirm(`'${card.word}' 카드를 지울까요?`)) return;
      if (card.builtin) {
        familyData.hidden.push(card.word); // 기본 카드는 숨기기 (나중에 되돌릴 수 있어요)
      } else {
        familyData.custom = familyData.custom.filter((c) => c.word !== card.word);
        delete familyData.photos[card.word];
      }
      await saveFamily();
      renderSettings();
    });
    top.append(title, split, delCard);

    // 아랫줄: 사진들 (✕로 지우기) + 사진 넣기 버튼
    const photos = document.createElement("div");
    photos.className = "row-photos";
    (card.photos || []).forEach((blob, photoIndex) => {
      const thumb = document.createElement("div");
      thumb.className = "thumb";
      const remove = document.createElement("button");
      remove.className = "thumb-remove";
      remove.textContent = "✕";
      remove.setAttribute("aria-label", "사진 지우기");
      remove.addEventListener("click", async () => {
        familyData.photos[card.word] = card.photos.filter((_, i) => i !== photoIndex);
        await saveFamily();
        renderSettings();
      });
      thumb.append(makePhoto(blob, card.word), remove);
      photos.append(thumb);
    });

    const addPhoto = document.createElement("label");
    addPhoto.className = "add-photo";
    addPhoto.textContent = "＋ 사진";
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.addEventListener("change", async () => {
      for (const file of input.files) {
        const small = await shrinkImage(file);
        if (small) familyData.photos[card.word] = [...(familyData.photos[card.word] || []), small];
      }
      await saveFamily();
      renderSettings();
    });
    addPhoto.append(input);
    photos.append(addPhoto);

    row.append(top, photos);
    familyList.append(row);
  });
  storageWarning.hidden = storageWorks;
}

settingsBtn.addEventListener("click", () => {
  renderSettings();
  settings.hidden = false;
});

document.getElementById("settingsDone").addEventListener("click", () => {
  settings.hidden = true;
  render();
});

// 새 낱말 카드 추가 (예: 이모)
addForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const word = newWord.value.trim();
  if (!word) return;
  if (!splitFirst(word)) {
    alert("한글 낱말로 써 주세요. 예: 이모");
    return;
  }
  if (getFamilyCards().some((card) => card.word === word)) {
    alert(`'${word}' 카드는 이미 있어요.`);
    return;
  }
  const builtin = builtinFamily.find((card) => card.word === word);
  if (builtin) {
    familyData.hidden = familyData.hidden.filter((w) => w !== word); // 지운 기본 카드면 되살리기
  } else {
    familyData.custom.push({ word, emoji: "🙂" });
  }
  newWord.value = "";
  await saveFamily();
  renderSettings();
});

// =============================================
// 9. [책] 탭: 제목을 누르면 소리만 듣기 (화면 아래 작은 유튜브 플레이어)
// =============================================
const bookList    = document.getElementById("bookList");
const player      = document.getElementById("player");
const playerTitle = document.getElementById("playerTitle");
const playBtn     = document.getElementById("playBtn");

let yt = null;          // 유튜브 플레이어
let ytReady = false;
let waitingVideo = null; // 플레이어가 준비되기 전에 누른 책
let nowBook = null;      // 지금 듣는 책

// 유튜브 플레이어 불러오기 (처음 [책] 탭을 열 때 한 번만)
function loadYouTube() {
  if (yt || window.YT) return;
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

function drawBookList() {
  if (bookList.childElementCount) return;
  books.forEach((book, i) => {
    const btn = document.createElement("button");
    btn.className = "book";
    btn.dataset.video = book.video;
    btn.innerHTML = `<span class="book-num"></span><span class="book-title"></span>`;
    btn.querySelector(".book-num").textContent = i + 1;
    btn.querySelector(".book-title").textContent = book.title;
    btn.addEventListener("click", () => playBook(book));
    bookList.append(btn);
  });
}

function playBook(book) {
  if (!navigator.onLine) {
    alert("인터넷이 연결되어 있어야 들을 수 있어요.");
    return;
  }
  window.speechSynthesis?.cancel(); // 따라 쓰기 목소리가 겹치지 않게
  nowBook = book;
  playerTitle.textContent = book.title;
  player.hidden = false;
  playBtn.textContent = "⏸";
  bookList.querySelectorAll(".book").forEach((b) => b.classList.toggle("now", b.dataset.video === book.video));
  if (ytReady) yt.loadVideoById(book.video);
  else waitingVideo = book.video;
}

playBtn.addEventListener("click", () => {
  if (!ytReady || !nowBook) return;
  const state = yt.getPlayerState();
  if (state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING) yt.pauseVideo();
  else if (state === YT.PlayerState.ENDED) { yt.seekTo(0); yt.playVideo(); } // 끝까지 들었으면 처음부터 다시
  else yt.playVideo();
});

function showBooks() {
  drawBookList();
  loadYouTube();
  bookList.hidden = false;
  player.hidden = !nowBook;
}

// 다른 탭으로 가면 소리 멈추기
function hideBooks() {
  bookList.hidden = true;
  player.hidden = true;
  if (ytReady && nowBook) yt.pauseVideo();
}

// 처음 화면 그리기 → 저장된 가족 카드 불러오기
render();
loadFamily().then(() => {
  if (currentTab === "family") render();
});
