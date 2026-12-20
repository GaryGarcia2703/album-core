import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Check } from "flowbite-react-icons/outline"
import XboxCarousel from "../components/XboxCarousel"

/* agrupar las demas imagenes de fondo aqui
 const BACKGROUNDS = [
  { name: "Montaña", url: "/img/mountain.jpg" },
  { name: "Aero", url: "/img/background.webp" },
] 

    LUEGO HACER RUTA POST PARA GUARDAR EL FONDO
*/

function Settings() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(localStorage.getItem("bg") || BACKGROUNDS[0].url)
  const [saved, setSaved] = useState(false)

  // aqui creo que no estoy importando la url del fondo para la pagina inicial
  function choose(url) {
    setSelected(url)   // solo marca la opción
    setSaved(false)    // hay un cambio sin guardar
  }

  function save() {
    localStorage.setItem("bg", selected);

    document.documentElement.style.setProperty(
      "--app-bg",
      `url("${selected}")`
    );

    console.log("HTML:", document.documentElement);
    console.log("BODY:", document.body);
    console.log("BG:", getComputedStyle(document.querySelector(".bg-mountain")).backgroundImage);

    setSaved(true);
  }
  return (
    <div className="bg-mountain min-h-screen w-full p-5 text-white">
      <button onClick={save} disabled={saved} className="corner-button group">
        <Check className="size-5 text-aero-blue transition-colors group-hover:text-white" />
        {saved ? "Guardado" : "Guardar cambios"}
      </button>

      <button onClick={() => navigate(-1)} className="mb-6 text-sm underline">← Volver</button>
      <h1 className="mb-4 text-2xl font-bold">Ajustes</h1>

      <XboxCarousel />

    </div>
  )
}

export default Settings