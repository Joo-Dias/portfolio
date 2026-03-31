import ThemeToggle from "./ThemeToggle";

const navItems = [
    { label: "SOBRE", href: "#about" },
    { label: "PROJETOS", href: "#projects" },
    { label: "SKILLS", href: "#skills" },
    { label: "CONTATO", href: "#contact" },
];

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b-2 border-foreground">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <a href="#" className="font-heading font-bold text-lg tracking-tight">
                    joao.data
                </a>
                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="font-heading text-sm tracking-wide hover:text-primary transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
