import React, { useEffect } from "react";
import { useState } from "react";

function Notatki() {

    const [notatka, setNotatka] = useState("");
    const [notatki, setNotatki] = useState(() => {
        const zapisaneNotatki = localStorage.getItem("notatki");
        return zapisaneNotatki ? JSON.parse(zapisaneNotatki) : [];
    });

    useEffect(() => {
        localStorage.setItem("notatki", JSON.stringify(notatki));
    }, [notatki]);

    const ZapiszNotatke = () => {
        setNotatki([...notatki, notatka]);
        setNotatka("");
    };

    return <>
        <h1>Notatki Page</h1>
        <input
            type="text"
            value={notatka}
            onChange={(e) => setNotatka(e.target.value)}
            placeholder="Wpisz notatkę..."
        />
        <button onClick={() => ZapiszNotatke()}>Zapisz Notatkę</button>
        <ul>
            {notatki.map((notatka, index) => (
                <li key={index}>{notatka}</li>
            ))}
        </ul>
        </>
}

export default Notatki;