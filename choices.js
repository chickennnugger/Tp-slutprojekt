function goBack() {
  window.history.back();
}

function openPopup(type) {
  const popup = document.getElementById("popup");
  const title = document.getElementById("popupTitle");
  const text = document.getElementById("popupText");

  if (type === "moraliska") {
    title.innerText = "Exempel på moraliskt val";

    text.innerText =
      "I slutet av Mass Effect 1 måste Shepard välja om man ska rädda Rådet genom att riskera stora mänskliga förluster eller låta dem dö för att fokusera all eld på Sovereign, ett moraliskt val mellan solidaritet och egenintresse som formar hur galaxen ser på mänskligheten. Räddar du Rådet bevaras det intergalaktiska ledarskapet, de överlevande rådsmedlemmarna är mer välvilliga mot Shepard i ME2 och ME3, andra arter ser mänskligheten som pålitlig och den politiska balansen förblir stabilare än om Rådet dör.";
  }

  if (type === "liv") {
    title.innerText = "Exempel på liv och död";

    text.innerText =
      "Under slutuppdraget måste Shepard välja rätt personer till rätt roller och ha en lojal besättning. Om du gör fel val – till exempel skickar någon olämplig genom ventilationsschakten, väljer fel ledare för det andra teamet eller går in i slutstriden utan att ha byggt lojalitet – kan en eller flera squadmates dö permanent. Det kan vara vem som helst: Tali, Garrus, Mordin, Miranda, Legion, Jack, Thane, till och med flera samtidigt.Det är ett av de mest brutala exemplen i serien eftersom dina beslut, din förberedelse och dina relationer avgör exakt vem som lever och vem som dör, och dessa dödsfall påverkar hela Mass Effect 3.";
  }

  if (type === "slut") {
    title.innerText = "Exempel på slut";

    text.innerText =
      "Att stötta geth, quarianerna eller båda i Mass Effect 3 avgör om konflikten på Rannoch slutar i fred eller folkmord. Om du väljer quarianerna förstörs geth‑flottan och deras folk utrotas, medan quarianerna återtar sin hemvärld och Tali överlever men bär tyngden av vad som hänt. Om du istället stöttar geth skjuts quarianernas flotta ner, deras folk dör och Tali tar sitt liv om hon är med dig, samtidigt som geth blir starkare och ansluter sig till kriget mot Reapers. Det bästa utfallet är att skapa fred, vilket kräver att både Tali och Legion lever, att deras lojalitetsuppdrag i ME2 är gjorda, att du löste deras konflikt utan att förlora någon och att du har tillräckligt hög Paragon eller Renegade för att övertyga quarianerna att avbryta sin attack; då överlever båda folken, Legion offrar sig för att uppgradera geth, Tali får se sitt folk återvända hem och du får både geth och quarianerna som allierade.";
  }

  if (type === "unikt") {
    title.innerText = "Varför systemet är unikt";

    text.innerText =
      "Mass Effects valsystem är unikt eftersom dina beslut följer med genom hela trilogin och påverkar relationer, politik och vilka karaktärer som ens finns kvar, samtidigt som valen sällan är tydligt rätt eller fel utan bygger på moraliska gråzoner och långsiktiga konsekvenser.";
  }

  popup.style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
