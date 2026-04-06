import React, { useState, useEffect, useRef } from "react";
import './Pomodoro.css';

function Pomodoro() {
    const [tempo, setTempo] = useState({ horas: 0, minutos: 25, segundos: 0 });
    const [ativo, setAtivo] = useState(false);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarRanking, setMostrarRanking] = useState(false);
    const [tempoPersonalizado, setTempoPersonalizado] = useState({ horas: 0, minutos: 25, segundos: 0 });
    const intervaloRef = useRef(null);
    const audioRef = useRef(null);
    const [conquistas, setConquistas] = useState({
        primeiroCiclo: false,
        tresCiclos: false,
        umaHora: false,
        duasHoras: false,
        cincoHoras: false
    });
    const [loggedInUser, setLoggedInUser] = useState(null);
    const [ciclosCompletos, setCiclosCompletos] = useState(0);
    const [tempoTotalSegundos, setTempoTotalSegundos] = useState(0);
    const [ranking, setRanking] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [mostrarLoginCadastro, setMostrarLoginCadastro] = useState(false);
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [isCadastro, setIsCadastro] = useState(false);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setLoggedInUser(JSON.parse(savedUser));
        }
        
        const savedRanking = localStorage.getItem('focusRanking');
        if (savedRanking) {
            setRanking(JSON.parse(savedRanking));
        }
        
        const savedUsuarios = localStorage.getItem('usuarios');
        if (savedUsuarios) {
            setUsuarios(JSON.parse(savedUsuarios));
        }

        const audioElement = new Audio('data:audio/wav;base64,U3RlYWx0aCBpcyBhbiBlbGVjdHJvbmljIGdhbWUgYW5kIHNob3VsZCBiZSBwYWlkIGZvci4=');
        audioRef.current = audioElement;
    }, []);

    useEffect(() => {
        if (ranking.length > 0) {
            localStorage.setItem('focusRanking', JSON.stringify(ranking));
        }
    }, [ranking]);

    useEffect(() => {
        if (usuarios.length > 0) {
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
        }
    }, [usuarios]);

    const tocarSom = () => {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.value = 880;
            gainNode.gain.value = 0.5;
            
            oscillator.start();
            
            gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 2);
            oscillator.stop(audioContext.currentTime + 2);
        } catch (error) {
            console.log("Não foi possível reproduzir o som");
        }
    };

    const adicionarAoRanking = (usuario, tempoSegundos) => {
        const tempoHoras = (tempoSegundos / 3600).toFixed(1);
        const dataAtual = new Date();
        const novoRegistro = {
            id: Date.now(),
            usuario: usuario.nome,
            email: usuario.email,
            tempoSegundos: tempoSegundos,
            tempoHoras: tempoHoras,
            data: `${dataAtual.getDate()}/${dataAtual.getMonth() + 1}/${dataAtual.getFullYear()}`
        };

        setRanking(prevRanking => {
            const usuarioExistente = prevRanking.find(r => r.email === usuario.email);
            if (usuarioExistente) {
                if (tempoSegundos > usuarioExistente.tempoSegundos) {
                    const novoRanking = prevRanking.map(r => 
                        r.email === usuario.email ? { ...r, tempoSegundos: tempoSegundos, tempoHoras: tempoHoras, data: novoRegistro.data } : r
                    );
                    return novoRanking;
                }
                return prevRanking;
            }
            const novoRanking = [...prevRanking, novoRegistro];
            novoRanking.sort((a, b) => b.tempoSegundos - a.tempoSegundos);
            return novoRanking;
        });
    };

    const verificarConquistas = () => {
        const novosCiclos = ciclosCompletos + 1;
        setCiclosCompletos(novosCiclos);

        tocarSom();
        alert('Tempo finalizado! Parabéns pelo foco!');

        const tempoCicloEmSegundos = tempoPersonalizado.horas * 3600 +
            tempoPersonalizado.minutos * 60 +
            tempoPersonalizado.segundos;
        
        const novoTempoTotal = tempoTotalSegundos + tempoCicloEmSegundos;
        setTempoTotalSegundos(novoTempoTotal);

        if (loggedInUser && novoTempoTotal >= 10) {
            adicionarAoRanking(loggedInUser, novoTempoTotal);
        }

        if (!conquistas.primeiroCiclo) {
            setConquistas(prev => ({ ...prev, primeiroCiclo: true }));
            alert('Conquista desbloqueada: Primeiro Ciclo!');
        }

        if (novosCiclos === 3 && !conquistas.tresCiclos) {
            setConquistas(prev => ({ ...prev, tresCiclos: true }));
            alert('Conquista desbloqueada: 3 Ciclos Completos!');
        }

        if (novosCiclos >= 1) {
            const tempoEmSegundos = tempoPersonalizado.horas * 3600 +
                tempoPersonalizado.minutos * 60 +
                tempoPersonalizado.segundos;

            if (tempoEmSegundos >= 3600 && !conquistas.umaHora) {
                setConquistas(prev => ({ ...prev, umaHora: true }));
                alert('Conquista desbloqueada: 1 Hora de Foco!');
            }
            
            if (tempoEmSegundos >= 7200 && !conquistas.duasHoras) {
                setConquistas(prev => ({ ...prev, duasHoras: true }));
                alert('Conquista desbloqueada: 2 Horas de Foco!');
            }
            
            if (tempoEmSegundos >= 18000 && !conquistas.cincoHoras) {
                setConquistas(prev => ({ ...prev, cincoHoras: true }));
                alert('Conquista desbloqueada: 5 Horas de Foco!');
            }
        }
    };

    useEffect(() => {
        if (ativo) {
            intervaloRef.current = setInterval(() => {
                setTempo(prevTempo => {
                    let { horas, minutos, segundos } = prevTempo;

                    if (horas === 0 && minutos === 0 && segundos === 0) {
                        clearInterval(intervaloRef.current);
                        setAtivo(false);
                        verificarConquistas();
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

                    return { horas, minutos, segundos };
                });
            }, 1000);
        }

        return () => {
            if (intervaloRef.current) {
                clearInterval(intervaloRef.current);
            }
        };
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
        setTempo({ horas: 0, minutos: 25, segundos: 0 });
    };

    const formatarTempo = () => {
        const { horas, minutos, segundos } = tempo;
        return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    };

    const toggleFormulario = () => {
        setMostrarFormulario(!mostrarFormulario);
        setMostrarRanking(false);
    };

    const toggleRanking = () => {
        setMostrarRanking(!mostrarRanking);
        setMostrarFormulario(false);
    };

    const toggleLoginCadastro = () => {
        setMostrarLoginCadastro(!mostrarLoginCadastro);
        setIsCadastro(false);
        setEmail("");
        setSenha("");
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

    const handleLogin = (e) => {
        e.preventDefault();
        
        if (email && senha) {
            const usuarioExistente = usuarios.find(u => u.email === email && u.senha === senha);
            
            if (usuarioExistente) {
                setLoggedInUser(usuarioExistente);
                localStorage.setItem('user', JSON.stringify(usuarioExistente));
                alert(`✨ Bem-vindo de volta, ${usuarioExistente.nome}! ✨`);
                setMostrarLoginCadastro(false);
                setEmail("");
                setSenha("");
            } else {
                alert("Email ou senha incorretos!");
            }
        } else {
            alert("Preencha todos os campos");
        }
    };

    const handleCadastro = (e) => {
        e.preventDefault();
        
        if (email && senha) {
            if (senha.length < 6) {
                alert("A senha deve ter pelo menos 6 caracteres");
                return;
            }
            
            const emailExistente = usuarios.find(u => u.email === email);
            
            if (emailExistente) {
                alert("Este email já está cadastrado! Faça login.");
                return;
            }
            
            const nomeUsuario = email.split('@')[0];
            const novoUsuario = {
                id: Date.now(),
                nome: nomeUsuario,
                email: email,
                senha: senha,
                dataCadastro: new Date().toLocaleDateString()
            };
            
            setUsuarios(prev => [...prev, novoUsuario]);
            setLoggedInUser(novoUsuario);
            localStorage.setItem('user', JSON.stringify(novoUsuario));
            alert(`Cadastro realizado com sucesso! Bem-vindo, ${nomeUsuario}!`);
            setMostrarLoginCadastro(false);
            setEmail("");
            setSenha("");
        } else {
            alert("Preencha todos os campos");
        }
    };

    const handleLogout = () => {
        setLoggedInUser(null);
        localStorage.removeItem('user');
        alert("👋 Você saiu da sua conta!");
    };

    const rankingOrdenado = [...ranking].sort((a, b) => b.tempoSegundos - a.tempoSegundos);

    return (
        <div className="div-Pai">
            <div className="lado-esquerdo">
                <div className="sidebar-content">
                    {!loggedInUser ? (
                        <div className="login-panel">
                            <h3>Focus Timer</h3>
                            <p>Entre para acompanhar seu progresso!</p>
                            <button className="btn-login" onClick={toggleLoginCadastro}>
                                Entrar / Cadastrar
                            </button>
                        </div>
                    ) : (
                        <div className="user-panel">
                            <div className="user-avatar">
                                {loggedInUser.nome.charAt(0).toUpperCase()}
                            </div>
                            <h3>{loggedInUser.nome}</h3>
                            <p>{loggedInUser.email}</p>
                            <div className="user-stats">
                                <p>Ciclos: {ciclosCompletos}</p>
                                <p>Tempo: {Math.floor(tempoTotalSegundos / 60)} min</p>
                            </div>
                            <button className="btn-logout" onClick={handleLogout}>
                                🚪 Sair
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="lado-direito">
                {mostrarLoginCadastro && (
                    <div className="Borda-Super">
                        <div className="form-content">
                            <h3>{isCadastro ? "Criar Conta" : "Entrar"}</h3>
                            <form onSubmit={isCadastro ? handleCadastro : handleLogin}>
                                <div className="input-group">
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Digite seu email"
                                        className="login-input"
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Senha</label>
                                    <input
                                        type="password"
                                        value={senha}
                                        onChange={(e) => setSenha(e.target.value)}
                                        placeholder={isCadastro ? "Mínimo 6 caracteres" : "Digite sua senha"}
                                        className="login-input"
                                        required
                                    />
                                </div>
                                <button type="submit" className="confirmar-btn">
                                    {isCadastro ? "Cadastrar" : "Entrar"}
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setIsCadastro(!isCadastro)}
                                    className="cancelar-btn"
                                >
                                    {isCadastro ? "Já tem conta? Faça login" : "Não tem conta? Cadastre-se"}
                                </button>
                                <button type="button" onClick={toggleLoginCadastro} className="cancelar-btn">
                                    Cancelar
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {mostrarFormulario && (
                    <div className="Borda-Super">
                        <form onSubmit={aplicarTempoPersonalizado} className="form-content">
                            <h3>⏰ Configurar Timer</h3>
                            <div className="input-group">
                                <label>Horas</label>
                                <select name="horas" value={tempoPersonalizado.horas} onChange={handleTempoChange}>
                                    {Array.from({ length: 24 }, (_, i) => (
                                        <option key={i} value={i}>{i.toString().padStart(2, '0')}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group">
                                <label>Minutos</label>
                                <select name="minutos" value={tempoPersonalizado.minutos} onChange={handleTempoChange}>
                                    {Array.from({ length: 60 }, (_, i) => (
                                        <option key={i} value={i}>{i.toString().padStart(2, '0')}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group">
                                <label>Segundos</label>
                                <select name="segundos" value={tempoPersonalizado.segundos} onChange={handleTempoChange}>
                                    {Array.from({ length: 60 }, (_, i) => (
                                        <option key={i} value={i}>{i.toString().padStart(2, '0')}</option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit" className="confirmar-btn">
                                Aplicar Timer
                            </button>
                            <button type="button" onClick={toggleFormulario} className="cancelar-btn">
                                Cancelar
                            </button>
                        </form>
                    </div>
                )}

                {mostrarRanking && (
                    <div className="Borda-Super">
                        <div className="form-content">
                            <h3>Ranking do Focus</h3>
                            {rankingOrdenado.length === 0 ? (
                                <p style={{ textAlign: 'center', padding: '20px' }}>
                                    Nenhum usuário no ranking ainda.<br/>
                                    Complete ciclos para aparecer aqui!
                                </p>
                            ) : (
                                <div className="ranking-list">
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ borderBottom: '2px solid #ddd' }}>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Posição</th>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Usuário</th>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Tempo (minutos)</th>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Data</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {rankingOrdenado.map((item, index) => (
                                                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                                    <td style={{ padding: '10px' }}>
                                                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}º`}
                                                    </td>
                                                    <td style={{ padding: '10px' }}>{item.usuario}</td>
                                                    <td style={{ padding: '10px' }}>{Math.floor(item.tempoSegundos / 60)}</td>
                                                    <td style={{ padding: '10px' }}>{item.data}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '12px', color: '#666' }}>
                                        Total de usuários no ranking: {rankingOrdenado.length}
                                    </div>
                                </div>
                            )}
                            <button type="button" onClick={toggleRanking} className="cancelar-btn" style={{ marginTop: '15px' }}>
                                Fechar
                            </button>
                        </div>
                    </div>
                )}

                <div className="Container">
                    <div className="header-Content">
                        <h1 className="Focus">Focus Timer</h1>
                        {loggedInUser && (
                            <div className="Personalizar-manipulate">
                                <button className="Personalizar" onClick={toggleFormulario}>
                                    Configurar Timer
                                </button>
                                <button className="BotaoListar" onClick={toggleRanking}>
                                    Ranking
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {loggedInUser ? (
                    <>
                        <div className="welcome-message">
                            <h1> Que bom que você está aqui, {loggedInUser.nome}!</h1>
                            {ciclosCompletos > 0 && (
                                <p>🔄 Ciclos completados: {ciclosCompletos}</p>
                            )}
                            {tempoTotalSegundos > 0 && (
                                <p>⏱️ Tempo total de foco: {Math.floor(tempoTotalSegundos / 60)} minutos</p>
                            )}
                            {(conquistas.primeiroCiclo || conquistas.tresCiclos || conquistas.umaHora || conquistas.duasHoras || conquistas.cincoHoras) && (
                                <div className="conquistas">
                                    <h3>🏆 Conquistas Desbloqueadas 🏆</h3>
                                    <ul>
                                        {conquistas.primeiroCiclo && <li>Primeiro Ciclo!</li>}
                                        {conquistas.tresCiclos && <li>3 Ciclos Completos!</li>}
                                        {conquistas.umaHora && <li>1 Hora de Foco!</li>}
                                        {conquistas.duasHoras && <li>2 Horas de Foco!</li>}
                                        {conquistas.cincoHoras && <li>5 Horas de Foco!</li>}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="circulo-cont">
                            <h1 id="display" className="h1-font">{formatarTempo()}</h1>
                        </div>

                        <div className="botao-superior">
                            <button className="button1" onClick={iniciar}>Iniciar</button>
                            <button className="button2" onClick={pausar}>Pausar</button>
                            <button className="button3" onClick={resetar}>Resetar</button>
                        </div>
                    </>
                ) : (
                    <div className="welcome-message">
                        <h1> Bem-vindo ao Focus Timer!</h1>
                        <p>Clique em "Entrar / Cadastrar" no menu lateral para começar</p>
                        <p> Gerencie seu tempo, complete ciclos e ganhe conquistas!</p>
                        <p> Participe do ranking e veja seu progresso!</p>
                        <br/>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Pomodoro;