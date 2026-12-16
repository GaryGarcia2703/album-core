import { Cog } from "flowbite-react-icons/solid";
import { Link } from "react-router-dom";


function SettingsButton() {
    return (
        <Link to="/settings" aria-label="Ajustes" className="corner-button group">
            <Cog className="size-5 text-aero-blue transition-all duration-300 group-hover:rotate-90 group-hover:text-white" />
            Ajustes
        </Link>
    )
}

export default SettingsButton