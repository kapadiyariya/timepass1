const loveMessages = [
  "I’m always here for you 💖",
  "You mean the world to me 🌍",
  "You’re doing your best and that’s enough 🫂",
  "I believe in you ❤️"
];

function showLove() {
  const msg = loveMessages[Math.floor(Math.random() * loveMessages.length)];
  document.getElementById('love').innerText = msg;
}

function wishLuck() {
  alert('Deep breath… You’ve got this 💪❤️');
}
