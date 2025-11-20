const characters = [
  // lettere minuscole
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",

  // lettere maiuscole
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",

  // numeri
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",

  // simboli speciali
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "-",
  "_",
  "=",
  "+",
  "[",
  "]",
  "{",
  "}",
  ";",
  ":",
  "<",
  ">",
  "?",
  "/",
  "|",
  "~",
];

let btnEl = document.getElementById("btn");
let firstPass = document.getElementById("first-v");
let secondPass = document.getElementById("second-v");

btnEl.addEventListener("click", () => {
  firstPass.style.display = "block";
  secondPass.style.display = "block";

  firstPass.textContent = "";
  secondPass.textContent = "";
  // prima cosa definire uno spazio vuote per spezzare il problema

  for (let i = 0; i < 15; i++) {
    // in random 1 primo elemento dopo la definizione della stringa vuota associo a random1 il charattere con l'intex randomico
    let random1 = characters[Math.floor(Math.random() * characters.length)];
    let random2 = characters[Math.floor(Math.random() * characters.length)];

    firstPass.textContent += random1;
    secondPass.textContent += random2;
  }
});

firstPass.addEventListener("click", () => {
  const textCopied1 = firstPass.textContent;
  navigator.clipboard
    .writeText(textCopied1)
    .then(() => {
      console.log("Copied!");
    })
    .catch((err) => {
      console.log("Failed to copy: ", err);
    });
    alert("Password 1 copied.")
});

secondPass.addEventListener("click", () => {
  const textCopied2 = secondPass.textContent;
  navigator.clipboard
    .writeText(textCopied2)
    .then(() => {
      console.log("Copied!");
    })
    .catch((err) => {
      console.log("Failed to copy: ", err);
    });
    alert("Password 2 copied.")
});
