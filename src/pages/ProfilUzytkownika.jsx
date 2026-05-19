import React from "react";
import { useParams } from "react-router-dom";

function ProfilUzytkownika() {

    const {nazwa} = useParams();
    return <>
        <div className="container py-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h1 className="card-title">Profil Użytkownika {nazwa}</h1>
            </div>
          </div>
        </div>
        </>
}

export default ProfilUzytkownika;