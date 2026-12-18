import { Cog } from "flowbite-react-icons/solid";
import { Link } from "react-router-dom";


function SettingsButton() {
    return (
        // si no funciona quita la llaves
        <Link to={"/settings"} aria-label={"Ajustes"} className={"rounded-full p-2 hover:bg-white/10"}>
            <div className="flex justify-between">
                <Cog className="size-6 text-white"></Cog>
                <span>configuraciones</span>
            </div>
        </Link>
    )
}

export default SettingsButton