const HeroSection = () => {
    return (
        <section className="min-h-screen flex items-center pt-20 px-6">
            <div className="max-w-6xl mx-auto w-full">
                <span className="section-number">01</span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading leading-none mt-[-2rem]">
                    Olá, eu trabalho<br />com <span className="text-primary">Dados</span>
                </h1>
                <p className="font-heading text-sm md:text-base mt-6 text-muted-foreground max-w-lg leading-relaxed">
                    Transformando dados em insights. Sempre aprendendo. Sempre construindo.
                </p>
                <p className="font-body text-base md:text-lg mt-4 max-w-xl leading-relaxed">
                    Aberto para oportunidades e colaborações em Data Analytics.
                </p>
                <div className="flex flex-wrap gap-4 mt-8">
                    <a
                        href="#projects"
                        className="brutal-border brutal-shadow bg-primary text-primary-foreground px-6 py-3 font-heading text-sm font-semibold hover:translate-x-[2px] hover:translate-y-[2px] transition-transform inline-block"
                    >
                        VER PROJETOS →
                    </a>
                    <a
                        href="curriculo_joao_victor_soares_dias.pdf"
                        download
                        className="brutal-border brutal-shadow bg-background px-6 py-3 font-heading text-sm font-semibold hover:translate-x-[2px] hover:translate-y-[2px] transition-transform inline-block"
                    >
                        DOWNLOAD CV ↓
                    </a>
                </div>
                <div className="flex flex-wrap gap-2 mt-10">
                    {["#Python", "#SQL", "#PowerBI", "#Analytics", "#Visualização", "#ETL"].map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
