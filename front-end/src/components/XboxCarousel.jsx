import { useState } from "react";
import "../style/XboxCarousel.css";

const panels = [
    {
        title: "My Xbox",
        description: "Tu experiencia Xbox",
        image: "/img/bgs/mountain.jpg"
    },
    {
        title: "Games",
        description: "Explora tus juegos",
        image: "/img//bgs/background.webp"
    },
    {
        title: "Music",
        description: "Escucha tu música",
        image: "/img/music.jpg"
    },
    {
        title: "Videos",
        description: "Tus videos favoritos",
        image: "/img/videos.jpg"
    },
    {
        title: "Settings",
        description: "Configura tu experiencia",
        image: "/img/settings.jpg"
    }
];

function XboxCarousel() {
    const [active, setActive] = useState(0);

    const next = () => {
        setActive((current) => (current + 1) % panels.length);
    };

    const prev = () => {
        setActive((current) =>
            (current - 1 + panels.length) % panels.length
        );
    };

    // CONFIGURACIÓN DEL CARRUSEL
    const SELECTED_WIDTH = 390;
    const SECONDARY_WIDTH = 300;

    const INITIAL_GAP = 40;
    const CARD_GAP = 35;

    const nextPosition = INITIAL_GAP + SELECTED_WIDTH;

    return (
        <section className="xbox-dashboard">

            <div className="xbox-header">
                <span>Video & Music Marketplace</span>
                <h2>{panels[active].title}</h2>
            </div>

            <div className="xbox-menu">

                {panels.map((panel, index) => {
                    const distance = index - active;

                    const selected = distance === 0;
                    const hidden = distance < 0;

                    const sidePosition = Math.max(0, distance - 1);

                    // Posición horizontal de cada tarjeta
                    const cardLeft = selected
                        ? 0
                        : nextPosition +
                          sidePosition * (SECONDARY_WIDTH + CARD_GAP);

                    return (
                        <button
                            key={panel.title}
                            className={`xbox-item ${
                                selected ? "selected" : "secondary"
                            }`}
                            style={{
                                left: `${cardLeft}px`,

                                top: selected
                                    ? "0px"
                                    : `${15 + sidePosition * 5}px`,

                                zIndex: 20 - Math.abs(distance),

                                opacity: hidden ? 0 : 1,

                                pointerEvents: hidden
                                    ? "none"
                                    : "auto",

                                transform: selected
                                    ? "none"
                                    : `perspective(700px) rotateY(-12deg)
                                       scale(${1 - sidePosition * 0.04})`
                            }}
                            onClick={() => setActive(index)}
                        >
                            <img src={panel.image} alt="" />

                            <div className="xbox-item-content">
                                <h3>{panel.title}</h3>
                                <p>{panel.description}</p>
                            </div>
                        </button>
                    );
                })}

            </div>

            <div className="xbox-controls">
                <button onClick={prev}>
                    ❮ Previous
                </button>

                <button onClick={next}>
                    Next ❯
                </button>
            </div>

        </section>
    );
}

export default XboxCarousel;
