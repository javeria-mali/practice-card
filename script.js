// MOVING HEARTS
const hearts = document.getElementById("hearts");

function createHeart(){
  const heart=document.createElement("div");
  heart.className="heart";
  heart.innerHTML="❤️";
  heart.style.left=Math.random()*100+"%";
  heart.style.animationDuration=(5+Math.random()*4)+"s";
  hearts.appendChild(heart);

  setTimeout(()=>heart.remove(),9000);
}

setInterval(createHeart,600);


// STICKERS VIDEO TIMING
const video=document.getElementById("video");

video.addEventListener("timeupdate",()=>{
let t=video.currentTime;

document.getElementById("s1").style.display =
(t>2 && t<6)?"block":"none";

document.getElementById("s2").style.display =
(t>7 && t<12)?"block":"none";

document.getElementById("s3").style.display =
(t>13 && t<18)?"block":"none";
});


// CONTACT END
function showContact(){
document.getElementById("contact").style.display="block";
}
