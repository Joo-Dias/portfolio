import { FaGithub } from "react-icons/fa";

const projects = [
    {
        number: "01",
        featured: true,
        title: "Dashboard com os principais KPIs da Operação - Transporte Ágil",
        tags: ["Power BI", "DAX", "Power Query"],
        description:
            "Dashboard interativo dividido em 4 partes: Visão geral, Carteira do cliente, Financeiro e Motoristas. Tendo o principal foco mostrar todos os dados da operação e perfurar o cliente.",
        problem:
            "A Empresa Transporte Ágil precisava saber os principais dados da operação para ter uma tomada de decisão estratégica.",
        solution:
            "Transformei os dados de maneira eficaz e realizei a modelagem em Snowflake, além do dashboard interativo com todas as informações necessárias. ",
        badge: "Data Analytics",
    },
    {
        number: "02",
        featured: false,
        title: "Modelo Preditivo — Churn de Clientes",
        tags: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
        description:
            "Modelo de Machine Learning para prever churn de clientes com ~92% de acurácia. Feature engineering, cross-validation e deploy via API.",
        problem: "Empresas gastam 5x mais para adquirir novos clientes do que reter os existentes.",
        solution:
            "Random Forest + XGBoost com análise SHAP para explicabilidade. Pipeline automatizado de treino e deploy.",
        badge: "ML · ~92% Accuracy",
    },
    {
        number: "03",
        featured: false,
        title: "Dashboard de Saúde Alimentar — Visualização",
        tags: ["Python", "SQL", "Tableau", "Pandas"],
        description:
            "Análise de dados de pesquisa alimentar universitária. 4 dashboards interativos expondo tendências de saúde, nutrição e estilo de vida.",
        problem: "Estudantes não têm visibilidade sobre seus hábitos alimentares.",
        solution:
            "4 dashboards Tableau a partir de 300+ registros — Estilo de Vida, Hábitos Alimentares, Saúde & Nutrição.",
        badge: "Data Viz",
    },
];

const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <span className="section-number">03</span>
                <h2 className="text-4xl md:text-5xl font-bold font-heading mt-[-1rem]">Projetos</h2>
                <p className="text-muted-foreground mt-4 font-heading text-sm">
                    Projetos que desenvolvi.
                </p>

                <div className="mt-12 space-y-8">
                    {projects.map((project) => (
                        <div
                            key={project.number}
                            className={`brutal-card bg-card ${project.featured ? "border-primary border-[3px]" : ""}`}
                        >
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className="tag-accent">{project.badge}</span>
                                {project.featured && (
                                    <span className="tag bg-primary text-primary-foreground">Destaque</span>
                                )}
                            </div>
                            <h3 className="font-heading font-bold text-xl md:text-2xl">{project.title}</h3>
                            <div className="flex flex-wrap gap-2 mt-3">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="tag text-xs">{tag}</span>
                                ))}
                            </div>
                            <p className="mt-4 leading-relaxed">{project.description}</p>
                            <div className="grid md:grid-cols-2 gap-4 mt-6">
                                <div>
                                    <p className="font-heading text-xs font-bold text-muted-foreground uppercase tracking-wider">Problema</p>
                                    <p className="text-sm mt-1 text-muted-foreground">{project.problem}</p>
                                </div>
                                <div>
                                    <p className="font-heading text-xs font-bold text-muted-foreground uppercase tracking-wider">Solução</p>
                                    <p className="text-sm mt-1 text-muted-foreground">{project.solution}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="brutal-card bg-card mt-8 text-center">
                    <h3 className="font-heading font-bold text-xl">Se interessou?</h3>
                    <p className="text-muted-foreground mt-2 text-sm">
                        Dá uma olhada em mais projetos no GitHub!
                    </p>
                    <a
                        href="https://github.com/Joo-Dias"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 brutal-border brutal-shadow bg-primary text-primary-foreground px-6 py-3 font-heading text-2px font-semibold hover:translate-x-[2px] hover:translate-y-[2px] transition-transform"
                    >
                        <FaGithub /> GitHub ↗
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
