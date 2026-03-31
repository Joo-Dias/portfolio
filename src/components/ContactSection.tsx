import { Github, Linkedin, Mail } from "lucide-react";

const ContactSection = () => {
    return (
        <section id="contact" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <span className="section-number">05</span>
                <h2 className="text-4xl md:text-5xl font-bold font-heading mt-[-1rem]">
                    Vamos trabalhar juntos?
                </h2>
                <p className="text-muted-foreground mt-4 text-lg max-w-lg">
                    Entre em contato comigo!
                </p>

                <div className="flex flex-wrap gap-4 mt-10">
                    <a
                        href="mailto:joaovictorsoaresdias11@gmail.com?subject=Contato&body=Olá, vi seu portfólio..."
                        className="brutal-card bg-card flex items-center gap-3 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        <Mail size={20} />
                        <div>
                            <p className="font-heading text-xs text-muted-foreground">Diz olá!</p>
                            <p className="font-heading font-bold text-sm">Email</p>
                        </div>
                    </a>
                    <a
                        href="https://github.com/Joo-Dias"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-card bg-card flex items-center gap-3 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        <Github size={20} />
                        <div>
                            <p className="font-heading text-xs text-muted-foreground">Veja meu código!</p>
                            <p className="font-heading font-bold text-sm">GitHub</p>
                        </div>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/joao--dias/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-card bg-card flex items-center gap-3 hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                        <Linkedin size={20} />
                        <div>
                            <p className="font-heading text-xs text-muted-foreground">Vamos conectar!</p>
                            <p className="font-heading font-bold text-sm">LinkedIn</p>
                        </div>
                    </a>
                </div>

                <p className="text-xs text-muted-foreground mt-16 font-heading">
                    Obrigado por visistar! ❤️
                </p>
            </div>
        </section>
    );
};

export default ContactSection;
