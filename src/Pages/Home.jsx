import React from "react";
import { Link } from "react-router-dom";
import obras from "./data.js";
import "./Home.css";

export default function Home() {
    return (
        <div className="home-container">
            <div className="home-content">
            <h1 className="home-title">Bienvenido a la Galeria de Arte Futurista</h1>
            <ul className="gallery-list">
                {obras.map((obra) => (
                    <li key={obra.id}>
                        <Link to={`/art/${obra.id}`}>{obra.title}</Link>
                    </li>
                ))}  
            </ul>
        </div>
    </div>
    );
}