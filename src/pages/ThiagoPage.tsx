import { motion } from 'framer-motion';
import { Youtube, Award, Plane, Target, BookOpen, Mail, ArrowLeft } from 'lucide-react';
import ParticlesBackground from '../components/ParticlesBackground';
import MagneticButton from '../components/MagneticButton';
import { Link } from 'react-router-dom';

export default function ThiagoPage() {
    const expertise = [
        { title: 'Hawker 400', description: 'Expertise completa em operação e manutenção' },
        { title: 'King Air 300/350', description: 'Instrutor e piloto especializado' },
        { title: 'Light Jets', description: 'Learjet 31/35, Citation CJ, Phenom 300' },
        { title: 'Aviônicos', description: 'Collins ProLine, Garmin G1000/G3000' },
    ];

    const achievements = [
        'Comandante certificado em múltiplas aeronaves executivas',
        'Criador do canal "Pilot Thiago Santin" no YouTube',
        'Participação regular em podcasts de aviação (Farol de Pouso)',
        'CEO da Bitz Softwares e NTI em Pato Branco/PR',
        'Parceria comercial com Goal Aircraft para importações',
        'Especialista em análises de DOC e viabilidade econômica',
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
                        {/* Image Carousel */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div style={{
                                position: 'relative',
                                borderRadius: 'var(--radius-xl)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-gold)',
                            }}>
                                <img
                                    src="/images/thiago/thiago-1.jpg"
                                    alt="Cmte. Thiago Santin"
                                    style={{
                                        width: '100%',
                                        height: 'auto',
                                        display: 'block',
                                    }}
                                />
                            </div>

                            {/* Additional Images Grid */}
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                gap: 'var(--spacing-sm)',
                                marginTop: 'var(--spacing-md)',
                            }}>
                                {['thiago-2.jpg', 'thiago-3.jpg', 'thiago-4.jpg', 'thiago-5.jpg'].map((img, index) => (
                                    <motion.div
                                        key={img}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                        style={{
                                            borderRadius: 'var(--radius-md)',
                                            overflow: 'hidden',
                                            aspectRatio: '1',
                                        }}
                                    >
                                        <img
                                            src={`/images/thiago/${img}`}
                                            alt={`Thiago ${index + 2}`}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                cursor: 'pointer',
                                                transition: 'transform var(--transition-base)',
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="body-sm" style={{ color: 'var(--color-primary)', fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>
                                FUNDADOR & COMANDANTE
                            </div>
                            <h1 className="heading-1" style={{ marginBottom: 'var(--spacing-md)' }}>
                                Cmte. Thiago <span className="text-gradient-gold">Santin</span>
                            </h1>

                            <p className="body-lg" style={{ color: 'var(--color-gray-100)', marginBottom: 'var(--spacing-lg)' }}>
                                O hub central do ecossistema Santin Aviation, combinando experiência prática de pilotagem
                                com visão estratégica de negócios e expertise técnica profunda.
                            </p>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', marginBottom: 'var(--spacing-xl)' }}>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">15+</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Anos de Experiência
                                    </div>
                                </div>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">10K+</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Horas de Voo
                                    </div>
                                </div>
                                <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: 'var(--radius-lg)' }}>
                                    <div className="heading-4 text-gradient-gold">50K+</div>
                                    <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.25rem' }}>
                                        Seguidores YouTube
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
                                <MagneticButton variant="primary">
                                    <Mail size={20} />
                                    Fale Comigo
                                </MagneticButton>
                                <MagneticButton variant="outline">
                                    <Youtube size={20} />
                                    Canal no YouTube
                                </MagneticButton>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Profile Section */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ marginBottom: 'var(--spacing-xl)' }}>
                                Perfil Profissional
                            </h2>

                            <div className="premium-card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                                    <Plane size={32} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            Piloto e Instrutor
                                        </h3>
                                        <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                            Comandante com experiência em aeronaves como Hawker 400 e King Air (séries 300/350).
                                            Utiliza essa vivência prática para criar conteúdo técnico e educacional,
                                            compartilhando conhecimento real de operações aeronáuticas.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="premium-card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                                    <Target size={32} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            Consultor Aeronáutico
                                        </h3>
                                        <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                            Vai além da corretagem tradicional, produzindo análises profundas de viabilidade econômica.
                                            Especializado em custos operacionais (DOC), manutenção de motores, consumo e performance
                                            para auxiliar na tomada de decisão estratégica de compra de aeronaves.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="premium-card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                                    <Youtube size={32} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            Influenciador e Educador
                                        </h3>
                                        <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                            Criador do canal "Pilot Thiago Santin" no YouTube, compartilhando operações reais,
                                            tutoriais de aviônicos (Collins ProLine, Garmin) e participando de podcasts como
                                            Farol de Pouso, consolidando autoridade no setor aeronáutico.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="premium-card">
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-md)' }}>
                                    <Award size={32} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                                    <div>
                                        <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>
                                            Empreendedor de Tecnologia
                                        </h3>
                                        <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                            CEO da Bitz Softwares e líder do NTI (Núcleo de Tecnologia da Informação) em Pato Branco/PR.
                                            Combina expertise aeronáutica com visão tecnológica, integrando inovação em todas as operações.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                            Especialidades <span className="text-gradient-gold">Técnicas</span>
                        </h2>

                        <div className="grid-4">
                            {expertise.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    className="premium-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    style={{ textAlign: 'center' }}
                                >
                                    <div className="heading-4" style={{
                                        fontSize: '1.1rem',
                                        marginBottom: 'var(--spacing-sm)',
                                        color: 'var(--color-primary)'
                                    }}>
                                        {item.title}
                                    </div>
                                    <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                                        {item.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Technical Expertise */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ marginBottom: 'var(--spacing-md)' }}>
                                Domínio Técnico <span className="text-gradient-gold">Comprovado</span>
                            </h2>

                            <p className="body-lg" style={{
                                color: 'var(--color-gray-100)',
                                marginBottom: 'var(--spacing-xl)'
                            }}>
                                Profundo conhecimento dos "bastidores" das aeronaves, não apenas da pilotagem
                            </p>

                            <div className="grid-2" style={{ gap: 'var(--spacing-lg)' }}>
                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-lg)' }}
                                    whileInView={{ opacity: [0, 1], x: [-30, 0] }}
                                    viewport={{ once: true }}
                                >
                                    <BookOpen size={28} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                    <h3 className="heading-4" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                                        Custos de Motor
                                    </h3>
                                    <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                                        Valores detalhados de OVH (Overhaul) e HSI para motores TFE 731, PW JT15D, FJ44 e PW535E
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-lg)' }}
                                    whileInView={{ opacity: [0, 1], x: [30, 0] }}
                                    viewport={{ once: true }}
                                >
                                    <Target size={28} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                    <h3 className="heading-4" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                                        Manutenção
                                    </h3>
                                    <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                                        Orçamentos anuais médios e custos de grandes inspeções (Fase D, DOC22)
                                        para Learjet, Hawker e Citation
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-lg)' }}
                                    whileInView={{ opacity: [0, 1], x: [-30, 0] }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <Plane size={28} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                    <h3 className="heading-4" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                                        Mercado
                                    </h3>
                                    <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                                        Monitoramento constante do inventário global (Controller) e valores reais de transação
                                    </p>
                                </motion.div>

                                <motion.div
                                    className="glass"
                                    style={{ padding: 'var(--spacing-lg)' }}
                                    whileInView={{ opacity: [0, 1], x: [30, 0] }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <Award size={28} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                    <h3 className="heading-4" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                                        Parcerias
                                    </h3>
                                    <p className="body-sm" style={{ color: 'var(--color-gray-200)' }}>
                                        Trabalho conjunto com Goal Aircraft em importações, incluindo aeronaves raras
                                        como o último Hawker 400 fabricado
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Achievements */}
            <section className="section">
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                                Principais Realizações
                            </h2>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                                {achievements.map((achievement, index) => (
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
                                            {achievement}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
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
                            Vamos Conversar?
                        </h2>
                        <p className="body-lg" style={{ color: 'var(--color-gray-100)', marginBottom: 'var(--spacing-xl)' }}>
                            Entre em contato para consultoria especializada ou dúvidas sobre operações aeronáuticas
                        </p>
                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <MagneticButton variant="primary">
                                <Mail size={20} />
                                Enviar Email
                            </MagneticButton>
                            <MagneticButton variant="outline">
                                <Youtube size={20} />
                                Assistir no YouTube
                            </MagneticButton>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
