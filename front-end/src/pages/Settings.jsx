import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Check } from "flowbite-react-icons/outline"
import XboxCarousel from "../components/XboxCarousel"
import { BACKGROUNDS, saveBackground, loadBackground } from "../utils/background"

// LUEGO: hacer ruta para guardar el fondo en la base de datos

const PANELS = [
  { key: "mountain", title: "Montaña", description: "Picos nevados", image: BACKGROUNDS.mountain },
  { key: "aero", title: "Aero", description: "Estilo Frutiger Aero", image: BACKGROUNDS.aero },
]

function Settings() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(loadBackground())   // es una clave, no una ruta
  const [saved, setSaved] = useState(true)                      // al entrar no hay nada pendiente
  const initial = Math.max(0, PANELS.findIndex((p) => p.key === selected))

  function choose(panel) {
    setSelected(panel.key)
    setSaved(false)
  }

  function save() {
    saveBackground(selected)
    setSaved(true)
  }

  return (
    <div className="bg-mountain min-h-screen w-full p-5 text-white">
      <button onClick={save} disabled={saved} className="corner-button group">
        <Check className="size-5 text-aero-blue transition-colors group-hover:text-white" />
        {saved ? "Guardado" : "Guardar cambios"}
      </button>

      <button onClick={() => navigate(-1)} className="mb-6 text-sm underline">← Volver</button>
      <h1 className="mb-4 text-2xl font-bold">Ajustes</h1>

      <XboxCarousel panels={PANELS} initial={initial} onChange={choose} />
    </div>
  )
}

export default Settings