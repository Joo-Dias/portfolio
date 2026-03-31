import { FaPython, FaDocker, FaGitAlt } from "react-icons/fa";
import { BsFiletypeSql, BsGraphUpArrow } from "react-icons/bs";
import { SiFoodpanda, SiNumpy } from "react-icons/si";
import { IoLogoTableau } from "react-icons/io5";

const skillRows = [
    ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "Jupyter"],
    ["Tableau", "Power BI", "Excel", "PostgreSQL"],
    ["Git", "Docker", "Terraform", "MySQL", "MongoDB"],
];

const featuredSkills = [
    { name: "Python", icon: <FaPython /> },
    { name: "SQL", icon: <BsFiletypeSql /> },
    { name: "Pandas", icon: <SiFoodpanda /> },
    { name: "Tableau", icon: <IoLogoTableau /> },
    { name: "NumPY", icon: <SiNumpy /> },
    { name: "Power BI", icon: <BsGraphUpArrow /> },
    { name: "Docker", icon: <FaDocker /> },
    { name: "Git", icon: <FaGitAlt /> },
];

const SkillsSection = () => {
    return (
        <section id="skills" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <span className="section-number">04</span>
                <h2 className="text-4xl md:text-5xl font-bold font-heading mt-[-1rem]">Skills</h2>

                {/* Marquee rows */}
                <div className="mt-12 space-y-4 overflow-hidden">
                    {skillRows.map((row, i) => (
                        <div key={i} className="overflow-hidden">
                            <div
                                className="marquee-track"
                                style={{ animationDirection: i % 2 === 0 ? "normal" : "reverse" }}
                            >
                                {[...row, ...row, ...row].map((skill, j) => (
                                    <span key={j} className="tag mx-2 whitespace-nowrap">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Featured skills grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                    {featuredSkills.map((skill) => (
                        <div key={skill.name} className="brutal-card bg-card text-center ">
                            <span className="text-3xl inline-flex items-center">{skill.icon}</span>
                            <p className="font-heading font-bold text-sm mt-2">{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;
