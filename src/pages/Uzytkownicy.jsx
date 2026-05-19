import React from "react";
import { Link } from "react-router-dom";

function Uzytkownicy({uzytkownicy}) {
    return <>
        <div className="container py-4">
          <div className="p-4 bg-white rounded shadow-sm">
            <h1 className="mb-4">Uzytkownicy Page</h1>
            <ul className="list-group">
              {uzytkownicy.map((uzytkownik, i) => (
                <li key={i} className="list-group-item">
                  <Link className="text-decoration-none" to={`/uzytkownik/${uzytkownik}`}>{uzytkownik}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </>
}

export default Uzytkownicy;