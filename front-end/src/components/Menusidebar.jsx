"use client";
import Saludo from "../api/GetHour";
import { Link } from "react-router-dom";
import GetAlbums from "../api/GetAlbums";
import { Sidebar, SidebarItem, SidebarItemGroup, SidebarItems } from "flowbite-react";
import { useEffect, useState } from "react";
import logo from "../../public/img/music-ico.png";
import AlbumIcon from "./AlbumIcon";

export function Menusidebar() {
  const [Albums, setAlbums] = useState([]);

  useEffect(() => {
    async function cargarlbums() {
      try {
        const data = await GetAlbums();
        console.log(data);
        setAlbums(data);
      } catch (error) {
        console.log(error);
      }
    }

    cargarlbums();
  }, []);

<<<<<<< HEAD
=======
  console.log("Albums justo antes de renderizar:", Albums, Array.isArray(Albums)); 

>>>>>>> 05ea636 (implementacion del boton de configuraciones)
  return (
    <Sidebar className="w-120 rounded-t-none! opacity-90" aria-label="Default sidebar example">

      <div className="flex absolute flex-row items-center gap-8 ">
        <img src={logo} alt="" className="w-11 h-11 " />
        <h1 className="font-sans text-xl font-extrabold text-white">AlbumCore</h1>
      </div>

      <SidebarItems className="rounded-b-lg!">

        <section className="mt-15 max-h-180 overflow-y-auto overflow-x-hidden rounded-b-lg!">
          <SidebarItemGroup>
            <Saludo />
          </SidebarItemGroup>

          <SidebarItemGroup className="space-y-5">
            {Albums.map((album) => (
              <SidebarItem
                key={album.id}
                as={Link}
                to={`/album/${album.id}`}
                icon={() => <AlbumIcon coverUrl={album.coverUrl} />}
              >
                {album.name}
                <p className="text-xs">{album.artist}</p>
              </SidebarItem>
            ))}
<<<<<<< HEAD
=======

>>>>>>> 05ea636 (implementacion del boton de configuraciones)
          </SidebarItemGroup>
        </section>
      </SidebarItems>

      
    </Sidebar>
  );
}
export default Menusidebar;