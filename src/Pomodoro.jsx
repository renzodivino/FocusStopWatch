import React, { useState, useEffect, useRef, useCallback } from "react";
import { createClient } from '@supabase/supabase-js';
import './Pomodoro.css';

const supabaseUrl = 'https://sexovlwlumzdbdogsopt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNleG92bHdsdW16ZGJkb2dzb3B0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NjUyMTgsImV4cCI6MjA5MTA0MTIxOH0.F8y5M9HHs0__XCmcBjnaxtRjwsFN3HJDr8nQ6WD4-hE';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Fases do ciclo Pomodoro
const FASES = {
    foco: { label: 'Foco', emoji: '🎯', cor: '#8b5cf6' },
    pausaCurta: { label: 'Pausa curta', emoji: '☕', cor: '#10b981' },
    pausaLonga: { label: 'Pausa longa', emoji: '🌿', cor: '#06b6d4' },
};

// Presets rápidos (em minutos): [foco, pausaCurta, pausaLonga]
const PRESETS = [
    { nome: 'Clássico', foco: 25, pausaCurta: 5, pausaLonga: 15 },
    { nome: 'Estendido', foco: 50, pausaCurta: 10, pausaLonga: 20 },
    { nome: 'Deep Work', foco: 90, pausaCurta: 20, pausaLonga: 30 },
];

const CICLOS_ATE_PAUSA_LONGA = 4;

