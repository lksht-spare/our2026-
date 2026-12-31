/* ============ EDIT ME ============
  Names: replace [GIRLFRIEND_NAME] and [YOUR_NAME] in the two lines below.
         Every {her} and {me} in the text fills in automatically.
  Photos: put files in a "photos" folder beside index.html, then set
          src: "photos/beach.jpg" (or a full https:// URL). "" = placeholder.
          shape is the frame ratio: "4/5", "1/1" or "4/3".
  Notes:  edit the text inside `backticks`; line breaks are kept.
  Music:  set music: "song.mp3". "" hides the button.
*/
const CONFIG = {
  her: "MAAHIII",
  me: "LAKSHIT",
  headline: "{her}, here’s to another year of you",
  music: "song.mp3",
  photos: [
    {src:"photos/6.jpg", shape:"4/5", caption:"My favourite photo of you", note:`Rabbit se jyada aap cute lag rhi ho.`},
    {src:"photos/1.jpg", shape:"4/3", caption:"Us, together", note:`My favourite place is wherever we’re standing next to each other.`},
    {src:"photos/2.jpg", shape:"1/1", caption:"That smile", note:`Surely makes my heart skip a beat every time.`},
    {src:"photos/3.jpg", shape:"1/1", caption:"You being a total cutie", note:`Together with our son, tho he's captive rn.`},
    {src:"photos/4.jpg", shape:"4/5", caption:"A day I’d live again", note:`Just not this this once, want to be beside you forever. P.s ignore my pakode jaisi naak`},
    {src:"photos/5.jpg", shape:"4/3", caption:"Many more to come", note:`To our new beginning, I know we'll always choose each other and be together.`}
  ],
  notes: [
    {title:"You think I'll ever leave you ? Open this", text:`For me you are everything baby, I will choose you over and over again. Things may get messy, but you'll still have my hands in your's till my last breath.`},
    {title:"You think I don't miss you all the time ? Read this", text:`Here I am trying not to miss you so much, what if you get bored of me and ignore me. But you can see I fail every time, all I want is YOUU !! all day.`},
    {title:"Open when you doubt my love for you", text:`You are my first LOVE baby, how can I ever look at someone who is not you. Give me all the world has to offer and I will be there bargaining for you. You're in every breath of mine, please don't ever doubt my love for you.`},
    {title:"A message to you", text:`Whenever I go buy DHANIYA, I hope you always ask me to call you.`}
  ],
  letter: `Meri pyaari baby,

And here it ends, so did we so many times this year. But maybe our love for each other was stronger than our battles. Tbh I really thought that I wouldn't be here to wish you, I had planned so many things though just in case I couldn't get to be here.
I love you MAAHI, more than I will be able to express, I am really grateful you chose me again, so did I. On this occassion of New Year, I promise to be the best version of myself for you, to never hide a thing, to dedictae my life to you.
And please baby, show me love, love me to your hearts content, I will never let you down, if I do something wrong, please tell me, I will fix it. I promise. I always want to be there for you baby, through everything you go through be it bad or good, let me love you, let me live and die besides you.
All I am willing is you loving me MAAHI BABY, please call me "your baby", kiss mee, say big I love yous, because it's all i want and need from you. Love me baby, and I will love you tenfolds.
TO OUR NEW BEGINNING BABY, I LOVE YOUUUUUUUUUUUUUUUUUUUUUUUUUU.
We can and we WILL make it through everything, for we have each other.
May god bless you with nothing but happiness this and every year, and may we always be together, through thick and thin.
From your KALUA !!!
{me}`,
  wishes: [
    "A trip we plan together, even a short one",
    "One evening a week that is only ours",
    "To be kind to each other on the hard days"
  ]
};

/* ============ code ============ */
const $ = id => document.getElementById(id);
const fill = s => s.replaceAll("{her}", CONFIG.her).replaceAll("{me}", CONFIG.me);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = fill(text);
  return e;
};

