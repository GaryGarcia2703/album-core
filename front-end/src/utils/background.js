export const BACKGROUNDS = {
  mountain: "/img/bgs/mountain.jpg",
  aero: "/img/bgs/background.webp",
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