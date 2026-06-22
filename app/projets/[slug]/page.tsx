"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  // États pour le formulaire de contact
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // États pour le simulateur de devis
  const [services, setServices] = useState({
    webDev: true, // Sélectionné par défaut
    mobileApp: false,
    ecommerce: false,
    branding: false,
  });

  const [prices, setPrices] = useState({
    ht: 150000,
    tva: 27000,
    ttc: 177000,
  });

  // Recalculer les tarifs dès que les services sélectionnés changent
  useEffect(() => {
    let totalHT = 0;

    if (services.webDev) totalHT += 150000;      // Prix de base conception & développement web
    if (services.mobileApp) totalHT += 250000;   // Option Application Mobile
    if (services.ecommerce) totalHT += 100000;   // Option Fonctionnalités E-Commerce
    if (services.branding) totalHT += 50000;     // Option Identité Visuelle / Branding

    const tva = totalHT * 0.18; // TVA à 18%
    const totalTTC = totalHT + tva;

    setPrices({
      ht: totalHT,
      tva: tva,
      ttc: totalTTC,
    });
  }, [services]);

  const toggleService = (key: keyof typeof services) => {
    setServices((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-zinc-800 selection:text-white">
      
      {/* 1. BARRE DE NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between sm:px-8 lg:px-12">
          <div className="text-xl font-bold text-white tracking-wider">
            NITT <span className="text-zinc-500">2.0</span>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#simulateur" className="hover:text-white transition-colors">Simulateur</a>
            <a href="#projets" className="hover:text-white transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* 2. SECTION HERO (ACCUEIL) */}
      <section className="relative px-6 py-24 sm:py-32 lg:px-8 flex flex-col items-center justify-center text-center">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-400 border border-zinc-800 mb-6">
            Mbour, Sénégal — Agence Digitale Premium
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Créateur d'expériences numériques d'exception
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-400 max-w-2xl mx-auto">
            Chez <span className="text-white font-semibold">Nitt 2.0</span>, nous fusionnons un design haut de gamme avec une ingénierie de pointe. Spécialisés en Next.js, TypeScript et Tailwind CSS, nous propulsons votre vision vers l'excellence.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#simulateur"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-200 transition-all"
            >
              Estimer mon projet
            </a>
            <a href="#projets" className="text-sm font-semibold leading-6 text-white hover:text-zinc-300 transition-colors">
              Voir nos réalisations <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. SECTION SERVICES */}
      <section id="services" className="border-t border-zinc-900 px-6 py-20 sm:py-24 lg:px-8 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">Expertises</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Des solutions sur-mesure pour votre croissance
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col rounded-2xl border border-zinc-900 bg-zinc-900/20 p-8 backdrop-blur-sm">
                <dt className="text-lg font-bold leading-7 text-white flex items-center gap-3">
                  <span className="text-xl">💻</span> Conception & Dev Web
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-zinc-400">
                  <p className="flex-auto">
                    Applications web ultra-rapides et optimisées pour le SEO, développées avec Next.js pour une performance et une fluidité inégalées.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col rounded-2xl border border-zinc-900 bg-zinc-900/20 p-8 backdrop-blur-sm">
                <dt className="text-lg font-bold leading-7 text-white flex items-center gap-3">
                  <span className="text-xl">📱</span> Applications Mobiles
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-zinc-400">
                  <p className="flex-auto">
                    Conception et développement d'applications mobiles fluides et performantes, pensées pour offrir une expérience utilisateur mémorable.
                  </p>
                </dd>
              </div>

              <div className="flex flex-col rounded-2xl border border-zinc-900 bg-zinc-900/20 p-8 backdrop-blur-sm">
                <dt className="text-lg font-bold leading-7 text-white flex items-center gap-3">
                  <span className="text-xl">🛒</span> E-Commerce & Stratégie
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-relaxed text-zinc-400">
                  <p className="flex-auto">
                    Création de boutiques en ligne percutantes, optimisées pour la conversion et adaptées aux exigences modernes du commerce.
                  </p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 4. SECTION SIMULATEUR DE TARIF INTERACTIF */}
      <section id="simulateur" className="border-t border-zinc-900 px-6 py-20 sm:py-24 lg:px-8 bg-zinc-950">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">Tarification</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simulateur de Budget Instantané
            </p>
            <p className="mt-4 text-base text-zinc-400">
              Cochez les briques nécessaires à votre écosystème numérique pour obtenir une estimation transparente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start bg-zinc-900/10 border border-zinc-900 p-6 sm:p-10 rounded-2xl backdrop-blur-sm">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Sélectionnez vos besoins :</h3>
              
              <div 
                onClick={() => toggleService("webDev")}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${services.webDev ? "border-white bg-zinc-900 text-white" : "border-zinc-900 bg-transparent hover:border-zinc-800 text-zinc-400"}`}
              >
                <div>
                  <p className="font-medium text-sm sm:text-base">Conception & Développement Web</p>
                  <p className="text-xs text-zinc-500">Site vitrine d'exception, Next.js, SEO</p>
                </div>
                <span className="font-semibold text-sm">150 000 F</span>
              </div>

              <div 
                onClick={() => toggleService("mobileApp")}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${services.mobileApp ? "border-white bg-zinc-900 text-white" : "border-zinc-900 bg-transparent hover:border-zinc-800 text-zinc-400"}`}
              >
                <div>
                  <p className="font-medium text-sm sm:text-base">Application Mobile Connectée</p>
                  <p className="text-xs text-zinc-500">iOS & Android, fonctionnalités natives</p>
                </div>
                <span className="font-semibold text-sm">250 000 F</span>
              </div>

              <div 
                onClick={() => toggleService("ecommerce")}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${services.ecommerce ? "border-white bg-zinc-900 text-white" : "border-zinc-900 bg-transparent hover:border-zinc-800 text-zinc-400"}`}
              >
                <div>
                  <p className="font-medium text-sm sm:text-base">Fonctionnalités E-Commerce</p>
                  <p className="text-xs text-zinc-500">Gestion de panier, catalogue, paiements</p>
                </div>
                <span className="font-semibold text-sm">100 000 F</span>
              </div>

              <div 
                onClick={() => toggleService("branding")}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${services.branding ? "border-white bg-zinc-900 text-white" : "border-zinc-900 bg-transparent hover:border-zinc-800 text-zinc-400"}`}
              >
                <div>
                  <p className="font-medium text-sm sm:text-base">Branding & Identité Visuelle</p>
                  <p className="text-xs text-zinc-500">Charte graphique, logos, design premium</p>
                </div>
                <span className="font-semibold text-sm">50 000 F</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-md font-bold text-white border-b border-zinc-800 pb-3 uppercase tracking-wider">Estimation Financière</h3>
                <div className="space-y-4 mt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Total partiel (HT)</span>
                    <span className="text-zinc-300 font-medium">{prices.ht.toLocaleString()} F</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">TVA (18%)</span>
                    <span className="text-zinc-300 font-medium">{prices.tva.toLocaleString()} F</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800">
                <div className="flex justify-between items-baseline mb-6">
                  <span className="text-base font-bold text-white">Total TTC</span>
                  <span className="text-2xl font-extrabold text-white bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                    {prices.ttc.toLocaleString()} F
                  </span>
                </div>
                <a 
                  href="#contact"
                  className="block text-center w-full rounded-xl bg-white px-4 py-3 text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-200 transition-all"
                >
                  Bloquer ce tarif & envoyer mon brief
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION PORTFOLIO / PROJETS CONNECTÉE */}
      <section id="projets" className="border-t border-zinc-900 px-6 py-20 sm:py-24 lg:px-8 bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">Portfolio</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nos dernières réalisations
            </p>
            <p className="mt-4 text-base text-zinc-400">
              Découvrez un aperçu des solutions numériques haut de gamme que nous avons conçues et développées. Cliquez sur un projet pour voir son étude de cas.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            
            {/* Projet 1 Connecté */}
            <Link href="/projets/teranga-style" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-700 hover:bg-zinc-900/20 transition-all duration-300 cursor-pointer">
              <div className="h-48 w-full bg-zinc-900 flex items-center justify-center border-b border-zinc-900">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">👕</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">E-Commerce / Branding</span>
                <h3 className="mt-2 text-xl font-bold text-white group-hover:text-zinc-200">Teranga Style</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Boutique en ligne responsive dotée d'une expérience d'achat fluide et d'une identité visuelle premium pour valoriser la mode d'exception.
                </p>
                <span className="text-xs font-semibold text-white mt-4 inline-flex items-center gap-1 group-hover:underline">Voir l'étude de cas →</span>
              </div>
            </Link>

            {/* Projet 2 Connecté */}
            <Link href="/projets/apte-senegal" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-700 hover:bg-zinc-900/20 transition-all duration-300 cursor-pointer">
              <div className="h-48 w-full bg-zinc-900 flex items-center justify-center border-b border-zinc-900">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">🛡️</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Plateforme Web / Institutionnel</span>
                <h3 className="mt-2 text-xl font-bold text-white group-hover:text-zinc-200">APTE Sénégal</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Conception architecturale et développement complet d'une vitrine numérique hautement performante et structurée pour l'organisation.
                </p>
                <span className="text-xs font-semibold text-white mt-4 inline-flex items-center gap-1 group-hover:underline">Voir l'étude de cas →</span>
              </div>
            </Link>

            {/* Projet 3 Connecté */}
            <Link href="/projets/bsd-immobilier" className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 hover:border-zinc-700 hover:bg-zinc-900/20 transition-all duration-300 cursor-pointer">
              <div className="h-48 w-full bg-zinc-900 flex items-center justify-center border-b border-zinc-900">
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">🏢</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Web Vitrine / Immobilier</span>
                <h3 className="mt-2 text-xl font-bold text-white group-hover:text-zinc-200">BSD Immobilier</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                  Interface web vitrine haute performance et design d'exception dédié à l'immobilier de standing et à la gestion de propriétés.
                </p>
                <span className="text-xs font-semibold text-white mt-4 inline-flex items-center gap-1 group-hover:underline">Voir l'étude de cas →</span>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* 6. SECTION CONTACT */}
      <section id="contact" className="border-t border-zinc-900 px-6 py-20 sm:py-24 lg:px-8 bg-zinc-950">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold tracking-wider text-zinc-400 uppercase">Contact</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Parlons de votre projet</p>
          <p className="mt-4 text-base text-zinc-400">
            Prêt à faire passer votre présence numérique au niveau supérieur ? Remplissez ce formulaire et nous reviendrons vers vous rapidement.
          </p>
          
          <form className="mt-12 text-left space-y-6 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-400">Adresse Email</label>
              <input
                type="email"
                id="email"
                className="mt-2 block w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-600 focus:border-white focus:ring-0 focus:outline-none transition-colors"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-400">Votre Message</label>
              <textarea
                id="message"
                rows={4}
                className="mt-2 block w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-600 focus:border-white focus:ring-0 focus:outline-none transition-colors resize-none"
                placeholder="Décrivez brièvement votre projet..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <button
              type="submit"
              onClick={(e) => {
                e.preventDefault();
                alert(`Demande reçue pour un montant estimé de ${prices.ttc.toLocaleString()} F TTC ! Nitt 2.0 vous recontactera.`);
              }}
              className="w-full rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-zinc-950 shadow-sm hover:bg-zinc-200 transition-all cursor-pointer"
            >
              Envoyer la demande
            </button>
          </form>
        </div>
      </section>

      {/* 7. PIED DE PAGE */}
      <footer className="border-t border-zinc-900 py-8 bg-zinc-950 text-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Nitt 2.0. Tous droits réservés.</p>
      </footer>

    </main>
  );
}