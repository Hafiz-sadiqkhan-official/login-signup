// yeh mera khud ka code hy
function checkPalindrome() {
  var wordchecko = document.getElementById("wordchecko").value;

  var flag = true;
  var length = wordchecko.length;
  wordchecko = wordchecko.toLowerCase();

  for (let i = 0; i < length / 2; i++) {
    if (wordchecko[i] !== wordchecko[length - 1 - i]) {
      flag = false;
      break;
    }
  }

  var result = document.getElementById("result");

  if (flag && wordchecko !== "") {
    result.innerText = " Yeh palindrome hai!";

  } else if (wordchecko === "") {
    result.innerText = " Pehle koi lafz likho!";
    
  } else {
    result.innerText = " Yeh palindrome nahi hai!";
  }
}

// is me chatgpt vka use kia hy


// ======== Hacker Background Animation canvas ========
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "SMIT";
const fontSize = 30;
const columns = canvas.width / fontSize;

let drops = [];
for (let x = 0; x < columns; x++) {
  drops[x] = 1;
}

function draw() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0F0";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    let text = letters.charAt(Math.floor(Math.random() * letters.length));
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(draw, 33);



function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
    alert("User data removed (Logout successful).");
}

function clearall() {
    localStorage.clear();
    alert("All data cleared from localStorage.");
}

