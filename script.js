const words = ["จิรัชญา ข่าทรัพย์ (ไนท์)", "วิทยาการคอมพิวเตอร์", "ชอบฟังเพลง เล่นเกม ดูหนัง"];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;

function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; return setTimeout(type, 1400); }
  else if (deleting && c > 0) c--;
  else { deleting = false; w = (w + 1) % words.length; }
  setTimeout(type, deleting ? 35 : 80);
}
type();

const progress = document.getElementById("progress");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".links a");
const sections = [...document.querySelectorAll("section[id]")];

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (window.scrollY / max) * 100 + "%";
  nav.classList.toggle("scrolled", window.scrollY > 20);

  let current = sections[0].id;
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current)
  );
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const glow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});


document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    card.style.transition = "transform .1s";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.transition = "transform .5s";
  });
});

const form = document.getElementById("contactForm");
const formError = document.getElementById("formError");
const ids = ["name", "email", "subject", "message"];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let allFilled = true;

  ids.forEach((id) => {
    const input = document.getElementById(id);
    const empty = input.value.trim() === "";
    input.parentElement.classList.toggle("error", empty);
    if (empty) allFilled = false;
  });

  if (!allFilled) {
    formError.textContent = "⚠ กรุณากรอกข้อมูลให้ครบทุกช่อง";
    return;
  }

  formError.textContent = "";
  alert("ส่งข้อความเสร็จสิ้น");   
  form.reset();
});

ids.forEach((id) => {
  document.getElementById(id).addEventListener("input", (e) => {
    e.target.parentElement.classList.remove("error");
    formError.textContent = "";
  });
});