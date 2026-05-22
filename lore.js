document.addEventListener("DOMContentLoaded", () => {
  const boxes = document.querySelectorAll(".textBox");

  const panelTitle = document.getElementById("panelTitle");
  const panelText = document.getElementById("panelText");
  const panelImage = document.getElementById("panelImage");

  const statPlaces = document.getElementById("statPlaces");
  const statSquadmates = document.getElementById("statSquadmates");
  const statThreat = document.getElementById("statThreat");

  const data = [
    {
      title: "Mass Effect 1",
      text: "Introduktion till universumet och kampen mot Reapers.",
      img: "citadel.jpg",
      places: "30 to 40+ landningsbara platser",
      squadmates: 6,
      threat: "Hög",
    },
    {
      title: "Mass Effect 2",
      text: "Shepard återuppstår och samlar ett elitteam för ett självmordsuppdrag mot Collectors.",
      img: "collector.jpg",
      places: "35–40 landningsbara platser",
      squadmates: "12",
      threat: "Mycket hög",
    },
    {
      title: "Mass Effect 3",
      text: "Reapers invaderar galaxen och kriget om hela civilisationens överlevnad börjar.",
      img: "earth.jpg ",
      places: "10–15 major locations",
      squadmates: 7,
      threat: "Extrem",
    },
  ];

  boxes.forEach((box, i) => {
    box.addEventListener("click", () => {
      const isActive = box.classList.contains("active");

      boxes.forEach((b) => b.classList.remove("active"));

      if (!isActive) {
        box.classList.add("active");

        panelTitle.textContent = data[i].title;
        panelText.textContent = data[i].text;
        panelImage.src = data[i].img;

        statPlaces.textContent = data[i].places;
        statSquad.textContent = data[i].squad;
        statThreat.textContent = data[i].threat;
      }
    });
  });
});
u6708;
