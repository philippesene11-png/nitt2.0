import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // On extrait les données envoyées par le formulaire de l'agence
    const body = await request.json();
    const { email, message, estimatedPrice } = body;

    // VALIDATION DE SÉCURITÉ DE BASE
    if (!email || !message) {
      return NextResponse.json(
        { success: false, error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    // ─── ZONE DE LOGS (VISIBLE DANS TON TERMINAL MAC) ─────────────────────────
    // C'est ici que la magie opère. Pour l'instant, on l'affiche dans ton terminal.
    // Plus tard, on pourra y brancher un service comme Resend pour envoyer un vrai mail.
    console.log("=============== NOUVEAU BRIEF CLIENT RECEU ===============");
    console.log(`📧 De la part de : ${email}`);
    console.log(`💰 Budget estimé via simulateur : ${estimatedPrice.toLocaleString()} F TTC`);
    console.log(`📝 Message / Brief technique :`);
    console.log(message);
    console.log("==========================================================");

    // On renvoie une réponse positive au navigateur du client
    return NextResponse.json({ 
      success: true, 
      message: "Votre brief a bien été transmis à l'équipe Nitt 2.0 !" 
    });

  } catch (error) {
    console.error("Erreur API Contact:", error);
    return NextResponse.json(
      { success: false, error: "Une erreur interne est survenue." },
      { status: 500 }
    );
  }
}