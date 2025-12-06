import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Palette, Settings, Save } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import ParticlesBackground from '../components/ParticlesBackground';

export default function AdminPanel() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [primaryColor, setPrimaryColor] = useState('#C9A961');
    const [secondaryColor, setSecondaryColor] = useState('#0A0A0A');

    const handleLogin = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault();
        // Simple password check (would be replaced with proper auth)
        if (password === 'santin2024') {
            setIsAuthenticated(true);
        } else {
            alert('Senha incorreta');
        }
    };

    const handleSaveTheme = () => {
        // Update CSS custom properties
        document.documentElement.style.setProperty('--color-primary', primaryColor);
        document.documentElement.style.setProperty('--color-secondary', secondaryColor);

        // Save to localStorage
        localStorage.setItem('theme', JSON.stringify({ primaryColor, secondaryColor }));

        alert('Tema salvo com sucesso!');
    };

    if (!isAuthenticated) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
            }}>
                <ParticlesBackground />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass"
                    style={{
                        padding: 'var(--spacing-2xl)',
                        borderRadius: 'var(--radius-xl)',
                        maxWidth: '400px',
                        width: '100%',
                        margin: '0 var(--spacing-md)',
                    }}
                >
                    <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
                        <Lock size={48} color="var(--color-primary)" style={{ margin: '0 auto var(--spacing-md)' }} />
                        <h1 className="heading-2">Painel Admin</h1>
                        <p className="body-base" style={{ color: 'var(--color-gray-200)', marginTop: 'var(--spacing-sm)' }}>
                            Entre com suas credenciais
                        </p>
                    </div>

                    <form>
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label className="body-sm" style={{ display: 'block', marginBottom: 'var(--spacing-xs)', color: 'var(--color-gray-200)' }}>
                                Senha
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Digite a senha"
                                style={{
                                    width: '100%',
                                    padding: 'var(--spacing-md)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--glass-border)',
                                    background: 'var(--glass-bg)',
                                    color: 'var(--color-white)',
                                    fontSize: '1rem',
                                }}
                            />
                        </div>

                        <MagneticButton variant="primary" onClick={handleLogin}>
                            <Lock size={20} />
                            Entrar
                        </MagneticButton>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ position: 'relative', minHeight: '100vh', paddingTop: '6rem' }}>
            <ParticlesBackground />

            <div className="container" style={{ paddingTop: 'var(--spacing-2xl)', paddingBottom: 'var(--spacing-2xl)' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="heading-2" style={{ marginBottom: 'var(--spacing-md)' }}>
                        Painel <span className="text-gradient-gold">Administrativo</span>
                    </h1>
                    <p className="body-lg" style={{ color: 'var(--color-gray-200)', marginBottom: 'var(--spacing-2xl)' }}>
                        Configure o tema e as cores do site
                    </p>

                    {/* Theme Editor */}
                    <div className="premium-card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                            <Palette size={32} color="var(--color-primary)" />
                            <h2 className="heading-3">Editor de Tema</h2>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)' }}>
                            <div>
                                <label className="body-base" style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>
                                    Cor Primária (Dourado)
                                </label>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                                    <input
                                        type="color"
                                        value={primaryColor}
                                        onChange={(e) => setPrimaryColor(e.target.value)}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            border: 'none',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                        }}
                                    />
                                    <input
                                        type="text"
                                        value={primaryColor}
                                        onChange={(e) => setPrimaryColor(e.target.value)}
                                        style={{
                                            flex: 1,
                                            padding: 'var(--spacing-md)',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--glass-border)',
                                            background: 'var(--glass-bg)',
                                            color: 'var(--color-white)',
                                            fontFamily: 'monospace',
                                        }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="body-base" style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 600 }}>
                                    Cor Secundária (Fundo Escuro)
                                </label>
                                <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                                    <input
                                        type="color"
                                        value={secondaryColor}
                                        onChange={(e) => setSecondaryColor(e.target.value)}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            border: 'none',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                        }}
                                    />
                                    <input
                                        type="text"
                                        value={secondaryColor}
                                        onChange={(e) => setSecondaryColor(e.target.value)}
                                        style={{
                                            flex: 1,
                                            padding: 'var(--spacing-md)',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--glass-border)',
                                            background: 'var(--glass-bg)',
                                            color: 'var(--color-white)',
                                            fontFamily: 'monospace',
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: 'var(--spacing-xl)' }}>
                            <MagneticButton variant="primary" onClick={handleSaveTheme}>
                                <Save size={20} />
                                Salvar Configurações
                            </MagneticButton>
                        </div>
                    </div>

                    {/* Preview */}
                    <div className="premium-card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                            <Settings size={32} color="var(--color-primary)" />
                            <h2 className="heading-3">Preview do Tema</h2>
                        </div>

                        <div style={{
                            padding: 'var(--spacing-xl)',
                            background: secondaryColor,
                            borderRadius: 'var(--radius-lg)',
                            border: `2px solid ${primaryColor}20`,
                        }}>
                            <h3 className="heading-4" style={{ color: primaryColor, marginBottom: 'var(--spacing-md)' }}>
                                Título de Exemplo
                            </h3>
                            <p className="body-base" style={{ color: 'var(--color-white)', marginBottom: 'var(--spacing-lg)' }}>
                                Este é um preview de como o tema ficará no site.
                                As cores que você selecionar acima serão aplicadas em todo o site.
                            </p>
                            <button
                                className="btn btn-primary"
                                style={{
                                    background: primaryColor,
                                    border: 'none',
                                }}
                            >
                                Botão de Exemplo
                            </button>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="glass" style={{
                        padding: 'var(--spacing-lg)',
                        marginTop: 'var(--spacing-xl)',
                        borderLeft: `4px solid var(--color-primary)`,
                    }}>
                        <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                            💡 <strong>Dica:</strong> As configurações são salvas localmente no seu navegador.
                            Para aplicar em produção, você precisará atualizar o arquivo CSS com as cores escolhidas.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
