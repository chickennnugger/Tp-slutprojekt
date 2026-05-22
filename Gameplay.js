const popup = document.getElementById("popup");
const title = document.getElementById("classTitle");
const text = document.getElementById("classText");

const classInfo = {
  soldier: {
    title: "Soldier",
    text: "Soldiers fokuserar på vapen och ren stridsstyrka. Klassen är enkel att spela och är mycket effektiv i direkta strider.",
  },

  engineer: {
    title: "Engineer",
    text: "Engineers använder avancerad teknologi för att hacka fiender, skapa drönare och försvaga sköldar.",
  },

  adept: {
    title: "Adept",
    text: "Adepts är mästare på biotiska krafter och kan manipulera gravitation för att kasta, lyfta och kontrollera fiender.",
  },

  infiltrator: {
    title: "Infiltrator",
    text: "Infiltrators kombinerar prickskytte med teknologiska förmågor och kan bli osynliga för att attackera från avstånd.",
  },

  vanguard: {
    title: "Vanguard",
    text: "Vanguards kombinerar vapen och biotiska krafter för att snabbt rusa in i strid och slå ut fiender på nära håll.",
  },

  sentinel: {
    title: "Sentinel",
    text: "Sentinels blandar teknologi och biotiska krafter vilket gör dem mycket mångsidiga i både anfall och försvar.",
  },
};

document.querySelectorAll(".classCard").forEach((card) => {
  card.addEventListener("click", () => {
    let className = card.dataset.class;

    title.textContent = classInfo[className].title;
    text.textContent = classInfo[className].text;

    popup.classList.add("active");
  });
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("active");
  }
});
function goBack() {
  window.history.back();
}
