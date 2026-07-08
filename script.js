// =========================
// Typing Animation
// =========================

const text = "🔍 FBI Birthday Investigation : JATIN";
const typing = document.getElementById("typing");

let i = 0;

function typeText() {
    if (i < text.length) {
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 70);
    }
}

typeText();


// =========================
// Start Button
// =========================

const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const main = document.getElementById("main");

startBtn.onclick = () => {

    intro.style.display = "none";
    main.style.display = "block";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};


// =========================
// Gift Button
// =========================

const giftBtn = document.getElementById("giftBtn");
const giftText = document.getElementById("giftText");

giftBtn.onclick = () => {

    const gifts = [

        "😂 Error 404 : Gift Not Found!",
        "🍕 Your Gift = One Pizza (Only in Dreams)",
        "💸 Bank Balance Too Low!",
        "🎂 Congratulations! You Won... Another Birthday 😂",
        "❤️ Real Gift = Awesome Friends!"

    ];

    const random =
        Math.floor(Math.random()*gifts.length);

    giftText.innerHTML = randomEmoji() + " " + gifts[random];

};


// =========================
// Cake Button
// =========================

const cakeBtn = document.getElementById("cakeBtn");
const cake = document.querySelector(".cake");

cakeBtn.onclick = () => {

    cake.innerHTML = "🍰";

    alert("🎉 Happy Birthday Jatin! 🎂🥳");

    confetti();

};


// =========================
// Fake Confetti
// =========================

function confetti(){

    const emojis = ["🎉","🎊","🎈","✨","🥳","❤️","🎂"];

    for(let i=0;i<70;i++){

        const span = document.createElement("span");

        span.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        span.style.position="fixed";
        span.style.left=Math.random()*100+"vw";
        span.style.top="-30px";
        span.style.fontSize=(20+Math.random()*25)+"px";
        span.style.zIndex="9999";
        span.style.transition="4s linear";

        document.body.appendChild(span);

        setTimeout(()=>{

            span.style.transform=
            "translateY(120vh) rotate(720deg)";

        },50);

        setTimeout(()=>{

            span.remove();

        },4000);

    }

}


// =========================
// Funny Popup
// =========================

setTimeout(()=>{

    alert("🚨 Warning!\nBirthday Boy Jatin Detected 😂");

},8000);


// =========================
// Random Emoji
// =========================

function randomEmoji(){

    const e=[
        "😂",
        "🤣",
        "🥳",
        "🎉",
        "🔥",
        "😎"
    ];

    return e[Math.floor(Math.random()*e.length)];

}


// =========================
// Console Surprise
// =========================

console.log("%cHappy Birthday Jatin ❤️",
"color:cyan;font-size:28px;font-weight:bold;");

console.log("%cParty Kab De Raha Hai? 😂",
"color:yellow;font-size:20px;");


// =========================
// Auto Glow Effect
// =========================

setInterval(()=>{

    document.body.style.boxShadow =
    "inset 0 0 80px rgba("+
    Math.floor(Math.random()*255)+","+
    Math.floor(Math.random()*255)+","+
    Math.floor(Math.random()*255)+",0.15)";

},1500);


// =========================
// Welcome Message
// =========================

setTimeout(()=>{

    console.log("🎂 Welcome to Jatin's Birthday Website!");

},2000);
// Countdown

let time = 3;

const cd = document.getElementById("countdown");

let timer = setInterval(() => {

time--;

if(time>=0){

cd.innerHTML=time;

}

if(time==-1){

clearInterval(timer);

cd.innerHTML="🥳";

}

},1000);


// Roast Machine

const roastBtn=document.getElementById("roastBtn");

const roast=document.getElementById("roast");

const roasts=[

"😂 Jatin is 99% hungry.",

"🤣 Warning! Cake may disappear near Jatin.",

"😎 System says Jatin replies after 3 business days.",

"🍕 Pizza loves Jatin more than anyone.",

"💸 Wallet found... Money missing."

];

roastBtn.onclick=()=>{

roast.innerHTML=roasts[Math.floor(Math.random()*roasts.length)];

};


// Lucky Gift

const giftBox=document.getElementById("giftBox");

const giftResult=document.getElementById("giftResult");

const gifts=[

"🍕 Pizza",

"🍔 Burger",

"🎂 Cake",

"😂 Nothing",

"❤️ Friendship Forever"

];

giftBox.onclick=()=>{

giftResult.innerHTML=

gifts[Math.floor(Math.random()*gifts.length)];

};
setTimeout(() => {

    alert("🎉 Surprise! FBI has officially declared Jatin as the Birthday King! 👑😂");

},5000);
setInterval(()=>{

document.body.style.background=

`linear-gradient(135deg,#090909,#111,#1a1a1a)`;

document.body.style.transition=".8s";

},3000);
function surprise(){

confetti();

setTimeout(()=>{

alert("🎂 Happy Birthday Jatin! ❤️\n\nStay Happy 🥳\nStay Blessed ✨\nParty Zaroor Dena 😂🍕");

},700);

}