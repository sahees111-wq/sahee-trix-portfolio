import { aiTools } from "@/data/aiToolsData";
import { servicesData } from "@/data/servicesData";

function ServiceCard({ title, badge }: { title: string; badge: string }) {
  return <div className="hero-marquee-card hero-service-card"><span className="hero-marquee-icon" aria-hidden="true">✦</span><span><strong>{title}</strong><small>{badge}</small></span></div>;
}

function ToolCard({ name, category, logo }: { name: string; category: string; logo: string }) {
  return <div className="hero-marquee-card hero-tool-card"><img src={logo} alt="" aria-hidden="true" /><span><strong>{name}</strong><small>{category}</small></span></div>;
}

export function HeroMarquees() {
  const services = servicesData.map(({ title, badge }) => ({ title, badge }));
  const tools = aiTools;

  return <div className="hero-marquees" aria-label="SAHEETRIX services and creative tools">
    <div className="hero-marquee-row">
      <p>WHAT I CREATE <span>•</span></p>
      <div className="hero-marquee-viewport">
        <div className="hero-marquee-track hero-marquee-forward">
          {[...services, ...services].map((service, index) => <ServiceCard key={`${service.title}-${index}`} {...service} />)}
        </div>
      </div>
    </div>
    <div className="hero-marquee-row hero-marquee-tools-row">
      <p>TOOLS I USE <span>•</span></p>
      <div className="hero-marquee-viewport">
        <div className="hero-marquee-track hero-marquee-reverse">
          {[...tools, ...tools].map((tool, index) => <ToolCard key={`${tool.name}-${index}`} {...tool} />)}
        </div>
      </div>
    </div>
  </div>;
}
