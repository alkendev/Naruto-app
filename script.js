const BASE_URL = "https://dattebayo-api.onrender.com"
const charactersContainer = document.getElementById("characters-container")
const searchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")
const loader = document.getElementById("loader")
const modal = document.getElementById("modal")
const modalBody = document.getElementById("modal-body")
const closeBtn = document.querySelector(".close")

let allCharacters = []

async function fetchAllCharacters() {
  try {
    loader.classList.remove("hidden")
    const res = await fetch(`${BASE_URL}/characters?limit=100`)
    const data = await res.json()
    allCharacters = data.characters
    displayCharacters(allCharacters)
    loader.classList.add("hidden")
  } catch (error) {
    console.error("Error:", error)
    loader.classList.add("hidden")
  }
}

searchBtn.addEventListener("click", performSearch)
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") performSearch()
})

function performSearch() {
  const query = searchInput.value.trim().toLowerCase()

  if (!query) {
    displayCharacters(allCharacters)
    return
  }

  const filtered = allCharacters.filter((char) =>
    char.name.toLowerCase().includes(query),
  )

  displayCharacters(filtered)
}

fetchAllCharacters()

function displayCharacters(characters) {
  charactersContainer.innerHTML = ""

  characters.forEach((character) => {
    const { name, images, personal } = character
    const image =
      images && images[0]
        ? images[0]
        : "https://via.placeholder.com/200x250/667eea/ffffff?text=No+Image"
    const village = personal?.affiliation ? personal.affiliation[0] : "Unknown"

    const card = document.createElement("div")
    card.className = "character-card"

    card.innerHTML = `
      <img src="${image}" alt="${name}" onerror="this.src='https://via.placeholder.com/200x250/667eea/ffffff?text=No+Image'">
      <div class="character-info">
        <div class="character-name">${name}</div>
        <div class="character-village">${village}</div>
      </div>
    `

    card.addEventListener("click", () => openModal(character))

    charactersContainer.appendChild(card)
  })
}

function openModal(character) {
  const { name, images, personal, family, jutsu, debut } = character
  const image =
    images && images[0]
      ? images[0]
      : "https://via.placeholder.com/200x250/667eea/ffffff?text=No+Image"

  modalBody.innerHTML = `
    <div class="modal-header">
      <img src="${image}" alt="${name}" class="modal-image" onerror="this.src='https://via.placeholder.com/200x250/667eea/ffffff?text=No+Image'">
      <div>
        <div class="modal-title">${name}</div>
        <p><strong>Village:</strong> ${personal?.affiliation?.[0] || "Unknown"}</p>
        <p><strong>Birthdate:</strong> ${personal?.birthdate || "Unknown"}</p>
        <p><strong>Age:</strong> ${personal?.age?.["Part II"] || personal?.age?.["Part I"] || "Unknown"}</p>
        <p><strong>Rank:</strong> ${personal?.classification?.[0] || "Unknown"}</p>
      </div>
    </div>
    
    ${
      family
        ? `
      <div class="modal-section">
        <h3>Family</h3>
        <div class="family-list">
          ${Object.entries(family)
            .map(
              ([relation, name]) =>
                `<div class="family-item">${relation}: ${name}</div>`,
            )
            .join("")}
        </div>
      </div>
    `
        : ""
    }
    
    ${
      jutsu && jutsu.length > 0
        ? `
      <div class="modal-section">
        <h3>Jutsu (First 20)</h3>
        <div class="jutsu-list">
          ${jutsu
            .slice(0, 20)
            .map((j) => `<div class="jutsu-item">${j}</div>`)
            .join("")}
        </div>
      </div>
    `
        : ""
    }
    
    ${
      debut
        ? `
      <div class="modal-section">
        <h3>Debut</h3>
        <p><strong>Manga:</strong> ${debut.manga || "N/A"}</p>
        <p><strong>Anime:</strong> ${debut.anime || "N/A"}</p>
      </div>
    `
        : ""
    }
  `

  modal.classList.remove("hidden")
  modal.classList.add("show")
}

function closeModal() {
  modal.classList.remove("show")
  modal.classList.add("hidden")
}

closeBtn.addEventListener("click", closeModal)
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal()
})
