export const BACKGROUNDS = {
  mountain: "/img/mountain.jpg",
  aero: "/img/background.webp",
}

export function applyBackground(key) {
  const url = BACKGROUNDS[key] ?? BACKGROUNDS.mountain
  document.documentElement.style.setProperty("--app-bg", `url(${url})`)
}

export function loadBackground() {
  return localStorage.getItem("bg") || "mountain"
}

export function saveBackground(key) {
  localStorage.setItem("bg", key)
  applyBackground(key)
}