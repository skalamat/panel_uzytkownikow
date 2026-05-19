import React from "react";
import { useParams } from "react-router-dom";

function ProfilUzytkownika() {

    const {nazwa} = useParams();
    return <>
        <h1>Profil Użytkownika {nazwa}</h1>
        </>
}

export default ProfilUzytkownika;