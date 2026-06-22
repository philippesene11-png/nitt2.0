"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  // États pour le formulaire de contact
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);

  // États pour le simulateur de devis
  const [services, setServices] = useState({
    webDev: true,
    mobileApp: false,
    ecommerce: false,
    branding: false,
  });

  const [prices, setPrices] = useState({
    ht: 150000,
    tva: 27000,
    ttc: 177000,
  });

  useEffect(() => {
    let totalHT = 0;
    if (services.webDev) totalHT += 150000;
    if (services.mobileApp) totalHT += 250000;
    if (services.ecommerce) totalHT += 100000;
    if (services.branding) totalHT += 50000;

    const tva = totalHT * 0.18;
    const totalTTC = totalHT + tva;

    setPrices({ ht: totalHT, tva: tva, ttc: totalTTC });
  }, [services]);

  const toggleService = (key: keyof typeof services) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          message: message,
          estimatedPrice: prices.ttc,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitStatus({ success: true, message: data.message });
        setEmail("");
        setMessage("");
      } else {
        setSubmitStatus({ success: false, message: data.error || "Une erreur est survenue." });
      }
    } catch (error) {
      setSubmitStatus({ success: false, message: "Impossible de joindre le serveur." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#070708] text-zinc-400 font-sans selection:bg-indigo-500 selection:text-white antialiased relative overflow-x-hidden">
      
      {/* EFFETS DE LUMIÈRE EN ARRIÈRE-PLAN (GLOWS) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-r from-indigo-500/10 to-purple-500/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[1200px] right-0 w-[400px] h-[400px] bg-indigo-500/5 blur-[150px] pointer-events-none z-0" />

      {/* 1. BARRE DE NAVIGATION PREMIUM */}
      <header className="sticky top-0 z-50 border-b border-zinc-900/60 bg-[#070708]/70 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between sm:px-8 lg:px-12">
          <div className="text-xl font-extrabold text-white tracking-widest flex items-center gap-2">
            NITT <span className="text-indigo-500 font-light">2.0</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#projets" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#simulateur" className="hover:text-white transition-colors">Simulateur</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full border border-zinc-800 bg-zinc-900/50 px-5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all uppercase tracking-wider">
            Let's Talk
          </a>
        </div>
      </header>

      {/* 2. SECTION HERO ULTRA-ATTRAYANTE */}
      <section className="relative px-6 pt-24 pb-20 sm:pt-32 sm:pb-28 lg:px-8 flex flex-col items-center justify-center text-center z-10">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 text-xs font-semibold text-indigo-400 tracking-wide uppercase mb-8 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            Mbour, Sénégal — L'Élite du Web Dev
          </span>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-7xl leading-[1.1] bg-gradient-to-b from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent px-4">
            Nous bâtissons des architectures numériques d'élite.
          </h1>
          <p className="mt-8 text-base sm:text-lg leading-relaxed text-zinc-400 max-w-2xl mx-auto font-medium">
            Chez <span className="text-white font-semibold">Nitt 2.0</span>, nous transformons la complexité en pure fluidité. Experts en <span className="text-indigo-400">Next.js</span>, <span className="text-indigo-400">TypeScript</span> et <span className="text-indigo-400">Tailwind CSS</span>, nous concevons des plateformes ultra-performantes au design chirurgical.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#simulateur" className="w-full sm:w-auto rounded-xl bg-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 hover:shadow-indigo-500/30 transition-all duration-300 transform hover:-translate-y-0.5">
              Estimer un projet en direct
            </a>
            <a href="#projets" className="w-full sm:w-auto rounded-xl bg-zinc-900 border border-zinc-800 px-8 py-4 text-sm font-bold text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all duration-300">
              Explorer le portfolio
            </a>
          </div>
        </div>
      </section>

      {/* 3. SECTION SERVICES (GRID MODERNISÉ) */}
      <section id="services" className="border-t border-zinc-900 px-6 py-24 bg-[#0a0a0c]/50 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center md:max-w-2xl mx-auto mb-20">
            <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Nos Métiers</h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Une ingénierie sans compromis</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { title: "Applications Web", desc: "Des architectures Next.js pensées pour la vitesse absolue, le SEO haut de gamme et des transitions d'une fluidité totale.", icon: "⚡" },
              { title: "Écosystèmes Mobiles", desc: "Applications natives et cross-plateformes robustes et élégantes, centrées sur une expérience utilisateur immersive.", icon: "📱" },
              { title: "Plateformes E-Commerce", desc: "Boutiques d'élite optimisées pour les taux de conversion maximaux, avec intégration des systèmes de paiement locaux et internationaux.", icon: "🛒" }
            ].map((srv, idx) => (
              <div key={idx} className="group relative rounded-2xl border border-zinc-900 bg-zinc-950 p-8 hover:border-zinc-800 hover:bg-zinc-900/30 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-all" />
                <div>
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xl font-bold text-white mb-6 group-hover:border-indigo-500/30 group-hover:bg-zinc-900/50 transition-all">
                    {srv.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-wide">{srv.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 group-hover:text-zinc-300 transition-colors">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION PORTFOLIO (AVEC DE VRAIES IMAGES DESIGN PRO) */}
      <section id="projets" className="border-t border-zinc-900 px-6 py-24 bg-[#070708] relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center md:max-w-2xl mx-auto mb-20">
            <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Dernières Pièces</h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Le Portfolio Nitt 2.0</p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* Projet 1 : Teranga Style */}
            <Link href="/projets/teranga-style" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 hover:border-indigo-500/30 transition-all duration-500 cursor-pointer">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80" 
                  alt="Teranga Style Showcase" 
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">E-Commerce / Branding</span>
                <h3 className="mt-2 text-lg font-bold text-white group-hover:text-indigo-400 transition-colors tracking-wide">Teranga Style</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Boutique de haute couture connectée dotée d'un catalogue fluide et d'une identité de marque haut de gamme.
                </p>
                <span className="text-xs font-bold text-white mt-6 inline-flex items-center gap-2 group-hover:text-indigo-400 transition-colors">
                  Analyser le projet <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>

            {/* Projet 2 : APTE Sénégal */}
            <Link href="/projets/apte-senegal" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 hover:border-indigo-500/30 transition-all duration-500 cursor-pointer">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80" 
                  alt="APTE Sénégal Showcase" 
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">Plateforme Web / Institutionnel</span>
                <h3 className="mt-2 text-lg font-bold text-white group-hover:text-indigo-400 transition-colors tracking-wide">APTE Sénégal</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Refonte technique globale de l'écosystème web pour optimiser la clarté informationnelle et la structure applicative.
                </p>
                <span className="text-xs font-bold text-white mt-6 inline-flex items-center gap-2 group-hover:text-indigo-400 transition-colors">
                  Analyser le projet <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>

            {/* Projet 3 : BSD Immobilier */}
            <Link href="/projets/bsd-immobilier" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 hover:border-indigo-500/30 transition-all duration-500 cursor-pointer">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                  alt="BSD Immobilier Showcase" 
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">Architecture Web / Immobilier</span>
                <h3 className="mt-2 text-lg font-bold text-white group-hover:text-indigo-400 transition-colors tracking-wide">BSD Immobilier</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Interface vitrine haut de gamme dédiée à l'immobilier de prestige et aux investissements de standing.
                </p>
                <span className="text-xs font-bold text-white mt-6 inline-flex items-center gap-2 group-hover:text-indigo-400 transition-colors">
                  Analyser le projet <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* 5. SECTION SIMULATEUR PREMIUM */}
      <section id="simulateur" className="border-t border-zinc-900 px-6 py-24 bg-[#0a0a0c]/50 relative z-10">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Tarification Clarifiée</h2>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Simulez vos besoins digitaux</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch bg-zinc-950 border border-zinc-900 p-6 sm:p-10 rounded-3xl relative overflow-hidden">
            <div className="lg:col-span-3 space-y-4 flex flex-col justify-center">
              <h3 className="text-md font-bold text-white tracking-wider uppercase mb-2">Composants de l'écosystème :</h3>
              
              {[
                { key: "webDev", title: "Conception & Développement Web Base", subtitle: "Architecture Next.js, SEO d'élite, responsive", price: "150 000 F" },
                { key: "mobileApp", title: "Application Mobile Connectée (Option)", subtitle: "iOS et Android, déploiement Stores", price: "250 000 F" },
                { key: "ecommerce", title: "Fonctionnalités E-Commerce (Option)", subtitle: "Gestion de catalogue, paniers, paiements", price: "100 000 F" },
                { key: "branding", title: "Identité Visuelle & Direction Artistique", subtitle: "Logos haut de gamme, charte graphique", price: "50 000 F" },
              ].map((item) => (
                <div 
                  key={item.key}
                  onClick={() => toggleService(item.key as keyof typeof services)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${services[item.key as keyof typeof services] ? "border-indigo-500 bg-indigo-500/5 text-white" : "border-zinc-900 bg-transparent hover:border-zinc-800 text-zinc-400"}`}
                >
                  <div>
                    <p className={`font-semibold text-sm sm:text-base ${services[item.key as keyof typeof services] ? "text-white" : "text-zinc-300 group-hover:text-white"}`}>{item.title}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{item.subtitle}</p>
                  </div>
                  <span className={`font-bold text-sm ${services[item.key as keyof typeof services] ? "text-indigo-400" : "text-zinc-400"}`}>{item.price}</span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 bg-[#0d0d11] border border-zinc-800/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/[0.02] rounded-full blur-2xl" />
              <div>
                <h3 className="text-xs font-bold text-zinc-400 border-b border-zinc-800 pb-4 uppercase tracking-widest">Configuration financière</h3>
                <div className="space-y-4 mt-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Montant HT</span>
                    <span className="text-zinc-300 font-semibold">{prices.ht.toLocaleString()} F</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">TVA (18%)</span>
                    <span className="text-zinc-300 font-semibold">{prices.tva.toLocaleString()} F</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-zinc-800">
                <div className="flex justify-between items-baseline mb-6">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Total TTC</span>
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-indigo-400">
                    {prices.ttc.toLocaleString()} F
                  </span>
                </div>
                <a href="#contact" className="block text-center w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:bg-indigo-500 transition-all duration-300">
                  Valider l'estimation technique
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION CONTACT PREMIUM */}
      <section id="contact" className="border-t border-zinc-900 px-6 py-24 bg-[#070708] relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Initialisation</h2>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Déposer un brief technique</p>
          
          <form className="mt-12 text-left space-y-6 max-w-xl mx-auto" onSubmit={handleFormSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">Canal de communication (Email)</label>
              <input
                type="email"
                id="email"
                required
                className="mt-3 block w-full rounded-xl border border-zinc-900 bg-zinc-950 px-4 py-4 text-white placeholder-zinc-700 focus:border-indigo-500 focus:ring-0 focus:outline-none transition-all duration-300 text-sm"
                placeholder="partenaire@entreprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">Spécifications & Objectifs du projet</label>
              <textarea
                id="message"
                rows={4}
                required
                className="mt-3 block w-full rounded-xl border border-zinc-900 bg-zinc-950 px-4 py-4 text-white placeholder-zinc-700 focus:border-indigo-500 focus:ring-0 focus:outline-none transition-all duration-300 text-sm resize-none"
                placeholder="Décrivez les fonctionnalités majeures ainsi que les cibles visées..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {submitStatus && (
              <div className={`p-4 rounded-xl text-sm font-semibold transition-all duration-300 ${submitStatus.success ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                {submitStatus.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-white px-4 py-4 text-center text-sm font-bold text-zinc-950 shadow-md hover:bg-zinc-200 transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
            >
              {isSubmitting ? "Transmission sécurisée..." : `Soumettre le dossier (${prices.ttc.toLocaleString()} F TTC)`}
            </button>
          </form>
        </div>
      </section>

      {/* 7. PIED DE PAGE */}
      <footer className="border-t border-zinc-900/60 py-10 bg-[#070708] text-center text-xs text-zinc-600 tracking-wider font-medium relative z-10">
        <p>© {new Date().getFullYear()} NITT 2.0. TOUS DROITS RÉSERVÉS.</p>
      </footer>

    </main>
  );
}