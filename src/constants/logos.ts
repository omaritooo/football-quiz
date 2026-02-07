const CDN_BASE =
  "https://cdn.jsdelivr.net/gh/luukhopman/football-logos@master/logos";

// Logo dimensions: 139x181px (ratio ~1:1.3, portrait)
export const LOGO_DIMENSIONS = {
  width: 139,
  height: 181,
  ratio: 139 / 181, // ~0.77
};

type ClubInfo = {
  filename: string;
  name: string;
};

type LeagueInfo = {
  folder: string;
  clubs: Record<string, ClubInfo>;
};

// Organized by country -> league info + clubs
const clubsByCountry: Record<string, LeagueInfo> = {
  england: {
    folder: "England - Premier League",
    clubs: {
      arsenal: { filename: "Arsenal FC", name: "Arsenal" },
      "aston-villa": { filename: "Aston Villa", name: "Aston Villa" },
      bournemouth: { filename: "AFC Bournemouth", name: "Bournemouth" },
      brentford: { filename: "Brentford FC", name: "Brentford" },
      brighton: { filename: "Brighton & Hove Albion", name: "Brighton" },
      burnley: { filename: "Burnley FC", name: "Burnley" },
      chelsea: { filename: "Chelsea FC", name: "Chelsea" },
      "crystal-palace": { filename: "Crystal Palace", name: "Crystal Palace" },
      everton: { filename: "Everton FC", name: "Everton" },
      fulham: { filename: "Fulham FC", name: "Fulham" },
      leeds: { filename: "Leeds United", name: "Leeds United" },
      liverpool: { filename: "Liverpool FC", name: "Liverpool" },
      "man-city": { filename: "Manchester City", name: "Manchester City" },
      "man-utd": { filename: "Manchester United", name: "Manchester United" },
      newcastle: { filename: "Newcastle United", name: "Newcastle United" },
      "nottingham-forest": {
        filename: "Nottingham Forest",
        name: "Nottingham Forest",
      },
      sunderland: { filename: "Sunderland AFC", name: "Sunderland" },
      tottenham: { filename: "Tottenham Hotspur", name: "Tottenham" },
      "west-ham": { filename: "West Ham United", name: "West Ham" },
      wolves: { filename: "Wolverhampton Wanderers", name: "Wolves" },
    },
  },

  spain: {
    folder: "Spain - LaLiga",
    clubs: {
      alaves: { filename: "Deportivo Alavés", name: "Alavés" },
      athletic: { filename: "Athletic Bilbao", name: "Athletic Bilbao" },
      "atletico-madrid": {
        filename: "Atlético de Madrid",
        name: "Atlético Madrid",
      },
      barcelona: { filename: "FC Barcelona", name: "Barcelona" },
      betis: { filename: "Real Betis Balompié", name: "Real Betis" },
      celta: { filename: "Celta de Vigo", name: "Celta Vigo" },
      elche: { filename: "Elche CF", name: "Elche" },
      espanyol: { filename: "RCD Espanyol Barcelona", name: "Espanyol" },
      getafe: { filename: "Getafe CF", name: "Getafe" },
      girona: { filename: "Girona FC", name: "Girona" },
      levante: { filename: "Levante UD", name: "Levante" },
      mallorca: { filename: "RCD Mallorca", name: "Mallorca" },
      osasuna: { filename: "CA Osasuna", name: "Osasuna" },
      oviedo: { filename: "Real Oviedo", name: "Real Oviedo" },
      "rayo-vallecano": { filename: "Rayo Vallecano", name: "Rayo Vallecano" },
      "real-madrid": { filename: "Real Madrid", name: "Real Madrid" },
      "real-sociedad": { filename: "Real Sociedad", name: "Real Sociedad" },
      sevilla: { filename: "Sevilla FC", name: "Sevilla" },
      valencia: { filename: "Valencia CF", name: "Valencia" },
      villarreal: { filename: "Villarreal CF", name: "Villarreal" },
    },
  },

  germany: {
    folder: "Germany - Bundesliga",
    clubs: {
      augsburg: { filename: "FC Augsburg", name: "Augsburg" },
      bayern: { filename: "Bayern Munich", name: "Bayern Munich" },
      dortmund: { filename: "Borussia Dortmund", name: "Borussia Dortmund" },
      frankfurt: {
        filename: "Eintracht Frankfurt",
        name: "Eintracht Frankfurt",
      },
      freiburg: { filename: "SC Freiburg", name: "Freiburg" },
      gladbach: {
        filename: "Borussia Mönchengladbach",
        name: "Borussia Mönchengladbach",
      },
      hamburg: { filename: "Hamburger SV", name: "Hamburg" },
      heidenheim: { filename: "1.FC Heidenheim 1846", name: "Heidenheim" },
      hoffenheim: { filename: "TSG 1899 Hoffenheim", name: "Hoffenheim" },
      koln: { filename: "1.FC Köln", name: "Köln" },
      leipzig: { filename: "RB Leipzig", name: "RB Leipzig" },
      leverkusen: { filename: "Bayer 04 Leverkusen", name: "Bayer Leverkusen" },
      mainz: { filename: "1.FSV Mainz 05", name: "Mainz" },
      "st-pauli": { filename: "FC St. Pauli", name: "St. Pauli" },
      stuttgart: { filename: "VfB Stuttgart", name: "Stuttgart" },
      "union-berlin": { filename: "1.FC Union Berlin", name: "Union Berlin" },
      "werder-bremen": { filename: "SV Werder Bremen", name: "Werder Bremen" },
      wolfsburg: { filename: "VfL Wolfsburg", name: "Wolfsburg" },
    },
  },

  italy: {
    folder: "Italy - Serie A",
    clubs: {
      atalanta: { filename: "Atalanta BC", name: "Atalanta" },
      bologna: { filename: "Bologna FC 1909", name: "Bologna" },
      cagliari: { filename: "Cagliari Calcio", name: "Cagliari" },
      como: { filename: "Como 1907", name: "Como" },
      cremonese: { filename: "US Cremonese", name: "Cremonese" },
      fiorentina: { filename: "ACF Fiorentina", name: "Fiorentina" },
      genoa: { filename: "Genoa CFC", name: "Genoa" },
      inter: { filename: "Inter Milan", name: "Inter Milan" },
      juventus: { filename: "Juventus FC", name: "Juventus" },
      lazio: { filename: "SS Lazio", name: "Lazio" },
      lecce: { filename: "US Lecce", name: "Lecce" },
      milan: { filename: "AC Milan", name: "AC Milan" },
      napoli: { filename: "SSC Napoli", name: "Napoli" },
      parma: { filename: "Parma Calcio 1913", name: "Parma" },
      pisa: { filename: "Pisa Sporting Club", name: "Pisa" },
      roma: { filename: "AS Roma", name: "Roma" },
      sassuolo: { filename: "US Sassuolo", name: "Sassuolo" },
      torino: { filename: "Torino FC", name: "Torino" },
      udinese: { filename: "Udinese Calcio", name: "Udinese" },
      verona: { filename: "Hellas Verona", name: "Hellas Verona" },
    },
  },

  france: {
    folder: "France - Ligue 1",
    clubs: {
      angers: { filename: "Angers SCO", name: "Angers" },
      auxerre: { filename: "AJ Auxerre", name: "Auxerre" },
      brest: { filename: "Stade Brestois 29", name: "Brest" },
      "le-havre": { filename: "Le Havre AC", name: "Le Havre" },
      lens: { filename: "RC Lens", name: "Lens" },
      lille: { filename: "LOSC Lille", name: "Lille" },
      lorient: { filename: "FC Lorient", name: "Lorient" },
      lyon: { filename: "Olympique Lyon", name: "Lyon" },
      marseille: { filename: "Olympique Marseille", name: "Marseille" },
      metz: { filename: "FC Metz", name: "Metz" },
      monaco: { filename: "AS Monaco", name: "Monaco" },
      nantes: { filename: "FC Nantes", name: "Nantes" },
      nice: { filename: "OGC Nice", name: "Nice" },
      "paris-fc": { filename: "Paris FC", name: "Paris FC" },
      psg: { filename: "Paris Saint-Germain", name: "Paris Saint-Germain" },
      rennes: { filename: "Stade Rennais FC", name: "Rennes" },
      strasbourg: { filename: "RC Strasbourg Alsace", name: "Strasbourg" },
      toulouse: { filename: "FC Toulouse", name: "Toulouse" },
    },
  },
};

