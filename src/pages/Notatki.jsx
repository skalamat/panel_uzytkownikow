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
        <div className="container py-4">
          <div className="p-4 bg-white rounded shadow-sm">
            <h1 className="mb-4">Notatki Page</h1>
            <input
                type="text"
                className="form-control mb-3"
                value={notatka}
                onChange={(e) => setNotatka(e.target.value)}
                placeholder="Wpisz notatkę..."
            />
            <button className="btn btn-primary mb-3" onClick={() => ZapiszNotatke()}>Zapisz Notatkę</button>
            <ul className="list-group">
                {notatki.map((notatka, index) => (
                    <li key={index} className="list-group-item">{notatka}</li>
                ))}
            </ul>
          </div>
        </div>
        </>
}

export default Notatki;