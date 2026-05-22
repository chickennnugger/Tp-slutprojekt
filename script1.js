let images = ["wg52lz48hux51.jpg", "masseffect2_character.jpg", "mass3.jpg"];

let text = [
  "I Mass Effect 1 styr spelaren Commander Shepard, en mänsklig soldat, som försöker stoppa den syntetiska rasen Reapers från att återvända och utplåna civilisationer. Shepard samlar ett team med olika utomjordiska och mänskliga karaktärer, bland annat Garrus, Tali och Liara, och spelar rollen både som diplomat och krigare där spelarens val påverkar relationer och handlingens slut. Historien kulminerar i ett direkt möte med skurken Saren och avslöjar Reapers som ett existentiellt hot.",

  "I Mass Effect 2 återuppstår Shepard efter nästan döden tack vare organisationen Cerberus och fokuserar på att stoppa Collecters som kidnappar mänskliga kolonier. Shepard bygger ett nytt team där varje medlem har en egen bakgrund och lojalitetsuppdrag som påverkar chanserna att överleva den slutgiltiga missionen. Handlingen blir mer personlig och visar på konflikterna kring Cerberus kontroversiella metoder.",

  "I Mass Effect 3 invaderar Reapers galaxen på riktigt, vilket tvingar alla raser att samarbeta. Shepard måste samla tidigare allierade, hantera politiska konflikter och fatta svåra beslut som påverkar hela galaxen. Spelet avslutas beroende på val gjorda under hela trilogin, där målet är att stoppa Reapers och rädda civilisationerna, men med stora offer och konsekvenser.",
];

let current = -1;

const mainImage = document.getElementById("mainImage");
const infoText = document.getElementById("infoText");

function updateSlide() {
  mainImage.src = images[current];
  infoText.textContent = text[current];
}

document.getElementById("next").onclick = () => {
  current++;

  if (current >= images.length) {
    current = 0;
  }

  updateSlide();
};

document.getElementById("prev").onclick = () => {
  current--;

  if (current < 0) {
    current = images.length - 1;
  }

  updateSlide();
};

function setSlide(index) {
  current = index;

  updateSlide();
}
function goBack() {
  window.history.back();
}
