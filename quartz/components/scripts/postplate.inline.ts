type Plate = { light: string; dark: string; ratio: string; alt: string }

document.addEventListener("nav", () => {
  for (const plate of document.querySelectorAll<HTMLElement>(".post-plate")) {
    const ink = plate.querySelector<HTMLElement>(".plate-ink")
    const plates: Plate[] = JSON.parse(plate.dataset.plates ?? "[]")
    if (!ink || plates.length === 0) continue

    const pick = plates[Math.floor(Math.random() * plates.length)]
    plate.classList.remove("ready")
    plate.style.setProperty("--plate-ratio", pick.ratio)
    plate.style.setProperty("--plate-light", `url("${pick.light}")`)
    plate.style.setProperty("--plate-dark", `url("${pick.dark}")`)
    ink.setAttribute("aria-label", pick.alt)

    // fade in once the mask for the current theme has loaded
    const dark = document.documentElement.getAttribute("saved-theme") === "dark"
    const img = new Image()
    img.onload = () => plate.classList.add("ready")
    img.src = dark ? pick.dark : pick.light
  }
})
