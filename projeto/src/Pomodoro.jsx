import React, { useState, useEffect, useRef } from "react";
import './Pomodoro.css';

function Pomodoro() {
    const [tempo, setTempo] = useState({ horas: 0, minutos: 0, segundos: 0 });
    const [ativo, setAtivo] = useState(false);
    const [mostrarFormulario, setMostrarFormulario] = useState(false); 
    const [tempoPersonalizado, setTempoPersonalizado] = useState({ horas: 0, minutos: 0, segundos: 0 });
    const intervaloRef = useRef(null);

    useEffect(() => {
        if (ativo) {
            intervaloRef.current = setInterval(() => {
                setTempo(prevTempo => {
                    let { horas, minutos, segundos } = prevTempo;
                    
                    if (minutos > 0 || segundos > 0) {
                   segundos--;
                    if (segundos < 0) {
                   segundos = 59;
                   minutos--;
    }
    
                   if (minutos < 0) {
                   minutos = 0;
                   segundos = 0;
    }
}
                    return { horas, minutos, segundos };
                }, 1000);
            });
        } else {
            clearInterval(intervaloRef.current);
        }

        return () => clearInterval(intervaloRef.current);
    }, [ativo]);

    const iniciar = () => {
        setAtivo(true);
    };

    const pausar = () => {
        setAtivo(false);
    };

    const formatarTempo = () => {
        const { horas, minutos, segundos } = tempo;
        return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    };

    const toggleFormulario = () => {
        setMostrarFormulario(!mostrarFormulario);
    };

    const handleTempoChange = (e) => {
        const { name, value } = e.target;
        setTempoPersonalizado(prev => ({
            ...prev,
            [name]: parseInt(value) || 0
        }));
    };

    const aplicarTempoPersonalizado = (e) => {
        e.preventDefault();
        setAtivo(false);
        setTempo(tempoPersonalizado);
        setMostrarFormulario(false);
    };

    return (
        <div className="div-Pai">
            <div className="Container">
                <div className="header-Content">
                    <h1 className="Focus">Focus</h1>
                    <section>
                        <div className="Container-Personalizar">
                            <nav>
                            <ul>
                                <li>
                                    <button className="Personalizar" onClick={toggleFormulario}>
                                        Adicionar novo Contador
                                    </button> 
                                </li>
                            </ul>
                        </nav>
                        </div>
                    </section>
                </div>
            </div>

            {mostrarFormulario && (
                <div className="Borda-Super">
                    <form onSubmit={aplicarTempoPersonalizado} className="form-content">
                        <h3>Editar contador</h3>
                        <div className="input-group">
                            <label>Horas</label>
                            <select name="horas" value={tempoPersonalizado.horas} onChange={handleTempoChange} >
                                {Array.from({ length: 24 }, (_, i) => {
                                    const value = i.toString().padStart(2, '0');
                                    return (
                                        <option key={i} value={i}>
                                            {value}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Minutos</label>
                            <select name="minutos" value={tempoPersonalizado.minutos} onChange={handleTempoChange} >
                                {Array.from({ length: 60 }, (_, i) => {
                                    const value = i.toString().padStart(2, '0');
                                    return (
                                        <option key={i} value={i}>
                                            {value}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Segundos</label>
                            <select name="segundos" value={tempoPersonalizado.segundos} onChange={handleTempoChange}>
                                {Array.from({ length: 60 }, (_, i) => {
                                    const value = i.toString().padStart(2, '0');
                                    return (
                                        <option key={i} value={i}>
                                            {value}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                       

                        <button type="submit" className="confirmar-btn">
                            disparar
                        </button>
                    </form> 
                </div>
            )}

            <div className="circulo-cont">
                <h1 id="display" className="h1-font">{formatarTempo()}</h1>
            </div>

            <div className="botao-superior">
                <button className="button1" onClick={iniciar}>Iniciar</button>
                <button className="button2" onClick={pausar}>Pausar</button>
            </div>
        </div>
    );
}

export default Pomodoro;