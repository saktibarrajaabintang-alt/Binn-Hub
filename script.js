/* ================= BOOT SOUND ================= */
window.onload = () => {
  const boot = document.getElementById("boot");
  if (boot) boot.play().catch(() => {});
};

/* ================= TYPING EFFECT ================= */
const text = "WELCOME TO BINN HUB SECURITY TERMINAL";
let i = 0;
const typing = document.getElementById("typing");

(function typeEffect() {
  if (typing && i < text.length) {
    typing.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 50);
  }
})();

/* ================= MATRIX EFFECT ================= */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resizeMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeMatrix();
window.addEventListener("resize", resizeMatrix);

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({ length: columns }).fill(1);

setInterval(() => {
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00eaff";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const char = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(char, i * fontSize, y * fontSize);
    if (y * fontSize > canvas.height && Math.random() > 0.98) {
      drops[i] = 0;
    }
    drops[i]++;
  });
}, 50);

/* ================= HELPER NOMOR ================= */
function getNumber() {
  const input = document.getElementById("phone");
  if (!input) return "(+62)";

  const value = input.value.trim();
  return value !== "" ? value : "(+62)";
}

/* ================= ALERT EFFECT ================= */
function triggerAlert() {
  const panel = document.getElementById("panel");
  if (!panel) return;

  panel.classList.add("alert");
  setTimeout(() => panel.classList.remove("alert"), 3000);
}

/* ================= EMAIL ACTION ================= */
const emailWA = "support@support.whatsapp.com";

/* BAN */
function sendBan() {
  triggerAlert();

  const number = getNumber();
  const subject = encodeURIComponent("Laporan Penipuan WhatsApp");
  const body = encodeURIComponent(`
Yth. Tim WhatsApp,

Saya melaporkan sebuah nomor WhatsApp berkode ${number} yang digunakan untuk melakukan penipuan jual beli barang game. Pelaku meminta pembayaran, namun barang digital tidak pernah dikirim dan komunikasi dihentikan.

Tindakan ini jelas merupakan penipuan dan melanggar Kebijakan WhatsApp. Nomor tersebut berpotensi merugikan banyak pengguna lain.

Saya meminta WhatsApp segera meninjau dan memblokir nomor tersebut secara permanen jika terbukti melakukan pelanggaran.

Terima kasih.

Hormat saya,
`.trim());

  window.location.href = `mailto:${emailWA}?subject=${subject}&body=${body}`;
}

/* UNBAN */
function sendUnban() {
  triggerAlert();

  const number = getNumber();
  const subject = encodeURIComponent("Permohonan Peninjauan Pemblokiran Akun");
  const body = encodeURIComponent(`
Yth. Tim WhatsApp,

Saya mengajukan permohonan peninjauan atas pemblokiran akun WhatsApp saya dengan nomor ${number}.

Pemblokiran terjadi karena akun saya diretas dan disalahgunakan oleh pihak lain, bukan oleh saya sebagai pemilik sah nomor tersebut. Saya tidak pernah melakukan spam, penipuan, atau pelanggaran Kebijakan WhatsApp.

Setelah mengetahui adanya aktivitas tidak wajar, saya segera mengamankan perangkat dan menghentikan akses tidak sah. Saya mohon WhatsApp dapat meninjau kasus ini dan mengaktifkan kembali akun saya.

Terima kasih atas perhatian dan bantuannya.

Hormat saya
`.trim());

  window.location.href = `mailto:${emailWA}?subject=${subject}&body=${body}`;
}