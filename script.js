const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// =========================
// GRAPH ELEMENTS
// =========================

const ctx = document.getElementById("populationChart");

const monthBtn = document.getElementById("monthBtn");
const weekBtn = document.getElementById("weekBtn");

// =========================
// INIT CHART
// =========================

const populationChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      {
        data: [],
        borderColor: "#66ff99",
        backgroundColor: "rgba(102,255,153,0.08)",
        borderWidth: 3,
        tension: 0.35,
        fill: true,
        pointRadius: 0,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        ticks: {
          color: "#9ecbff",
          callback: (value) => value.toLocaleString(),
        },
        grid: {
          color: "rgba(255,255,255,0.06)",
        },
      },
      x: {
        ticks: {
          color: "#9ecbff",
        },
        grid: {
          color: "rgba(255,255,255,0.03)",
        },
      },
    },
  },
});

// =========================
// GRAPH MODES
// =========================

function loadMonthlyData(current) {
  populationChart.data.labels = ["2 MONTHS AGO", "LAST MONTH", "THIS MONTH"];

  populationChart.data.datasets[0].data = [
    3980,
    4712,
    parseInt(current.replace(/,/g, "")),
  ];

  populationChart.update();

  monthBtn.classList.add("active");
  weekBtn.classList.remove("active");
}

function loadWeeklyData(current) {
  populationChart.data.labels = ["3 WEEKS AGO", "2 WEEKS AGO", "LAST WEEK"];

  populationChart.data.datasets[0].data = [
    3200,
    4188,
    parseInt(current.replace(/,/g, "")),
  ];

  populationChart.update();

  weekBtn.classList.add("active");
  monthBtn.classList.remove("active");
}

// =========================
// LIVE STEAM DATA
// =========================

async function updateSteamData() {
  try {
    const appId = 1328670;

    const response = await fetch(
      `https://corsproxy.io/?https://steamcharts.com/app/${appId}`,
    );

    const html = await response.text();

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const numbers = doc.querySelectorAll(".app-stat .num");

    if (numbers.length >= 3) {
      const current = numbers[0].textContent.trim();
      const peak = numbers[1].textContent.trim();
      const allTime = numbers[2].textContent.trim();

      document.getElementById("currentPlayers").textContent = current;
      document.getElementById("peakPlayers").textContent = peak;
      document.getElementById("allTimePeak").textContent = allTime;
      document.getElementById("todayPlayers").textContent = peak;

      // DEFAULT VIEW (bara första gången)
      if (populationChart.data.labels.length === 0) {
        loadMonthlyData(current);
      }
    }
  } catch (error) {
    console.log("Steam data kunde inte hämtas");
  }
}

// =========================
// BUTTON EVENTS (EN GÅNG)
// =========================

monthBtn.addEventListener("click", () => {
  const current = document.getElementById("currentPlayers").textContent;
  loadMonthlyData(current);
});

weekBtn.addEventListener("click", () => {
  const current = document.getElementById("currentPlayers").textContent;
  loadWeeklyData(current);
});

// START
updateSteamData();
setInterval(updateSteamData, 60000);
