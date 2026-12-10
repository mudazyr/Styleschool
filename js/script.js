// 1. DATA: a list (array) of outfits. Each outfit is an object with named parts.
const outfits = [
  { style: "casual", name: "Weekend Walk",
    items: ["Blue Checked Shirt", "Blue straight pant", "White sneakers", "Simple watch"],
    why: "Blue Checked Shirt match with darker pant. White sneakers keep it clean." },
  
  { style: "smart-casual", name: "Class Presentation",
    items: ["Brown Blazer", "Grey chinos", "Sneaker", "Blue Polo Shirt"],
    why: "Brown blazer match with grey chinos and makes the outfit look planned." },
  
  { style: "formal", name: "Interview Ready",
    items: ["Black shirt", "Brown blazer", "Beige trousers", "Black leather shoes"],
    why: "Dark jacket with lighter trousers adds balance. A good fit matters most." },
  
  { style: "streetwear", name: "City Walk",
    items: ["Grey blazer", "Cargo pants","Strip shirt" ,"Chunky sneakers", "black tie"],
    why: "Streetwear mixes loose and fitted shapes. Keep to 2 or 3 main colors." },
];

// 2. FIND the HTML elements we want to control
const styleSelect = document.getElementById("styleSelect");
const outfitCard = document.getElementById("outfitCard");
const why = document.getElementById("why");

// 3. FUNCTION: runs when the user clicks "Show Outfit"
function showOutfit() {
  const chosen = styleSelect.value;                          // e.g. "casual"
  const matches = outfits.filter(o => o.style === chosen);   // keep outfits of that style
  const pick = matches[Math.floor(Math.random() * matches.length)]; // choose one randomly

  // Fill the card with the chosen outfit
  document.getElementById("outfitImage").src = "images/" + chosen + ".jpg";
  document.getElementById("outfitImage").alt = pick.name + " outfit";
  document.getElementById("outfitName").textContent = pick.name;
  document.getElementById("outfitItems").innerHTML = "";     // clear old list
  for (let i = 0; i < pick.items.length; i++) {
    document.getElementById("outfitItems").innerHTML += "<li>" + pick.items[i] + "</li>";
  }
  why.textContent = pick.why;
  why.style.display = "none";                                // hide explanation again
  outfitCard.style.display = "block";                        // show the card
}

// 4. FUNCTION: runs when the user clicks "Why this works?"
function toggleWhy() {
  why.style.display = (why.style.display === "block") ? "none" : "block";
}
