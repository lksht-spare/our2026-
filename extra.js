// Edit these reasons in your own words
const REASONS = [
  "Because I don’t know how to stop loving you.",
  "Because you are my forever, my baby, my sweetheart, my kuchu puchu, MY EVERYTHING."

];

const box = document.createElement("section");
box.className = "reasons";
box.innerHTML = '<h2>Reasons I love you</h2><p aria-live="polite">Tap the button.</p><button class="btn">Tell me one</button>';
document.querySelector(".letter").before(box);

let next = 0;
box.querySelector("button").onclick = () => {
  box.querySelector("p").textContent = REASONS[next++ % REASONS.length];
};

// a small heart wherever she taps
document.addEventListener("click", e => {
  if (!e.clientX && !e.clientY) return;
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = "\u2665";
  h.style.left = e.clientX - 8 + "px";
  h.style.top = e.clientY - 16 + "px";
  document.body.append(h);
  setTimeout(() => h.remove(), 1400);
});
// ribbons on the edges
["left", "right"].forEach(side => {
  const r = document.createElement("div");
  r.className = "edge " + side;
  document.body.append(r);
});

// floating hearts
setInterval(() => {
  if (document.hidden) return;
  const h = document.createElement("span");
  h.className = "float";
  h.textContent = "\u2665";
  h.style.left = 5 + Math.random() * 88 + "vw";
  h.style.fontSize = 14 + Math.random() * 18 + "px";
  document.body.append(h);
  setTimeout(() => h.remove(), 9000);
}, 900);
// "Do you love me?" game
const quiz = document.createElement("section");
quiz.style.textAlign = "center";
quiz.innerHTML = `
  <h3 style="font-size:2rem">Do you love me?</h3>
  <div style="min-height:12rem;padding-top:1.5rem">
    <button class="btn" id="yes">Yes</button>
    <button class="btn" id="no" style="position:relative;transition:.2s;margin-left:1rem">No</button>
  </div>`;
document.querySelector("main").append(quiz);

const yes = quiz.querySelector("#yes"), no = quiz.querySelector("#no");
let tries = 0;
function runAway(e) {
  e.preventDefault();
  no.style.left = Math.random() * 120 - 60 + "px";
  no.style.top = Math.random() * 100 + "px";
  yes.style.fontSize = 1 + Math.min(++tries, 8) * 0.12 + "rem";
}
no.addEventListener("pointerenter", runAway);
no.addEventListener("pointerdown", runAway);
no.addEventListener("click", runAway);

yes.onclick = () => {
  quiz.querySelector("h3").textContent = "I knew it! I love you more ❤️";
  no.remove();
  for (let i = 0; i < 40; i++) {
    const h = document.createElement("span");
    h.textContent = "❤️";
    h.style.cssText = `position:fixed;pointer-events:none;z-index:9;left:${Math.random() * 90}vw;top:${Math.random() * 90}vh;font-size:${1 + Math.random() * 2}rem`;
    document.body.append(h);
    setTimeout(() => h.remove(), 1800);
  }
};
// special full-width letter
const SPECIAL = `My baby,

I hope you were not cringed by this, I wanna make you feel so special about everything baby, I want to do everything that brings out a smile on your face. I'll pour out all my life as love for you. I hope it brought a smile on your face baby.
Happy New Year, my love.
P.s Would this 42 KG mind letting me cuddle, kiss and smooch her tonight ?
Yours, Lakshit`;

const special = document.createElement("section");
special.style.cssText = "max-width:none;width:100%;padding:3rem 1.25rem";
special.innerHTML = `
  <details style="display:block;margin:0;font-size:1rem;background:var(--paper);border:2px solid var(--deep);width:100%">
    <summary style="list-style:none;text-align:center;padding:3rem 1rem;font:300 1.8rem var(--serif);background:#F8C9C9;color:var(--ink)">💌 A special letter for you. Tap to open</summary>
    <p style="white-space:pre-line;max-width:45rem;margin:auto;padding:3rem 1.5rem;font:300 1.25rem/1.9 var(--serif);color:var(--ink)"></p>
  </details>`;
special.querySelector("p").textContent = SPECIAL;
document.querySelector("main").append(special);

// keep trying on every tap until the song plays
music.hidden = false;
function startSong(e) {
  if (e.target === music) return;
  audio.play().then(() => {
    document.removeEventListener("click", startSong, true);
    document.removeEventListener("touchend", startSong, true);
  }).catch(() => {});
}
document.addEventListener("click", startSong, true);
document.addEventListener("touchend", startSong, true);