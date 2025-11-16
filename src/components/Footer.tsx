import { MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div><div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 rounded-lg gradient-premium flex items-center justify-center"><MessageSquare className="w-4 h-4 text-white" /></div><span className="font-bold">Memorae</span></div><p className="text-sm text-muted-foreground">Your AI memory mate on WhatsApp</p></div>
          <div><h4 className="font-semibold mb-4">Product</h4><ul className="space-y-2 text-sm text-muted-foreground"><li><a href="#features">Features</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQ</a></li></ul></div>
          <div><h4 className="font-semibold mb-4">Support</h4><ul className="space-y-2 text-sm text-muted-foreground"><li><a href="#contact">Contact</a></li><li><a href="#">Help Center</a></li><li><a href="#">Docs</a></li></ul></div>
          <div><h4 className="font-semibold mb-4">Legal</h4><ul className="space-y-2 text-sm text-muted-foreground"><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li></ul></div>
        </div>
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">© 2024 Memorae. All rights reserved.</div>
      </div>
    </footer>
  );
}
