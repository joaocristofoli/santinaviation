import { motion } from 'framer-motion';
import { Users, Target, Award, TrendingUp, Mail, ArrowLeft } from 'lucide-react';
import ParticlesBackground from '../components/ParticlesBackground';
import MagneticButton from '../components/MagneticButton';
import { Link } from 'react-router-dom';

export default function AndressaPage() {
    const roles = [
        {
            icon: Users,
            title: 'Gestão Estratégica',
            description: 'Liderança na estruturação e expansão do ecossistema Santin, integrando consultoria, distribuição e seguros.'
        },
        {
            icon: Target,
            title: 'Operações',
            description: 'Gerenciamento eficiente das operações diárias, garantindo excelência no atendimento e entrega de resultados.'
        },
        {
            icon: TrendingUp,
            title: 'Desenvolvimento de Negócios',
            description: 'Identificação de oportunidades de crescimento e estabelecimento de parcerias estratégicas no setor aeronáutico.'
        },
        {
            icon: Award,
            title: 'Governança Corporativa',
            description: 'Implementação de processos e controles que garantem a sustentabilidade e crescimento do grupo.'
        },
    ];

    const values = [
        'Comprometimento com a excelência operacional',
        'Visão estratégica de longo prazo',
        'Foco no desenvolvimento sustentável do negócio',
        'Dedicação ao crescimento da equipe',
        'Compromisso com a inovação e melhoria contínua',
    ];

    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
            <ParticlesBackground />

            {/* Back Button */}
            <div style={{ position: 'fixed', top: '6rem', left: '2rem', zIndex: 100 }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <motion.div
                        className="glass"
                        style={{
                            padding: '0.75rem 1.5rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            borderRadius: 'var(--radius-full)',
                            cursor: 'pointer',
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <ArrowLeft size={20} color="var(--color-primary)" />
                        <span style={{ color: 'var(--color-white)', fontWeight: 500 }}>Voltar</span>
                    </motion.div>
                </Link>
            </div>

            {/* Hero Section */}
            <section className="section" style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                paddingTop: '6rem',
            }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: 'var(--spacing-2xl)',
                        alignItems: 'center',
                    }}>
                        {/* Avatar */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <div style={{
                                position: 'relative',
                                width: '400px',
                                height: '400px',
                                borderRadius: '50%',
                                background: 'var(--gradient-gold)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12rem',
                                fontWeight: 'bold',
                                color: 'var(--color-secondary)',
                                boxShadow: 'var(--shadow-gold-glow)',
                                fontFamily: 'Outfit, sans-serif',
                            }}>
                                A
                            </div>
                        </motion.div>

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="body-sm" style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                                SÓCIA & GESTORA
                            </div>
                            <h1 className="heading-1" style={{ marginBottom: 'var(--spacing-md)' }}>
                                Andressa <span className="text-gradient-gold">Santin</span>
                            </h1>

                            <p className="body-lg" style={{ color: 'var(--color-gray-100)', marginBottom: 'var(--spacing-lg)' }}>
                                Liderança estratégica e operacional do ecossistema Santin Aviation.
                                Responsável pela gestão que transforma visão em realidade e sustenta
                                o crescimento do grupo no mercado aeronáutico.
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', marginBottom: 'var(--spacing-xl)' }}>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">3+</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Empresas Gerenciadas
                                    </div>
                                </div>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">100%</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Dedicação
                                    </div>
                                </div>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">24/7</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Compromisso
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
                                <MagneticButton variant="primary">
                                    <Mail size={20} />
                                    Entre em Contato
                                </MagneticButton>
                                <MagneticButton variant="outline">
                                    <Users size={20} />
                                    Saiba Mais
                                </MagneticButton>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Role Section */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ marginBottom: 'var(--spacing-md)' }}>
                                Gestão que <span className="text-gradient-gold">Transforma</span>
                            </h2>

                            <p className="body-lg" style={{
                                color: 'var(--color-gray-100)',
                                marginBottom: 'var(--spacing-2xl)'
                            }}>
                                Na Santin Aviation, a excelência operacional é fundamental.
                                Andressa lidera com uma combinação única de visão estratégica e
                                execução impecável, garantindo que cada aspecto do negócio opere
                                com máxima eficiência.
                            </p>

                            <div className="grid-2">
                                {roles.map((role, index) => (
                                    <motion.div
                                        key={role.title}
                                        className="premium-card"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <role.icon size={32} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                        <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            {role.title}
                                        </h3>
                                        <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                            {role.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Ecosystem Section */}
            <section className="section">
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
                                O Ecossistema Integrado
                            </h2>

                            <p className="body-lg" style={{
                                textAlign: 'center',
                                color: 'var(--color-gray-100)',
                                marginBottom: 'var(--spacing-2xl)',
                                maxWidth: '700px',
                                margin: '0 auto var(--spacing-2xl)'
                            }}>
                                Sob a gestão de Andressa, o grupo Santin opera como um ecossistema
                                integrado que atende o ciclo completo de vida de operações aeronáuticas
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                    whileInView={{ opacity: [0, 1], x: [-30, 0] }}
                                    viewport={{ once: true }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                                        <img src="/logos/santin-aviation-logo.png" alt="Santin Aviation" style={{ height: '50px', objectFit: 'contain' }} />
                                        <h3 className="heading-4">Santin Aviation</h3>
                                    </div>
                                    <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                        Consultoria aeronáutica especializada, análises de viabilidade e gestão de compra/venda de aeronaves executivas
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                    whileInView={{ opacity: [0, 1], x: [30, 0] }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                                        <img src="/logos/santin-aeroparts.jpg" alt="Santin Aeroparts" style={{ height: '50px', objectFit: 'contain' }} />
                                        <h3 className="heading-4">Santin Aeroparts</h3>
                                    </div>
                                    <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                        Braço logístico de distribuição de lubrificantes e peças aeronáuticas, suprindo operadores com produtos de qualidade
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                    whileInView={{ opacity: [0, 1], x: [-30, 0] }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                                        <img src="/logos/aerovida-gold.png" alt="Aerovida" style={{ height: '50px', objectFit: 'contain' }} />
                                        <h3 className="heading-4">Aerovida Seguros</h3>
                                    </div>
                                    <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                        Proteção completa com seguros especializados para aeronaves e tripulantes, fechando o ciclo de segurança
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                                Valores e Princípios
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                                {values.map((value, index) => (
                                    <motion.div
                                        key={index}
                                        className="premium-card"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-md)',
                                            padding: 'var(--spacing-lg)',
                                        }}
                                    >
                                        <div style={{
                                            width: '8px',
                                            height: '8px',
                                            borderRadius: '50%',
                                            background: 'var(--gradient-gold)',
                                            flexShrink: 0,
                                        }} />
                                        <p className="body-base" style={{ color: 'var(--color-gray-100)' }}>
                                            {value}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            textAlign: 'center',
                            maxWidth: '700px',
                            margin: '0 auto',
                        }}
                    >
                        <h2 className="heading-2" style={{ marginBottom: 'var(--spacing-md)' }}>
                            Vamos Crescer Juntos?
                        </h2>
                        <p className="body-lg" style={{ color: 'var(--color-gray-100)', marginBottom: 'var(--spacing-xl)' }}>
                            Entre em contato para conhecer mais sobre o ecossistema Santin e
                            as oportunidades de parceria
                        </p>
                        <MagneticButton variant="primary">
                            <Mail size={20} />
                            Entrar em Contato
                        </MagneticButton>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
