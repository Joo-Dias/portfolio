import { SiSimpleanalytics } from "react-icons/si";
import { FaTools, FaPython } from "react-icons/fa";

const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <span className="section-number">02</span>
                <h2 className="text-4xl md:text-5xl font-bold font-heading mt-[-1rem]">Sobre</h2>

                <div className="grid md:grid-cols-2 gap-12 mt-12">
                    <div className="space-y-6">
                        <p className="text-lg leading-relaxed">
                            Sou apaixonado por dados, desde a coleta e limpeza até a modelagem e visualização.
                            Meu foco é transformar dados brutos em insights acionáveis que impulsionam decisões.
                        </p>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            Trabalho com Python, SQL, Pandas, NumPY e ferramentas visualização de dados
                            para resolver problemas reais. Sempre estudando e aprendendo algo novo!
                        </p>
                        <div className="space-y-3 mt-8">
                            <div className="flex items-center gap-3">
                                <span className="text-xl"><SiSimpleanalytics /></span>
                                <span className="font-heading text-sm">Análise e Visualização de Dados</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xl"><FaTools /></span>
                                <span className="font-heading text-sm">Programação & Banco de Dados</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-xl"><FaPython /></span>
                                <span className="font-heading text-sm">Python, NumPY, Pandas</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="brutal-card bg-card">
                            <h3 className="font-heading font-bold text-lg mb-2">Formação</h3>
                            <p className="font-heading text-sm text-primary font-semibold">Análise e Desenvolvimento de Sistemas</p>
                            <p className="text-sm text-muted-foreground mt-1">FATEC Zona Leste • 2022 – 2025</p>
                        </div>
                        <div className="brutal-card bg-card">
                            <h3 className="font-heading font-bold text-lg mb-2">Experiência</h3>
                            <p className="font-heading text-sm text-primary font-semibold">Assistente Técnico - SESCOOP/SP</p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Análise de dados, visualização com Power BI, Power Query e DAX.
                                Limpeza de dados e dashboards interativos.
                            </p>
                        </div>
                        <div className="brutal-card bg-card">
                            <h3 className="font-heading font-bold text-lg mb-2">Certificações</h3>
                            <ul className="space-y-1 text-sm text-muted-foreground">
                                <li>· ProProfissão 4.0 - Proa</li>
                                <li>· VemData - Growdev</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
