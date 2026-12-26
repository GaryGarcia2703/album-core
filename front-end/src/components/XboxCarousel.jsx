import { useState } from "react";
import "../style/XboxCarousel.css";

function XboxCarousel({ panels, initial = 0, onChange }) {
    const [active, setActive] = useState(initial);

    const next = () => {
        const nextIndex = (active + 1) % panels.length;
        setActive(nextIndex);
        onChange?.(panels[nextIndex]);
    };

    const prev = () => {
        const previousIndex = (active - 1 + panels.length) % panels.length;
        setActive(previousIndex);
        onChange?.(panels[previousIndex]);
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
                            key={panel.key}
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
                            onClick={() => {
                                setActive(index);
                                onChange?.(panel);
                            }}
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