export const getClubLogo = (clubId: string, country?: string): string => {
  const normalizedId = clubId.toLowerCase();

  // If country is provided, look directly in that country
  if (country) {
    const league = clubsByCountry[country.toLowerCase()];
    if (league?.clubs[normalizedId]) {
      const club = league.clubs[normalizedId];
      return `${CDN_BASE}/${encodeURIComponent(league.folder)}/${encodeURIComponent(club.filename)}.png`;
    }
  }

  // Otherwise search all countries
  for (const [, league] of Object.entries(clubsByCountry)) {
    if (league.clubs[normalizedId]) {
      const club = league.clubs[normalizedId];
      return `${CDN_BASE}/${encodeURIComponent(league.folder)}/${encodeURIComponent(club.filename)}.png`;
    }
  }

  console.warn(`Club logo not found for: ${clubId}`);
  return `/logos/${clubId}.png`;
};

export const getFlag = (countryCode: string): string => {
  return `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
};

export const getClubName = (clubId: string): string => {
  const normalizedId = clubId.toLowerCase();

  for (const [, league] of Object.entries(clubsByCountry)) {
    if (league.clubs[normalizedId]) {
      return league.clubs[normalizedId].name;
    }
  }

  // Fallback: convert kebab-case to Title Case
  return clubId
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
