import { aiTools } from "@/data/aiToolsData";
import { Layers, Shirt, Printer, Globe, Share2, PenTool } from "lucide-react";

const capabilities = [{name:"Brand identity",category:"Strategy • visual systems",Icon:PenTool},{name:"Graphic design",category:"Campaigns • communication",Icon:Layers},{name:"Sportswear design",category:"Jerseys • apparel artwork",Icon:Shirt},{name:"Print production",category:"Prepress • colour workflow",Icon:Printer},{name:"Web experiences",category:"Responsive • interactive",Icon:Globe},{name:"Social content",category:"Content • campaign assets",Icon:Share2}];

function ToolCard({ name, category, logo }: { name: string; category: string; logo: string }) {
  return <div className="hero-marquee-card hero-tool-card"><img src={logo} alt="" aria-hidden="true" /><span><strong>{name}</strong><small>{category}</small></span></div>;
}

export function HeroMarquees() {
  const services = capabilities;
  const tools = aiTools;

  return <div className="hero-marquees" aria-label="SAHEETRIX services and creative tools">
    <div className="hero-marquee-row">
      <p>WHAT I CREATE <span>•</span></p>
      <div className="hero-marquee-viewport">
        <div className="hero-marquee-track hero-marquee-forward">
          {[...services, ...services].map(({name,category,Icon}, index) => <div key={`${name}-${index}`} className="client-marquee-card flex shrink-0 items-center gap-3 px-7 py-4 rounded-2xl glass-panel border border-white/5" aria-hidden={index >= services.length ? true : undefined}><span className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center"><Icon className="w-5 h-5 text-red-400" aria-hidden="true"/></span><div><span className="font-display font-bold text-sm sm:text-base text-white tracking-wide">{name}</span><span className="block font-mono text-[10px] text-zinc-400">{category}</span></div></div>)}
        </div>
      </div>
    </div>
    <div className="hero-marquee-row hero-marquee-tools-row">
      <p>TOOLS I USE <span>•</span></p>
      <div className="hero-marquee-viewport">
        <div className="hero-marquee-track hero-marquee-reverse">
          {[...tools, ...tools].map((tool, index) => <div key={`${tool.name}-${index}`} className="ai-model-card" aria-hidden={index >= tools.length ? true : undefined}><span className="ai-model-logo-tile"><img src={tool.logo} alt="" width={38} height={38}/></span><span className="min-w-0"><span className="ai-model-name">{tool.name}</span><span className="ai-model-category">{tool.category}</span></span></div>)}
        </div>
      </div>
    </div>
  </div>;
}
