import { motion } from 'framer-motion';
import { Plane, Award, Target, Users, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import ParticlesBackground from '../components/ParticlesBackground';
import MorphingBlob from '../components/MorphingBlob';
import MagneticButton from '../components/MagneticButton';
import { Link } from 'react-router-dom';

export default function Home() {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        animate: {
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const aircraft = [
        { name: 'Hawker 400', type: 'Light Jet', capacity: '7-8 pax', range: '1,300 nm' },
        { name: 'Learjet 31/35', type: 'Light Jet', capacity: '6-8 pax', range: '1,500 nm' },
        { name: 'Citation CJ', type: 'Light Jet', capacity: '5-7 pax', range: '1,200 nm' },
        { name: 'Phenom 300', type: 'Light Jet', capacity: '6-9 pax', range: '1,900 nm' },
    ];

    const services = [
        {
            icon: Target,
            title: 'Consultoria de Compra & Venda',
            description: 'Análises técnicas detalhadas de custos operacionais, manutenção e performance para tomada de decisão inteligente.'
        },
        {
            icon: Award,
            title: 'Assessoria Técnica Especializada',
            description: 'Expertise em Light Jets com foco em Hawker 400, Learjet, Citation e Phenom, baseado em experiência real de pilotagem.'
        },
        {
            icon: Users,
            title: 'Gestão de Operações',
            description: 'Acompanhamento completo da operação aeronáutica, incluindo gerenciamento de tripulação e suporte logístico.'
        },
        {
            icon: Plane,
            title: 'Importação & Parcerias',
            description: 'Parceria com Goal Aircraft para importação de aeronaves, incluindo modelos raros como o último Hawker 400 fabricado.'
        },
    ];

    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
            <ParticlesBackground />

            {/* Hero Section */}
            <section className="section" style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                paddingTop: '6rem',
            }}>
                <MorphingBlob />
                <div className="container">
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        style={{
                            textAlign: 'center',
                            maxWidth: '900px',
                            margin: '0 auto',
                            position: 'relative',
                            zIndex: 1,
                        }}
                    >
                        <motion.div {...fadeInUp}>
                            <h1 className="heading-1">
                                Consultoria Aeronáutica de{' '}
                                <span className="text-gradient-gold">Excelência</span>
                            </h1>
                        </motion.div>

                        <motion.p
                            {...fadeInUp}
                            className="body-lg"
                            style={{
                                marginTop: 'var(--spacing-lg)',
                                color: 'var(--color-gray-100)',
                                maxWidth: '700px',
                                margin: 'var(--spacing-lg) auto 0'
                            }}
                        >
                            Especialistas em compra, venda e gestão de Light Jets.
                            Análises técnicas profundas que vão além da corretagem tradicional.
                        </motion.p>

                        <motion.div
                            {...fadeInUp}
                            style={{
                                marginTop: 'var(--spacing-xl)',
                                display: 'flex',
                                gap: 'var(--spacing-md)',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                            }}
                        >
                            <MagneticButton variant="primary">
                                <Mail size={20} />
                                Fale com Especialista
                            </MagneticButton>
                            <MagneticButton variant="outline">
                                <Plane size={20} />
                                Ver Aeronaves
                            </MagneticButton>
                        </motion.div>

                        <motion.div
                            {...fadeInUp}
                            style={{
                                marginTop: 'var(--spacing-2xl)',
                                display: 'flex',
                                gap: 'var(--spacing-xl)',
                                justifyContent: 'center',
                                flexWrap: 'wrap',
                            }}
                        >
                            <div>
                                <div className="heading-3 text-gradient-gold">15+</div>
                                <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.5rem' }}>
                                    Anos de Experiência
                                </div>
                            </div>
                            <div>
                                <div className="heading-3 text-gradient-gold">100+</div>
                                <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.5rem' }}>
                                    Transações Realizadas
                                </div>
                            </div>
                            <div>
                                <div className="heading-3 text-gradient-gold">24/7</div>
                                <div className="body-sm" style={{ color: 'var(--color-gray-200)', marginTop: '0.5rem' }}>
                                    Suporte Técnico
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="heading-2" style={{ textAlign: 'center' }}>
                            Além da Corretagem Tradicional
                        </h2>
                        <p className="body-lg" style={{
                            textAlign: 'center',
                            marginTop: 'var(--spacing-md)',
                            color: 'var(--color-gray-100)',
                            maxWidth: '800px',
                            margin: 'var(--spacing-md) auto 0'
                        }}>
                            A Santin Aviation combina experiência prática de pilotagem com análises econômicas profundas,
                            oferecendo consultoria de inteligência aeronáutica para tomada de decisões estratégicas.
                        </p>

                        <div className="grid-3" style={{ marginTop: 'var(--spacing-2xl)' }}>
                            <motion.div
                                className="premium-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                            >
                                <Award size={40} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Expertise Técnica</h3>
                                <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                    Comandante com experiência real em Hawker 400, King Air e outras aeronaves executivas.
                                </p>
                            </motion.div>

                            <motion.div
                                className="premium-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <Target size={40} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Análises Profundas</h3>
                                <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                    Relatórios detalhados de DOC, custos de manutenção, performance e viabilidade econômica.
                                </p>
                            </motion.div>

                            <motion.div
                                className="premium-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <Users size={40} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Ecossistema Completo</h3>
                                <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                    Grupo integrado: consultoria (Santin Aviation), peças (Santin Aeroparts) e seguros (Aerovida).
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Aircraft Showcase */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="heading-2" style={{ textAlign: 'center' }}>
                            Nossa <span className="text-gradient-gold">Especialidade</span>
                        </h2>
                        <p className="body-lg" style={{
                            textAlign: 'center',
                            marginTop: 'var(--spacing-md)',
                            color: 'var(--color-gray-100)',
                            maxWidth: '700px',
                            margin: 'var(--spacing-md) auto var(--spacing-2xl)'
                        }}>
                            Light Jets de alto desempenho com análise comparativa de custos operacionais
                        </p>

                        <div className="grid-4">
                            {aircraft.map((plane, index) => (
                                <motion.div
                                    key={plane.name}
                                    className="premium-card"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    style={{ textAlign: 'center' }}
                                >
                                    <Plane size={48} color="var(--color-primary)" style={{ margin: '0 auto var(--spacing-md)' }} />
                                    <h3 className="heading-4" style={{ fontSize: '1.25rem' }}>{plane.name}</h3>
                                    <div className="body-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem' }}>
                                        {plane.type}
                                    </div>
                                    <div style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-200)' }}>
                                        <div className="body-sm">Capacidade: {plane.capacity}</div>
                                        <div className="body-sm">Alcance: {plane.range}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                        Nossos Serviços
                    </h2>

                    <div className="grid-2">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                className="premium-card"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                            >
                                <service.icon size={36} color="var(--color-primary)" style={{ marginBottom: 'var(--spacing-md)' }} />
                                <h3 className="heading-4">{service.title}</h3>
                                <p className="body-base" style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-gray-200)' }}>
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="section">
                <div className="container">
                    <h2 className="heading-2" style={{ textAlign: 'center' }}>
                        Ecossistema <span className="text-gradient-gold">Santin</span>
                    </h2>
                    <p className="body-lg" style={{
                        textAlign: 'center',
                        marginTop: 'var(--spacing-md)',
                        color: 'var(--color-gray-100)',
                        maxWidth: '800px',
                        margin: 'var(--spacing-md) auto var(--spacing-2xl)'
                    }}>
                        Um ciclo completo de serviços para operações aeronáuticas
                    </p>

                    <div className="grid-3">
                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ textAlign: 'center' }}
                        >
                            <img src="/logos/santin-aviation-logo.png" alt="Santin Aviation" style={{
                                height: '80px',
                                objectFit: 'contain',
                                marginBottom: 'var(--spacing-md)',
                                filter: 'brightness(1.2)'
                            }} />
                            <h3 className="heading-4">Santin Aviation</h3>
                            <p className="body-sm" style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-gray-200)' }}>
                                Consultoria aeronáutica, compra, venda e gestão de aeronaves executivas
                            </p>
                        </motion.div>

                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            style={{ textAlign: 'center' }}
                        >
                            <img src="/logos/santin-aeroparts.jpg" alt="Santin Aeroparts" style={{
                                height: '80px',
                                objectFit: 'contain',
                                marginBottom: 'var(--spacing-md)'
                            }} />
                            <h3 className="heading-4">Santin Aeroparts</h3>
                            <p className="body-sm" style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-gray-200)' }}>
                                Distribuidora de lubrificantes e peças aeronáuticas
                            </p>
                        </motion.div>

                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            style={{ textAlign: 'center' }}
                        >
                            <img src="/logos/aerovida-gold.png" alt="Aerovida" style={{
                                height: '80px',
                                objectFit: 'contain',
                                marginBottom: 'var(--spacing-md)'
                            }} />
                            <h3 className="heading-4">Aerovida Seguros</h3>
                            <p className="body-sm" style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-gray-200)' }}>
                                Corretora especializada em seguros para tripulantes e aeronaves
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Strategic Partners */}
            <section className="section">
                <div className="container">
                    <h2 className="heading-2" style={{ textAlign: 'center' }}>
                        Parceiros <span className="text-gradient-gold">Estratégicos</span>
                    </h2>
                    <p className="body-lg" style={{
                        textAlign: 'center',
                        marginTop: 'var(--spacing-md)',
                        color: 'var(--color-gray-100)',
                        maxWidth: '800px',
                        margin: 'var(--spacing-md) auto var(--spacing-2xl)'
                    }}>
                        Parcerias de excelência que ampliam nossa capacidade de atendimento
                    </p>

                    <div className="grid-2">
                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Goal Aircraft</h3>
                            <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                Parceria estratégica para importação de aeronaves executivas dos EUA.
                                Juntos, trabalhamos em aquisições exclusivas, incluindo modelos raros
                                como o último Hawker 400 fabricado.
                            </p>
                        </motion.div>

                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Aeroshow</h3>
                            <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                Líder em eventos e feiras aeronáuticas no Brasil. Através desta parceria,
                                conectamos nossos clientes às principais novidades e oportunidades do
                                mercado de aviação executiva.
                            </p>
                        </motion.div>

                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>Savixx Comércio Int.</h3>
                            <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                Especialista em comércio internacional aeronáutico. Facilita processos
                                de importação e exportação, garantindo agilidade e conformidade em
                                operações globais.
                            </p>
                        </motion.div>

                        <motion.div
                            className="premium-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <h3 className="heading-4" style={{ marginBottom: 'var(--spacing-sm)' }}>CAE</h3>
                            <p className="body-base" style={{ color: 'var(--color-gray-200)' }}>
                                Referência mundial em simuladores de voo e treinamento aeronáutico.
                                Nossa parceria garante acesso a soluções de ponta para capacitação
                                de pilotos e tripulações.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section" style={{ background: 'var(--color-secondary-light)' }}>
                <div className="container">
                    <h2 className="heading-2" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
                        Conheça Nossa Equipe
                    </h2>

                    <div className="grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <Link to="/thiago" style={{ textDecoration: 'none' }}>
                                <div className="premium-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                                    <img
                                        src="/images/thiago/thiago-4.jpg"
                                        alt="Cmte. Thiago Santin"
                                        style={{
                                            width: '150px',
                                            height: '150px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                            margin: '0 auto var(--spacing-md)',
                                            border: '3px solid var(--color-primary)'
                                        }}
                                    />
                                    <h3 className="heading-4">Cmte. Thiago Santin</h3>
                                    <div className="body-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem' }}>
                                        Fundador & Piloto
                                    </div>
                                    <p className="body-sm" style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-200)' }}>
                                        Comandante com expertise em Light Jets, influenciador no YouTube e consultor aeronáutico
                                    </p>
                                    <div style={{ marginTop: 'var(--spacing-md)' }}>
                                        <span style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                            Saiba mais <ArrowRight size={16} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <Link to="/andressa" style={{ textDecoration: 'none' }}>
                                <div className="premium-card" style={{ textAlign: 'center', cursor: 'pointer' }}>
                                    <div style={{
                                        width: '150px',
                                        height: '150px',
                                        borderRadius: '50%',
                                        background: 'var(--gradient-gold)',
                                        margin: '0 auto var(--spacing-md)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '3rem',
                                        fontWeight: 'bold',
                                        color: 'var(--color-secondary)'
                                    }}>
                                        A
                                    </div>
                                    <h3 className="heading-4">Andressa Santin</h3>
                                    <div className="body-sm" style={{ color: 'var(--color-primary)', marginTop: '0.5rem' }}>
                                        Sócia & Gestora
                                    </div>
                                    <p className="body-sm" style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-200)' }}>
                                        Gestão estratégica e operacional do ecossistema Santin Aviation
                                    </p>
                                    <div style={{ marginTop: 'var(--spacing-md)' }}>
                                        <span style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                            Saiba mais <ArrowRight size={16} />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contato" className="section">
                <div className="container">
                    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 className="heading-2">Entre em Contato</h2>
                        <p className="body-lg" style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-100)' }}>
                            Fale com nossos especialistas e descubra como podemos ajudar na sua operação aeronáutica
                        </p>

                        <div style={{ marginTop: 'var(--spacing-2xl)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                            <div className="glass" style={{ padding: 'var(--spacing-lg)', textAlign: 'left' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                    <Mail size={24} color="var(--color-primary)" />
                                    <div>
                                        <div className="body-sm" style={{ color: 'var(--color-gray-200)' }}>Email</div>
                                        <div className="body-base">contato@santinaviation.com.br</div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass" style={{ padding: 'var(--spacing-lg)', textAlign: 'left' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                    <Phone size={24} color="var(--color-primary)" />
                                    <div>
                                        <div className="body-sm" style={{ color: 'var(--color-gray-200)' }}>Telefone</div>
                                        <div className="body-base">+55 (45) 9999-9999</div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass" style={{ padding: 'var(--spacing-lg)', textAlign: 'left' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                                    <MapPin size={24} color="var(--color-primary)" />
                                    <div>
                                        <div className="body-sm" style={{ color: 'var(--color-gray-200)' }}>Localização</div>
                                        <div className="body-base">Toledo, Paraná - Brasil</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: 'var(--spacing-xl)' }}>
                            <MagneticButton variant="primary">
                                <Mail size={20} />
                                Enviar Mensagem
                            </MagneticButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                background: 'var(--color-secondary-light)',
                borderTop: '1px solid var(--color-secondary-lighter)',
                padding: 'var(--spacing-xl) 0 var(--spacing-lg)'
            }}>
                <div className="container">
                    <div style={{ textAlign: 'center' }}>
                        <img src="/logos/santin-aviation-logo.png" alt="Santin Aviation" style={{ height: '50px', objectFit: 'contain', opacity: 0.7 }} />
                        <p className="body-sm" style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-300)' }}>
                            CNPJ: 35.125.909/0001-50 | Santin Consultoria Aeronáutica e Pilotagem Ltda
                        </p>
                        <p className="body-sm" style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-gray-300)' }}>
                            © 2024 Santin Aviation. Todos os direitos reservados.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
