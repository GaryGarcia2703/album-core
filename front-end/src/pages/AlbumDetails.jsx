import GetAlbumDetails from "../api/GetAlbumDetails";
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Menusidebar from "../components/Menusidebar";
import TracksSection from "../components/TracksSection";
import SyncAlbumCover from "../components/SyncAlbumCover";
import SettingsButton from "../components/SettingsButton";

function AlbumDetails({ onTrackSelect, player }) {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);

  useEffect(() => {
    GetAlbumDetails(id)
      .then((data) => setAlbum(data))
      .catch((error) => console.error(error));
  }, [id]); // ✅ evita loop infinito, y recarga si cambia el id

  console.log(album)

  if (!album) { // rendericacion condicional
    return <p>Cargando información del álbum...</p>; // evita el crash inicial
  }

  return (
    <div className="flex flex-row gap-50 bg-mountain min-h-screen w-full ">

      <Menusidebar />



      <section id="album-plus-tracks-section" className="flex flex-col w-150 gap-1">

        <TracksSection onTrackSelect={onTrackSelect} />

        {/*elemento player fue pasado como prop con todas sus props */}
        {player}

        <SyncAlbumCover album={album} />
      </section>


      <section>
        <SettingsButton>
        </SettingsButton>
      </section>



    </div>
  );
}

export default AlbumDetails;