function Pomodoro() {
    // --- Configuração de durações (em minutos) ---
    const [config, setConfig] = useState({ foco: 25, pausaCurta: 5, pausaLonga: 15 });

    // --- Estado do timer ---
    const [fase, setFase] = useState('foco');
    const [segundosRestantes, setSegundosRestantes] = useState(25 * 60);
    const [duracaoFaseSegundos, setDuracaoFaseSegundos] = useState(25 * 60);
    const [ativo, setAtivo] = useState(false);
    const [pomodorosNaSessao, setPomodorosNaSessao] = useState(0);
    const intervaloRef = useRef(null);

    // --- Modais ---
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [mostrarRanking, setMostrarRanking] = useState(false);
    const [tempoPersonalizado, setTempoPersonalizado] = useState({ foco: 25, pausaCurta: 5, pausaLonga: 15 });

    // --- Conquistas & usuário ---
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

    // --- Auth ---
    const [mostrarLoginCadastro, setMostrarLoginCadastro] = useState(false);
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [nome, setNome] = useState("");
    const [isCadastro, setIsCadastro] = useState(false);
    const [loading, setLoading] = useState(false);

    // --- Toasts (substituem os alerts) ---
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((mensagem, tipo = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, mensagem, tipo }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4000);
    }, []);

    // Refs para valores usados dentro do intervalo/callbacks sem recriar o efeito
    const tempoTotalRef = useRef(tempoTotalSegundos);
    const ciclosRef = useRef(ciclosCompletos);
    const conquistasRef = useRef(conquistas);
    const configRef = useRef(config);
    const pomodorosRef = useRef(pomodorosNaSessao);
    useEffect(() => { tempoTotalRef.current = tempoTotalSegundos; }, [tempoTotalSegundos]);
    useEffect(() => { ciclosRef.current = ciclosCompletos; }, [ciclosCompletos]);
    useEffect(() => { conquistasRef.current = conquistas; }, [conquistas]);
    useEffect(() => { configRef.current = config; }, [config]);
    useEffect(() => { pomodorosRef.current = pomodorosNaSessao; }, [pomodorosNaSessao]);

    // --- Carregar usuário salvo + ranking ---
    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            try {
                setLoggedInUser(JSON.parse(savedUser));
            } catch { /* ignore */ }
        }
        buscarRanking();
    }, []);

    // --- Título da aba do navegador ---
    useEffect(() => {
        const info = FASES[fase];
        document.title = `${info.emoji} ${formatarTempo(segundosRestantes)} · ${info.label} — Focus Timer`;
        return () => { document.title = 'Focus Timer'; };
    }, [segundosRestantes, fase]);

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
                    tempo_total_foco: tempoTotalRef.current + tempoAdicional,
                    ciclos_completos: ciclosRef.current + ciclosAdicionais,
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

    // --- Som (frequência muda conforme a fase) ---
    const tocarSom = (frequencia = 880) => {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = 'sine';
            oscillator.frequency.value = frequencia;
            gainNode.gain.value = 0.4;

            oscillator.start();
            gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 1.6);
            oscillator.stop(audioContext.currentTime + 1.6);
        } catch (error) {
            console.log("Não foi possível reproduzir o som");
        }
    };

    // --- Notificação do navegador ---
    const notificar = (titulo, corpo) => {
        if (!('Notification' in window)) return;
        if (Notification.permission === 'granted') {
            new Notification(titulo, { body: corpo, icon: '/vite.svg' });
        }
    };

    // --- Conclusão de um foco: conquistas + persistência ---
    const concluirFoco = () => {
        const cfg = configRef.current;
        const tempoCicloEmSegundos = cfg.foco * 60;
        const novosCiclos = ciclosRef.current + 1;
        setCiclosCompletos(novosCiclos);

        const novoTempoTotal = tempoTotalRef.current + tempoCicloEmSegundos;
        setTempoTotalSegundos(novoTempoTotal);

        const atual = conquistasRef.current;
        const novasConquistas = { ...atual };
        const desbloqueadas = [];

        if (!atual.primeiroCiclo) { novasConquistas.primeiroCiclo = true; desbloqueadas.push('Primeiro Ciclo'); }
        if (novosCiclos >= 3 && !atual.tresCiclos) { novasConquistas.tresCiclos = true; desbloqueadas.push('3 Ciclos Completos'); }
        if (novoTempoTotal >= 3600 && !atual.umaHora) { novasConquistas.umaHora = true; desbloqueadas.push('1 Hora de Foco'); }
        if (novoTempoTotal >= 7200 && !atual.duasHoras) { novasConquistas.duasHoras = true; desbloqueadas.push('2 Horas de Foco'); }
        if (novoTempoTotal >= 18000 && !atual.cincoHoras) { novasConquistas.cincoHoras = true; desbloqueadas.push('5 Horas de Foco'); }

        setConquistas(novasConquistas);
        desbloqueadas.forEach(c => addToast(`🏆 Conquista desbloqueada: ${c}!`, 'conquista'));

        atualizarUsuario(tempoCicloEmSegundos, 1, novasConquistas);
    };

    // --- Transição de fase ao zerar o tempo ---
    const avancarFase = () => {
        setAtivo(false);
        const cfg = configRef.current;

        if (fase === 'foco') {
            tocarSom(880);
            concluirFoco();

            const novoContador = pomodorosRef.current + 1;
            setPomodorosNaSessao(novoContador);

            const proximaEhLonga = novoContador % CICLOS_ATE_PAUSA_LONGA === 0;
            const proximaFase = proximaEhLonga ? 'pausaLonga' : 'pausaCurta';
            const info = FASES[proximaFase];

            addToast(`✅ Foco concluído! Hora da ${info.label.toLowerCase()}.`, 'sucesso');
            notificar('Foco concluído! 🎯', `Hora da ${info.label.toLowerCase()}. Respire fundo.`);
            trocarFase(proximaFase, true);
        } else {
            tocarSom(660);
            addToast('🎯 Pausa encerrada. Bora focar!', 'info');
            notificar('Pausa encerrada ☕', 'Hora de voltar ao foco!');
            trocarFase('foco', true);
        }
    };

    // Troca a fase, ajusta o tempo e (opcionalmente) inicia automaticamente
    const trocarFase = (novaFase, autoIniciar = false) => {
        const cfg = configRef.current;
        const minutos = cfg[novaFase];
        const segundos = minutos * 60;
        setFase(novaFase);
        setDuracaoFaseSegundos(segundos);
        setSegundosRestantes(segundos);
        if (autoIniciar) {
            setTimeout(() => setAtivo(true), 800);
        }
    };

    // --- Loop do timer ---
    useEffect(() => {
        if (ativo) {
            intervaloRef.current = setInterval(() => {
                setSegundosRestantes(prev => {
                    if (prev <= 1) {
                        clearInterval(intervaloRef.current);
                        // avança fase no próximo tick para não colidir com o setState
                        setTimeout(() => avancarFase(), 0);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => {
            if (intervaloRef.current) clearInterval(intervaloRef.current);
        };
    }, [ativo, fase]);

    // --- Controles ---
    const pedirPermissaoNotificacao = () => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    };

    const iniciar = () => {
        if (segundosRestantes === 0) {
            addToast('Defina um tempo primeiro!', 'erro');
            return;
        }
        pedirPermissaoNotificacao();
        setAtivo(true);
    };

    const pausar = () => setAtivo(false);

    const resetar = () => {
        setAtivo(false);
        setSegundosRestantes(duracaoFaseSegundos);
    };

    const pularFase = () => {
        setAtivo(false);
        if (fase === 'foco') {
            const proximaEhLonga = (pomodorosNaSessao + 1) % CICLOS_ATE_PAUSA_LONGA === 0;
            trocarFase(proximaEhLonga ? 'pausaLonga' : 'pausaCurta');
        } else {
            trocarFase('foco');
        }
    };

    const selecionarFase = (novaFase) => {
        setAtivo(false);
        trocarFase(novaFase);
    };

    // --- Formatação ---
    function formatarTempo(totalSegundos) {
        const h = Math.floor(totalSegundos / 3600);
        const m = Math.floor((totalSegundos % 3600) / 60);
        const s = totalSegundos % 60;
        const mm = m.toString().padStart(2, '0');
        const ss = s.toString().padStart(2, '0');
        return h > 0 ? `${h.toString().padStart(2, '0')}:${mm}:${ss}` : `${mm}:${ss}`;
    }

    // --- Modais toggles ---
    const toggleFormulario = () => {
        setTempoPersonalizado(config);
        setMostrarFormulario(!mostrarFormulario);
        setMostrarRanking(false);
    };

    const toggleRanking = async () => {
        setMostrarRanking(!mostrarRanking);
        setMostrarFormulario(false);
        if (!mostrarRanking) await buscarRanking();
    };

    const toggleLoginCadastro = () => {
        setMostrarLoginCadastro(!mostrarLoginCadastro);
        setIsCadastro(false);
        setEmail("");
        setSenha("");
        setNome("");
    };

    const handleConfigChange = (e) => {
        const { name, value } = e.target;
        setTempoPersonalizado(prev => ({ ...prev, [name]: Math.max(1, parseInt(value) || 1) }));
    };

    const aplicarPreset = (preset) => {
        setTempoPersonalizado({ foco: preset.foco, pausaCurta: preset.pausaCurta, pausaLonga: preset.pausaLonga });
    };

    const aplicarConfig = (e) => {
        e.preventDefault();
        setAtivo(false);
        setConfig(tempoPersonalizado);
        const segundos = tempoPersonalizado[fase] * 60;
        setDuracaoFaseSegundos(segundos);
        setSegundosRestantes(segundos);
        setMostrarFormulario(false);
        addToast('⚙️ Configuração aplicada!', 'sucesso');
    };

    // --- Auth ---
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('usuarios')
                .select('*')
                .eq('email', email)
                .single();

            if (error || !data || data.senha !== senha) {
                addToast('Email ou senha incorretos!', 'erro');
                setLoading(false);
                return;
            }

            setLoggedInUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            setCiclosCompletos(data.ciclos_completos || 0);
            setTempoTotalSegundos(data.tempo_total_foco || 0);
            setConquistas(data.conquistas || conquistas);

            addToast(`👋 Bem-vindo de volta, ${data.nome}!`, 'sucesso');
            setMostrarLoginCadastro(false);
            setEmail("");
            setSenha("");
            await buscarRanking();
        } catch (error) {
            addToast('Erro ao fazer login', 'erro');
        } finally {
            setLoading(false);
        }
    };

    const handleCadastro = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (senha.length < 6) {
            addToast('A senha deve ter pelo menos 6 caracteres', 'erro');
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
                addToast('Este email já está cadastrado!', 'erro');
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

            addToast(`🎉 Cadastro realizado! Bem-vindo, ${nome}!`, 'sucesso');
            setMostrarLoginCadastro(false);
            setEmail("");
            setSenha("");
            setNome("");
            await buscarRanking();
        } catch (error) {
            addToast('Erro ao cadastrar', 'erro');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        setLoggedInUser(null);
        localStorage.removeItem('user');
        addToast('Você saiu da sua conta.', 'info');
    };

    // --- Cálculos de render ---
    const rankingOrdenado = [...ranking].sort((a, b) => b.tempo_total_foco - a.tempo_total_foco);
    const infoFase = FASES[fase];
    const progresso = duracaoFaseSegundos > 0
        ? (duracaoFaseSegundos - segundosRestantes) / duracaoFaseSegundos
        : 0;
    // Anel SVG
    const raio = 130;
    const circunferencia = 2 * Math.PI * raio;
    const offset = circunferencia * (1 - progresso);
    const temConquista = Object.values(conquistas).some(Boolean);

    return (
        <div className="div-Pai" data-fase={fase}>
            {/* Toasts */}
            <div className="toast-container">
                {toasts.map(t => (
                    <div key={t.id} className={`toast toast-${t.tipo}`}>{t.mensagem}</div>
                ))}
            </div>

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
                                <div className="stat">
                                    <span className="stat-num">{ciclosCompletos}</span>
                                    <span className="stat-label">ciclos</span>
                                </div>
                                <div className="stat">
                                    <span className="stat-num">{Math.floor(tempoTotalSegundos / 60)}</span>
                                    <span className="stat-label">min focados</span>
                                </div>
                            </div>
                            <button className="btn-logout" onClick={handleLogout}>
                                🚪 Sair
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="lado-direito">
                {/* Modal: Login / Cadastro */}
                {mostrarLoginCadastro && (
                    <div className="Borda-Super" onClick={(e) => e.target === e.currentTarget && toggleLoginCadastro()}>
                        <div className="form-content">
                            <h3>{isCadastro ? "Criar Conta" : "Entrar"}</h3>
                            <form onSubmit={isCadastro ? handleCadastro : handleLogin}>
                                {isCadastro && (
                                    <div className="input-group">
                                        <label>Nome</label>
                                        <input type="text" value={nome} onChange={(e) => setNome(e.target.value)}
                                            placeholder="Digite seu nome" className="login-input" required />
                                    </div>
                                )}
                                <div className="input-group">
                                    <label>Email</label>
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Digite seu email" className="login-input" required />
                                </div>
                                <div className="input-group">
                                    <label>Senha</label>
                                    <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)}
                                        placeholder={isCadastro ? "Mínimo 6 caracteres" : "Digite sua senha"}
                                        className="login-input" required />
                                </div>
                                <button type="submit" className="confirmar-btn" disabled={loading}>
                                    {loading ? "Carregando..." : (isCadastro ? "Cadastrar" : "Entrar")}
                                </button>
                                <button type="button" onClick={() => setIsCadastro(!isCadastro)} className="cancelar-btn">
                                    {isCadastro ? "Já tem conta? Faça login" : "Não tem conta? Cadastre-se"}
                                </button>
                                <button type="button" onClick={toggleLoginCadastro} className="cancelar-btn">
                                    Cancelar
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Modal: Configurar Timer */}
                {mostrarFormulario && (
                    <div className="Borda-Super" onClick={(e) => e.target === e.currentTarget && toggleFormulario()}>
                        <form onSubmit={aplicarConfig} className="form-content">
                            <h3>⏰ Configurar Timer</h3>

                            <div className="presets">
                                {PRESETS.map(p => (
                                    <button type="button" key={p.nome} className="preset-btn" onClick={() => aplicarPreset(p)}>
                                        <strong>{p.nome}</strong>
                                        <span>{p.foco} / {p.pausaCurta} / {p.pausaLonga}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="config-grid">
                                <div className="input-group">
                                    <label>🎯 Foco (min)</label>
                                    <input type="number" name="foco" min="1" max="180"
                                        value={tempoPersonalizado.foco} onChange={handleConfigChange} className="login-input" />
                                </div>
                                <div className="input-group">
                                    <label>☕ Pausa curta (min)</label>
                                    <input type="number" name="pausaCurta" min="1" max="60"
                                        value={tempoPersonalizado.pausaCurta} onChange={handleConfigChange} className="login-input" />
                                </div>
                                <div className="input-group">
                                    <label>🌿 Pausa longa (min)</label>
                                    <input type="number" name="pausaLonga" min="1" max="60"
                                        value={tempoPersonalizado.pausaLonga} onChange={handleConfigChange} className="login-input" />
                                </div>
                            </div>

                            <button type="submit" className="confirmar-btn">Aplicar</button>
                            <button type="button" onClick={toggleFormulario} className="cancelar-btn">Cancelar</button>
                        </form>
                    </div>
                )}

                {/* Modal: Ranking */}
                {mostrarRanking && (
                    <div className="Borda-Super" onClick={(e) => e.target === e.currentTarget && toggleRanking()}>
                        <div className="form-content">
                            <h3>🏆 Ranking Mundial do Focus</h3>
                            {rankingOrdenado.length === 0 ? (
                                <p style={{ textAlign: 'center', padding: '20px' }}>
                                    Nenhum usuário no ranking ainda.<br />
                                    Complete ciclos para aparecer aqui!
                                </p>
                            ) : (
                                <div className="ranking-list">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Usuário</th>
                                                <th>Minutos</th>
                                                <th>Ciclos</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {rankingOrdenado.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}º`}</td>
                                                    <td>{item.nome}</td>
                                                    <td>{Math.floor(item.tempo_total_foco / 60)}</td>
                                                    <td>{item.ciclos_completos}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <div className="ranking-total">
                                        Total de usuários: {rankingOrdenado.length}
                                    </div>
                                </div>
                            )}
                            <button type="button" onClick={toggleRanking} className="cancelar-btn" style={{ marginTop: '15px' }}>
                                Fechar
                            </button>
                        </div>
                    </div>
                )}

                {/* Header */}
                <div className="Container">
                    <div className="header-Content">
                        <h1 className="Focus">Focus Timer</h1>
                        {loggedInUser && (
                            <div className="Personalizar-manipulate">
                                <button className="Personalizar" onClick={toggleFormulario}>
                                    ⏰ Configurar
                                </button>
                                <button className="BotaoListar" onClick={toggleRanking}>
                                    🏆 Ranking
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {loggedInUser ? (
                    <>
                        {/* Abas de fase */}
                        <div className="fase-tabs">
                            {Object.entries(FASES).map(([key, info]) => (
                                <button
                                    key={key}
                                    className={`fase-tab ${fase === key ? 'ativa' : ''}`}
                                    onClick={() => selecionarFase(key)}
                                >
                                    {info.emoji} {info.label}
                                </button>
                            ))}
                        </div>

                        {/* Timer com anel de progresso */}
                        <div className="circulo-cont">
                            <svg className="progress-ring" width="300" height="300" viewBox="0 0 300 300">
                                <circle className="progress-ring-bg" cx="150" cy="150" r={raio} />
                                <circle
                                    className="progress-ring-fill"
                                    cx="150" cy="150" r={raio}
                                    stroke={infoFase.cor}
                                    strokeDasharray={circunferencia}
                                    strokeDashoffset={offset}
                                />
                            </svg>
                            <div className="timer-info">
                                <span className="fase-atual" style={{ color: infoFase.cor }}>
                                    {infoFase.emoji} {infoFase.label}
                                </span>
                                <h1 id="display" className="h1-font">{formatarTempo(segundosRestantes)}</h1>
                                <span className="ciclo-contador">
                                    Ciclo {pomodorosNaSessao % CICLOS_ATE_PAUSA_LONGA + (fase === 'foco' ? 1 : 0)} de {CICLOS_ATE_PAUSA_LONGA}
                                </span>
                            </div>
                        </div>

                        {/* Botões */}
                        <div className="botao-superior">
                            {!ativo ? (
                                <button className="button1" onClick={iniciar}>▶ Iniciar</button>
                            ) : (
                                <button className="button2" onClick={pausar}>⏸ Pausar</button>
                            )}
                            <button className="button3" onClick={resetar}>↺ Resetar</button>
                            <button className="button4" onClick={pularFase}>⏭ Pular</button>
                        </div>

                        {/* Resumo do usuário */}
                        <div className="welcome-message">
                            <h1>Que bom que você está aqui, {loggedInUser.nome}! 👋</h1>
                            <div className="resumo-stats">
                                <div><strong>{ciclosCompletos}</strong> ciclos completados</div>
                                <div><strong>{Math.floor(tempoTotalSegundos / 60)}</strong> minutos de foco</div>
                            </div>
                            {temConquista && (
                                <div className="conquistas">
                                    <h3>🏅 Conquistas Desbloqueadas</h3>
                                    <ul>
                                        {conquistas.primeiroCiclo && <li>🎯 Primeiro Ciclo</li>}
                                        {conquistas.tresCiclos && <li>🔥 3 Ciclos Completos</li>}
                                        {conquistas.umaHora && <li>⏱️ 1 Hora de Foco</li>}
                                        {conquistas.duasHoras && <li>💪 2 Horas de Foco</li>}
                                        {conquistas.cincoHoras && <li>👑 5 Horas de Foco</li>}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="welcome-message hero">
                        <h1>Bem-vindo ao Focus Timer! 🎯</h1>
                        <p>Use a técnica Pomodoro para focar melhor: cicle entre períodos de foco e pausas.</p>
                        <p>Complete ciclos, ganhe conquistas e suba no ranking mundial.</p>
                        <button className="btn-login" style={{ maxWidth: 280, margin: '1.5rem auto 0' }} onClick={toggleLoginCadastro}>
                            Começar agora
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Pomodoro;
