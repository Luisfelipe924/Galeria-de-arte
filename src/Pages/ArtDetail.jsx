import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import obras from "./data.js";
import "./ArtDetail.css";
import videoFondo from "../assets/fondo.mp4"; 


export default function ArtDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const obraId = Number(id);



    const obra = obras.find((o) => o.id === obraId);
    if (!obra) return <h2>Obra no encontrada</h2>;

    const index = obras.findIndex((o) => o.id === obraId);
    const isFirst = index === 0;
    const isLast = index === obras.length - 1;

    const handlePrev = () => {
        if (!isFirst) navigate(`/art/${obras[index - 1].id}`);
    };

    const handleNext = () => {
    if (!isLast) navigate(`/art/${obras[index + 1].id}`);
};

        return (
        <div className="page-container">
        <video autoPlay loop muted playsInline className="background-video">
    <source src={videoFondo} type="video/mp4" />
</video>


        <div className="page">
        <div className="content">
        <h2>{obra.title}</h2>
        <p>{obra.author}</p>
        <img src={obra.image} alt={obra.title} className="art-image" />


            <div className="buttons">
            <button onClick={handlePrev} disabled={isFirst}>
                Anterior
            </button>
            <button onClick={() => navigate("/home")}>Inicio</button>
            <button onClick={handleNext} disabled={isLast}>
                Siguiente
            </button>
        </div>
    </div>
</div>
</div>

);

}
