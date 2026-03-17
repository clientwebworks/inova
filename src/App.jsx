import React, { useState } from 'react';
import { 
  Menu, X, Package, PenTool, Truck, 
  ShieldCheck, Phone, Mail, MapPin, 
  ArrowRight, CheckCircle2, Hexagon, MessageCircle,
  Book, FileText, Briefcase, Folder, Key, Mouse, 
  Calendar, Gift, Headphones, Car, Thermometer, 
  GlassWater, Sparkles, Smile, Droplet,
  ShoppingBag, StickyNote, MailOpen, Coffee, Shirt,
  ShoppingCart, Trash2, Plus, Minus, Search, ChevronRight, Zap
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('brindes');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(message || "Olá! Gostaria de falar com um consultor da Inovart.");
    window.open(`https://wa.me/558897931016?text=${text}`, '_blank');
  };

  const handleWhatsAppProduct = (productName) => {
    const text = encodeURIComponent(`Olá! Gostaria de falar sobre o produto: *${productName}*`);
    window.open(`https://wa.me/558897931016?text=${text}`, '_blank');
  };

  const addToCart = (nome, preco) => {
    const existingIndex = cart.findIndex(item => item.nome === nome);
    if (existingIndex >= 0) {
      const newCart = [...cart];
      if (newCart[existingIndex].quantidade < 1000) {
        newCart[existingIndex].quantidade += 1;
        setCart(newCart);
      }
    } else {
      setCart([...cart, { nome, preco, quantidade: 1 }]);
    }
    setIsCartOpen(true);
    setTimeout(() => setIsCartOpen(false), 1500);
  };

  const updateQuantity = (index, delta) => {
    const newCart = [...cart];
    const newQuantity = newCart[index].quantidade + delta;
    if (newQuantity >= 1 && newQuantity <= 1000) {
      newCart[index].quantidade = newQuantity;
      setCart(newCart);
    }
  };

  const handleQuantityChange = (index, value) => {
    const newCart = [...cart];
    let parsed = parseInt(value);
    if (isNaN(parsed) || parsed < 1) parsed = 1;
    if (parsed > 1000) parsed = 1000;
    newCart[index].quantidade = parsed;
    setCart(newCart);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const handleCartWhatsApp = () => {
    if (cart.length === 0) return;
    let text = "Olá! Gostaria de fechar um pedido/orçamento para os seguintes itens do meu carrinho:\n\n";
    cart.forEach((item, index) => {
      text += `${index + 1}. *${item.quantidade}x* ${item.nome} - ${item.preco}\n`;
    });
    text += "\nAguardo retorno rápido!";
    window.open(`https://wa.me/558897931016?text=${encodeURIComponent(text)}`, '_blank');
    setIsCartOpen(false);
  };

  const features = [
    { icon: <PenTool className="w-6 h-6 text-lime-500" />, title: "Design Exclusivo", description: "Nossa equipe ajuda a adaptar sua marca para o melhor resultado final em cada produto." },
    { icon: <ShieldCheck className="w-6 h-6 text-lime-500" />, title: "Alta Qualidade", description: "Trabalhamos apenas com materiais premium para garantir durabilidade e sofisticação." },
    { icon: <Truck className="w-6 h-6 text-lime-500" />, title: "Entrega Rápida", description: "Prazos rigorosos para que seu evento ou campanha aconteça no momento certo." }
  ];

  // Catálogos
  const catalogoBrindes = [
    { categoria: "Agendas e Cadernos", icon: Book, itens: [
        { nome: "Agenda capa MDF", preco: "Sob orçamento", imagem: "https://i.postimg.cc/63sCzRLb/AGENDA-CAPA-MDF-A5.png" }, 
        { nome: "Agenda wire-o, miolo Papel Offset", preco: "Sob orçamento", imagem: "https://i.postimg.cc/fyPzj7mG/Agenda-wire-o-miolo-Papel-Offset.png" }, 
        "Agenda capa couro sintético", 
        { nome: "Caderno permanente", preco: "Sob orçamento", imagem: "https://i.postimg.cc/9F1SSXkX/CADERNO-PERMANENTE.png" }
      ] 
    },
    { categoria: "Blocos de notas", icon: FileText, itens: [
        { nome: "Bloco de notas (silk)", preco: "Sob orçamento", imagem: "https://i.postimg.cc/MpSTsDhX/Bloco-de-notas-(silk).png" }, 
        { nome: "Bloco envelope com post-it", preco: "Sob orçamento", imagem: "https://i.postimg.cc/FRVKjQnP/BLOCO-ENVELOPE-COM.png" }, 
        { nome: "Bloco capa couchê", preco: "Sob orçamento", imagem: "https://i.postimg.cc/4x6GmRL2/BLOCO-CAPA-COUCHE.png" }, 
        { nome: "Bloco ecológico de bolso", preco: "Sob orçamento", imagem: "https://i.postimg.cc/PxpTfpB9/BLOCO-ECOLOGICO-DE-BOLSO.png" }, 
        { nome: "Bloco rústico (silk)", preco: "Sob orçamento", imagem: "https://i.postimg.cc/NMHvvhXf/Bloco-permanente.png" }, 
        { nome: "Bloco capa bambu ecológico", preco: "Sob orçamento", imagem: "https://i.postimg.cc/KjCbgGy8/BLOCO-CAPA-BAMBU-ECO.png" }, 
        { nome: "Moleskine médio", preco: "Sob orçamento", imagem: "https://i.postimg.cc/gcHBXkm3/Moleskine-medio.png" }, 
        { nome: "Bloco permanente", preco: "Sob orçamento", imagem: "https://i.postimg.cc/NMHvvhXf/Bloco-permanente.png" },
        { nome: "Blocos personalizados", preco: "Sob orçamento", imagem: "https://i.postimg.cc/jdv1wkqj/BLOCOS-PERSONALIZADOS.png" }
      ] 
    },
    { categoria: "Kit corporativo", icon: Briefcase, itens: ["Kit executivo"] },
    { categoria: "Pastas e organizadores", icon: Folder, itens: ["Pasta Zip Zap média", "Pasta Zip Zap grande", "Pasta congresso", "Necessaire"] },
    { categoria: "Canetas", icon: PenTool, itens: ["Caneta especial 218", "Caneta com strass", "Caneta modelo Mito", "Caneta Leblon", "Caneta modelo Leme", "Caneta premium", "Caneta touch para celular", "Caneta ecológica", "Caneta laser"] },
    { categoria: "Chaveiros", icon: Key, itens: ["Chaveiro resinado básico", "Chaveiro abridor", "Chaveiro de couro", "Chaveiro argola dupla", "Chaveiro casa em aço", "Chaveiro tijolo", "Chaveiro com caixa", "Chaveiro resinado clássico"] },
    { categoria: "Mouse pads", icon: Mouse, itens: ["Mouse pad A5", "Mouse pad gamer", "Mouse pad com apoio de pulso", "Mouse pad personalizado padrão"] },
    { categoria: "Calendários e blocos de mesa", icon: Calendar, itens: ["Risque e rabisque pequeno", "Risque e rabisque grande", "Calendário de mesa PVC", "Calendário permanente de alumínio"] },
    { categoria: "Diversos", icon: Gift, itens: ["Caneca de porcelana", "Porta whisky 150 ml", "Relógio digital", "Copo de fibra de bambu"] },
    { categoria: "Tecnologia", icon: Headphones, itens: ["Fone com fio", "Fone sem fio", "Power bank 10.000 mAh", "Pen drive bambu"] },
    { categoria: "Automotivos", icon: Car, itens: ["Lixocar TNT", "Lixeira automotiva neoprene", "Porta documento couro", "Porta documento duas abas"] },
    { categoria: "Linha térmica", icon: Thermometer, itens: ["Copo térmico cuia 360 ml", "Copo térmico 473 ml", "Garrafa térmica estilo Pacco", "Copo térmico com abridor"] },
    { categoria: "Copos personalizados", icon: GlassWater, itens: ["Copo long drink neon", "Copo euphoria", "Copo bucket", "Copo ecológico", "Copo long drink jateado", "Taça champagne", "Taça gin", "Copo whisky", "Copo baby"] },
    { categoria: "Linha feminina", icon: Sparkles, itens: ["Bolsa em verniz", "Porta batom", "Espelho com laço", "Scrunchie personalizada", "Espelho com escova", "Touca de cetim", "Porta joias", "Porta documentos"] },
    { categoria: "Linha infantil", icon: Smile, itens: ["Livro de colorir", "Kit colorir", "Sacochila de colorir", "Cofre personalizado", "Squeeze 350 ml", "Chaveiro de almofada", "Almofada de pintura com pincéis", "Copo baby com tampa chantilly"] },
    { categoria: "Garrafas personalizadas", icon: Droplet, itens: ["Squeeze 500 ml", "Squeeze 550 ml", "Squeeze com mosquetão", "Squeeze bico retrátil", "Garrafa Acquabio", "Garrafa plástico fosco", "Garrafa de alumínio"] }
  ];

  const catalogoCopos = [
    { categoria: "Copos e recipientes", icon: GlassWater, itens: ["Porta cerveja 350 ml", "Copo ecológico", "Mega copo com tampa 700 ml", "Copo Bucks 475 ml", "Copo long drink 350 ml", "Copo long drink jateado 350 ml", "Copo caldereta 475 ml", "Copo chantilly 475 ml", "Copo shake baby 275 ml", "Cofre personalizado 275 ml"] },
    { categoria: "Taças e Canecas", icon: Sparkles, itens: ["Taça champagne 230 ml", "Taça champagne jateada 230 ml", "Copo whisky 350 ml", "Caneca de chopp 400 ml", "Caneca de chopp jateada 400 ml", "Taça gin 550 ml", "Taça gin jateada 550 ml"] },
    { categoria: "Itens para eventos", icon: Package, itens: ["Balde de gelo 5 litros", "Balde de pipoca 2 litros"] }
  ];

  const catalogoEmbalagens = [
    { categoria: "Sacolas personalizadas", icon: ShoppingBag, itens: [{ nome: "Sacola de papel", preco: "Sob orçamento" }, { nome: "Sacola vazada", preco: "Sob orçamento" }, { nome: "Sacola alça de fita", preco: "Sob orçamento" }, { nome: "Sacola alça camiseta", preco: "Sob orçamento" }] },
    { categoria: "Embalagens para delivery", icon: Truck, itens: [{ nome: "Saco para delivery", preco: "Sob orçamento" }] },
    { categoria: "Adesivos para fechamento", icon: StickyNote, nota: "* Arte inclusa.", itens: [{ nome: "Adesivo vinil colorido (3 × 6 cm)", preco: "R$ 40 / 100 un." }, { nome: "Adesivo papel colorido (3 × 6 cm)", preco: "R$ 30 / 100 un." }, { nome: "Adesivo vinil transparente (3 × 7 cm)", preco: "R$ 40 / 100 un." }] },
    { categoria: "Cartões de agradecimento", icon: MailOpen, itens: [{ nome: "Cartão papel cartão (9 × 10 cm)", preco: "R$ 150 / 100 un." }, { nome: "Cartão papel couchê 250g (9 × 10 cm)", preco: "R$ 180 / 100 un." }] }
  ];

  const catalogoPresentes = [
    { categoria: "Canecas e Xícaras", icon: Coffee, itens: [{ nome: "Caneca com Glitter", preco: "R$ 54,90" }, { nome: "Caneca Belly", preco: "R$ 59,90" }, { nome: "Caneca com Alça Cromada", preco: "R$ 60,90" }, { nome: "Caneca com Alça Lua", preco: "R$ 45,90" }, { nome: "Caneca Metalizada", preco: "R$ 54,90" }, { nome: "Caneca Cromada", preco: "R$ 55,90" }, { nome: "Xícara 180 ml", preco: "R$ 40,90" }, { nome: "Caneca de Polímero", preco: "R$ 25,90" }, { nome: "Caneca Cromada com Alça Coração", preco: "R$ 54,90" }, { nome: "Xícara Mini", preco: "R$ 35,90" }, { nome: "Caneca Color", preco: "R$ 45,90" }, { nome: "Caneca Marmorizada", preco: "R$ 55,90" }, { nome: "Caneca com Alça Colorida", preco: "R$ 44,90" }, { nome: "Caneca com Coador", preco: "R$ 64,90" }, { nome: "Caneca Branca", preco: "R$ 35,90" }, { nome: "Caneca com Colher", preco: "R$ 49,90" }, { nome: "Caneca com Alça Coração", preco: "R$ 49,90" }, { nome: "Caneca Mágica", preco: "R$ 49,90" }] },
    { categoria: "Linha Térmica", icon: Thermometer, itens: [{ nome: "Garrafa Térmica", preco: "R$ 97,90" }, { nome: "Copo Térmico", preco: "R$ 49,90" }, { nome: "Copo Cuia Térmico", preco: "R$ 45,90" }, { nome: "Cantil Inox", preco: "R$ 44,90" }, { nome: "Garrafa Térmica 1L", preco: "R$ 99,90" }, { nome: "Copo Térmico Inox", preco: "R$ 91,90" }, { nome: "Copo Térmico 1.2L", preco: "R$ 99,90" }, { nome: "Copo Dose Mínima", preco: "R$ 35,90" }, { nome: "Garrafa Térmica 550 ml", preco: "R$ 95,90" }, { nome: "Copo Long Neck", preco: "R$ 46,90" }, { nome: "Garrafa Vyta 600 ml", preco: "R$ 99,90" }, { nome: "Garrafa Térmica Cat", preco: "R$ 98,90" }, { nome: "Garrafa Térmica Mug", preco: "R$ 89,90" }, { nome: "Garrafa Térmica Kids", preco: "R$ 99,90" }] },
    { categoria: "Garrafas e Squeezes", icon: Droplet, itens: [{ nome: "Squeeze Tampa Bola", preco: "R$ 44,90" }, { nome: "Squeeze Retrátil", preco: "R$ 39,90" }, { nome: "Squeeze Mosquetão", preco: "R$ 35,90" }] },
    { categoria: "Diversos Personalizados", icon: Package, itens: [{ nome: "Caneca de Vidro Jateada", preco: "R$ 59,90" }, { nome: "Caneca de Vidro", preco: "R$ 59,90" }, { nome: "Copo de Bambu Térmico", preco: "R$ 119,90" }, { nome: "Copo Térmico Diversos", preco: "R$ 69,90" }, { nome: "Kit Personalizado", preco: "R$ 149,90" }, { nome: "Agenda Personalizada A5", preco: "R$ 45,90" }, { nome: "Bloco Personalizado", preco: "R$ 25,00" }, { nome: "Cantil em Couro", preco: "R$ 79,90" }, { nome: "Azulejo Personalizado", preco: "R$ 35,90" }, { nome: "Abridor de Vinho", preco: "R$ 69,90" }, { nome: "Tábua Personalizada", preco: "R$ 39,90" }, { nome: "Faqueiro Personalizado", preco: "R$ 209,90" }] },
    { categoria: "Roupas Personalizadas", icon: Shirt, itens: [{ nome: "Pijama Personalizado", preco: "R$ 80,90" }, { nome: "Blusa Sublimação Localizada", preco: "R$ 30,90" }, { nome: "Body Personalizado", preco: "R$ 35,90" }, { nome: "Blusa Infantil", preco: "R$ 29,90" }] },
    { categoria: "Almofadas", icon: Smile, itens: [{ nome: "Kit Almofada + Tapa Olho", preco: "R$ 70,90" }, { nome: "Kit Almofada + Caneca", preco: "R$ 99,90" }, { nome: "Almofada Redonda", preco: "R$ 40,90" }, { nome: "Almofada Quadrada", preco: "R$ 40,90" }, { nome: "Almofada de Pescoço", preco: "R$ 50,90" }, { nome: "Almofada de Pintura", preco: "R$ 25,90" }, { nome: "Almofada Infantil", preco: "R$ 35,90" }] },
    { categoria: "Kits Presentes", icon: Gift, itens: [{ nome: "Kit Padrinho", preco: "R$ 109,90" }, { nome: "Caixa c/ flores + caneca", preco: "R$ 149,99" }, { nome: "Caixa com azulejo", preco: "R$ 69,99" }, { nome: "Caixa envelope c/ garrafa", preco: "R$ 149,99" }, { nome: "Caixa c/ caneca premium", preco: "R$ 169,99" }, { nome: "Caixa c/ caneca e flores", preco: "R$ 89,99" }, { nome: "Kit Love (duas canecas)", preco: "R$ 79,99" }, { nome: "Duas xícaras com pires", preco: "R$ 45,00" }, { nome: "Caixa c/ vinho e foto", preco: "R$ 69,99" }] },
    { categoria: "Bolsas e Acessórios", icon: Briefcase, itens: [{ nome: "Bolsa Maly em couro", preco: "R$ 109,90" }, { nome: "Bolsa couro sintético", preco: "R$ 84,90" }, { nome: "Bolsa verniz M", preco: "R$ 49,90" }, { nome: "Bolsa couro sintético P", preco: "R$ 49,90" }, { nome: "Necessaire Aster", preco: "R$ 79,90" }, { nome: "Porta joia", preco: "R$ 39,90" }, { nome: "Porta documento couro", preco: "R$ 39,90" }] }
  ];

  // Banners Principais de cada aba
  const categoryBanners = {
    brindes: { title: "Brindes Corporativos", desc: "Ajudamos a sua marca a estar presente no dia a dia dos seus clientes.", icon: Gift },
    copos: { title: "Copos e Taças", desc: "Perfeitos para celebrar os melhores eventos e campanhas da sua empresa.", icon: GlassWater },
    embalagens: { title: "Embalagens", desc: "O primeiro contato visual faz a diferença. Destaque-se na entrega.", icon: ShoppingBag },
    presentes: { title: "Presentes Personalizados", desc: "Crie momentos inesquecíveis e fortaleça conexões especiais.", icon: Sparkles }
  };

  const currentCatalog = 
    activeTab === 'brindes' ? catalogoBrindes :
    activeTab === 'copos' ? catalogoCopos :
    activeTab === 'embalagens' ? catalogoEmbalagens :
    catalogoPresentes;

  const ActiveBannerInfo = categoryBanners[activeTab];

  // Filtro de pesquisa
  const filteredCatalog = currentCatalog.map(secao => ({
    ...secao,
    itens: secao.itens.filter(item => {
      const nomeStr = typeof item === 'string' ? item : item.nome;
      return nomeStr.toLowerCase().includes(searchTerm.toLowerCase());
    })
  })).filter(secao => secao.itens.length > 0);

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-white selection:bg-lime-500 selection:text-zinc-950 relative">
      
      {/* CSS para animações de fundo sutis e rolagem suave */}
      <style dangerouslySetInnerHTML={{__html: `
        html { scroll-behavior: smooth; }
        @keyframes drift1 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(2%, 3%) scale(1.05); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes drift2 {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-2%, -3%) scale(1.02); }
          100% { transform: translate(0, 0) scale(1); }
        }
        .bg-animate-1 { animation: drift1 25s infinite ease-in-out; }
        .bg-animate-2 { animation: drift2 30s infinite ease-in-out; }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(132, 204, 22, 0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(132, 204, 22, 0.02) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}} />

      {/* Camada de Fundo Animada & Sutil */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-grid-pattern">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-lime-500/5 blur-[150px] bg-animate-1"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-lime-500/5 blur-[180px] bg-animate-2"></div>
      </div>

      {/* Header / Navbar */}
      <nav className="sticky top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Personalizada e Desenhada */}
            <div className="flex items-center">
              <button 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                className="focus:outline-none transition-transform duration-300 hover:scale-105 flex items-center gap-2"
                title="Voltar ao topo"
              >
                {/* Ícone da Lâmpada com o "i" desenhado */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-8 h-8 sm:w-10 sm:h-10 text-lime-500 drop-shadow-[0_0_12px_rgba(132,204,22,0.5)]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M12 9v4" strokeWidth="2.5" />
                  <path d="M12 6v.01" strokeWidth="3" />
                </svg>
                {/* Tipografia */}
                <span className="font-black text-2xl sm:text-3xl tracking-tighter text-white">
                  inov<span className="text-lime-500">art</span>
                </span>
              </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#loja" className="text-zinc-300 hover:text-lime-400 transition-colors text-sm font-semibold uppercase tracking-wider">A Vitrine</a>
              <a href="#sobre" className="text-zinc-300 hover:text-lime-400 transition-colors text-sm font-semibold uppercase tracking-wider">Sobre</a>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-lime-500/50 p-2.5 rounded-xl text-zinc-300 hover:text-lime-400 transition-all shadow-sm"
                title="Ver Carrinho"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-lime-500 text-zinc-950 border-2 border-zinc-950 text-[10px] font-extrabold w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button & Cart */}
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-zinc-300 hover:text-lime-400 transition-colors bg-zinc-900 rounded-lg border border-zinc-800"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-lime-500 text-zinc-950 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>
              <button onClick={toggleMenu} className="text-zinc-300 hover:text-white focus:outline-none p-1">
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-950 border-b border-zinc-900 absolute w-full">
            <div className="px-4 py-6 space-y-4 shadow-2xl">
              <a href="#loja" onClick={toggleMenu} className="block px-4 py-3 text-zinc-300 hover:text-lime-400 bg-zinc-900/50 hover:bg-zinc-900 rounded-xl font-bold uppercase tracking-wide">Explorar Vitrine</a>
              <a href="#sobre" onClick={toggleMenu} className="block px-4 py-3 text-zinc-300 hover:text-lime-400 bg-zinc-900/50 hover:bg-zinc-900 rounded-xl font-bold uppercase tracking-wide">Sobre</a>
            </div>
          </div>
        )}
      </nav>

      <main className="relative z-10">
        
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden border-b border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-lime-400 text-xs font-bold mb-8 uppercase tracking-widest shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-500 animate-pulse"></span>
              Produtos Personalizados e Gráfica Digital
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
              Sua <span className="text-lime-400 drop-shadow-[0_0_20px_rgba(132,204,22,0.3)]">visão</span>, nossa criação.
            </h1>
            <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
              Eleve o patamar da sua marca. De brindes corporativos a uniformes, nós cuidamos de cada detalhe com excelência e qualidade.
            </p>
            <a href="#loja" className="inline-flex justify-center items-center gap-2 bg-lime-500 hover:bg-lime-400 text-zinc-950 px-10 py-4 rounded-xl font-black tracking-wide transition-all shadow-[0_0_30px_rgba(132,204,22,0.2)] hover:shadow-[0_0_40px_rgba(132,204,22,0.4)] hover:-translate-y-1">
              EXPLORAR A VITRINE
            </a>
          </div>
        </section>

        {/* VITRINE / E-commerce Section */}
        <section id="loja" className="py-12 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Navegação de Categorias (Abas Horizontais) */}
          <div className="flex overflow-x-auto gap-3 pb-6 mb-8 scrollbar-hide justify-start lg:justify-center">
            <button 
              onClick={() => setActiveTab('brindes')}
              className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'brindes' ? 'bg-lime-500 text-zinc-950 shadow-[0_0_20px_rgba(132,204,22,0.3)]' : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800'}`}
            >
              <Gift className="w-5 h-5" /> Brindes Corporativos
            </button>
            <button 
              onClick={() => setActiveTab('copos')}
              className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'copos' ? 'bg-lime-500 text-zinc-950 shadow-[0_0_20px_rgba(132,204,22,0.3)]' : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800'}`}
            >
              <GlassWater className="w-5 h-5" /> Copos e Taças
            </button>
            <button 
              onClick={() => setActiveTab('embalagens')}
              className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'embalagens' ? 'bg-lime-500 text-zinc-950 shadow-[0_0_20px_rgba(132,204,22,0.3)]' : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800'}`}
            >
              <ShoppingBag className="w-5 h-5" /> Embalagens
            </button>
            <button 
              onClick={() => setActiveTab('presentes')}
              className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${activeTab === 'presentes' ? 'bg-lime-500 text-zinc-950 shadow-[0_0_20px_rgba(132,204,22,0.3)]' : 'bg-zinc-900/50 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800'}`}
            >
              <Sparkles className="w-5 h-5" /> Presentes
            </button>
          </div>

          {/* Banner Clean da Categoria Ativa */}
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl backdrop-blur-sm animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-zinc-950 p-6 rounded-2xl shadow-inner border border-zinc-800/80 flex items-center justify-center">
               <ActiveBannerInfo.icon className="w-16 h-16 text-lime-500 drop-shadow-[0_0_15px_rgba(132,204,22,0.5)]" />
            </div>
            <div className="text-center md:text-left">
               <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">{ActiveBannerInfo.title}</h2>
               <p className="text-zinc-400 mt-2 text-lg">{ActiveBannerInfo.desc}</p>
            </div>
            
            {/* Barra de Pesquisa Integrada ao Banner */}
            <div className="w-full md:w-auto md:ml-auto md:min-w-[300px] bg-zinc-950 border border-zinc-800 rounded-xl p-1 flex items-center shadow-inner">
              <Search className="w-5 h-5 text-zinc-500 ml-3 mr-2" />
              <input 
                type="text" 
                placeholder="Buscar nesta categoria..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-none text-white focus:outline-none focus:ring-0 py-2.5 text-sm placeholder-zinc-600"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="p-2 text-zinc-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Grid de Produtos / Vitrine Completa */}
          {filteredCatalog.length === 0 ? (
            <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-zinc-800/50">
              <Search className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Nenhum produto encontrado</h3>
              <p className="text-zinc-500 text-sm">Tente usar outros termos para a busca.</p>
            </div>
          ) : (
            <div className="space-y-16">
              {filteredCatalog.map((secao, idx) => (
                <div key={idx} className="animate-in fade-in duration-700">
                  
                  {/* Título da Subcategoria */}
                  <div className="flex items-center gap-4 mb-8">
                    <h3 className="text-2xl font-bold text-white tracking-wide">{secao.categoria}</h3>
                    {secao.nota && <p className="text-zinc-500 text-xs italic hidden sm:block mt-1">{secao.nota}</p>}
                    <div className="flex-1 h-px bg-zinc-800/50"></div>
                  </div>

                  {/* E-commerce Product Cards - GRID FULL WIDTH */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                    {secao.itens.map((produto, pIdx) => {
                      const isObject = typeof produto === 'object';
                      const nomeStr = isObject ? produto.nome : produto;
                      const precoStr = isObject && produto.preco ? produto.preco : "Sob orçamento";
                      const imagemStr = isObject && produto.imagem ? produto.imagem : null;
                      const temPrecoReal = precoStr !== "Sob orçamento" && precoStr !== "Apenas sob orçamento";

                      return (
                        <div key={pIdx} className="bg-zinc-950 border border-zinc-800/80 rounded-2xl overflow-hidden flex flex-col hover:border-lime-500/50 hover:shadow-[0_0_25px_rgba(132,204,22,0.15)] transition-all duration-300 group">
                          
                          {/* Imagem Clean: Fundo cinza escuro disfarçado + Logo verde vivo ou Imagem do Produto */}
                          <div className="h-44 bg-zinc-950 flex items-center justify-center border-b border-zinc-900 transition-colors group-hover:bg-zinc-900/50 relative overflow-hidden">
                            {/* Reflexo sutil */}
                            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/[0.02] to-transparent z-10 pointer-events-none"></div>
                            
                            {imagemStr ? (
                              <img src={imagemStr} alt={nomeStr} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                              <secao.icon className="w-16 h-16 text-lime-500 drop-shadow-[0_0_15px_rgba(132,204,22,0.4)] group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(132,204,22,0.6)] transition-all duration-500 relative z-10" />
                            )}
                          </div>

                          {/* Informações e Botões */}
                          <div className="p-5 flex flex-col flex-1 bg-zinc-950/50">
                            <h4 className="text-white font-semibold text-sm mb-3 line-clamp-2 leading-snug group-hover:text-lime-400 transition-colors">
                              {nomeStr}
                            </h4>
                            
                            <div className="mt-auto pt-2">
                              <div className="mb-4">
                                <span className={`text-sm font-black tracking-wide ${!temPrecoReal ? "text-zinc-500 font-medium text-xs" : "text-lime-400"}`}>
                                  {precoStr}
                                </span>
                              </div>
                              
                              <div className="flex flex-col gap-2">
                                {/* Botão Principal (Comprar / Fazer Orçamento) no TOPO */}
                                <button 
                                  onClick={() => handleWhatsAppProduct(nomeStr)}
                                  className={`w-full font-bold py-2.5 rounded-lg text-xs transition-all flex justify-center items-center gap-2 group/mainBtn ${
                                    temPrecoReal 
                                      ? "bg-lime-500 hover:bg-lime-400 text-zinc-950 shadow-[0_0_15px_rgba(132,204,22,0.2)] hover:shadow-[0_0_20px_rgba(132,204,22,0.4)]"
                                      : "bg-zinc-800 hover:bg-lime-500 text-white hover:text-zinc-950 border border-zinc-700 hover:border-lime-500"
                                  }`}
                                  title={temPrecoReal ? "Comprar agora pelo WhatsApp" : "Solicitar orçamento"}
                                >
                                  {temPrecoReal ? (
                                    <>
                                      <Zap className="w-4 h-4 group-hover/mainBtn:scale-110 transition-transform" /> 
                                      COMPRAR
                                    </>
                                  ) : (
                                    <>
                                      <MessageCircle className="w-4 h-4 group-hover/mainBtn:scale-110 transition-transform" /> 
                                      Fazer orçamento
                                    </>
                                  )}
                                </button>
                                
                                {/* Botão Secundário (Adicionar ao Carrinho) EMBAIXO */}
                                <button 
                                  onClick={() => addToCart(nomeStr, precoStr)}
                                  className="w-full bg-transparent hover:bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-lime-500/30 py-2.5 rounded-lg text-xs font-semibold transition-all flex justify-center items-center gap-2 hover:text-lime-400"
                                >
                                  <ShoppingCart className="w-3.5 h-3.5" />
                                  Adicionar ao carrinho
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Seção Sobre / Footer Style Banner */}
      <section id="sobre" className="py-20 bg-zinc-900/80 relative z-10 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white">Por que escolher a Inovart?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-zinc-950/80 border border-zinc-800 p-8 rounded-3xl flex flex-col items-center text-center hover:border-lime-500/30 transition-colors shadow-lg">
                <div className="w-16 h-16 bg-lime-500/10 rounded-full flex items-center justify-center mb-6 text-lime-400 border border-lime-500/20">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="bg-black border-t border-zinc-900 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
             {/* Logo do Footer também atualizada para SVG */}
             <div className="flex items-center gap-1.5 opacity-50 hover:opacity-100 transition-opacity mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 text-lime-500" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M12 9v4" strokeWidth="2.5" />
                  <path d="M12 6v.01" strokeWidth="3" />
                </svg>
                <span className="font-black text-xl tracking-tighter text-white">
                  inov<span className="text-lime-500">art</span>
                </span>
             </div>
             <p className="text-zinc-600 text-xs font-medium">Sua visão, nossa criação. Desde 2013.</p>
          </div>
          <div className="flex items-center gap-6 text-sm text-zinc-500 font-medium">
            <a href="#" className="hover:text-lime-400 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-lime-400 transition-colors">Termos</a>
            <a href="#" className="hover:text-lime-400 transition-colors">Contato</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 z-50 bg-lime-500 hover:bg-lime-400 text-zinc-950 p-4 rounded-full shadow-[0_0_20px_rgba(132,204,22,0.4)] transition-transform hover:scale-110 flex items-center justify-center group"
        title="Falar com um atendente"
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      {/* Cart Sidebar Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsCartOpen(false)}
          ></div>
          
          <div className="relative w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-zinc-900/50">
              <h3 className="text-xl font-bold flex items-center gap-2 text-white">
                <ShoppingCart className="w-5 h-5 text-lime-500" />
                Seu Carrinho
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="text-zinc-400 hover:text-white p-2 rounded-lg hover:bg-zinc-800 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-zinc-500 mt-20">
                  <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-10" />
                  <p className="font-medium text-lg text-zinc-400 mb-2">Seu carrinho está vazio.</p>
                  <p className="text-sm">Explore a vitrine e adicione produtos.</p>
                  <button onClick={() => setIsCartOpen(false)} className="mt-6 text-lime-400 text-sm font-bold hover:underline">
                    Voltar para a vitrine
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
                    <div className="flex-1 pr-4">
                      <p className="font-bold text-white text-sm line-clamp-2 leading-snug">{item.nome}</p>
                      <p className="text-lime-400 font-black text-xs mt-1.5">{item.preco}</p>
                      
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-xs text-zinc-500 font-medium">QTD:</span>
                        <div className="flex items-center bg-zinc-950 border border-zinc-700 rounded-md overflow-hidden h-8">
                          <button 
                            onClick={() => updateQuantity(index, -1)}
                            className="w-8 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input 
                            type="number"
                            min="1"
                            max="1000"
                            value={item.quantidade}
                            onChange={(e) => handleQuantityChange(index, e.target.value)}
                            className="w-10 h-full bg-transparent text-center text-xs font-bold text-white focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button 
                            onClick={() => updateQuantity(index, 1)}
                            className="w-8 h-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="text-zinc-500 hover:text-red-400 p-2.5 transition-colors bg-zinc-950 rounded-lg border border-zinc-800 hover:border-red-900/50 hover:bg-red-500/10 flex-shrink-0"
                      title="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-800 bg-zinc-950 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-10">
                <button 
                  onClick={handleCartWhatsApp}
                  className="w-full bg-lime-500 hover:bg-lime-400 text-zinc-950 font-black tracking-wide py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(132,204,22,0.2)] flex justify-center items-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  ENVIAR ORÇAMENTO (WHATSAPP)
                </button>
                <p className="text-center text-[10px] text-zinc-500 mt-3 font-medium uppercase tracking-widest">
                  Você será redirecionado para o WhatsApp
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}