$("headline").textContent = fill(CONFIG.headline);
$("letter").textContent = fill(CONFIG.letter);
$("sign").textContent = fill("Made for {her}, with love from {me}.");

const target = new Date(2027, 0, 1).getTime(); // midnight, viewer's local time
let timer;
function tick(){
  const s = Math.ceil((target - Date.now()) / 1000);
  if (s <= 0) {
    $("count").hidden = true; $("happy").hidden = false;
    clearInterval(timer); return;
  }
  const parts = {days:s/86400, hours:s/3600%24, minutes:s/60%60, seconds:s%60};
  $("count").replaceChildren(...Object.entries(parts).map(([k,v]) => {
    const d = el("div");
    d.append(el("b", "", String(Math.floor(v)).padStart(2,"0")), el("span", "", k));
    return d;
  }));
}
timer = setInterval(tick, 1000); tick();

function picture(box, p){
  const label = el("span", "", "Replace photo");
  box.replaceChildren(label);
  if (!p.src) return;
  const img = new Image();
  img.alt = p.caption;
  img.onerror = () => box.replaceChildren(label);
  img.src = p.src;
  box.replaceChildren(img);
}
function gallery(){
  $("gallery").replaceChildren(...CONFIG.photos.map(p => {
    const b = el("button", "frame"), pic = el("span", "pic");
    pic.style.setProperty("--r", p.shape);
    picture(pic, p);
    b.append(pic, el("small", "", `${p.date}, ${p.place}`), el("strong", "", p.caption));
    b.onclick = () => {
      picture($("bPic"), p);
      $("bMeta").textContent = `${p.date}, ${p.place}`;
      $("bTitle").textContent = p.caption;
      $("bNote").textContent = fill(p.note);
      $("box").showModal();
    };
    return b;
  }));
}
gallery();
$("box").onclick = e => { if (e.target === $("box")) $("box").close(); };
document.querySelector(".close").onclick = () => $("box").close();

CONFIG.notes.forEach((n, i) => {
  const card = el("article", "env"), b = el("button"), note = el("div", "note"), inner = el("div");
  note.id = "note" + i;
  b.setAttribute("aria-expanded", "false");
  b.setAttribute("aria-controls", note.id);
  b.append(el("span", "flap"), el("span", "seal"), el("h3", "", n.title));
  inner.append(el("p", "", n.text)); note.append(inner);
  b.onclick = () => b.setAttribute("aria-expanded", card.classList.toggle("open"));
  card.append(b, note); $("notes").append(card);
});

let saved = [];
try { saved = JSON.parse(localStorage.getItem("wishes2027")) || []; } catch {}
CONFIG.wishes.forEach((w, i) => {
  const li = el("li"), b = el("button");
  b.setAttribute("aria-pressed", !!saved[i]);
  b.append(el("i"), el("span", "", w));
  b.onclick = () => {
    saved[i] = !saved[i];
    b.setAttribute("aria-pressed", saved[i]);
    try { localStorage.setItem("wishes2027", JSON.stringify(saved)); } catch {}
  };
  li.append(b); $("wishes").append(li);
});

$("picker").onchange = e => {
  [...e.target.files].slice(0, CONFIG.photos.length).forEach((f, i) => {
    CONFIG.photos[i].src = URL.createObjectURL(f);
  });
  gallery();
};

const audio = $("audio"), music = $("music");
if (CONFIG.music) {
  audio.onloadedmetadata = () => music.hidden = false;
  audio.onerror = () => music.hidden = true;
  audio.src = CONFIG.music;
}// start the song on the first tap or click anywhere
document.addEventListener("pointerup", e => {
  if (CONFIG.music && e.target !== music) audio.play().catch(() => {});
}, {once:true});
music.onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
audio.onplay = audio.onpause = () => {
  music.textContent = audio.paused ? "Play music" : "Mute music";
  music.setAttribute("aria-pressed", !audio.paused);
};
