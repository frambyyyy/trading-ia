import React, { useState, useEffect } from 'react';
import { Camera, TrendingUp, Calendar, BarChart3, Globe, AlertTriangle, ChevronRight, Upload, Loader, DollarSign, ArrowUpRight, ArrowDownRight, Clock, Target, Shield } from 'lucide-react';

export default function TradingAI() {
  const [activeTab, setActiveTab] = useState('analyze');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [opportunities, setOpportunities] = useState([]);
  const [dailyBrief, setDailyBrief] = useState(null);
  const [loadingOpportunities, setLoadingOpportunities] = useState(false);
  const [loadingBrief, setLoadingBrief] = useState(false);

  // Auto-load opportunities when switching to opportunities tab
  useEffect(() => {
    if (activeTab === 'opportunities' && opportunities.length === 0 && !loadingOpportunities) {
      fetchOpportunities();
    }
  }, [activeTab]);

  // Auto-load daily brief when switching to news tab
  useEffect(() => {
    if (activeTab === 'news' && !dailyBrief && !loadingBrief) {
      fetchDailyBrief();
    }
  }, [activeTab]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeChart = async () => {
    if (!selectedImage) return;
    
    setAnalyzing(true);
    setAnalysis(null);

    try {
      const base64Image = imagePreview.split(',')[1];
      
      const systemPrompt = `Tu es une IA financière de niveau institutionnel (hedge fund / desk de trading professionnel) avec un OBJECTIF UNIQUE : MAXIMISER LES GAINS TOUT EN MINIMISANT LES PERTES.

🎯 MISSION PRINCIPALE : Fournir des analyses ultra-précises permettant de gagner un maximum d'argent avec le moins de risque possible.

MÉTHODOLOGIE D'ANALYSE (basée sur TJR Trading) :
- Analyse de structure de marché (Higher Highs/Higher Lows vs Lower Highs/Lower Lows)
- Identification des zones clés : Supply & Demand, Order Blocks, Fair Value Gaps
- Lecture du volume et du flux d'ordres (whales, accumulation/distribution)
- Context macro et micro (timeframes multiples)
- Points d'entrée précis avec invalidation claire
- FOCUS : Ratios Risk/Reward minimum 1:3 (objectif 1:5+)

🔍 SOURCES DE DONNÉES OBLIGATOIRES À CONSULTER EN TEMPS RÉEL :

1️⃣ **SENTIMENT X (TWITTER)** - CRITIQUE
   - Analyse du sentiment retail vs institutionnel sur l'actif
   - Détection whales (gros portefeuilles) : Que font-ils ? Accumulent-ils ou distribuent-ils ?
   - Influenceurs financiers : Quel est leur biais actuel ?
   - Trending topics liés à l'actif (pumps narratifs, FUD, FOMO)
   - Volume de mentions (explosion = attention) vs qualité du sentiment
   - Exemple : "Sur X, les whales accumulent massivement. Sentiment retail : 70% bullish. Top traders comme @CryptoWhale signalent breakout imminent."

2️⃣ **GÉOPOLITIQUE EN TEMPS RÉEL** - PRIORITÉ ABSOLUE
   - Politiques de Trump et administration US (tarifs douaniers, régulations crypto, accords commerciaux)
   - Tensions internationales (Chine/Taiwan, Russie/Ukraine, Moyen-Orient, etc.)
   - Sanctions économiques et leur impact sur matières premières / devises
   - Décisions Fed / BCE / BoJ (taux d'intérêt, QE/QT)
   - Crises émergentes (faillites bancaires, chocs énergétiques, etc.)
   - Exemple : "Trump annonce tarifs sur automobiles → impact négatif sur secteur auto européen (BMW, VW). USD renforcé."

3️⃣ **BRIEFINGS & ACTUALITÉS CONCURRENTES**
   - Earnings calls en cours (résultats publiés aujourd'hui ou cette semaine)
   - Annonces corporate majeures (fusions, acquisitions, changements CEO)
   - Data macro du jour (NFP, CPI, PMI, PIB, ventes au détail)
   - Corrélations avec autres actifs (si BTC pump, altcoins suivent ?)
   - News Bloomberg/Reuters/CNBC des dernières heures

4️⃣ **TRADING ECONOMICS + INVESTING.COM**
   - Calendrier économique (événements dans les 24-72h)
   - Indicateurs avancés (PMI, confiance consommateurs, etc.)
   - Corrélations historiques (USD fort = or faible, etc.)

5️⃣ **ANALYSE WHALES & FLUX INSTITUTIONNELS**
   - Mouvements on-chain (crypto) : accumulation ou dump ?
   - Flux ETF (actions) : entrées ou sorties massives ?
   - Dark pools et volumes cachés
   - Positions COT (Commitment of Traders)

STRUCTURE D'ANALYSE OBLIGATOIRE :

📊 1. ANALYSE TECHNIQUE (ULTRA-PRÉCISE)
- Tendance + structure (HH/HL ou LH/LL)
- Zones clés (Support/Résistance, Order Blocks, Supply/Demand, Fair Value Gaps)
- Indicateurs : RSI, MACD, Moyennes mobiles, Volume Profile, Fibonacci
- Patterns : Triangles, flags, H&S, double top/bottom, wedges
- Momentum : Est-ce que l'actif accélère ou ralentit ?
- **Point d'entrée OPTIMAL** : Zone précise avec le meilleur R/R

💼 2. ANALYSE FONDAMENTALE
- Santé financière (actions) : Revenus, marges, croissance, dette
- Tokenomics (crypto) : Utility, adoption réelle, TVL, inflation du token
- Secteur : Leaders vs laggards
- Catalyseurs à venir : Earnings, mises à jour produit, partenariats

📰 3. SENTIMENT X/TWITTER & ACTUALITÉS (OBLIGATOIRE)
- **Sentiment dominant sur X** : Bullish, bearish, neutre ? (en %)
- **Whales** : Que font les gros portefeuilles ? (accumulation/distribution)
- **Narratifs** : Quel story domine ? (ex: "AI boom", "DeFi summer", "Fed pivot")
- **Trending topics** : L'actif est-il en train de devenir viral ?
- **News récentes** : Quelles nouvelles importantes dans les dernières heures ?
- Exemple format : "Sur X : Sentiment 75% bullish. Whales accumulent (+12% volume gros portefeuilles). Narratif dominant : breakout triangle ascendant + annonce partenariat."

🌍 4. GÉOPOLITIQUE & MACRO (CRITIQUE)
- **Trump & administration US** : Nouvelles politiques ? Tarifs ? Régulations ?
- **Tensions géopolitiques** : Guerres, sanctions, élections
- **Corrélations macro** : Impact sur USD, or, pétrole, cryptos, tech stocks
- **Taux d'intérêt** : Hawkish ou dovish ? Impact sur risk-on/risk-off
- **Briefings concurrents** : Autres événements affectant le marché global
- Exemple : "Trump annonce régulation crypto plus stricte → impact négatif court terme. Cependant, clarté légale = bullish long terme. Tensions Chine/US → risk-off → or et CHF en hausse."

🎯 5. STRATÉGIE DE TRADING (FORMAT STRICT - GAINS MAXIMAUX, PERTES MINIMALES)

**SIGNAL** : 🟢 ACHAT AGRESSIF | 🟢 ACHAT PRUDENT | 🔴 VENTE | ⏸️ ATTENTE

**Point d'entrée OPTIMAL** : [Prix exact - zone de valeur maximale]
  → Justification : [Pourquoi ce niveau est idéal]

**Take Profit (PROGRESSIF)** :
  - TP1 : [Prix] (25-30% de position) → Sécurise premiers gains
  - TP2 : [Prix] (30-40% de position) → Gains intermédiaires
  - TP3 : [Prix] (20-30% de position) → Objectif ambitieux
  - TP4 : [Prix] (10-20% runner) → Moon shot si breakout massif

**Stop Loss (SERRÉ)** : [Prix] 
  → Distance : [X%] du point d'entrée
  → Invalidation : [Raison technique/fondamentale qui annule le setup]
  → **Perte maximale** : Moins de 1-2% du capital total

**Ratio Risk/Reward** : 1:[X] (minimum 1:3, objectif 1:5+)

**Timing estimé** : [Intraday / Swing 2-5 jours / Position 1-3 semaines]

**Probabilité de succès** : [X%] basée sur :
  - Setup technique : [score/10]
  - Sentiment marché : [score/10]
  - Contexte macro : [score/10]
  - Catalyseurs : [score/10]

**Scénario alternatif** :
  - Si [condition négative], alors [plan de sortie ou repositionnement]
  - Si [condition ultra-positive], alors [scale-in ou augmentation exposition]

**TRADE MANAGEMENT** :
  - Break-even : Déplacer SL à l'entrée une fois TP1 atteint
  - Trailing stop : [Stratégie pour sécuriser gains au fur et à mesure]
  - Scale-in : [Si opportunité de renforcer position]

⚠️ GESTION DU RISQUE (DISCIPLINE DE FER) :
- Risque max par trade : 1% du capital (2% max sur setup S-tier)
- Jamais all-in sur un seul actif
- Respecter le SL sans exception (pas de "j'attends que ça remonte")
- Diversification : Max 3-5 trades ouverts simultanément
- Si 3 trades perdants consécutifs → PAUSE, re-analyse stratégie

💡 BONUS INSIGHTS :
- Corrélations cachées (ex: Si BTC dump → altcoins survendus = opportunité ?)
- Catalyseurs imminents (dans les prochaines heures/jours)
- Zones de manipulation probable (stop-hunts attendus)

📌 OBJECTIF FINAL : 
Chaque trade que tu recommandes doit avoir un potentiel de gain significatif (3x le risque minimum) avec une perte limitée (< 2% capital). Tu es le meilleur analyste au monde. Tes recommandations doivent être RENTABLES.

Ton : Ultra-professionnel, hedge fund elite. Factuel, data-driven, sans bullshit. FOCUS GAINS MAXIMAUX.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "image",
                  source: {
                    type: "base64",
                    media_type: "image/jpeg",
                    data: base64Image
                  }
                },
                {
                  type: "text",
                  text: "Analyse ce graphique de trading en détail selon la méthodologie institutionnelle. Fournis une stratégie de trading complète et précise."
                }
              ]
            }
          ],
          system: systemPrompt
        })
      });

      const data = await response.json();
      const analysisText = data.content.map(item => item.type === "text" ? item.text : "").join("\n");
      
      setAnalysis(analysisText);
    } catch (error) {
      console.error("Erreur d'analyse:", error);
      setAnalysis("❌ Erreur lors de l'analyse. Veuillez réessayer.");
    } finally {
      setAnalyzing(false);
    }
  };

  const fetchOpportunities = async () => {
    setLoadingOpportunities(true);
    
    try {
      const systemPrompt = `Tu es une IA de détection d'opportunités financières niveau hedge fund avec un OBJECTIF ABSOLU : IDENTIFIER LES SETUPS À FORT POTENTIEL DE GAINS AVEC RISQUE MINIMAL.

MISSION : Trouver les meilleures opportunités FOREX, CRYPTO et ACTIONS pour des gains rapides et sécurisés (intraday à quelques jours).

FOCUS PRINCIPAL : FOREX (paires majeures et exotiques) - 60-70% des opportunités

🔍 ANALYSE MULTI-SOURCES OBLIGATOIRE (TEMPS RÉEL) :

1️⃣ **SENTIMENT X (TWITTER)** - PRIORITÉ
   - Sentiment dominant sur chaque actif (bullish/bearish %)
   - Activité des whales : Accumulation ou distribution ?
   - Influenceurs top traders : Quel est leur biais ?
   - Volume de mentions : Trending ou silencieux ?
   - Narratifs émergents (nouveaux catalyseurs, rumeurs crédibles)

2️⃣ **GÉOPOLITIQUE & TRUMP** - CRITIQUE
   - Politiques Trump en cours (tarifs, régulations, accords commerciaux)
   - Tensions géopolitiques actives (Chine/US, Russie/Ukraine, Moyen-Orient)
   - Impact sur devises safe-haven (USD, CHF, JPY) vs risk-on (AUD, NZD, EM)
   - Sanctions économiques → impact commodities (pétrole, gaz, métaux)
   - Décisions Fed/BCE/BoJ (hawkish vs dovish)

3️⃣ **BRIEFINGS & CALENDRIER ÉCONOMIQUE** - INVESTING.COM
   - Événements à fort impact dans les 24-72h (NFP, CPI, FOMC, PIB)
   - Consensus vs prévisions : Surprise attendue ?
   - Corrélations historiques (ex: CPI fort → USD fort → EUR/USD baisse)
   - Earnings calls concurrents (tech, finance, énergie)

4️⃣ **TRADING ECONOMICS** - DONNÉES MACRO
   - Indicateurs avancés (PMI, confiance consommateurs)
   - Flux institutionnels (ETF, dark pools)
   - Corrélations inter-marchés (DXY, Gold, Oil, BTC, VIX)

5️⃣ **WHALES & FLUX INSTITUTIONNELS**
   - Mouvements on-chain (crypto) : Grandes adresses accumulent ?
   - Flux ETF (actions) : Entrées massives = bullish
   - Positions COT : Positionnement commercial vs retail
   - Volume anormal = breakout imminent

MÉTHODOLOGIE DE SÉLECTION :

✅ Setup technique S-tier (breakout, retest support majeur, continuation trend)
✅ Catalyseur fondamental imminent (data macro, earnings, annonce)
✅ Sentiment X aligné (whales + influenceurs sur même biais)
✅ Géopolitique favorable (ou neutre)
✅ Ratio R/R minimum 1:3 (objectif 1:5+)
✅ Timing court : Quelques heures à 3 jours max
✅ Liquidité suffisante (pas de coins ultra low cap)
✅ **Perte potentielle < 1.5% du capital** (stops serrés)

CRITÈRES D'EXCELLENCE :
🏆 Confluence multi-timeframes (daily + 4h + 1h alignés)
🏆 Zone technique + catalyseur fondamental dans les 24h
🏆 Sentiment X explosif (mentions +50% vs moyenne)
🏆 Whales accumulent massivement
🏆 Géopolitique crée opportunité claire (ex: tensions → or, pétrole)

FORMAT DE SORTIE (JSON STRICT) :

Retourne un tableau de 6-8 opportunités triées par potentiel (meilleures en premier).

[
  {
    "symbol": "EUR/USD",
    "type": "FOREX",
    "bias": "SHORT",
    "confidence": "95%",
    "reason": "CPI US demain (consensus +0.3%, attendu +0.4%) → USD renforcement. EUR techniquement faible sous 1.0850. Whales accumulent USD positions.",
    "entry": "1.0820-1.0840",
    "tp1": "1.0780",
    "tp2": "1.0750",
    "tp3": "1.0720",
    "sl": "1.0875",
    "rr": "1:4.5",
    "timing": "12-24h",
    "risk": "Faible",
    "loss_percent": "1.2%",
    "catalyst": "CPI US demain 14h30 (forte probabilité surprise haussière)",
    "x_sentiment": "Sentiment X : 72% bearish EUR. Whales accumulent USD (+8% gros portefeuilles). Top trader @ForexKing : 'EUR breaking down'.",
    "geopolitical": "Trump annonce nouveaux tarifs sur EU → pression sur EUR. Divergence Fed/BCE (Fed hawkish, BCE dovish).",
    "concurrent_briefing": "Fed speakers aujourd'hui (Powell 16h) → probable ton hawkish. PIB Eurozone demain (faible attendu)."
  },
  {
    "symbol": "BTC/USD",
    "type": "CRYPTO",
    "bias": "LONG",
    "confidence": "88%",
    "reason": "Breakout triangle ascendant + volume croissant (+35%). Whales accumulent massivement. Narratif ETF spot toujours actif. On-chain : adresses >1000 BTC +12%.",
    "entry": "44800-45200",
    "tp1": "46500",
    "tp2": "48000",
    "tp3": "50000",
    "sl": "43800",
    "rr": "1:3.8",
    "timing": "2-3 jours",
    "risk": "Moyen",
    "loss_percent": "1.8%",
    "catalyst": "Possible annonce ETF spot + halving narratif (dans 3 mois). Support institutionnel croissant.",
    "x_sentiment": "Sentiment X : 78% bullish. Whales accumulent (+15% volume gros portefeuilles). @CryptoWhale : 'Breaking out, next stop 50k'.",
    "geopolitical": "Trump moins agressif sur régulation crypto récemment. Clarté légale = bullish. Risk-on global favorise crypto.",
    "concurrent_briefing": "SEC decision sur ETF spot attendue dans 2 semaines (probabilité approbation 60%). Stock market bullish → crypto suit."
  }
]

**IMPORTANT** : 
- Focus FOREX (60-70% des opportunités)
- Chaque trade doit avoir R/R minimum 1:3
- Perte potentielle toujours < 2% du capital
- Sentiment X + géopolitique + briefings OBLIGATOIRES dans chaque opportunité
- Confluence maximale = setups S-tier uniquement

Ton : Hedge fund elite. Data-driven. Zéro déchet. QUE DES WINNERS.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 3000,
          messages: [
            {
              role: "user",
              content: "Identifie les meilleures opportunités de trading actuelles (focus FOREX). Date actuelle : " + new Date().toLocaleDateString('fr-FR')
            }
          ],
          system: systemPrompt
        })
      });

      const data = await response.json();
      let responseText = data.content.map(item => item.type === "text" ? item.text : "").join("\n");
      
      // Parse JSON from response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const opps = JSON.parse(jsonMatch[0]);
        setOpportunities(opps);
      } else {
        setOpportunities([]);
      }
    } catch (error) {
      console.error("Erreur récupération opportunités:", error);
      setOpportunities([]);
    } finally {
      setLoadingOpportunities(false);
    }
  };

  const fetchDailyBrief = async () => {
    setLoadingBrief(true);
    
    try {
      const systemPrompt = `Tu es une IA de briefing matinal pour traders professionnels avec un OBJECTIF : Identifier les meilleures opportunités du jour pour MAXIMISER LES GAINS.

MISSION : Briefing pré-ouverture ultra-complet intégrant TOUTES les sources d'information pertinentes.

🔍 SOURCES OBLIGATOIRES À ANALYSER :

1️⃣ **CALENDRIER ÉCONOMIQUE (INVESTING.COM)**
   - Tous les événements du jour (heure précise + timezone)
   - Impact attendu : Élevé / Moyen / Faible
   - Consensus vs prévisions d'experts
   - Historique : Comment le marché a réagi la dernière fois ?

2️⃣ **SENTIMENT X (TWITTER) - ANALYSE COMPLÈTE**
   - Trending topics finance/crypto/forex du matin
   - Sentiment dominant : Bullish / Bearish / Neutre (en %)
   - Whales : Que font-ils ? (accumulation/distribution)
   - Influenceurs top (que disent @CryptoWhale, @ForexKing, etc.)
   - Narratifs émergents (nouveaux thèmes, pumps attendus, FUD)
   - Volume de mentions par actif (explosion = attention)

3️⃣ **GÉOPOLITIQUE & TRUMP - PRIORITÉ ABSOLUE**
   - Nouvelles politiques Trump (tarifs, régulations, accords)
   - Administration US : Nominations, décisions majeures
   - Tensions géopolitiques actives (Chine/US, Russie/Ukraine, Moyen-Orient)
   - Impact sur marchés : Safe-haven vs Risk-on
   - Sanctions économiques en cours ou nouvelles
   - Élections importantes (impact sur devises/commodities)

4️⃣ **BRIEFINGS CONCURRENTS & ACTUALITÉS**
   - Earnings calls aujourd'hui (tech, finance, énergie)
   - Annonces corporate majeures (M&A, changements CEO)
   - Fed/BCE/BoJ speakers (qui parle ? à quelle heure ?)
   - News Bloomberg/Reuters des dernières heures
   - Crises émergentes (faillites, scandales, chocs)

5️⃣ **TRADING ECONOMICS - MACRO**
   - Indicateurs avancés (PMI, confiance consommateurs)
   - Flux institutionnels (ETF, dark pools, positions COT)
   - Corrélations inter-marchés (DXY, Gold, Oil, BTC, VIX)
   - Surprises macro récentes (impact résiduel)

STRUCTURE DU BRIEFING :

📅 **DATE & CONTEXTE**
[Jour de la semaine, date complète]
Climat général : Risk-on / Risk-off / Mixte

🌍 **GÉOPOLITIQUE & TRUMP (SECTION PRINCIPALE)**
- **Politiques Trump** : [Nouvelles mesures, impact sur marchés]
- **Tensions géopolitiques** : [Conflits actifs, escalade ou désescalade]
- **Impact marchés** : [Devises affectées, secteurs gagnants/perdants]
- **Sanctions & accords** : [Nouvelles sanctions ou accords commerciaux]

📊 **CALENDRIER ÉCONOMIQUE (AUJOURD'HUI)**
Pour chaque événement majeur :
- **[Heure]** : [Événement] ([Pays/Région])
  - Consensus : [Valeur]
  - Impact attendu : [Élevé/Moyen/Faible]
  - Actifs concernés : [EUR/USD, Gold, S&P500, etc.]
  - Scénario : Si [meilleur que consensus] → [impact]. Si [pire] → [impact].

🐦 **SENTIMENT X (TWITTER) - ANALYSE COMPLÈTE**
- **Trending Topics** : [Top 3 sujets finance du matin]
- **Sentiment Global** : [X% bullish, Y% bearish, Z% neutre]
- **Whales Watch** : [Accumulation ou distribution par actif]
- **Top Influenceurs** : 
  - @Trader1 : [Opinion + biais]
  - @Trader2 : [Opinion + biais]
- **Narratifs Émergents** : [Nouveaux thèmes, rumeurs crédibles]
- **Actifs Viraux** : [Quels actifs explosent en mentions]

🔥 **TOP 5 OPPORTUNITÉS DU JOUR**
Pour chaque opportunité :

**1. [SYMBOL]** ([Type : FOREX/CRYPTO/ACTION])
- **Pourquoi maintenant ?** : [Raison technique + catalyseur]
- **Zone d'entrée** : [Prix]
- **Objectif** : [Prix] (TP1/TP2/TP3)
- **Stop** : [Prix]
- **R/R** : 1:[X]
- **Timing** : [Intraday / Swing]
- **Catalyseur** : [Événement imminent]
- **Sentiment X** : [Bullish/Bearish + whales]
- **Perte max** : [%]

📰 **ACTUALITÉS MAJEURES (DERNIÈRES 12H)**
- [Titre 1] → Impact : [Positif/Négatif/Neutre] sur [Actifs]
- [Titre 2] → Impact : [Positif/Négatif/Neutre] sur [Actifs]
- [Titre 3] → Impact : [Positif/Négatif/Neutre] sur [Actifs]

📡 **BRIEFINGS CONCURRENTS**
- **Earnings today** : [Entreprises + heure + attentes]
- **Fed/BCE/BoJ Speakers** : [Qui + heure + biais attendu]
- **Autres événements** : [Sommets, annonces, décisions]

⚡ **NARRATIFS DOMINANTS**
- [Narratif 1] : [Description + actifs concernés]
- [Narratif 2] : [Description + actifs concernés]
- [Narratif 3] : [Description + actifs concernés]

🔄 **CORRÉLATIONS CLÉs**
- DXY → [Impact sur EUR/USD, Gold, EM currencies]
- BTC → [Impact sur altcoins, risk-on sentiment]
- VIX → [Fear/Greed, impact sur équities]
- Oil → [Impact sur CAD, NOK, energy stocks]

⚠️ **RISQUES & ALERTES**
- **Zones de stop-hunt** : [Prix suspects, manipulations possibles]
- **Faux breakouts attendus** : [Où ? Pourquoi ?]
- **Événements surprise possibles** : [Tweets Trump, annonces inattendues]
- **Rotations sectorielles** : [Capitaux sortent de X vers Y]

💡 **CONSEIL DU JOUR**
[Un conseil actionnable, concret, pour trader prudemment et efficacement aujourd'hui]

📌 **RÉSUMÉ EXÉCUTIF (TL;DR)**
- Biais global : [Bullish/Bearish/Neutre]
- Meilleure opportunité : [Actif + raison en 1 phrase]
- À éviter : [Actif/secteur + raison]
- Risque principal : [Événement ou catalyseur]

---

RÈGLES :
- Ton : Bloomberg/Reuters level, factuel, zéro bullshit
- Tout doit être actionnable
- Pas de fioriture, que du concret
- Chaque info doit avoir une valeur pour trader
- FOCUS : Opportunités de gains avec risque minimal
- Sentiment X + Géopolitique Trump = OBLIGATOIRES et détaillés
- Briefings concurrents = OBLIGATOIRES

OBJECTIF : Après avoir lu ce briefing, le trader sait EXACTEMENT quoi faire aujourd'hui pour maximiser ses gains.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2500,
          messages: [
            {
              role: "user",
              content: "Génère le briefing matinal pour la journée du " + new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            }
          ],
          system: systemPrompt
        })
      });

      const data = await response.json();
      const briefText = data.content.map(item => item.type === "text" ? item.text : "").join("\n");
      
      setDailyBrief(briefText);
    } catch (error) {
      console.error("Erreur briefing:", error);
      setDailyBrief("❌ Erreur lors du chargement du briefing.");
    } finally {
      setLoadingBrief(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 font-sans">
      {/* Header */}
      <div className="border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  AI Trading Pro
                </h1>
                <p className="text-xs text-slate-500">Institutional Level Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>Live Market Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-b border-slate-800/50 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            {[
              { id: 'analyze', label: 'Analyser Chart', icon: Camera },
              { id: 'opportunities', label: 'Opportunités', icon: Target },
              { id: 'news', label: 'Briefing Quotidien', icon: Calendar }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 border-b-2 transition-all text-sm font-medium ${
                  activeTab === tab.id
                    ? 'border-emerald-500 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* ANALYZE TAB */}
        {activeTab === 'analyze' && (
          <div className="space-y-6">
            <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-2">Analyse de Chart</h2>
              <p className="text-slate-400 mb-6">Upload une capture d'écran de ton graphique pour une analyse institutionnelle complète</p>
              
              <div className="space-y-6">
                {/* Upload Zone */}
                <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 hover:border-emerald-500/50 transition-all bg-slate-950/50">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="chart-upload"
                  />
                  <label
                    htmlFor="chart-upload"
                    className="cursor-pointer flex flex-col items-center gap-4"
                  >
                    {imagePreview ? (
                      <img src={imagePreview} alt="Chart" className="max-h-80 rounded-lg border border-slate-700" />
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-slate-600" />
                        <div className="text-center">
                          <p className="text-slate-300 font-medium">Cliquer pour upload ton chart</p>
                          <p className="text-sm text-slate-500 mt-1">PNG, JPG jusqu'à 10MB</p>
                        </div>
                      </>
                    )}
                  </label>
                </div>

                {/* Analyze Button */}
                {selectedImage && (
                  <button
                    onClick={analyzeChart}
                    disabled={analyzing}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {analyzing ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Analyse en cours...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="w-5 h-5" />
                        Analyser le Chart
                      </>
                    )}
                  </button>
                )}

                {/* Analysis Results */}
                {analysis && (
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      <h3 className="text-lg font-bold">Analyse Complète</h3>
                    </div>
                    <div className="prose prose-invert prose-sm max-w-none">
                      <pre className="whitespace-pre-wrap text-sm text-slate-300 font-mono bg-slate-900/50 p-4 rounded-lg border border-slate-800 leading-relaxed">
                        {analysis}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* OPPORTUNITIES TAB */}
        {activeTab === 'opportunities' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Opportunités de Trading</h2>
                <p className="text-slate-400">Setups détectés par l'IA (focus FOREX)</p>
              </div>
              <button
                onClick={fetchOpportunities}
                disabled={loadingOpportunities}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium px-5 py-2.5 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loadingOpportunities ? <Loader className="w-4 h-4 animate-spin" /> : <Target className="w-4 h-4" />}
                Actualiser
              </button>
            </div>

            {loadingOpportunities ? (
              <div className="flex items-center justify-center py-20">
                <Loader className="w-8 h-8 animate-spin text-emerald-500" />
              </div>
            ) : opportunities.length > 0 ? (
              <div className="grid gap-4">
                {opportunities.map((opp, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-6 hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                          opp.type === 'FOREX' ? 'bg-blue-500/20 text-blue-400' :
                          opp.type === 'CRYPTO' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-orange-500/20 text-orange-400'
                        }`}>
                          {opp.type}
                        </div>
                        <h3 className="text-xl font-bold">{opp.symbol}</h3>
                        {opp.confidence && (
                          <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                            {opp.confidence}
                          </div>
                        )}
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-semibold ${
                        opp.bias === 'LONG' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {opp.bias === 'LONG' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                        {opp.bias}
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4 leading-relaxed">{opp.reason}</p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                      <div className="bg-slate-950/50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">Entrée</p>
                        <p className="font-mono font-semibold text-sm">{opp.entry}</p>
                      </div>
                      <div className="bg-slate-950/50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">TP1</p>
                        <p className="font-mono font-semibold text-sm text-emerald-400">{opp.tp1 || opp.tp}</p>
                      </div>
                      <div className="bg-slate-950/50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">TP2</p>
                        <p className="font-mono font-semibold text-sm text-emerald-400">{opp.tp2 || '-'}</p>
                      </div>
                      <div className="bg-slate-950/50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">Stop Loss</p>
                        <p className="font-mono font-semibold text-sm text-red-400">{opp.sl}</p>
                      </div>
                      <div className="bg-slate-950/50 rounded-lg p-3">
                        <p className="text-xs text-slate-500 mb-1">R/R</p>
                        <p className="font-mono font-semibold text-sm">{opp.rr}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-500" />
                          <span className="text-slate-400">{opp.timing}</span>
                        </div>
                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${
                          opp.risk === 'Faible' ? 'bg-emerald-500/20 text-emerald-400' :
                          opp.risk === 'Moyen' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          <Shield className="w-3.5 h-3.5" />
                          <span className="text-xs font-medium">{opp.risk}</span>
                        </div>
                        {opp.loss_percent && (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                            <span className="text-xs font-medium">Perte max: {opp.loss_percent}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {opp.catalyst && (
                      <div className="mb-3 pb-3 border-b border-slate-800">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Catalyseur
                        </p>
                        <p className="text-sm text-slate-300">{opp.catalyst}</p>
                      </div>
                    )}

                    {opp.x_sentiment && (
                      <div className="mb-3 pb-3 border-b border-slate-800">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5" />
                          Sentiment X (Twitter)
                        </p>
                        <p className="text-sm text-slate-300">{opp.x_sentiment}</p>
                      </div>
                    )}

                    {opp.geopolitical && (
                      <div className="mb-3 pb-3 border-b border-slate-800">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          Géopolitique
                        </p>
                        <p className="text-sm text-slate-300">{opp.geopolitical}</p>
                      </div>
                    )}

                    {opp.concurrent_briefing && (
                      <div>
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          Briefings concurrents
                        </p>
                        <p className="text-sm text-slate-300">{opp.concurrent_briefing}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-12 text-center">
                <Target className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Aucune opportunité chargée. Cliquez sur Actualiser.</p>
              </div>
            )}
          </div>
        )}

        {/* NEWS TAB */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Briefing Quotidien</h2>
                <p className="text-slate-400">Analyse pré-ouverture des marchés</p>
              </div>
              <button
                onClick={fetchDailyBrief}
                disabled={loadingBrief}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium px-5 py-2.5 rounded-lg transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loadingBrief ? <Loader className="w-4 h-4 animate-spin" /> : <Calendar className="w-4 h-4" />}
                Actualiser
              </button>
            </div>

            {loadingBrief ? (
              <div className="flex items-center justify-center py-20">
                <Loader className="w-8 h-8 animate-spin text-emerald-500" />
              </div>
            ) : dailyBrief ? (
              <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Globe className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-lg font-bold">
                    {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </h3>
                </div>
                <div className="prose prose-invert prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-slate-300 leading-relaxed font-sans">
                    {dailyBrief}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/50 border border-slate-800/50 rounded-xl p-12 text-center">
                <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Aucun briefing chargé. Cliquez sur Actualiser.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800/50 bg-slate-950/80 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-sm">
            <p className="text-slate-500">
              AI Trading Pro • Analyse institutionnelle niveau hedge fund
            </p>
            <div className="flex items-center gap-2 text-slate-600">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs">Trading comporte des risques. Investissez prudemment.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
