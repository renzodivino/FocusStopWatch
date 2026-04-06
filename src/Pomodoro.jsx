import React, { useState, useEffect, useRef } from "react";
import { createClient } from '@supabase/supabase-js';
import './Pomodoro.css';

const supabaseUrl = 'https://sexovlwlumzdbdogsopt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNleG92bHdsdW16ZGJkb2dzb3B0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NjUyMTgsImV4cCI6MjA5MTA0MTIxOH0.F8y5M9HHs0__XCmcBjnaxtRjwsFN3HJDr8nQ6WD4-hE';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

function Pomodoro() {
    const [tempo, setTempo] = useState({ horas: 0, minutos: 25, segundos: 0 });
    const [ativo, setAtivo] = useState(false);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarRanking, setMostrarRanking] = useState(false);
    const [tempoPersonalizado, setTempoPersonalizado] = useState({ horas: 0, minutos: 25, segundos: 0 });
    const intervaloRef = useRef(null);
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
    const [mostrarLoginCadastro, setMostrarLoginCadastro] = useState(false);
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [nome, setNome] = useState("");
    const [isCadastro, setIsCadastro] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setLoggedInUser(JSON.parse(savedUser));
        }
        buscarRanking();
    }, []);

    const buscarRanking = async () => {
        try {
            const { data, error } = await supabase
                .from('usuarios')
                .select('nome, email, tempo_total_foco, ciclos_completos')
                .order('tempo_total_foco', { ascending: false })
                .limit(50);
            
            if (error) throw error;
            setRanking(data || []);
        } catch (error) {
            console.error('Erro ao buscar ranking:', error);
        }
    };

    const atualizarUsuario = async (tempoAdicional, ciclosAdicionais, novasConquistas) => {
        if (!loggedInUser) return;
        
        try {
            const { error } = await supabase
                .from('usuarios')
                .update({
                    tempo_total_foco: tempoTotalSegundos + tempoAdicional,
                    ciclos_completos: ciclosCompletos + ciclosAdicionais,
                    conquistas: novasConquistas,
                    ultimo_acesso: new Date()
                })
                .eq('id', loggedInUser.id);
            
            if (error) throw error;
            await buscarRanking();
        } catch (error) {
            console.error('Erro ao atualizar usuário:', error);
        }
    };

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

    const verificarConquistas = async () => {
        const novosCiclos = ciclosCompletos + 1;
        setCiclosCompletos(novosCiclos);

        tocarSom();
        alert('Tempo finalizado! Parabéns pelo foco!');

        const tempoCicloEmSegundos = tempoPersonalizado.horas * 3600 +
            tempoPersonalizado.minutos * 60 +
            tempoPersonalizado.segundos;
        
        const novoTempoTotal = tempoTotalSegundos + tempoCicloEmSegundos;
        setTempoTotalSegundos(novoTempoTotal);

        const novasConquistas = { ...conquistas };

        if (!conquistas.primeiroCiclo) {
            novasConquistas.primeiroCiclo = true;
            alert('Conquista desbloqueada: Primeiro Ciclo!');
        }

        if (novosCiclos === 3 && !conquistas.tresCiclos) {
            novasConquistas.tresCiclos = true;
            alert('Conquista desbloqueada: 3 Ciclos Completos!');
        }

        const tempoEmSegundos = tempoPersonalizado.horas * 3600 +
            tempoPersonalizado.minutos * 60 +
            tempoPersonalizado.segundos;

        if (tempoEmSegundos >= 3600 && !conquistas.umaHora) {
            novasConquistas.umaHora = true;
            alert('Conquista desbloqueada: 1 Hora de Foco!');
        }
        
        if (tempoEmSegundos >= 7200 && !conquistas.duasHoras) {
            novasConquistas.duasHoras = true;
            alert('Conquista desbloqueada: 2 Horas de Foco!');
        }
        
        if (tempoEmSegundos >= 18000 && !conquistas.cincoHoras) {
            novasConquistas.cincoHoras = true;
            alert('Conquista desbloqueada: 5 Horas de Foco!');
        }

        setConquistas(novasConquistas);
        await atualizarUsuario(tempoCicloEmSegundos, 1, novasConquistas);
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

    const toggleRanking = async () => {
        setMostrarRanking(!mostrarRanking);
        setMostrarFormulario(false);
        if (!mostrarRanking) {
            await buscarRanking();
        }
    };

    const toggleLoginCadastro = () => {
        setMostrarLoginCadastro(!mostrarLoginCadastro);
        setIsCadastro(false);
        setEmail("");
        setSenha("");
        setNome("");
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

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const { data, error } = await supabase
                .from('usuarios')
                .select('*')
                .eq('email', email)
                .single();
            
            if (error || !data) {
                alert("Email ou senha incorretos!");
                setLoading(false);
                return;
            }
            
            if (data.senha !== senha) {
                alert("Email ou senha incorretos!");
                setLoading(false);
                return;
            }
            
            setLoggedInUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            setCiclosCompletos(data.ciclos_completos || 0);
            setTempoTotalSegundos(data.tempo_total_foco || 0);
            setConquistas(data.conquistas || conquistas);
            
            alert(`Bem-vindo de volta, ${data.nome}!`);
            setMostrarLoginCadastro(false);
            setEmail("");
            setSenha("");
            await buscarRanking();
        } catch (error) {
            alert("Erro ao fazer login");
        } finally {
            setLoading(false);
        }
    };

    const handleCadastro = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        if (senha.length < 6) {
            alert("A senha deve ter pelo menos 6 caracteres");
            setLoading(false);
            return;
        }
        
        try {
            const { data: existingUser } = await supabase
                .from('usuarios')
                .select('email')
                .eq('email', email)
                .single();
            
            if (existingUser) {
                alert("Este email já está cadastrado!");
                setLoading(false);
                return;
            }
            
            const novoUsuario = {
                nome,
                email,
                senha,
                tempo_total_foco: 0,
                ciclos_completos: 0,
                conquistas: {
                    primeiroCiclo: false,
                    tresCiclos: false,
                    umaHora: false,
                    duasHoras: false,
                    cincoHoras: false
                },
                data_cadastro: new Date(),
                ultimo_acesso: new Date()
            };
            
            const { data, error } = await supabase
                .from('usuarios')
                .insert([novoUsuario])
                .select()
                .single();
            
            if (error) throw error;
            
            setLoggedInUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            
            alert(`Cadastro realizado com sucesso! Bem-vindo, ${nome}!`);
            setMostrarLoginCadastro(false);
            setEmail("");
            setSenha("");
            setNome("");
            await buscarRanking();
        } catch (error) {
            alert("Erro ao cadastrar");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        setLoggedInUser(null);
        localStorage.removeItem('user');
        alert("Você saiu da sua conta!");
    };

    const rankingOrdenado = [...ranking].sort((a, b) => b.tempo_total_foco - a.tempo_total_foco);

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
                                {isCadastro && (
                                    <div className="input-group">
                                        <label>Nome</label>
                                        <input
                                            type="text"
                                            value={nome}
                                            onChange={(e) => setNome(e.target.value)}
                                            placeholder="Digite seu nome"
                                            className="login-input"
                                            required
                                        />
                                    </div>
                                )}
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
                                <button type="submit" className="confirmar-btn" disabled={loading}>
                                    {loading ? "Carregando..." : (isCadastro ? "Cadastrar" : "Entrar")}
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
                            <h3>Ranking Mundial do Focus</h3>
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
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Email</th>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Tempo (minutos)</th>
                                                <th style={{ padding: '10px', textAlign: 'left' }}>Ciclos</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {rankingOrdenado.map((item, index) => (
                                                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                                    <td style={{ padding: '10px' }}>
                                                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}º`}
                                                    </td>
                                                    <td style={{ padding: '10px' }}>{item.nome}</td>
                                                    <td style={{ padding: '10px' }}>{item.email}</td>
                                                    <td style={{ padding: '10px' }}>{Math.floor(item.tempo_total_foco / 60)}</td>
                                                    <td style={{ padding: '10px' }}>{item.ciclos_completos}</td>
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
                                    Ranking Mundial
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {loggedInUser ? (
                    <>
                        <div className="welcome-message">
                            <h1>Que bom que você está aqui, {loggedInUser.nome}!</h1>
                            {ciclosCompletos > 0 && (
                                <p>Ciclos completados: {ciclosCompletos}</p>
                            )}
                            {tempoTotalSegundos > 0 && (
                                <p>Tempo total de foco: {Math.floor(tempoTotalSegundos / 60)} minutos</p>
                            )}
                            {(conquistas.primeiroCiclo || conquistas.tresCiclos || conquistas.umaHora || conquistas.duasHoras || conquistas.cincoHoras) && (
                                <div className="conquistas">
                                    <h3>Conquistas Desbloqueadas</h3>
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
                        <h1>Bem-vindo ao Focus Timer!</h1>
                        <p>Clique em "Entrar / Cadastrar" no menu lateral para começar</p>
                        <p>Gerencie seu tempo, complete ciclos e ganhe conquistas!</p>
                        <p>Participe do ranking mundial e veja seu progresso!</p>
                        <br/>
                        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                            Crie sua conta e comece a focar agora mesmo!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Pomodoro;