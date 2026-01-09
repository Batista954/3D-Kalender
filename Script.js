/* ===============================
   Kalender logica
   Opmerkingen in het Nederlands
   =============================== */

const monthNames = [
  "Januari", "Februari", "Maart", "April",
  "Mei", "Juni", "Juli", "Augustus",
  "September", "Oktober", "November", "December"
];

const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");
const calendarGrid = document.getElementById("calendarGrid");
const selectedDateDiv = document.getElementById("selectedDate");
const clickSound = document.getElementById("clickSound");

/* ---------- Vul maand dropdown ---------- */
monthNames.forEach((month, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = month;
  monthSelect.appendChild(option);
});

/* ---------- Vul jaar dropdown (2020-2030) ---------- */
for (let y = 2020; y <= 2030; y++) {
  const option = document.createElement("option");
  option.value = y;
  option.textContent = y;
  yearSelect.appendChild(option);
}

/* ---------- Toon huidige maand en jaar ---------- */
const today = new Date();
monthSelect.value = today.getMonth();
yearSelect.value = today.getFullYear();

/* ---------- Functie om dagen te genereren ---------- */
function generateCalendar(month, year) {
  calendarGrid.innerHTML = ""; // wis oude dagen
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun ... 6=Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Voeg lege blokken voor eerste dag van maand
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    calendarGrid.appendChild(empty);
  }

  // Voeg dagen
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDiv = document.createElement("div");
    dayDiv.className = "day";
    dayDiv.textContent = day;

    dayDiv.addEventListener("click", () => {
      // Speel klik geluid
      clickSound.currentTime = 0;
      clickSound.play();

      // Toon geselecteerde datum in onderste kolom
      selectedDateDiv.textContent = `Geselecteerde datum: ${day} ${monthNames[month]} ${year}`;
      // Klein 3D animatie bij klik
      dayDiv.style.transform = "rotateX(20deg) rotateY(20deg) scale(1.2)";
      setTimeout(() => {
        dayDiv.style.transform = "";
      }, 200);
    });

    calendarGrid.appendChild(dayDiv);
  }
}

/* ---------- Initialiseer kalender ---------- */
generateCalendar(today.getMonth(), today.getFullYear());

/* ---------- Event listeners voor dropdowns ---------- */
monthSelect.addEventListener("change", () => {
  generateCalendar(parseInt(monthSelect.value), parseInt(yearSelect.value));
});
yearSelect.addEventListener("change", () => {
  generateCalendar(parseInt(monthSelect.value), parseInt(yearSelect.value));
});

