import React, { useState, useEffect, useRef } from "react";
import './Pomodoro.css';

function Pomodoro() {
    const [tempo, setTempo] = useState({ horas: 0, minutos: 0, segundos: 0 });
    const [ativo, setAtivo] = useState(false);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarLogin, setMostrarLogin] = useState(false);
    const [mostrarCadastro, setMostrarCadastro] = useState(false);
    const [tempoPersonalizado, setTempoPersonalizado] = useState({ horas: 0, minutos: 0, segundos: 0 });
    const intervaloRef = useRef(null);
    const [conquistas, setConquistas] = useState({
        primeiroCiclo: false,
        tresCiclos: false,
        umaHora: false
    });
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [ciclosCompletos, setCiclosCompletos] = useState(0);

    useEffect(() => {
        if (ativo) {
            intervaloRef.current = setInterval(() => {
                setTempo(prevTempo => {
                    let { horas, minutos, segundos } = prevTempo;

                    if (horas === 0 && minutos === 0 && segundos === 0) {
                        setAtivo(false);
                        return prevTempo;
                    }

                    if (segundos > 0) {
                        segundos--;
                    } else {
                        if (minutos > 0) {
                            minutos--;
                            segundos = 59;
                        } else if (horas > 0) {
                            horas--;
                            minutos = 59;
                            segundos = 59;
                        }
                    }

                    const novoTempo = { horas, minutos, segundos };

                    if (horas === 0 && minutos === 0 && segundos === 0) {
                        verificarConquistas(horas, minutos, segundos);
                    }

                    return novoTempo;
                });
            }, 1000);
        }

        return () => clearInterval(intervaloRef.current);
    }, [ativo]);

    const iniciar = () => {
        if (tempo.horas === 0 && tempo.minutos === 0 && tempo.segundos === 0) {
            alert("Defina um tempo primeiro!");
            return;
        }
        setAtivo(true);
    };

    const pausar = () => {
        setAtivo(false);
    };

    const resetar = () => {
        setAtivo(false);
        setTempo({ horas: 0, minutos: 0, segundos: 0 });
    };

    const formatarTempo = () => {
        const { horas, minutos, segundos } = tempo;
        return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    };

    const toggleFormulario = () => {
        setMostrarFormulario(!mostrarFormulario);
    };

    const toggleLogin = () => {
        setMostrarLogin(!mostrarLogin);
    };

    const toggleCadastro = () => {
        setMostrarCadastro(!mostrarCadastro);
    }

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

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            alert(`bem-vindo, ${username}!`);
            setMostrarLogin(false);
            setUsername("");
            setPassword("");
        } else {
            alert("Preencha todos os campos");
        }
    };

    const handleCadastroSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            alert(`bem-vindo, ${username}!`);
            setMostrarCadastro(false);
            setUsername("");
            setPassword("");
        } else {
            alert("Preencha todos os campos");
        }
    }

    const verificarConquistas = (horas, minutos, segundos) => {
        if (horas === 0 && minutos === 0 && segundos === 0) {
            const novosCiclos = ciclosCompletos + 1;
            setCiclosCompletos(novosCiclos);

            alert('Parabéns! Ciclo completado com sucesso!');

            if (!conquistas.primeiroCiclo) {
                setConquistas(prev => ({ ...prev, primeiroCiclo: true }));
                alert('Conquista desbloqueada: Primeiro Ciclo!');
            }

            if (novosCiclos === 3 && !conquistas.tresCiclos) {
                setConquistas(prev => ({ ...prev, tresCiclos: true }));
                alert('Conquista desbloqueada: 3 Ciclos Completos!');
            }

            if (tempoPersonalizado.horas === 1 && !conquistas.umaHora) {
                setConquistas(prev => ({ ...prev, umaHora: true }));
                alert('Conquista desbloqueada: 1 Hora de Foco!');
            }
        }
    };

   return (
    <div className="div-Pai">
        <div className="lado-esquerdo">

        </div>
        
        <div className="lado-direito">
            <div className="Container">
                <div className="header-Content">
                    <h1 className="Focus">Focus</h1>
                    <div className="Personalizar-manipulate">
                        <button className="Personalizar" onClick={toggleFormulario}>
                            Adicionar novo Contador
                        </button>
                    </div>
                    <div className="login-manipu">
                        <button onClick={toggleLogin} className="login-botao">Login</button>
                    </div>
                    <div className="cadastro-manipu">
                        <button onClick={toggleCadastro} className="cadastro-botao">Cadastro</button>
                    </div>
                </div>
            </div>
            
            <div className="textos-centrais">
                <h3 className="h3-argument">Aqui voce obtem o foco extremo!</h3>
                <h3>Nosso Site busca lhe trazer a melhor performance de foco!</h3>
            </div>

            {mostrarFormulario && (
                <div className="Borda-Super">
                    <form onSubmit={aplicarTempoPersonalizado} className="form-content">
                        <h3>Editar contador</h3>
                        <div className="input-group">
                            <label>Horas</label>
                            <select name="horas" value={tempoPersonalizado.horas} onChange={handleTempoChange}>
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
                            <select name="minutos" value={tempoPersonalizado.minutos} onChange={handleTempoChange}>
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
                            Disparar
                        </button>
                    </form>
                </div>
            )}

            {mostrarLogin && (
                <div className="Borda-Super">
                    <form onSubmit={handleLoginSubmit} className="form-content">
                        <h3>Login</h3>
                        <div className="input-group">
                            <label>Usuário</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Digite seu usuário"
                                className="login-input"
                            />
                        </div>
                        <div className="input-group">
                            <label>Senha</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Digite sua senha"
                                className="login-input"
                            />
                        </div>
                        <button type="submit" className="confirmar-btn">
                            Entrar
                        </button>
                        <button type="button" onClick={toggleLogin} className="cancelar-btn">
                            Cancelar
                        </button>
                    </form>
                </div>
            )}

            {mostrarCadastro && (
                <div className="Borda-Super2">
                    <form onSubmit={handleCadastroSubmit} className="form-content2">
                        <h3>Cadastro</h3>
                        <div className="input-group">
                            <label>Usuário</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Digite seu usuário"
                                className="Cadastro-input"
                            />
                        </div>
                        <div className="input-group">
                            <label>Senha</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Digite sua senha"
                                className="Cadastro-input"
                            />
                        </div>
                        <button type="submit" className="confirmar-btn">
                            Entrar
                        </button>
                        <button type="button" onClick={toggleCadastro} className="cancelar-btn">
                            Cancelar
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
                <button className="button3" onClick={resetar}>Resetar</button>
            </div>
        </div>
    </div>
);
}

export default Pomodoro;