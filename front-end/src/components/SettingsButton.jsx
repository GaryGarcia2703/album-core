import { Cog } from "flowbite-react-icons/solid";
import { Link } from "react-router-dom";


function SettingsButton() {
    return (
        <Link
            to="/settings"
            aria-label="Ajustes"
            className="group fixed top-3 right-10 z-50 flex h-10 items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-aero-button-light px-4 shadow-aero-glow transition hover:brightness-110 active:scale-95"
        >
            {/* reflejo de vidrio en la mitad de arriba */}
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-aero-glass" />

            <Cog className="relative size-5 text-aero-blue transition-all duration-300 group-hover:rotate-90 group-hover:text-white" />
            <span className="relative text-sm font-semibold text-aero-blue transition-colors group-hover:text-white">
                Ajustes
            </span>
        </Link>
    )
}

export default SettingsButton