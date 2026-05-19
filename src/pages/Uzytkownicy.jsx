import React from "react";
import { Link } from "react-router-dom";

function Uzytkownicy({uzytkownicy}) {
    return <>
        <h1>Uzytkownicy Page</h1>
        {uzytkownicy.map((uzytkownik, i) => (
            <li key={i}> <Link to={`/uzytkownik/${uzytkownik}`}>{uzytkownik}</Link></li>
        ))}
        </>
}

export default Uzytkownicy;