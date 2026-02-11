// Function to open the invitation
function openInvite() {
  document.getElementById("cover").style.display = "none";
  document.getElementById("main").classList.remove("hidden");
  document.getElementById("music").play();
  AOS.init();
}

// Get guest name from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const guest = urlParams.get('to');

if (guest) {
  document.getElementById("guestName").innerText = guest;
}

// Countdown Timer
const wedDate = new Date("2026-07-26T09:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const gap = wedDate - now;

  document.getElementById("d").innerText = Math.floor(gap / (1000 * 60 * 60 * 24));
  document.getElementById("h").innerText = Math.floor((gap / (1000 * 60 * 60)) % 24);
  document.getElementById("m").innerText = Math.floor((gap / (1000 * 60)) % 60);
  document.getElementById("s").innerText = Math.floor((gap / 1000) % 60);
}, 1000);

// RSVP Form Submission to Google Sheets
const scriptURL = "https://script.google.com/macros/s/AKfycbxUpTWnZ1NrHEvvGXDZKt8capSi6lAayNaw4vyHRiPr979dq3wxXoupZK_aUUZiWIK_/exec";

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();

  fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify({
      nama: document.getElementById("nama").value,
      status: document.getElementById("status").value
    })
  })
  .then(() => {
    document.getElementById("result").innerText = "Terima kasih konfirmasinya ❤️";
  });
});