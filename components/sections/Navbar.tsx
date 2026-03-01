import { Github, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass">
      <div className="text-xl font-bold tracking-tighter">
        <span className="text-primary">&lt;</span>
        Wajhee
        <span className="text-primary"> /&gt;</span>
      </div>
      <div className="flex items-center gap-4">
        <a href="https://github.com/wajheefullstackdev" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Github className="w-5 h-5" />
        </a>
        <a href="https://www.upwork.com/freelancers/wajheefullstackdev" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M17.84,8.51c-1.89,0-3.32,1.38-3.79,3.31l-1.55-6.5h-2.38v8.68c0,1.3-1.05,2.35-2.35,2.35s-2.35-1.05-2.35-2.35V5.32H3.04v8.68 c0,2.62,2.13,4.75,4.75,4.75s4.75-2.13,4.75-4.75v-1.12l0.87,3.67l-2.06,7.45h2.51l1.34-4.83c1.07,0.57,2.32,0.85,3.66,0.85 c3.45,0,5.86-2.58,5.86-6.19C24.72,10.65,21.68,8.51,17.84,8.51z M18.17,17.06c-1.92,0-3.26-1.52-3.26-3.86 c0-2.33,1.33-3.85,3.26-3.85s3.23,1.54,3.23,3.87C21.4,15.54,20.08,17.06,18.17,17.06z"/>
          </svg>
        </a>
        <a href="mailto:wajheewajhee@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
          <Mail className="w-5 h-5" />
        </a>
        <a href="#contact" className="ml-4 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:bg-blue-600 transition-colors primary-glow">
          Hire Me
        </a>
      </div>
    </nav>
  );
}
