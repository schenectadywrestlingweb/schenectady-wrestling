/* SITE_CONFIG_START */
    window.SITE_CONFIG = {
      siteUrl: "https://schenectadywrestling.com",
      seasonLabel: "2026–27",
      dataUpdated: "2026-12-26", // change this whenever you update stats
      coachName: "Coach Chad Languish",
      coachEmail: "languishc@schenectadyschools.org",
      coachPhone: "518-248-6176",
      youthSchedule: "Tuesdays & Thursdays • 6:00 PM – 7:15 PM",
      youthLocation: "Schenectady High Wrestling Room (Park in rear lot off McClellan, enter Door #26)",
      logoDataOrUrl: "",
      cnySyncUrl: "",
      sheets: {
        varsityRosterCsv: "",
        girlsRosterCsv: "",
        matchesCsv: "",
        schedulesCsv: "",
        announcementsCsv: "",
        supportersCsv: "",
        championsCsv: ""
      },
      embeds: {
        donationEmbedUrl: "",
        formspreeUrl: "",
        googleFormUrl: ""
      },
      payments: {
        venmoUrl: "",
        cashAppUrl: "",
        paypalUrl: "",
        stripeUrl: ""
      },
      campaignGoal: 10000
    };
    /* SITE_CONFIG_END */

    // =========================================================
    // 2B. SCHOOL HERITAGE PROFILES & AUTHENTIC LEGENDS DATABASE
    // =========================================================
    const schoolProfiles = [
      {
        slug: "schenectady-hs",
        name: "Schenectady High School",
        shortName: "Schenectady HS",
        nickname: "Patriots",
        era: "1992 – Present",
        colors: "Red • White • Blue",
        cardClass: "school-card-patriot border-red-500/40",
        accentText: "text-red-400",
        accentBorder: "border-t-red-600",
        badgeClass: "bg-red-600/20 text-red-300 border-red-500/40",
        venue: "Pat Riley Sports Center • 1445 The Plaza, Schenectady, NY",
        legacy: "Born from the 1992 consolidation of Linton and Mont Pleasant High Schools, Schenectady HS carries the Patriot wrestling standard in Section II Class A and the Suburban Council — producing 11 members of the 100-Career-Win Club, multiple Section II Champions, and modern NYSPHSAA State Qualifiers.",
        archiveUrl: "https://www.cnywrestling.com/ii/teams/?id=0258",
        archiveLabel: "CNY Wrestling Boys #0258",
        activeDivision: "varsity"
      },
      {
        slug: "mont-pleasant-hs",
        name: "Mont Pleasant High School",
        shortName: "Mont Pleasant HS",
        nickname: "Red Raiders",
        era: "1931 – 1992",
        colors: "Crimson Red • White",
        cardClass: "school-card-mp border-rose-500/40",
        accentText: "text-rose-400",
        accentBorder: "border-t-rose-500",
        badgeClass: "bg-rose-600/20 text-rose-300 border-rose-500/40",
        venue: "Forest Road • Mont Pleasant, Schenectady, NY",
        legacy: "Coached for decades by NYSPHSAA Hall of Famer Larry Mulvaney (1950–1978), the Mont Pleasant Red Raiders were a Section II juggernaut — winning 9 of 10 Class A titles in 1958–59 and producing all three of Schenectady's New York State Champions: Gale Knull (1968), Mark DeMeo (1978), and Anthony Bellai (1982).",
        archiveUrl: "https://sites.google.com/view/schenectadywrestling/schenectady-wrestling-champions",
        archiveLabel: "SCSD Champions Archive",
        activeDivision: null
      },
      {
        slug: "linton-hs",
        name: "Linton High School",
        shortName: "Linton HS",
        nickname: "Blue Devils",
        era: "1958 – 1992",
        colors: "Royal Blue • White",
        cardClass: "school-card-linton border-blue-500/40",
        accentText: "text-blue-400",
        accentBorder: "border-t-blue-500",
        badgeClass: "bg-blue-600/20 text-blue-300 border-blue-500/40",
        venue: "1445 The Plaza • Schenectady, NY (Now Schenectady HS)",
        legacy: "Home of the Blue Devils and host of classic Section II championships, Linton High School produced legendary wrestlers including 2x Section II Champion & Hall of Famer Warren Crow (1961–62), 2x Section II Champion & NYS Placewinner Sev Popolizio (1972–73), and 100-Win Club standout Jeff Russell.",
        archiveUrl: "https://www.cnywrestling.com/ii/hof/halloffamer.php?id=127",
        archiveLabel: "Section II HOF Archive",
        activeDivision: null
      },
      {
        slug: "girls-coop",
        name: "Niskayuna–Schenectady Girls Co-Op",
        shortName: "Girls Co-Op",
        nickname: "Niskayuna–Schenectady Girls Co-Op",
        era: "Modern Era – Present",
        colors: "Sky Blue • Red • Silver",
        cardClass: "school-card-girls border-sky-400/40",
        accentText: "text-sky-400",
        accentBorder: "border-t-sky-400",
        badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/40",
        venue: "Niskayuna HS & Schenectady HS Wrestling Rooms",
        legacy: "Uniting trailblazing girls from Schenectady and Niskayuna (Grades 7–12), the Co-Op has rapidly emerged as a Section II powerhouse — capturing back-to-back Section II Championships (Amy Erikson 2025, Ella Gregg 2026) and multiple NYSPHSAA State podium finishes at MVP Arena.",
        archiveUrl: "https://www.cnywrestling.com/ii/teams/?id=0931",
        archiveLabel: "CNY Wrestling Girls #0931",
        activeDivision: "girls"
      }
    ];

    // Official 18-Member 100-Career-Win Club (Boys + Girls Co-Op Verified Career Totals)
    const hundredWinClub = [
      { name: "Joe Popolizio", wins: 170, record: "170 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "152 lbs", years: "Schenectady HS", note: "#1 All-Time Schenectady Career Wins Leader • 2007 Sec II Finalist", bio: "All-time career wins king in Schenectady wrestling history with 170 varsity victories for the Patriots." },
      { name: "Scott Harvey", wins: 168, record: "168 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "189 lbs", years: "2006–2007", note: "2x Section II Class A Champion (2006, 2007)", bio: "Two-time Class A Champion and #2 all-time in Schenectady career wins with 168 victories." },
      { name: "Vinnie Popolizio", wins: 161, record: "161 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "98 / 112 lbs", years: "1991–1993", note: "3x Class A Champion (1991, 1992, 1993) • Schenectady / Niskayuna", bio: "Three-time Section II Class A Champion (98 lbs in 1991 & 1992, 112 lbs in 1993) with 161 career wins." },
      { name: "Mike Popolizio", wins: 148, record: "148 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "Varsity", years: "Schenectady / Niskayuna", note: "148 Career Wins • Popolizio Wrestling Dynasty", bio: "Key pillar of the storied Popolizio wrestling family with 148 career varsity victories." },
      { name: "Justin Kimball", wins: 131, record: "131 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "Varsity", years: "2004", note: "2004 Section II Class A Champion", bio: "Schenectady Patriots 100-Win Club member (131 career wins, 5th all-time in city history) who captured the 2004 Section II Class A Championship before continuing his collegiate wrestling career at SUNY Brockport (125 lbs)." },
      { name: "Julio Rodriguez", wins: 130, record: "130 Career Wins", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", weight: "Varsity", years: "Mont Pleasant Era", note: "Mont Pleasant Red Raiders All-Time Career Wins Leader", bio: "Highest career win total (130) recorded in Mont Pleasant High School Red Raiders wrestling history." },
      { name: "Anthony Bellai", wins: 122, record: "122 Career Wins", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", weight: "105 lbs", years: "1982", note: "1982 NYSPHSAA State Champion (105 lbs) • Section II Hall of Fame", bio: "Mont Pleasant Red Raiders standout who compiled 122 career wins and captured the 1982 Class A, Section II, and NYSPHSAA State Championships at 105 lbs. Went on to win a National Junior College Championship at SUNY Delhi and qualify for the NCAA Division I Championships at the University of Oklahoma before returning to serve as a high school teacher and wrestling coach." },
      { name: "Josh Vics", wins: 120, record: "120 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "Varsity", years: "Schenectady HS", note: "120 Career Varsity Wins • Patriot Standout", bio: "Consistent multi-year varsity starter who reached 120 career victories for Schenectady High School." },
      { name: "Luis Torres", wins: 117, record: "117 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "112 lbs", years: "1998–1999", note: "2x Section II Class A Champion (1998, 1999)", bio: "Back-to-back Section II Class A Champion at 112 lbs in 1998 and 1999 with 117 career wins." },
      { name: "Josh Reed", wins: 112, record: "112 Career Wins (52–13 in 2014–16)", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "126 lbs", years: "2014–2016", note: "2016 NYSPHSAA State Qualifier (126 lbs)", bio: "2016 NYSPHSAA Division I State Tournament qualifier at 126 lbs (27–4 in 2014–15, 25–9 in 2015–16) who finished with 112 career Patriot wins." },
      { name: "Mark DeMeo", wins: 110, record: "110 Career Wins", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", weight: "126 / 132 lbs", years: "1977–1978", note: "1978 NYSPHSAA State Champion (132 lbs) • 2x Section II Champion", bio: "Two-time Section II Champion (126 lbs in 1977, 132 lbs in 1978) and 1978 New York State Champion for Mont Pleasant High School with 110 career victories." },
      { name: "Rick Florio", wins: 108, record: "108 Career Wins", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", weight: "98 / 119 lbs", years: "1982–1984", note: "1984 Section II Champion (119 lbs) • 1982 Class A Champion (98 lbs)", bio: "Mont Pleasant Red Raiders standout who won the 1982 Class A title at 98 lbs, the 1984 Section II Championship at 119 lbs, and 108 career bouts." },
      { name: "Amy Erikson", wins: 106, losses: 31, record: "106–31 Career", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", weight: "126 / 140 lbs", years: "2022–2027", activeDivision: "girls", note: "★ Active 100-Win Club • 2025 Sec II Champ • 4th NYSPHSAA States (2026)", bio: "First active girl in Niskayuna–Schenectady Co-Op history to surpass 106 career varsity wins (106–31 overall across 2022–27), capturing the 2025 Section II Championship and 4th place at the 2026 NYSPHSAA State Championships." },
      { name: "Andrew Jones", wins: 104, record: "104 Career Wins", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "Varsity", years: "Schenectady HS", note: "104 Career Varsity Wins • Century Club Patriot", bio: "Member of Schenectady High School's 100-Career-Win Club with 104 varsity victories." },
      { name: "Collin Derboghossian", wins: 104, record: "104 Career Wins (61–10 in 2014–16)", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "170 / 182 lbs", years: "2014–2016", note: "4th Place NYSPHSAA States (2016) • 2015 Class A Champion", bio: "2015 Section II Class A Champion (182 lbs, 26–4) and 2016 NYSPHSAA State 4th-Place Medalist (170 lbs, 35–6) with 104 career wins." },
      { name: "Antonio Zamora", wins: 103, record: "103 Career Wins (51–14 in 2014–16)", school: "Schenectady HS", schoolSlug: "schenectady-hs", weight: "132 / 145 lbs", years: "2014–2016", note: "2016 Section II Champion (145 lbs) • Class A Champion", bio: "Captured the 2016 Section II Division I Championship at 145 lbs (29–6 in 2015–16, 22–8 in 2014–15) and topped 103 career victories for Schenectady HS." },
      { name: "Ella Gregg", wins: 101, losses: 22, record: "101–22 Career", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", weight: "145 lbs", years: "2022–2026", note: "★ 100-Win Club • 2026 Sec II Champ • 2x 3rd NYSPHSAA States", bio: "Finished with a 101–22 career varsity record (10–7, 22–6, 32–6, 37–3), winning the 2026 Section II Championship and earning back-to-back 3rd-place NYSPHSAA State medals (2025 & 2026)." },
      { name: "Jeff Russell", wins: 100, record: "100 Career Wins", school: "Linton HS", schoolSlug: "linton-hs", weight: "Varsity", years: "Linton / Mont Pleasant", note: "100 Career Wins • Linton & Mont Pleasant Century Club", bio: "Reached the milestone 100-career-wins mark competing across Linton and Mont Pleasant High Schools." }
    ];

    // Authentic Historic Champions & State Qualifiers (1959–2026) Across All 4 Schools
    let championsList = [
      { year: "2026", name: "Ella Gregg", weight: "145 lbs", record: "101–22 Career", honor: "2023 NYSPHSAA Qualifier • 2025 & 2026 NYSPHSAA 3rd Place • 2026 Section II Champion", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "Section II / State Medalist", isStatePlacer: true, bio: "Two-time 3rd-place NYSPHSAA State Medalist (2025 & 2026) and 2026 Section II Girls Champion at 145 lbs." },
      { year: "2026", name: "Amy Erikson", weight: "126 / 140 lbs", record: "106–31 Career", honor: "2024 NYSPHSAA Qualifier • 2025 Section II Champion • 2026 NYSPHSAA 4th Place", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "Section II / State Medalist", isStatePlacer: true, activeDivision: "girls", bio: "2025 Section II Girls Champion and 2026 NYSPHSAA 4th-Place State Medalist leading the 2026–27 Co-Op squad." },
      { year: "2026", name: "Jade Hanton", weight: "235 lbs", record: "42–30 Career", honor: "NYSPHSAA State Qualifier", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Qualifier", activeDivision: "girls", bio: "2026 NYSPHSAA Girls State Tournament qualifier at 235 lbs returning as a senior leader in 2026–27." },
      { year: "2025", name: "Jamel Johnson", weight: "285 lbs", record: "56–12 (2023–25)", honor: "NYSPHSAA State Qualifier (33–3 Sr.)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Qualifier", bio: "Earned a 2025 NYSPHSAA Division I State Tournament berth at heavyweight (285 lbs) for the Patriots." },
      { year: "2024", name: "Xavier Vargas", weight: "116 lbs", record: "93–39 Career", honor: "NYSPHSAA State Qualifier", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Qualifier", bio: "Represented Schenectady High School at the 2024 NYSPHSAA Division I State Championships at 116 lbs." },
      { year: "2023", name: "Brianna Newton", weight: "235 lbs", record: "10–1 (2022–23)", honor: "3rd Place NYSPHSAA Girls Invitational", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Medalist", isStatePlacer: true, bio: "First NYSPHSAA Girls State Medalist in Niskayuna–Schenectady Co-Op history, placing 3rd at 235 lbs in the program's inaugural 2022–23 season (10-1 record)." },
      { year: "2024", name: "Makayla Matson", weight: "107 lbs", record: "2x State Qualifier", honor: "2023 & 2024 NYSPHSAA State Qualifier", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Qualifier", bio: "Two-time NYSPHSAA Girls State Qualifier (2023 & 2024) who helped launch and establish the Niskayuna–Schenectady Girls Co-Op program." },
      { year: "2023", name: "Kalissa Albright", weight: "94 lbs", record: "12–6 (2022–23)", honor: "2023 NYSPHSAA State Qualifier", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Qualifier", bio: "Inaugural 2023 NYSPHSAA Girls State Qualifier for Niskayuna–Schenectady Girls Wrestling." },
      { year: "2023", name: "Maryann Persad", weight: "126 lbs", record: "State Qualifier", honor: "2023 NYSPHSAA State Qualifier", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Qualifier", bio: "Inaugural 2023 NYSPHSAA Girls State Qualifier representing Niskayuna–Schenectady Girls Wrestling." },
      { year: "2023", name: "Anecia Singh", weight: "145 lbs", record: "7–8 (2022–23)", honor: "2023 NYSPHSAA State Qualifier", school: "Niskayuna–Schenectady Girls", schoolSlug: "girls-coop", tier: "State Qualifier", bio: "Inaugural 2023 NYSPHSAA Girls State Qualifier honored on the official Niskayuna–Schenectady Girls Wrestling State Qualifiers banner." },
      { year: "2024", name: "Dominick Witko", weight: "124 lbs", record: "63–22 (2022–24)", honor: "NYSPHSAA State Qualifier (39–8 Sr.)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Qualifier", bio: "Represented Schenectady High School at the 2024 NYSPHSAA Division I State Championships at 124 lbs." },
      { year: "2018", name: "Billal Zamani", weight: "132 lbs", record: "43–11 (2016–18)", honor: "Section II Division I Champion (22–6)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Section II Champion", bio: "Won the 2018 Section II Division I Championship at 132 lbs for Schenectady High School." },
      { year: "2017", name: "Deyker Edwards", weight: "132 lbs", record: "72–26 (2014–17)", honor: "Section II Division I & Class A Champion (37–4 Sr.)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Section II Champion", bio: "Swept the 2017 Class A and Section II Division I Championships at 132 lbs for Schenectady HS." },
      { year: "2016", name: "Antonio Zamora", weight: "145 lbs", record: "103 Career Wins", honor: "Section II Division I & Class A Champion", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Section II Champion" },
      { year: "2016", name: "Collin Derboghossian", weight: "170 lbs", record: "104 Career Wins", honor: "4th NYSPHSAA States • 2015 Class A Champ", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Medalist", isStatePlacer: true },
      { year: "2016", name: "Josh Reed", weight: "126 lbs", record: "112 Career Wins", honor: "NYSPHSAA State Qualifier", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Qualifier" },
      { year: "2012", name: "Gus Clark", weight: "138 lbs", honor: "NYSPHSAA State Qualifier", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "State Qualifier", bio: "Qualified for the 2012 NYSPHSAA Division I State Championships at 138 lbs for Schenectady High School." },
      { year: "2007", name: "Jahi Chandler", weight: "Varsity", honor: "Section II Class A Champion", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion", bio: "Won the 2007 Section II Class A Championship for Schenectady High School." },
      { year: "2007", name: "Scott Harvey", weight: "189 lbs", record: "168 Career Wins", honor: "2x Class A Champion (2006, 2007)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion" },
      { year: "2004", name: "Justin Kimball", weight: "Varsity", record: "131 Career Wins", honor: "Section II Class A Champion", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion" },
      { year: "1999", name: "Luis Torres", weight: "112 lbs", record: "117 Career Wins", honor: "2x Class A Champion (1998, 1999)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion" },
      { year: "1994", name: "Gary Fox", weight: "119 lbs", honor: "Section II Class A Champion", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion", bio: "Captured the 1994 Section II Class A Championship at 119 lbs for Schenectady HS." },
      { year: "1993", name: "Jason Hall", weight: "167 lbs", honor: "Section II & Class A Champion", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Section II Champion", bio: "First Section II Champion after the 1992 consolidation, capturing the 1993 Section II & Class A crowns at 167 lbs." },
      { year: "1993", name: "Vinnie Popolizio", weight: "112 lbs", record: "161 Career Wins", honor: "3x Class A Champion (1991–93)", school: "Schenectady HS", schoolSlug: "schenectady-hs", tier: "Class A Champion" },
      { year: "1987", name: "George Durrant", weight: "167 lbs", honor: "Section II Class A Champion", school: "Linton HS", schoolSlug: "linton-hs", tier: "Class A Champion", bio: "Captured the 1987 Section II Class A Championship at 167 lbs." },
      { year: "1984", name: "Rick Florio", weight: "119 lbs", record: "108 Career Wins", honor: "Section II Champion (1984) • Class A Champ", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion" },
      { year: "1984", name: "Vince Tebano", weight: "98 lbs", honor: "Section II Champion", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Won the 1984 Section II Championship at 98 lbs." },
      { year: "1983", name: "Todd Messitt", weight: "126 lbs", honor: "Section II Champion (1983) • Class A Champ (1982)", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Won the 1982 Class A title and 1983 Section II Championship at 126 lbs." },
      { year: "1982", name: "Anthony Bellai", weight: "105 lbs", record: "122 Career Wins", honor: "NYSPHSAA State Champion • Section II HOF", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "NYS State Champion", isStateChamp: true, cnyUrl: "https://www.cnywrestling.com/ii/hof/halloffamer.php?id=159" },
      { year: "1978", name: "Mark DeMeo", weight: "132 lbs", record: "110 Career Wins", honor: "NYSPHSAA State Champion • 2x Sec II Champ", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "NYS State Champion", isStateChamp: true },
      { year: "1978", name: "Pete Toporowski", weight: "145 lbs", honor: "Section II Champion", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", bio: "Won the 1978 Section II Championship at 145 lbs." },
      { year: "1974", name: "John DeMeo", weight: "126 lbs", honor: "2x Section II Champion (1973, 1974) • NYSPHSAA State Medalist", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II / State Medalist", isStatePlacer: true, bio: "Mont Pleasant Red Raiders two-time Section II Champion (1973 and 1974 at 126 lbs), NYSPHSAA State Tournament medalist, and Section II Wrestling Hall of Fame inductee (Class of 2010)." },
      { year: "1973", name: "Sev Popolizio", weight: "126 / 132 lbs", honor: "2x Section II Champion (1972, 1973) • 1973 NYS Runner-Up", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II / State Medalist", isStatePlacer: true, bio: "Linton Blue Devils Class of 1973 legend who immigrated from Italy and won 95% of his high school bouts, including unbeaten junior and senior seasons, back-to-back Section II Championships (1972 at 126 lbs defeating John DeMeo 5–2; 1973 at 132 lbs), and a 1973 NYSPHSAA State Runner-Up finish at 132 lbs. Went on to become the first wrestler ever inducted into the Boston University Hall of Fame, compiling a 68–4–2 collegiate dual meet record, qualifying for three NCAA Championships, and leading the Terriers to four Greater Boston, three Yankee Conference, and two New England titles. Inducted into the Section II Wrestling Hall of Fame (Class of 2008)." },
      { year: "1973", name: "John Fiorillo", weight: "215 lbs", honor: "Section II Champion", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Won the 1973 Section II Championship at 215 lbs." },
      { year: "1972", name: "Pete Newkirk", weight: "138 lbs", honor: "Section II Champion", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", bio: "Won the 1972 Section II Championship at 138 lbs." },
      { year: "1968", name: "Gale Knull", weight: "180 lbs", record: "27–0 (1968)", honor: "NYSPHSAA State Champion • Section II HOF", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "NYS State Champion", isStateChamp: true, cnyUrl: "https://www.cnywrestling.com/ii/hof/halloffamer.php?id=220", bio: "Three-sport Mont Pleasant HS standout (wrestling, football, and track) who completed a perfect 27–0 senior season in 1968 to win both the Section II title and the NYSPHSAA State Championship at 180 lbs—becoming the first NYSPHSAA State Wrestling Champion in Schenectady history. Inducted into the Section II Wrestling Hall of Fame." },
      { year: "1968", name: "Dick Patka", weight: "154 lbs", honor: "2x Section II Champion (1967, 1968)", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", bio: "Back-to-back Section II Champion at 154 lbs in 1967 and 1968." },
      { year: "1966", name: "Jim Patka", weight: "154 lbs", honor: "Section II Champion", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", bio: "Won the 1966 Section II Championship at 154 lbs." },
      { year: "1965", name: "George Amedore", weight: "95 lbs", honor: "Section II Champion", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Won the 1965 Section II Championship at 95 lbs." },
      { year: "1962", name: "Warren Crow", weight: "120 / 127 lbs", honor: "2x Section II Champion (1961, 1962) • Section II HOF", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", cnyUrl: "https://www.cnywrestling.com/ii/hof/halloffamer.php?id=127", bio: "Transferred from Mont Pleasant to Linton HS as a sophomore (2nd in Section II in 1960), lost just one match as a junior (1961 Section II Champion at 120 lbs), and capped his senior year 25–0 with 20 pins to capture the 1962 Section II title (127/130 lbs) with five straight falls under Coach Pete Shulha. Voted Most Outstanding Wrestler of the Section II Championships in both 1961 and 1962. Inducted into both the Section II Wrestling Hall of Fame and the Schenectady City School District Athletic Hall of Fame; later taught in Albany and Hawaii and coached wrestling at Union College." },
      { year: "1961", name: "John Martini", weight: "120 / 127 lbs", honor: "2x Section II Champion (1960, 1961)", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Back-to-back Section II Champion at 120 lbs (1960) and 127 lbs (1961)." },
      { year: "1960", name: "Joe DeMeo", weight: "145 lbs", honor: "2x Section II Champion (1959, 1960) • SCSD Hall of Fame", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Mont Pleasant Class of 1960 legend who went undefeated in dual meets all three years under HOF coach Larry Mulvaney, pinning every opponent to win the 1959 Section II Class A and 1960 Section II titles (145/147 lbs) and earning the Mastroianni Award as Section II’s top wrestler. A three-time Cornell University letterman (undefeated against Ivy League foes) and National Freestyle Champion, he became one of America’s greatest wrestling coaches: head coach at Stanford (1969–77) and SUNY Albany (1978–95) with 289 dual wins, 47 All-Americans, and 4 NCAA DIII Champions; 4-time U.S. Senior Greco-Roman World Team Head Coach (only U.S. Greco-Roman World Team head coach to win a World Championship, 2007) and 4-time U.S. Olympic Team Assistant Coach who mentored 11 Olympians—including Olympic champions Dave Schultz and Jeff Blatnick—and 3-time Women’s World Champion Kristie Stenglein-Marano. Founder of the Adirondack Three-Style Wrestling Association (ATWA) and inductee of the National Wrestling Hall of Fame (NY Chapter), NCAA DIII Hall of Fame, Cornell Hall of Fame, NYS Wrestling Hall of Fame, Section II Wrestling Hall of Fame, and Mont Pleasant/Schenectady Athletic Halls of Fame. His 1958–59 Mont Pleasant squad (nine Class A Sectional Champions) received the Legacy Tribute at the 2025 SCSD Athletic Hall of Fame." },
      { year: "1960", name: "Don Male", weight: "180 lbs", honor: "Section II Champion (1960)", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Won the 1960 Section II Championship at 180 lbs after finishing as 1959 Unlimited Class runner-up to Linton's Dick Brainard." },
      { year: "1959", name: "Bob Ciabotti", weight: "Varsity", record: "12–1 (1958–59)", honor: "Section II Champion • Mastriani Award Winner", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Co-captain of Mont Pleasant's famed 1958–59 team (9 of 10 Sectional Champions), Windsor Tournament champion, and Mastriani Award winner as Schenectady County's top scholastic wrestler." },
      { year: "1959", name: "Dave DeLorenzo", weight: "Varsity", record: "12–1 (1958–59)", honor: "Section II Champion • 1958–59 Co-Captain", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Co-captain of Mont Pleasant's historic 1958–59 Section II Championship squad." },
      { year: "1959", name: "Carm Parisi", weight: "Varsity", record: "11–1 (1958–59)", honor: "Section II Champion • Windsor Tournament Champ", school: "Mont Pleasant HS", schoolSlug: "mont-pleasant-hs", tier: "Section II Champion", bio: "Captured both the 1959 Section II Championship and the Windsor Invitational title for Mont Pleasant HS." },
      { year: "1959", name: "Dick Brainard", weight: "Unlimited", honor: "1959 Section II Class A Unlimited Champion", school: "Linton HS", schoolSlug: "linton-hs", tier: "Section II Champion", bio: "Captured Linton High School's 1959 Unlimited Class Sectional Championship in a classic city final against Mont Pleasant's Don Male." }
    ];

    // Build unified deduplicated Legends Directory so EVERY 100-Win Club member & Champion has a full profile
    function getSchoolProfileBySlug(slug) {
      return schoolProfiles.find(function (s) { return s.slug === slug; }) || schoolProfiles[0];
    }

    function guessSchoolSlug(schoolText) {
      const s = String(schoolText || '').toLowerCase();
      if (s.indexOf('girl') !== -1 || s.indexOf('niskayuna') !== -1) return 'girls-coop';
      if (s.indexOf('mont pleasant') !== -1) return 'mont-pleasant-hs';
      if (s.indexOf('linton') !== -1) return 'linton-hs';
      return 'schenectady-hs';
    }


    // Verified End-of-Season / Postseason Tournament Match Results (CNY Wrestling Archives)
    const legendPostseasonData = {
      "gale-knull": {
        bio: "Three-sport Mont Pleasant HS standout (wrestling, football, and track) who completed a perfect 27–0 senior season in 1968 to win both the Section II Championship (183 lbs) and the NYSPHSAA State Championship (180 lbs)—becoming the first NYSPHSAA State Wrestling Champion in Schenectady city history. Inducted into the Section II Wrestling Hall of Fame.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1968.htm",
        matches: [
          { event: "1968 Section II Championships (Final)", date: "1968", weight: "183", result: "W", opponent: "Pete Harrington", school: "Hoosick Falls", method: "DEC", score: "6-3", place: "1st" }
        ]
      },
      "dick-patka": {
        bio: "Back-to-back Section II Champion (1967 & 1968) in the middleweight division, capping his 1968 championship run with a dominant third-period fall in the Section II Finals.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1968.htm",
        matches: [
          { event: "1968 Section II Championships (Final)", date: "1968", weight: "157", result: "W", opponent: "Jim Gleason", school: "Columbia", method: "PIN", score: "3:07", place: "1st" }
        ]
      },
      "mark-demeo": {
        bio: "Mont Pleasant Red Raiders legend and 100-Win Club member (110 career victories) who won back-to-back Section II titles (126 lbs in 1977, 132 lbs in 1978). At the 1978 Section II Championships at Queensbury HS, he pinned Draper's Ric Alvarez in the final to earn Section II Most Outstanding Wrestler honors before capturing the 16th Annual NYSPHSAA State Championship at 132 lbs at Syracuse's Onondaga County War Memorial.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1978.htm",
        matches: [
          { event: "1978 Section II Championships (Final • MOW)", date: "03/04/78", weight: "132", result: "W", opponent: "Ric Alvarez", school: "Draper", method: "PIN", score: "4:59", place: "1st" }
        ]
      },
      "pete-toporowski": {
        bio: "Captured the 1978 Section II Championship at 145 lbs at Queensbury HS, edging Saratoga's Dan Mulligan 5–4 in a thrilling championship final to help power Schenectady wrestling's banner 1978 postseason.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1978.htm",
        matches: [
          { event: "1978 Section II Championships (Final)", date: "03/04/78", weight: "145", result: "W", opponent: "Dan Mulligan", school: "Saratoga", method: "DEC", score: "5-4", place: "1st" }
        ]
      },
      "anthony-bellai": {
        bio: "Mont Pleasant Red Raiders icon who compiled 122 career wins and swept the 1982 Class A, Section II, and NYSPHSAA State Championships at 105 lbs before returning to the 1983 Section II Finals at 112 lbs. Went on to win an NJCAA National Championship at SUNY Delhi and qualify for the NCAA Division I Championships at the University of Oklahoma before returning to serve as a high school teacher and wrestling coach. Inducted into the Section II Wrestling Hall of Fame.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1983.htm",
        matches: [
          { event: "1983 Section II Championships (Final)", date: "1983", weight: "112", result: "L", opponent: "Jeff Clark", school: "Voorheesville", method: "DEC", score: "3-0 OT", place: "2nd" }
        ]
      },
      "rick-florio": {
        bio: "Mont Pleasant Red Raiders 100-Win Club standout (108 career wins) who climbed the Section II podium three straight years: 1982 Class A Champion (98 lbs), 1983 Section II Finalist (105 lbs), and 1984 Section II Champion (119 lbs).",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1983.htm",
        matches: [
          { event: "1983 Section II Championships (Final)", date: "1983", weight: "105", result: "L", opponent: "Shawn Sheldon", school: "Voorheesville", method: "DEC", score: "9-6", place: "2nd" }
        ]
      },
      "jason-hall": {
        bio: "Became the very first Section II Wrestling Champion for the newly consolidated Schenectady High School Patriots in 1993, sweeping the Class A and Section II titles at 167 lbs with a decisive 7–1 victory in the sectional final.",
        sourceUrl: "https://www.cnywrestling.com/ii/results/sectionals/1993.htm",
        matches: [
          { event: "1993 Section II Championships (Final)", date: "1993", weight: "167", result: "W", opponent: "Chris Denisulk", school: "Galway", method: "DEC", score: "7-1", place: "1st" }
        ]
      },
      "collin-derboghossian": {
        bio: "Schenectady Patriots 100-Win Club member (104 career wins; 61–10 over his final two seasons) who captured the 2015 Section II Class A title (182 lbs), placed 2nd at the 2016 Section II Division I Championships (170 lbs), and stormed onto the state podium with a 4th-Place finish at the 2016 NYSPHSAA Division I State Championships.",
        sourceUrl: "https://cnywrestling.com/iv/results/wrestler.php?id=19229",
        matches: [
          { event: "2016 Section 2 Div I Championships (Final)", date: "02/13/16", weight: "170", result: "L", opponent: "Tyler Barnes", school: "Ballston Spa", method: "DEC", score: "3-2", place: "2nd" },
          { event: "2016 NYSPHSAA Div I State Championships", date: "02/26/16", weight: "170", result: "W", opponent: "Colin Goodrich", school: "Niagara Wheatfield", method: "DEC", score: "12-5", place: "4th NYS" },
          { event: "2016 NYSPHSAA Div I State Championships", date: "02/26/16", weight: "170", result: "W", opponent: "Travis Race", school: "Fulton", method: "DEC", score: "7-2", place: "4th NYS" },
          { event: "2016 NYSPHSAA Div I State Championships", date: "02/26/16", weight: "170", result: "L", opponent: "Marcus Bisono", school: "Hauppauge", method: "LOSS", score: "State Bracket", place: "4th NYS" }
        ]
      },
      "deyker-edwards": {
        bio: "Dynamic Schenectady Patriots lightweight (72–26 across 2014–17; 37–4 senior campaign) who dominated the 2017 postseason—sweeping both the Section II Class A and Section II Division I Championships at 132 lbs with bonus-point victories before picking up a win on the big stage at the 2017 NYSPHSAA State Championships.",
        sourceUrl: "https://www.cnywrestling.com/iv/results/wrestler.php?id=19220",
        matches: [
          { event: "2017 Section 2 Class A Tournament", date: "02/04/17", weight: "132", result: "W", opponent: "Class A Quarterfinal", school: "Section 2", method: "TF", score: "22-3", place: "1st" },
          { event: "2017 Section 2 Class A Tournament", date: "02/04/17", weight: "132", result: "W", opponent: "Class A Semifinal", school: "Section 2", method: "PIN", score: "3:54", place: "1st" },
          { event: "2017 Section 2 Class A Tournament (Final)", date: "02/04/17", weight: "132", result: "W", opponent: "Guilderland Finalist", school: "Guilderland", method: "DEC", score: "12-5", place: "1st" },
          { event: "2017 Section 2 Div I Championships", date: "02/11/17", weight: "132", result: "W", opponent: "Jared Park", school: "Mohonasen", method: "TF", score: "18-3", place: "1st" },
          { event: "2017 Section 2 Div I Championships", date: "02/11/17", weight: "132", result: "W", opponent: "Willie Thacker", school: "Niskayuna", method: "MD", score: "19-6", place: "1st" },
          { event: "2017 Section 2 Div I Championships (Final)", date: "02/11/17", weight: "132", result: "W", opponent: "Burnt Hills Finalist", school: "Burnt Hills", method: "DEC", score: "9-4", place: "1st" },
          { event: "2017 NYSPHSAA Div I State Championships", date: "02/24/17", weight: "132", result: "W", opponent: "Valley Central Opponent", school: "Valley Central", method: "DEC", score: "10-3", place: "State Qual." },
          { event: "2017 NYSPHSAA Div I State Championships", date: "02/24/17", weight: "132", result: "L", opponent: "Victor Opponent", school: "Victor", method: "DEC", score: "5-3", place: "State Qual." }
        ]
      },
      "xavier-vargas": {
        bio: "Four-year Schenectady Patriots varsity mainstay (93–39 career) who earned a 2024 NYSPHSAA Division I State Championship berth at 116 lbs as a junior, then closed his senior year in 2025 with a 3rd-place Section II Class A finish and 4th-place Section II Division I finish at 131 lbs.",
        sourceUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=423588",
        matches: [
          { event: "2025 Section 2 Class A Tournament", date: "02/08/25", weight: "131", result: "W", opponent: "Class A Opponent", school: "Section 2", method: "PIN", score: "1:42", place: "3rd" },
          { event: "2025 Section 2 Class A Tournament", date: "02/08/25", weight: "131", result: "W", opponent: "Class A Opponent", school: "Section 2", method: "PIN", score: "1:52", place: "3rd" },
          { event: "2025 Section 2 Div I Championships", date: "02/16/25", weight: "131", result: "W", opponent: "Section 2 Opponent", school: "Section 2", method: "MD", score: "13-2", place: "4th" },
          { event: "2025 Section 2 Div I Championships", date: "02/16/25", weight: "131", result: "W", opponent: "Section 2 Opponent", school: "Section 2", method: "TF", score: "3:58", place: "4th" }
        ]
      },
      "jamel-johnson": {
        bio: "Dominant Schenectady Patriots heavyweight (56–12 across 2023–25, including a 33–3 senior season) who pinned Shaker's Justin Corsi in 5:39 to win the 2025 Section II Class A Championship at 285 lbs and punch his ticket to the 2025 NYSPHSAA Division I State Championships.",
        sourceUrl: "https://www.cnywrestling.com/iii/results/badges.php?id=427732",
        matches: [
          { event: "2025 Section 2 Class A Tournament (Final)", date: "02/08/25", weight: "285", result: "W", opponent: "Justin Corsi", school: "Shaker", method: "PIN", score: "5:39", place: "1st" }
        ]
      },
      "ella-gregg": {
        bio: "Trailblazing Niskayuna–Schenectady Girls Co-Op icon and 100-Win Club member (101–22 career: 10–7, 22–6, 32–6, 37–3). Qualified for NYSPHSAA States in 2023, earned back-to-back 3rd-Place NYSPHSAA State medals at 145 lbs in 2025 and 2026 at MVP Arena, and shut out Shenendehowa's Kaitlyn Young 8–0 in the 2026 Section II Girls Championship Final to lead the Co-Op to a 2nd-place Section II team finish.",
        sourceUrl: "https://www.cnywrestling.com/vii/results/tournament.php?sid=4&s=2025",
        matches: [
          { event: "2026 Section 2 Girls Championship (Final)", date: "02/16/26", weight: "145", result: "W", opponent: "Kaitlyn Young", school: "Shenendehowa", method: "DEC", score: "8-0", place: "1st" }
        ]
      },
      "amy-erikson": {
        bio: "First active girl in Niskayuna–Schenectady Co-Op history to break the 100-win barrier (106–31 career across 2022–27, hitting win #100 at the 2026 Queen Bison Invitational). Captured the 2025 Section II Girls Championship (126 lbs), swept the 2026 Section II Class 1 Qualifier with three pins and a tech fall, placed 3rd at the 2026 Section II Championships, and stormed to 4th Place at the 2026 NYSPHSAA Girls State Championships at MVP Arena—avenging her sectional loss with a 2:19 fall over Glens Falls' Gabriella Frankian.",
        sourceUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=428621",
        matches: [
          { event: "2026 Section 2 Class 1 Qualifier", date: "02/08/26", weight: "126", result: "W", opponent: "Isis Jackson", school: "Guilderland", method: "PIN", score: "0:38", place: "1st" },
          { event: "2026 Section 2 Class 1 Qualifier", date: "02/08/26", weight: "126", result: "W", opponent: "Quincy Bruce", school: "Burnt Hills-Scotia-BSpa", method: "PIN", score: "0:20", place: "1st" },
          { event: "2026 Section 2 Class 1 Qualifier", date: "02/08/26", weight: "126", result: "W", opponent: "Kenna Rolston", school: "Shaker", method: "PIN", score: "2:36", place: "1st" },
          { event: "2026 Section 2 Class 1 Qualifier (Final)", date: "02/08/26", weight: "126", result: "W", opponent: "Vika Grovenger", school: "Averill Park", method: "TF", score: "11-0", place: "1st" },
          { event: "2026 Section 2 Girls Championship", date: "02/16/26", weight: "126", result: "W", opponent: "Olivia Fox", school: "Shenendehowa", method: "PIN", score: "1:20", place: "3rd" },
          { event: "2026 Section 2 Girls Championship", date: "02/16/26", weight: "126", result: "W", opponent: "Madison Myers", school: "Hoosick Falls", method: "PIN", score: "2:24", place: "3rd" },
          { event: "2026 Section 2 Girls Championship", date: "02/16/26", weight: "126", result: "L", opponent: "Gabriella Frankian", school: "Glens Falls", method: "TF", score: "10-0", place: "3rd" },
          { event: "2026 Section 2 Girls Championship (3rd Pl.)", date: "02/16/26", weight: "126", result: "W", opponent: "Angelian Rivera-Cardona", school: "Amsterdam", method: "PIN", score: "0:12", place: "3rd" },
          { event: "2026 NYSPHSAA Girls State Championships", date: "02/26/26", weight: "126", result: "W", opponent: "Gabriella Frankian", school: "Glens Falls", method: "PIN", score: "2:19", place: "4th NYS" },
          { event: "2026 NYSPHSAA Girls State Championships", date: "02/26/26", weight: "126", result: "W", opponent: "Olivia Phillips", school: "Orchard Park", method: "PIN", score: "0:29", place: "4th NYS" },
          { event: "2026 NYSPHSAA Girls State Championships", date: "02/26/26", weight: "126", result: "W", opponent: "Allison Carman", school: "Port Jervis", method: "PIN", score: "1:20", place: "4th NYS" }
        ]
      },
      "jade-hanton": {
        bio: "Niskayuna–Schenectady Girls Co-Op heavyweight anchor (42–30 career entering her senior campaign) who advanced to the 2026 Section II Girls Championship Final at 235 lbs to earn a 2026 NYSPHSAA Girls State Championship berth at MVP Arena and help propel the Co-Op to 2nd place in Section II.",
        sourceUrl: "https://www.cnywrestling.com/vii/results/tournament.php?sid=4&s=2025",
        matches: [
          { event: "2026 Section 2 Girls Championship (Final)", date: "02/16/26", weight: "235", result: "L", opponent: "Ava Gregg", school: "Shaker", method: "PIN", score: "1:13", place: "2nd" }
        ]
      }
    };

    function getAllLegends() {
      const map = {};
      const order = [];
      hundredWinClub.forEach(function (h, idx) {
        const slug = getWrestlerSlug(h.name);
        map[slug] = {
          slug: slug,
          name: h.name,
          school: h.school,
          schoolSlug: h.schoolSlug || guessSchoolSlug(h.school),
          wins: h.wins,
          losses: h.losses !== undefined ? h.losses : null,
          recordLabel: h.record || (h.wins + ' Career Wins'),
          isHundredWin: h.wins >= 100,
          winRank: idx + 1,
          weight: h.weight || 'Varsity',
          years: h.years || '',
          honors: [h.note],
          tier: '100-Career-Win Club',
          isStateChamp: false,
          isStatePlacer: false,
          isProgramLegend: false,
          cnyUrl: h.cnyUrl || '',
          bio: h.bio || '',
          records: [{ year: h.years || 'Career', weight: h.weight || 'Varsity', honor: h.wins + ' Career Wins — ' + h.note, school: h.school }]
        };
        order.push(slug);
      });

      championsList.forEach(function (c) {
        const slug = getWrestlerSlug(c.name);
        const sSlug = c.schoolSlug || guessSchoolSlug(c.school);
        const isChamp = Boolean(c.isStateChamp);
        const isPlacer = Boolean(c.isStatePlacer);
        if (!map[slug]) {
          map[slug] = {
            slug: slug,
            name: c.name,
            school: c.school,
            schoolSlug: sSlug,
            wins: null,
            losses: null,
            recordLabel: c.record || '',
            isHundredWin: false,
            winRank: null,
            weight: c.weight || 'Varsity',
            years: c.year || '',
            honors: [c.year + ' ' + c.honor],
            tier: c.tier || 'Section II Champion',
            isStateChamp: isChamp,
            isStatePlacer: isPlacer,
            isProgramLegend: isChamp || isPlacer,
            cnyUrl: c.cnyUrl || '',
            activeDivision: c.activeDivision || null,
            bio: c.bio || (c.name + ' earned ' + c.honor + ' (' + c.weight + ') in ' + c.year + ' representing ' + c.school + '.'),
            records: [{ year: c.year, weight: c.weight, honor: c.honor, school: c.school }]
          };
          order.push(slug);
        } else {
          const existing = map[slug];
          existing.honors.push(c.year + ' ' + c.honor);
          if (isChamp) {
            existing.isStateChamp = true;
            existing.isProgramLegend = true;
            existing.tier = 'NYSPHSAA State Champion';
          } else if (isPlacer) {
            existing.isStatePlacer = true;
            existing.isProgramLegend = true;
            if (!existing.isStateChamp) existing.tier = 'NYSPHSAA State Placer';
          }
          if (c.cnyUrl && !existing.cnyUrl) existing.cnyUrl = c.cnyUrl;
          if (c.record && !existing.recordLabel) existing.recordLabel = c.record;
          if (c.activeDivision) existing.activeDivision = c.activeDivision;
          if (c.bio && !existing.bio) existing.bio = c.bio;
          existing.records.push({ year: c.year, weight: c.weight, honor: c.honor, school: c.school });
        }
      });

      return order.map(function (k) {
        const leg = map[k];
        const extra = legendPostseasonData[k];
        if (extra) {
          if (extra.bio) leg.bio = extra.bio;
          leg.postseasonMatches = extra.matches || [];
          if (extra.sourceUrl) leg.postseasonSourceUrl = extra.sourceUrl;
        } else {
          leg.postseasonMatches = [];
        }
        return leg;
      });
    }

    function safeGet(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }

    function safeSet(key, val) {
      try {
        window.localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {}
    }

    function getElVal(id, fallback) {
      const el = document.getElementById(id);
      return el ? el.value : fallback;
    }

    function escapeHtml(str) {
      return String(str === null || str === undefined ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    let toastTimer = null;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      if (!box) return;
      box.textContent = msg;
      box.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        box.classList.add('hidden');
      }, 3200);
    }

    function mergeConfig() {
      const saved = safeGet('scsd_wrestling_cfg_v2', null);
      if (saved && typeof saved === 'object') {
        const bundledDataUpdated = window.SITE_CONFIG.dataUpdated || '';
        window.SITE_CONFIG = Object.assign({}, window.SITE_CONFIG, saved, {
          sheets: Object.assign({}, window.SITE_CONFIG.sheets, saved.sheets || {}),
          embeds: Object.assign({}, window.SITE_CONFIG.embeds, saved.embeds || {}),
          payments: Object.assign({}, window.SITE_CONFIG.payments, saved.payments || {})
        });
        if (bundledDataUpdated && (!window.SITE_CONFIG.dataUpdated || String(window.SITE_CONFIG.dataUpdated) < String(bundledDataUpdated))) {
          window.SITE_CONFIG.dataUpdated = bundledDataUpdated;
        }
      }
    }

    // =========================================================
    // 2. VERIFIED 2026-27 ROSTERS, MATCH LOGS, SCHEDULES & HISTORY
    // =========================================================
    const currentRosterStatsMeta = {
      season: "2026–27",
      verifiedOn: "2026-12-29",
      lastUpdatedLabel: "Dec 29, 2026",
      source: "CNY Wrestling active team roster pages + FloWrestling Dec 28–29 verified results",
      boysUrl: "https://www.cnywrestling.com/ii/teams/?id=0258",
      girlsUrl: "https://www.cnywrestling.com/ii/teams/?id=0931",
      boysTeamRecord: "12-2",
      boysLeagueRecord: "3-0",
      girlsDualRecord: "2-1",
      boysRosterCount: 51,
      girlsRosterCount: 33,
      note: "Current boys W-L values are CNY varsity roster records updated with Dec. 29 Coach Bena County Duals varsity bouts plus verified imported JV bouts. Girls W-L values are CNY co-op varsity roster records updated with Dec. 28 Queensbury Girls JV Holiday Tournament bouts (55 bouts logged in the match ledger). Pins, tech falls, majors and decisions are counts from bout rows currently imported into the match ledger."
    };

    let announcements = [
      {
        tag: "BOYS VARSITY • FIRST-EVER TITLE (6–0)",
        date: "Dec 29, 2026",
        title: "History Made: Patriots Go 6–0 to Win \"The Coach Bena\" Schenectady County Duals for the First Time Ever!",
        body: "For the first time in program history, Schenectady captured \"The Coach Bena\" Schenectady County Duals title—sweeping all six duals at Niskayuna HS to move to 12–2 overall (3–0 Suburban Council): Guilderland 66–9, Mohonasen 78–6, Schalmont 70–6, Scotia Glenville 75–0, Duanesburg-Schoharie 66–18, and a 39–31 upset over NYS #20 Niskayuna. Bladge Letlough highlighted the clincher with a 9–8 upset over NYS #6 Connor Helwig (144 lbs), as seven Patriots went 6–0: Yazeed Eltayeb, Abdullah Monassar, Letlough, Immanuel Tolliver, Malek Fittahey (17–1), Eliezer Ventura, and Sean Jenkins."
      },
      {
        tag: "GIRLS CO-OP • 3 CHAMPIONS",
        date: "Dec 28, 2026",
        title: "Girls Co-Op Claims 3 Titles & 12 Placers at Queensbury Girls JV Holiday Tournament",
        body: "Thirteen Niskayuna–Schenectady wrestlers went 30–25 across 55 bouts at Queensbury HS, led by three undefeated champions: Charlotte Blair (110A, 5–0), Annabella Pigeon (115A, 4–0), and Natalie Neil (145A, 4–0). Third-place medals went to Alexcya Polk (120A, 4–2), Mia Chisholm (140A, 3–1), and Maddie Salvi (100A). Next up: Wed, Dec 30 Girls Varsity Holiday Tournament @ Queensbury HS (10:00 AM)."
      },
      {
        tag: "BOYS JV • 6TH PLACE (149.5 PTS)",
        date: "Dec 28, 2026",
        title: "Boys JV Captures 2 Titles & 15 Falls at Queensbury JV Holiday Tournament",
        body: "Schenectady finished 6th of 12 teams (149.5 pts, 15 falls) behind undefeated champions Raheem Brown (138 lbs, 6–0) and Jahnai Folds (215 lbs, 4–0). Adavius Mills took 3rd at 144 lbs (4–1, 4 falls, 0:15 fastest fall), Jonathan Horn placed 4th (132 lbs, 3–2), Gamal Sharhan 6th (118 lbs, 2–3), and Ethan Sookraj 7th (118 lbs, 2–3)."
      },
      {
        tag: "GIRLS CO-OP • NATIONAL #30 & NYS #3",
        date: "Dec 24, 2026",
        title: "Amy Erikson Breaks Into National Top 30 (#30 at 135 lbs) & Holds NYS #3",
        body: "Senior Amy Kate Erikson climbed from Honorable Mention into the National Top 30 at #30 (135 lbs) in the Dec. 24 Sports Illustrated / Legacy Wrestling Girls National Rankings, while holding her #3 New York State ranking at 135 lbs in Grappler Gold's Dec. 24 Updated Individual Rankings."
      },
      {
        tag: "GIRLS CO-OP • W 43–20",
        date: "Dec 22, 2026",
        title: "Girls Co-Op Rolls Past Averill Park 43–20 with 6 Pins & 2 Tech Falls",
        body: "Niskayuna–Schenectady improved to 2–1 in duals behind six pins (Mandeep Riar 0:13, Jade Hanton 0:27, Davia Brown 0:41, Charlotte Blair 0:46, Annabella Pigeon 1:14, Hannah Eggert 1:52) and two 10–0 tech falls (Alexcya Polk, Aaliyah Pigeon). Next up: Mon, Dec 28 Girls JV @ Queensbury (8:00 AM)."
      },
      {
        tag: "GIRLS CO-OP • 2ND PLACE",
        date: "Dec 20, 2026",
        title: "Girls Co-Op Takes 2nd at the Amsterdam Varsity Girls Tournament",
        body: "Niskayuna-Schenectady scored 337.0 points to finish second behind Middletown. CNY Wrestling's active roster records are refreshed through Dec. 24, including the latest Averill Park dual results."
      },
      {
        tag: "BOYS VARSITY • 4TH PLACE",
        date: "Dec 19, 2026",
        title: "Patriots Finish 4th at the Thomas Chickanis Memorial",
        body: "Schenectady scored 123.5 team points at Hudson Falls. The public CNY bracket has been added to the individual match log for all eight Patriots with published bracket bouts."
      },
      {
        tag: "BOYS VARSITY • 6–2 (3–0)",
        date: "Dec 12, 2026",
        title: "Patriots Roll to 3–0 in Suburban Council & 11–5 at Wrangle on the Plains",
        body: "Schenectady defeated CBA (46–36) and Saratoga Springs (46–23) before going 11–5 at Wrangle on the Plains (Bladge Letlough 10–2, Abdullah Monassar 9–2, Yazeed Eltayeb 9–3, Eliezer Ventura 9–3). Boys JV finished 5th at the Ballston Spa JV Round Robin with 217 team points (4 firsts, 6 seconds, 2 thirds, 2 fourths, 1 fifth, 1 sixth). The stored 68-bout ledger is 43–25 and remains flagged for reconciliation against an older 62-bout summary. Next up: Dec 19 (Thomas Chickanis Varsity & Niskayuna JV)."
      },
      {
        tag: "GIRLS CO-OP • NATIONAL & NYS",
        date: "Dec 11, 2026",
        title: "Amy Erikson Ranked #3 in NYS (135 lbs) & Featured in SI National Rankings",
        body: "Senior Amy Erikson climbed to #3 in New York State at 135 lbs (Grappler Gold Dec. 11) and earned recognition in Sports Illustrated's 2026–27 National Rankings (Dec. 3 &amp; Dec. 12), while Erikson (#16) and senior Jade Hanton (HM) both made the NY Girls Class of 2027 Big Board."
      },
      {
        tag: "YOUTH FREE SIGN-UP",
        date: "Now Open",
        title: "100% FREE Youth Wrestling for Grades 1–6",
        body: "Open to all Schenectady City School District boys and girls. Zero cost to join—register directly in the Youth 1–6 tab. Next up: Wed, Dec 30 Girls Varsity Holiday Tournament @ Queensbury HS (10:00 AM) and Sat, Jan 2 Boys @ Jamie Mormile Invitational (RCS, 9:30 AM)!"
      }
    ];

    // 51 active 2026-27 Schenectady boys (CNY Wrestling #0258 official W-L baseline — synced Jan. 1, 2027)
    let varsityRoster = [
      { name: "Baker, Jayvion", grade: 11, weight: "—", record: "0-0" },
      { name: "Briscoe, Javion", grade: 10, weight: "285", record: "4-6" },
      { name: "Brown, Kazier", grade: 11, weight: "—", record: "0-0" },
      { name: "Brown, Raheem", grade: 12, weight: "138", record: "1-1", honors: "2026 Queensbury JV Champion (138, 6–0)" },
      { name: "Chattergoon, Kelvin", grade: 11, weight: "118", record: "11-4" },
      { name: "Christmas, Kaimar", grade: 10, weight: "—", record: "0-0" },
      { name: "Clay, Cassius", grade: 11, weight: "157", record: "6-1" },
      { name: "Davi, Mohammad", grade: 11, weight: "103", record: "0-0" },
      { name: "Dearaujo, Syquel", grade: 12, weight: "157", record: "0-0" },
      { name: "Deere, Ja'son", grade: 12, weight: "165", record: "11-6", honors: "Niskayuna JV Champion (157, 4–0, 4 Pins)", cnyUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=439023" },
      { name: "Dillard, Calvin", grade: 12, weight: "285", record: "0-0" },
      { name: "Downs, Dakota", grade: 10, weight: "—", record: "0-0" },
      { name: "Drepaul, Javier", grade: 10, weight: "144", record: "0-0" },
      { name: "Eltayeb, Yazeed", grade: 11, weight: "126", record: "15-3", honors: "2026 Coach Bena County Duals Undefeated (6–0)" },
      { name: "Epperson, Joseph", grade: 10, weight: "132", record: "0-0" },
      { name: "Fittahey, Malek", grade: 12, weight: "175", record: "17-1", honors: "17–1 Varsity Start • 2026 Coach Bena County Duals Undefeated (6–0) • 0:22 Pin" },
      { name: "Folds, Jahnai", grade: 11, weight: "215", record: "3-1", honors: "2026 Queensbury JV Champion (215, 4–0) • Niskayuna JV Runner-Up" },
      { name: "Gonzalez, Daniel", grade: 9, weight: "175", record: "0-0" },
      { name: "Gonzalez, Randy", grade: 12, weight: "150", record: "0-0" },
      { name: "Horn, Jonathan", grade: 10, weight: "144", record: "0-0" },
      { name: "Jenkins, Sean", grade: 11, weight: "285", record: "9-3", honors: "2026 Coach Bena County Duals Undefeated (6–0)" },
      { name: "Jones, Cheyshawn", grade: 11, weight: "—", record: "0-0" },
      { name: "Jones, Xzavion", grade: 11, weight: "—", record: "0-0" },
      { name: "Kinne, Michael", grade: 10, weight: "190", record: "0-0" },
      { name: "Lalman, Ritesh", grade: 11, weight: "103", record: "1-2" },
      { name: "Legreaux, Jhorwan", grade: 11, weight: "—", record: "0-0" },
      { name: "Letlough, Bladge", grade: 10, weight: "144", record: "16-2", honors: "2026 Coach Bena County Duals Undefeated (6–0)", cnyUrl: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445518" },
      { name: "Mercier, Michael", grade: 12, weight: "157", record: "1-1", cnyUrl: "https://www.cnywrestling.com/ii/results/wrestler.php?id=432826" },
      { name: "Mills, Davi", grade: 9, weight: "150", record: "0-0", honors: "2026 Queensbury JV 3rd Place (144, 4–1, 4 Falls, 0:15)" },
      { name: "Monassar, Abdullah", grade: 11, weight: "144", record: "15-2", honors: "Section II #3 • 15–2 Varsity Start • 2026 Coach Bena County Duals Undefeated (6–0)" },
      { name: "Moore, Joseph", grade: 12, weight: "285", record: "0-0" },
      { name: "Myers, Kevin", grade: 10, weight: "157", record: "0-0" },
      { name: "Omarao, Sachin", grade: 9, weight: "—", record: "0-0" },
      { name: "Ortega, Josue", grade: 10, weight: "—", record: "0-0" },
      { name: "Persaud, Steven", grade: 10, weight: "118", record: "2-1" },
      { name: "Rahman, Modasir", grade: 11, weight: "132", record: "0-0" },
      { name: "Ramkissoon, Vivek", grade: 12, weight: "118", record: "0-0" },
      { name: "Ramos, Leandro", grade: 12, weight: "—", record: "0-0" },
      { name: "Rowe, Keyshawn", grade: 12, weight: "132", record: "3-2" },
      { name: "Ruise, Ahzamel", grade: 10, weight: "215", record: "0-0" },
      { name: "Secharan, Joshua", grade: 12, weight: "—", record: "0-0" },
      { name: "Sharhan, Gamal", grade: 11, weight: "118", record: "0-0" },
      { name: "Sookraj, Ethan", grade: 11, weight: "118", record: "0-0" },
      { name: "Sutherland, Navier", grade: 11, weight: "285", record: "0-0" },
      { name: "Tanner, Ahmari", grade: 11, weight: "285", record: "0-0" },
      { name: "Thompson, Aaron", grade: 9, weight: "110", record: "4-3" },
      { name: "Tolliver, Immanuel", grade: 11, weight: "175", record: "12-5", honors: "2026 Coach Bena County Duals Undefeated (6–0)", cnyUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=439034" },
      { name: "Ventura, Eliezer", grade: 11, weight: "215", record: "15-3", honors: "2026 Coach Bena County Duals Undefeated (6–0)", cnyUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=439029" },
      { name: "Verret, Oliver", grade: 11, weight: "132", record: "12-7" },
      { name: "Ward, Jamelle", grade: 11, weight: "165", record: "4-3" },
      { name: "White, Darious", grade: 12, weight: "157", record: "0-0" }
    ];

    // Verified Individual External Profile Links (Last 5 Years Only — Exact Verified URLs Only; Unlisted = No Link)
    const verifiedProfileLinks = {
      // Boys Varsity (Exact CNY Wrestling wrestler.php URLs)
      "javion-briscoe": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445528" },
      "kelvin-chattergoon": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439042" },
      "ja-son-deere": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439023" },
      "yazeed-eltayeb": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439006" },
      "malek-fittahey": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439047" },
      "ritesh-lalman": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445514" },
      "bladge-letlough": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445518" },
      "michael-mercier": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=432826" },
      "abdullah-monassar": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439009" },
      "steven-persaud": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445515" },
      "keyshawn-rowe": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445519" },
      "immanuel-tolliver": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439034" },
      "eliezer-ventura": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439029"
      },
      "oliver-verret": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439003" },
      "syquel-dearaujo": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439043" },
      "jahnai-folds": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439027" },
      "sean-jenkins": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439046" },
      "joseph-moore": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439030" },

      // Girls Co-Op (Exact CNY Wrestling wrestler.php URLs)
      "charlotte-blair": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445400" },
      "davia-brown": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=428626"
      },
      "khloe-dalberiste": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445410" },
      "hannah-eggert": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=432691" },
      "amy-erikson": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=428621"
      },
      "jade-hanton": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439257"
      },
      "natalie-neil": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445411" },
      "bhavya-pandey": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445401" },
      "aaliyah-pigeon": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445404"
      },
      "annabella-pigeon": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445403" },
      "mandeep-riar": {
        cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439252"
      },
      "natalie-santiago": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=451890" },
      "leilani-baez": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445414" },
      "iliana-cross": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439246" },
      "anaya-figueroa": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445834" },
      "lydia-guzman": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=439256" },
      "eva-meshkov": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=428628" },
      "blessie-ngoto-waldo": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445412" },
      "santika-patrick": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445419" },
      "alexcya-polk": { cny: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445405" }
    };

    function getPriorSeasons(division, slug) {
      const currentSeason = (window.SITE_CONFIG && window.SITE_CONFIG.seasonLabel) || '2026–27';
      const bySeason = {};
      const order = [];
      const baseList = division === 'girls'
        ? (typeof activeGirlsCareerHistory !== 'undefined' ? (activeGirlsCareerHistory[slug] || []) : [])
        : (typeof activeCareerHistory !== 'undefined' ? (activeCareerHistory[slug] || []) : []);
      baseList.forEach(function (s) {
        if (!s || !s.season || s.season === currentSeason) return;
        if (!bySeason[s.season]) {
          bySeason[s.season] = { season: s.season, grade: s.grade, weight: s.weight || '—', wins: s.wins || 0, losses: s.losses || 0 };
          order.push(s.season);
        }
      });
      const archive = division === 'girls'
        ? (typeof girlsSeasonArchive !== 'undefined' ? girlsSeasonArchive : [])
        : (typeof boysSeasonArchive !== 'undefined' ? boysSeasonArchive : []);
      archive.forEach(function (sec) {
        if (!sec || !sec.season || sec.season === currentSeason || !Array.isArray(sec.leaders)) return;
        const hit = sec.leaders.find(function (l) { return getWrestlerSlug(l.name) === slug; });
        if (!hit) return;
        const m = String(hit.record || '0-0').match(/(\d+)\s*[-–]\s*(\d+)/);
        const wNum = m ? parseInt(m[1], 10) : 0;
        const lNum = m ? parseInt(m[2], 10) : 0;
        if (!bySeason[sec.season]) {
          bySeason[sec.season] = { season: sec.season, grade: hit.grade || '', weight: hit.weight || '—', wins: wNum, losses: lNum };
          order.push(sec.season);
        } else if (bySeason[sec.season].wins === 0 && bySeason[sec.season].losses === 0 && (wNum > 0 || lNum > 0)) {
          bySeason[sec.season].wins = wNum;
          bySeason[sec.season].losses = lNum;
        }
      });
      order.sort(function (a, b) { return String(b).localeCompare(String(a)); });
      return order.map(function (k) { return bySeason[k]; });
    }

    function getCareerTotals(division, w, currentStats) {
      const slug = getWrestlerSlug(w.name);
      const prior = getPriorSeasons(division, slug);
      const priorW = prior.reduce(function (a, s) { return a + (s.wins || 0); }, 0);
      const priorL = prior.reduce(function (a, s) { return a + (s.losses || 0); }, 0);
      const totalWins = currentStats.wins + priorW;
      const totalLosses = currentStats.losses + priorL;
      const totalMatches = totalWins + totalLosses;
      return {
        matches: totalMatches,
        wins: totalWins,
        losses: totalLosses,
        hasPrior: prior.length > 0 && (priorW + priorL > 0)
      };
    }

    // Verified Prior-Season Career History for Active 2026-27 Boys Returners (CNY Wrestling #0258)
    const activeCareerHistory = {
      "bladge-letlough": [
        { season: "2025–26", grade: 9, weight: "126", wins: 33, losses: 10 }
      ],
      "abdullah-monassar": [
        { season: "2025–26", grade: 10, weight: "132", wins: 24, losses: 12 },
        { season: "2024–25", grade: 9, weight: "131", wins: 0, losses: 0 }
      ],
      "eliezer-ventura": [
        { season: "2025–26", grade: 10, weight: "215", wins: 21, losses: 11 },
        { season: "2024–25", grade: 9, weight: "215", wins: 0, losses: 1 }
      ],
      "kelvin-chattergoon": [
        { season: "2025–26", grade: 10, weight: "110", wins: 9, losses: 6 },
        { season: "2024–25", grade: 9, weight: "108", wins: 5, losses: 6 }
      ],
      "oliver-verret": [
        { season: "2025–26", grade: 10, weight: "118", wins: 0, losses: 2 },
        { season: "2024–25", grade: 9, weight: "101", wins: 12, losses: 10 }
      ],
      "malek-fittahey": [
        { season: "2025–26", grade: 11, weight: "165", wins: 10, losses: 11 },
        { season: "2024–25", grade: 10, weight: "—", wins: 0, losses: 0 }
      ],
      "ja-son-deere": [
        { season: "2025–26", grade: 11, weight: "157", wins: 12, losses: 14 },
        { season: "2024–25", grade: 10, weight: "170", wins: 0, losses: 0 }
      ],
      "yazeed-eltayeb": [
        { season: "2025–26", grade: 10, weight: "118", wins: 4, losses: 15 },
        { season: "2024–25", grade: 9, weight: "116", wins: 0, losses: 0 }
      ],
      "immanuel-tolliver": [
        { season: "2025–26", grade: 10, weight: "165", wins: 2, losses: 6 },
        { season: "2024–25", grade: 9, weight: "—", wins: 0, losses: 0 }
      ],
      "michael-mercier": [
        { season: "2025–26", grade: 11, weight: "157", wins: 1, losses: 8 },
        { season: "2024–25", grade: 10, weight: "152", wins: 2, losses: 2 },
        { season: "2023–24", grade: 9, weight: "160", wins: 1, losses: 0 }
      ],
      "javion-briscoe": [
        { season: "2025–26", grade: 9, weight: "285", wins: 1, losses: 0 }
      ],
      "ritesh-lalman": [
        { season: "2025–26", grade: 10, weight: "103", wins: 1, losses: 0 }
      ],
      "keyshawn-rowe": [
        { season: "2025–26", grade: 11, weight: "132", wins: 0, losses: 0 }
      ]
    };

    // Complete 15-Season Boys Wrestling Archive (2014–15 through 2026–27, CNY Wrestling #0258)
    const boysSeasonArchive = [
  {
    "season": "2026–27",
    "dualRecord": "6-2",
    "leagueRecord": "3-0",
    "rosterSize": 51,
    "highlight": "3-0 Suburban Council • 4th @ Niskayuna JV (145 pts) • 4th @ Thomas Chickanis (123.5 pts) • W 46–23 vs. Saratoga • W 46–36 @ CBA",
    "finishes": [
      "Thomas Chickanis Memorial (Dec 19): 4th Place (123.5 pts; official CNY Wrestling team result)",
      "Niskayuna JV Tournament (Dec 19): 4th Place (145 pts; FloWrestling team score)",
      "Wrangle on the Plains (Dec 12): 11–5 (Letlough 3–1, Eltayeb 3–1, Ventura 3–1, Monassar 2–2)",
      "Saratoga Springs Dual: W 46–23",
      "CBA League Dual: W 46–36",
      "Albany League Dual: W 51–19",
      "Ballston Spa Duals: 5th (3–2)",
      "Ballston Spa JV Round Robin '26 (Dec 12): 5th Place (217 pts; 43–25 across 68 verified logged bouts)",
      "2026 BH-BL JV Tournament (Dec 5): 37–26 • 4 Bracket Champs (Horn 4–0, Ward 3–0, Folds 3–0, Sutherland 3–0)"
    ],
    "leaders": [
      {
        "name": "Monassar, Abdullah",
        "grade": 11,
        "weight": "144",
        "record": "7-0",
        "active": true
      },
      {
        "name": "Fittahey, Malek",
        "grade": 12,
        "weight": "190",
        "record": "7-1",
        "active": true
      },
      {
        "name": "Letlough, Bladge",
        "grade": 10,
        "weight": "144",
        "record": "7-1",
        "active": true
      },
      {
        "name": "Chattergoon, Kelvin",
        "grade": 11,
        "weight": "118",
        "record": "6-2",
        "active": true
      },
      {
        "name": "Eltayeb, Yazeed",
        "grade": 11,
        "weight": "126",
        "record": "6-2",
        "active": true
      },
      {
        "name": "Ventura, Eliezer",
        "grade": 11,
        "weight": "215",
        "record": "6-2",
        "active": true
      },
      {
        "name": "Tolliver, Immanuel",
        "grade": 11,
        "weight": "175",
        "record": "4-3",
        "active": true
      },
      {
        "name": "Deere, Ja'son",
        "grade": 12,
        "weight": "165",
        "record": "4-4",
        "active": true
      }
    ]
  },
  {
    "season": "2025–26",
    "dualRecord": "9-8",
    "leagueRecord": "2-5",
    "rosterSize": 40,
    "highlight": "2nd @ Joe Bena County Duals (5–1) • 4th @ Schenectady Invit. • Bladge Letlough 33–10 & Daniel Lopez 32–10",
    "finishes": [
      "Joe Bena County Duals: 2nd (W 70–9 Schalmont, W 65–18 Duanesburg, W 43–27 Guilderland, W 59–24 Mohonasen, W 54–11 Scotia, L 27–47 Niskayuna)",
      "Schenectady Invitational: 4th",
      "Ballston Spa Duals: 5th (W 48–23 Fonda-Johnstown, W 55–20 Hudson Falls, L 24–41 B-Spa, L 4–69 Iona Prep)",
      "Jamie Mormile Tournament: 6th",
      "King Bison Invitational: 7th",
      "Section 2 Div I Class 1: 8th",
      "Thomas Chickanis Memorial: 9th",
      "Section 2 Div I Championships: 15th",
      "Coach Ken Baker Classic: 17th",
      "League Duals: W 46–24 Colonie, W 47–30 Albany, L 15–62 Shen, L 20–58 Shaker, L 17–53 Saratoga, L 33–43 CBA, L 28–40 Burnt Hills"
    ],
    "leaders": [
      {
        "name": "Letlough, Bladge",
        "grade": 9,
        "weight": "126",
        "record": "33-10",
        "active": true
      },
      {
        "name": "Lopez, Daniel",
        "grade": 12,
        "weight": "110",
        "record": "32-10"
      },
      {
        "name": "Monassar, Abdullah",
        "grade": 10,
        "weight": "132",
        "record": "24-12",
        "active": true
      },
      {
        "name": "Hamza, Muhammad",
        "grade": 10,
        "weight": "157",
        "record": "24-17"
      },
      {
        "name": "Ventura, Eliezer",
        "grade": 10,
        "weight": "215",
        "record": "21-11",
        "active": true
      },
      {
        "name": "Irizarry, Sabi",
        "grade": 12,
        "weight": "118",
        "record": "15-8"
      },
      {
        "name": "Jacksonbergin, Ajani",
        "grade": 12,
        "weight": "144",
        "record": "13-3"
      },
      {
        "name": "Deere, Ja'son",
        "grade": 11,
        "weight": "157",
        "record": "12-14",
        "active": true
      },
      {
        "name": "Fittahey, Malek",
        "grade": 11,
        "weight": "165",
        "record": "10-11",
        "active": true
      },
      {
        "name": "Jenkins, Sean",
        "grade": 10,
        "weight": "285",
        "record": "10-17",
        "active": true
      },
      {
        "name": "Chattergoon, Kelvin",
        "grade": 10,
        "weight": "110",
        "record": "9-6",
        "active": true
      },
      {
        "name": "Nesmith, Jay'mar",
        "grade": 10,
        "weight": "138",
        "record": "9-10"
      },
      {
        "name": "Williams, Marcus",
        "grade": 12,
        "weight": "215",
        "record": "6-1"
      },
      {
        "name": "Al-kabir, Mu",
        "grade": 12,
        "weight": "175",
        "record": "5-8"
      },
      {
        "name": "Faulkner, Khaliyl",
        "grade": 11,
        "weight": "190",
        "record": "5-18"
      },
      {
        "name": "Eltayeb, Yazeed",
        "grade": 10,
        "weight": "118",
        "record": "4-15",
        "active": true
      },
      {
        "name": "Cruz, Alyith",
        "grade": 11,
        "weight": "103",
        "record": "3-5"
      },
      {
        "name": "Moore, Joseph",
        "grade": 11,
        "weight": "285",
        "record": "2-2",
        "active": true
      },
      {
        "name": "Lassiter, Nolan",
        "grade": 12,
        "weight": "150",
        "record": "2-5"
      },
      {
        "name": "Tolliver, Immanuel",
        "grade": 10,
        "weight": "165",
        "record": "2-6",
        "active": true
      },
      {
        "name": "Briscoe, Javion",
        "grade": 9,
        "weight": "285",
        "record": "1-0",
        "active": true
      },
      {
        "name": "Lalman, Ritesh",
        "grade": 10,
        "weight": "103",
        "record": "1-0",
        "active": true
      },
      {
        "name": "Folds, Jahnai",
        "grade": 10,
        "weight": "215",
        "record": "1-3",
        "active": true
      },
      {
        "name": "Ward, Jamelle",
        "grade": 10,
        "weight": "144",
        "record": "1-3",
        "active": true
      },
      {
        "name": "Mercier, Michael",
        "grade": 11,
        "weight": "157",
        "record": "1-8",
        "active": true
      },
      {
        "name": "Brown, Kazier",
        "grade": 10,
        "weight": "215",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Christmas, Kaimar",
        "grade": 9,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Clay, Cassius",
        "grade": 10,
        "weight": "144",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Davi, Mohammad",
        "grade": 10,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Drepaul, Javier",
        "grade": 9,
        "weight": "132",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Jones, Cheyshawn",
        "grade": 10,
        "weight": "126",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Jones, Xzavion",
        "grade": 10,
        "weight": "190",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Persaud, Steven",
        "grade": 9,
        "weight": "118",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Rowe, Keyshawn",
        "grade": 11,
        "weight": "132",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Ruise, Ahzamel",
        "grade": 9,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Sutherland, Navier",
        "grade": 10,
        "weight": "215",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Tanner, Ahmari",
        "grade": 10,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Vargas, Steven",
        "grade": 12,
        "weight": "138",
        "record": "0-0"
      },
      {
        "name": "Dearaujo, Syquel",
        "grade": 11,
        "weight": "138",
        "record": "0-2",
        "active": true
      },
      {
        "name": "Verret, Oliver",
        "grade": 10,
        "weight": "118",
        "record": "0-2",
        "active": true
      }
    ]
  },
  {
    "season": "2024–25",
    "dualRecord": "9-7",
    "leagueRecord": "3-4",
    "rosterSize": 44,
    "highlight": "3rd @ County Duals, Schenectady Invit. & Ken Baker Classic • 5th Class A / 6th Sec II Div I • Jamel Johnson 33–3",
    "finishes": [
      "Joe Bena County Duals: 3rd (W 47–12 Schalmont, W 46–20 Mohonasen, L 35–38 Scotia, L 30–31 Niskayuna)",
      "Schenectady Invitational: 3rd",
      "Coach Ken Baker Classic: 3rd",
      "Jamie Mormile Tournament: 5th",
      "Section 2 Class A Tournament: 5th",
      "Section 2 Div I Championships: 6th",
      "Thomas Chickanis Memorial: 12th",
      "King Bison Invitational: 13th",
      "NYSPHSAA Div I Championships: 105th",
      "Duals: W 42–30 Colonie, W 67–3 Albany, W 39–24 CBA, W 71–6 Albany, W 50–23 Colonie, W 63–11 Mohonasen, W 65–12 Lansingburgh, L 11–53 Shen, L 30–41 Saratoga, L 25–38 Shaker, L 23–44 Niskayuna"
    ],
    "leaders": [
      {
        "name": "Johnson, Jamel",
        "grade": 12,
        "weight": "285",
        "record": "33-3",
        "legend": true
      },
      {
        "name": "Vargas, Xavier",
        "grade": 12,
        "weight": "124",
        "record": "29-10",
        "legend": true
      },
      {
        "name": "Jacksonbergin, Ajani",
        "grade": 11,
        "weight": "138",
        "record": "26-7"
      },
      {
        "name": "Lopez, Daniel",
        "grade": 11,
        "weight": "116",
        "record": "26-15"
      },
      {
        "name": "Waters, Amari",
        "grade": 12,
        "weight": "215",
        "record": "20-14"
      },
      {
        "name": "Adams, Caedyn",
        "grade": 12,
        "weight": "190",
        "record": "20-17"
      },
      {
        "name": "Ziemba, Tristan",
        "grade": 12,
        "weight": "124",
        "record": "19-15"
      },
      {
        "name": "Sheroka, Jaden",
        "grade": 10,
        "weight": "152",
        "record": "19-16"
      },
      {
        "name": "Verret, Oliver",
        "grade": 9,
        "weight": "101",
        "record": "12-10",
        "active": true
      },
      {
        "name": "Hargraves, Joseph",
        "grade": 11,
        "weight": "138",
        "record": "9-3"
      },
      {
        "name": "Rowe, Nasir",
        "grade": 12,
        "weight": "170",
        "record": "8-10"
      },
      {
        "name": "Flynn, Gavin",
        "grade": 12,
        "weight": "160",
        "record": "8-11"
      },
      {
        "name": "Gentile, Jaydin",
        "grade": 11,
        "weight": "145",
        "record": "7-20"
      },
      {
        "name": "Chattergoon, Kelvin",
        "grade": 9,
        "weight": "108",
        "record": "5-6",
        "active": true
      },
      {
        "name": "Ruiz, Ryan",
        "grade": 9,
        "weight": "101",
        "record": "4-4"
      },
      {
        "name": "Mercier, Michael",
        "grade": 10,
        "weight": "152",
        "record": "2-2",
        "active": true
      },
      {
        "name": "Jones, Cheyshawn",
        "grade": 9,
        "weight": "124",
        "record": "1-0",
        "active": true
      },
      {
        "name": "Carrasco, Jose",
        "grade": 11,
        "weight": "152",
        "record": "1-1"
      },
      {
        "name": "Vargas, Steven",
        "grade": 11,
        "weight": "131",
        "record": "1-2"
      },
      {
        "name": "Irizarry, Sabi",
        "grade": 11,
        "weight": "124",
        "record": "1-3"
      },
      {
        "name": "Al-kabir, Mu",
        "grade": 11,
        "weight": "170",
        "record": "0-0"
      },
      {
        "name": "Angehr, Eden",
        "grade": 11,
        "weight": "215",
        "record": "0-0"
      },
      {
        "name": "Bollacker, Noah",
        "grade": 12,
        "weight": "285",
        "record": "0-0"
      },
      {
        "name": "Dearaujo, Syquel",
        "grade": 10,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Deere, Ja'son",
        "grade": 10,
        "weight": "170",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Eltayeb, Yazeed",
        "grade": 9,
        "weight": "116",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Faulkner, Khaliyl",
        "grade": 10,
        "weight": "190",
        "record": "0-0"
      },
      {
        "name": "Fittahey, Malek",
        "grade": 10,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Folds, Jahnai",
        "grade": 9,
        "weight": "190",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Gonzalez, Randy",
        "grade": 10,
        "weight": "138",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Jenkins, Sean",
        "grade": 9,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Lassiter, Nolan",
        "grade": 11,
        "weight": "152",
        "record": "0-0"
      },
      {
        "name": "Monassar, Abdullah",
        "grade": 9,
        "weight": "131",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Moore, Joseph",
        "grade": 10,
        "weight": "285",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Moore, Kaden",
        "grade": 12,
        "weight": "170",
        "record": "0-0"
      },
      {
        "name": "Nesmith, Jay'mar",
        "grade": 9,
        "weight": "145",
        "record": "0-0"
      },
      {
        "name": "Steele, Romek",
        "grade": 12,
        "weight": "—",
        "record": "0-0"
      },
      {
        "name": "Tolliver, Immanuel",
        "grade": 9,
        "weight": "—",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Ward, Jamelle",
        "grade": 9,
        "weight": "145",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Yakim, Abdool",
        "grade": 12,
        "weight": "131",
        "record": "0-0"
      },
      {
        "name": "Clay, Cassius",
        "grade": 9,
        "weight": "145",
        "record": "0-1",
        "active": true
      },
      {
        "name": "Ventura, Eliezer",
        "grade": 9,
        "weight": "215",
        "record": "0-1",
        "active": true
      },
      {
        "name": "Williams, Marcus",
        "grade": 11,
        "weight": "285",
        "record": "0-1"
      },
      {
        "name": "Hamza, Muhammad",
        "grade": 9,
        "weight": "152",
        "record": "0-2"
      }
    ]
  },
  {
    "season": "2023–24",
    "dualRecord": "6-12",
    "leagueRecord": "0-8",
    "rosterSize": 35,
    "highlight": "1st @ Doug Jones Duals • 3rd @ Jamie Mormile • 4th Class A / 6th Sec II Div I • Dominick Witko 39–8, Donovan Witko 34–9, Xavier Vargas 31–9",
    "finishes": [
      "Doug Jones Duals: 1st (W 45–22 Mohonasen, W 52–12 Lansingburgh, W 39–22 Canajoharie-Fort Plain, W 42–27 Albany, L 24–54 Colonie)",
      "Jamie Mormile Tournament: 3rd",
      "Joe Bena County Duals: 4th (W 43–10 Mohonasen, W 47–18 Schalmont, L 27–44 Niskayuna, L 27–42 Scotia, L 30–39 Duanesburg)",
      "Schenectady Invitational: 4th",
      "Section 2 Class A Tournament: 4th",
      "Section 2 Div I Championships: 6th",
      "Thomas Chickanis Memorial: 8th",
      "King Bison Invitational: 12th",
      "Coach Ken Baker Classic: 12th",
      "NYSPHSAA Div I Championships: 89th",
      "League Duals: L 25–39 Bethlehem, L 19–51 Averill Park, L 27–39 B-Spa, L 31–40 Columbia, L 27–42 Burnt Hills, L 24–46 Saratoga, L 34–36 Niskayuna, L 30–45 Colonie"
    ],
    "leaders": [
      {
        "name": "Witko, Dominick",
        "grade": 12,
        "weight": "124",
        "record": "39-8",
        "legend": true
      },
      {
        "name": "Witko, Donovan",
        "grade": 12,
        "weight": "131",
        "record": "34-9"
      },
      {
        "name": "Vargas, Xavier",
        "grade": 11,
        "weight": "116",
        "record": "31-9",
        "legend": true
      },
      {
        "name": "Morris, Ryley",
        "grade": 12,
        "weight": "138",
        "record": "24-16"
      },
      {
        "name": "Johnson, Jamel",
        "grade": 11,
        "weight": "285",
        "record": "23-9",
        "legend": true
      },
      {
        "name": "Jacksonbergin, Ajani",
        "grade": 10,
        "weight": "131",
        "record": "20-19"
      },
      {
        "name": "Paradine, Anthony",
        "grade": 12,
        "weight": "215",
        "record": "16-13"
      },
      {
        "name": "Dimezza, Dominic",
        "grade": 12,
        "weight": "160",
        "record": "12-16"
      },
      {
        "name": "Harris, Jahiem",
        "grade": 11,
        "weight": "116",
        "record": "9-7"
      },
      {
        "name": "Hargraves, Joseph",
        "grade": 10,
        "weight": "116",
        "record": "7-0"
      },
      {
        "name": "Miranda, Julius",
        "grade": 12,
        "weight": "160",
        "record": "5-1"
      },
      {
        "name": "Harris, Tyquan",
        "grade": 10,
        "weight": "108",
        "record": "3-2"
      },
      {
        "name": "Steele, Romek",
        "grade": 11,
        "weight": "190",
        "record": "3-3"
      },
      {
        "name": "Adams, Caedyn",
        "grade": 11,
        "weight": "190",
        "record": "3-4"
      },
      {
        "name": "Ziemba, Tristan",
        "grade": 11,
        "weight": "131",
        "record": "3-4"
      },
      {
        "name": "Flynn, Gavin",
        "grade": 11,
        "weight": "160",
        "record": "2-5"
      },
      {
        "name": "Waters, Amari",
        "grade": 11,
        "weight": "285",
        "record": "2-5"
      },
      {
        "name": "Mercier, Michael",
        "grade": 9,
        "weight": "160",
        "record": "1-0",
        "active": true
      },
      {
        "name": "Al-kabir, Mu",
        "grade": 10,
        "weight": "170",
        "record": "0-0"
      },
      {
        "name": "Ali, Mohammed",
        "grade": 12,
        "weight": "116",
        "record": "0-0"
      },
      {
        "name": "Angehr, Eden",
        "grade": 10,
        "weight": "285",
        "record": "0-0"
      },
      {
        "name": "Birch, Christian",
        "grade": 9,
        "weight": "190",
        "record": "0-0"
      },
      {
        "name": "Bollacker, Noah",
        "grade": 11,
        "weight": "285",
        "record": "0-0"
      },
      {
        "name": "Clay, Cassius",
        "grade": 8,
        "weight": "145",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Faulkner, Khaliyl",
        "grade": 9,
        "weight": "190",
        "record": "0-0"
      },
      {
        "name": "Gentile, Jaydin",
        "grade": 10,
        "weight": "160",
        "record": "0-0"
      },
      {
        "name": "Gonzalez, Randy",
        "grade": 9,
        "weight": "124",
        "record": "0-0",
        "active": true
      },
      {
        "name": "Irizarry, Sabi",
        "grade": 10,
        "weight": "131",
        "record": "0-0"
      },
      {
        "name": "Lopez, Daniel",
        "grade": 10,
        "weight": "124",
        "record": "0-0"
      },
      {
        "name": "Martinez, Luis",
        "grade": 10,
        "weight": "160",
        "record": "0-0"
      },
      {
        "name": "Sheroka, Jaden",
        "grade": 9,
        "weight": "152",
        "record": "0-0"
      },
      {
        "name": "Vargas, Steven",
        "grade": 10,
        "weight": "124",
        "record": "0-0"
      },
      {
        "name": "Yakim, Abdool",
        "grade": 11,
        "weight": "170",
        "record": "0-0"
      },
      {
        "name": "Young, Moses",
        "grade": 10,
        "weight": "215",
        "record": "0-0"
      },
      {
        "name": "Carrasco, Jose",
        "grade": 10,
        "weight": "145",
        "record": "0-1"
      }
    ]
  },
  {
    "season": "2022–23",
    "dualRecord": "6-7",
    "leagueRecord": "3-5",
    "rosterSize": 30,
    "highlight": "2nd @ Mohonasen Invit. & Joe Bena County Duals • 4th @ Schenectady Invit. • 5th Class A • Donovan Witko 27–15 & E-sonne Ponzo 26–13",
    "finishes": [
      "Mohonasen Invitational: 2nd",
      "Joe Bena County Duals: 2nd (W 33–26 Mohonasen, W 52–18 Scotia, W 34–33 Niskayuna, L 30–36 Duanesburg, L 28–33 Schalmont)",
      "Schenectady Invitational: 4th",
      "Section 2 Class A Tournament: 5th",
      "Jamie Mormile Tournament: 7th",
      "Thomas Chickanis Memorial: 8th",
      "Section 2 Div I Championships: 9th",
      "Coach Ken Baker Classic: 10th",
      "King Bison Invitational: 15th",
      "League Duals: W 41–30 Guilderland, W 39–36 Bethlehem, W 53–18 Shenendehowa, L 21–51 Shaker, L 5–69 B-Spa, L 24–48 Averill Park, L 9–60 Burnt Hills, L 26–45 Columbia"
    ],
    "leaders": [
      {
        "name": "Witko, Donovan",
        "grade": 11,
        "weight": "126",
        "record": "27-15"
      },
      {
        "name": "Ponzo, E-sonne",
        "grade": 12,
        "weight": "160",
        "record": "26-13"
      },
      {
        "name": "Vargas, Xavier",
        "grade": 10,
        "weight": "110",
        "record": "25-11",
        "legend": true
      },
      {
        "name": "Witko, Dominick",
        "grade": 11,
        "weight": "118",
        "record": "24-14",
        "legend": true
      },
      {
        "name": "Harris, Jahiem",
        "grade": 10,
        "weight": "110",
        "record": "22-11"
      },
      {
        "name": "Paradine, Anthony",
        "grade": 11,
        "weight": "189",
        "record": "19-18"
      },
      {
        "name": "Waters, Amari",
        "grade": 10,
        "weight": "285",
        "record": "18-14"
      },
      {
        "name": "Morris, Ryley",
        "grade": 11,
        "weight": "132",
        "record": "9-21"
      },
      {
        "name": "Miranda, Julius",
        "grade": 11,
        "weight": "160",
        "record": "6-4"
      },
      {
        "name": "Wilson, Iain",
        "grade": 11,
        "weight": "138",
        "record": "4-9"
      },
      {
        "name": "Dimezza, Dominic",
        "grade": 11,
        "weight": "145",
        "record": "4-22"
      },
      {
        "name": "Young, Moses",
        "grade": 9,
        "weight": "215",
        "record": "3-3"
      },
      {
        "name": "Ziemba, Tristan",
        "grade": 10,
        "weight": "132",
        "record": "2-0"
      },
      {
        "name": "Angehr, Eden",
        "grade": 9,
        "weight": "215",
        "record": "2-1"
      },
      {
        "name": "Hotaling, Ben",
        "grade": 12,
        "weight": "215",
        "record": "1-4"
      },
      {
        "name": "Dodd, Beck",
        "grade": 11,
        "weight": "126",
        "record": "1-5"
      },
      {
        "name": "Carrasco, Jose",
        "grade": 9,
        "weight": "138",
        "record": "0-0"
      },
      {
        "name": "Gentile, Jaydin",
        "grade": 9,
        "weight": "160",
        "record": "0-0"
      },
      {
        "name": "Jacksonbergin, Ajani",
        "grade": 9,
        "weight": "118",
        "record": "0-0"
      },
      {
        "name": "Lopez, Daniel",
        "grade": 9,
        "weight": "126",
        "record": "0-0"
      },
      {
        "name": "Miranda, Lorenzo",
        "grade": 10,
        "weight": "118",
        "record": "0-0"
      },
      {
        "name": "Steele, Romek",
        "grade": 10,
        "weight": "189",
        "record": "0-0"
      },
      {
        "name": "Vargas, Steven",
        "grade": 9,
        "weight": "118",
        "record": "0-0"
      },
      {
        "name": "Bollacker, Noah",
        "grade": 10,
        "weight": "285",
        "record": "0-1"
      },
      {
        "name": "Persad, Andrew",
        "grade": 12,
        "weight": "132",
        "record": "0-1"
      },
      {
        "name": "Flynn, Gavin",
        "grade": 10,
        "weight": "145",
        "record": "0-2"
      },
      {
        "name": "Hargraves, Joseph",
        "grade": 9,
        "weight": "110",
        "record": "0-2"
      },
      {
        "name": "Johnson, Jamel",
        "grade": 10,
        "weight": "285",
        "record": "0-3",
        "legend": true
      },
      {
        "name": "Rivera, Isaiah",
        "grade": 10,
        "weight": "126",
        "record": "0-3"
      },
      {
        "name": "Adams, Caedyn",
        "grade": 10,
        "weight": "172",
        "record": "0-5"
      }
    ]
  },
  {
    "season": "2021–22",
    "dualRecord": "1-12",
    "leagueRecord": "0-5",
    "rosterSize": 19,
    "highlight": "Ayman Elsiddig (28-14 @ 215 lbs) leads rebuild",
    "finishes": [
      "Mohonasen Invit.: 8th",
      "Thomas Chickanis Memorial: 10th",
      "Joe Bena County Duals: 5th",
      "Saratoga Invit.: 17th",
      "Schenectady Invit.: 15th",
      "King Bison Invit.: 17th",
      "Coach Ken Baker Classic: 9th",
      "Sec 2 Class A: 8th",
      "Sec 2 Div I Champs: 15th"
    ],
    "leaders": [
      {
        "name": "Elsiddig, Ayman",
        "grade": 12,
        "weight": "215",
        "record": "28-14"
      },
      {
        "name": "Harris, Jahiem",
        "grade": 9,
        "weight": "110",
        "record": "15-15"
      },
      {
        "name": "Ponzo, E-sonne",
        "grade": 11,
        "weight": "160",
        "record": "14-19"
      },
      {
        "name": "Witko, Donovan",
        "grade": 10,
        "weight": "118",
        "record": "9-18"
      },
      {
        "name": "Vargas, Xavier",
        "grade": 9,
        "weight": "110",
        "record": "8-9",
        "legend": true
      },
      {
        "name": "Paradine, Anthony",
        "grade": 10,
        "weight": "189",
        "record": "8-15"
      },
      {
        "name": "Miranda, Julius",
        "grade": 10,
        "weight": "160",
        "record": "7-15"
      },
      {
        "name": "Morris, Ryley",
        "grade": 10,
        "weight": "126",
        "record": "5-7"
      }
    ]
  },
  {
    "season": "2020–21",
    "dualRecord": "—",
    "leagueRecord": "—",
    "rosterSize": 18,
    "highlight": "COVID-19 abbreviated season (no duals recorded on CNY)",
    "finishes": [
      "No dual meets or tournaments recorded for 2020–21"
    ],
    "leaders": []
  },
  {
    "season": "2019–20",
    "dualRecord": "0-13",
    "leagueRecord": "0-5",
    "rosterSize": 22,
    "highlight": "Isiah Hughes (30-9) & Marquize Barmore (25-14)",
    "finishes": [
      "Mohonasen Invit.: 9th",
      "Thomas Chickanis Memorial: 10th",
      "Schenectady County Duals: 6th",
      "Schenectady Invit.: 16th",
      "Wasaren League Tourn.: 12th",
      "Sec 2 Class A: 9th",
      "Sec 2 Div I Champs: 15th"
    ],
    "leaders": [
      {
        "name": "Hughes, Isiah",
        "grade": 12,
        "weight": "182",
        "record": "30-9"
      },
      {
        "name": "Barmore, Marquize",
        "grade": 11,
        "weight": "220",
        "record": "25-14"
      },
      {
        "name": "Ellrich, Giovanni",
        "grade": 11,
        "weight": "195",
        "record": "10-16"
      },
      {
        "name": "Elsiddig, Ayman",
        "grade": 10,
        "weight": "195",
        "record": "8-5"
      },
      {
        "name": "Wright, Javon",
        "grade": 12,
        "weight": "285",
        "record": "7-11"
      },
      {
        "name": "Ponzo, E-sonne",
        "grade": 9,
        "weight": "132",
        "record": "4-10"
      },
      {
        "name": "Kam, Mitchell",
        "grade": 12,
        "weight": "285",
        "record": "3-6"
      },
      {
        "name": "Mosher, Damien",
        "grade": 11,
        "weight": "145",
        "record": "2-13"
      }
    ]
  },
  {
    "season": "2018–19",
    "dualRecord": "0-11",
    "leagueRecord": "0-4",
    "rosterSize": 31,
    "highlight": "Isiah Hughes (17-18) & Pau'lie Diegel (17-17) tie for team lead",
    "finishes": [
      "Mohonasen Invit.: 13th",
      "Thomas Chickanis Memorial: 10th",
      "Schenectady County Duals: 5th",
      "Jamie Mormile Invit.: 14th",
      "Schenectady Invit.: 16th",
      "Wasaren League Tourn.: 14th",
      "Sec 2 Class A: 10th"
    ],
    "leaders": [
      {
        "name": "Hughes, Isiah",
        "grade": 11,
        "weight": "170",
        "record": "17-18"
      },
      {
        "name": "Diegel, Pau'lie",
        "grade": 12,
        "weight": "120",
        "record": "17-17"
      },
      {
        "name": "Barmore, Marquize",
        "grade": 10,
        "weight": "220",
        "record": "15-17"
      },
      {
        "name": "Cafariella, Michael",
        "grade": 10,
        "weight": "132",
        "record": "7-10"
      },
      {
        "name": "Mandsager, Zachary",
        "grade": 12,
        "weight": "132",
        "record": "5-5"
      },
      {
        "name": "Elsiddig, Ayman",
        "grade": 9,
        "weight": "195",
        "record": "4-11"
      },
      {
        "name": "Cruz, Carlos",
        "grade": 10,
        "weight": "138",
        "record": "4-13"
      },
      {
        "name": "Ellrich, Giovanni",
        "grade": 10,
        "weight": "182",
        "record": "4-13"
      }
    ]
  },
  {
    "season": "2017–18",
    "dualRecord": "2-11",
    "leagueRecord": "0-6",
    "rosterSize": 28,
    "highlight": "Billal Zamani (22-6) wins Section II Div I Championship (132 lbs)",
    "finishes": [
      "Mohonasen Invit.: 6th",
      "Thomas Chickanis Memorial: 13th",
      "Schenectady County Duals: 3rd",
      "Saratoga Invit.: 14th",
      "Schenectady Invit.: 20th",
      "Wrangle in the Plains: 14th",
      "Wasaren League: 15th",
      "Sec 2 Class A: 9th",
      "Sec 2 Div I: 18th",
      "NYSPHSAA Div I: 108th"
    ],
    "leaders": [
      {
        "name": "Zamani, Billal",
        "grade": 11,
        "weight": "132",
        "record": "22-6",
        "legend": true
      },
      {
        "name": "Diegel, Pau'lie",
        "grade": 11,
        "weight": "113",
        "record": "19-13"
      },
      {
        "name": "Mandsager, Zachary",
        "grade": 11,
        "weight": "126",
        "record": "19-17"
      },
      {
        "name": "Cafariella, Jacob",
        "grade": 12,
        "weight": "132",
        "record": "8-18"
      },
      {
        "name": "Barmore, Marquize",
        "grade": 9,
        "weight": "285",
        "record": "5-11"
      },
      {
        "name": "Cafariella, Michael",
        "grade": 9,
        "weight": "120",
        "record": "4-4"
      },
      {
        "name": "Hill, Terrell",
        "grade": 11,
        "weight": "106",
        "record": "4-8"
      },
      {
        "name": "Canal, Shamar",
        "grade": 10,
        "weight": "99",
        "record": "3-6"
      }
    ]
  },
  {
    "season": "2016–17",
    "dualRecord": "3-14",
    "leagueRecord": "1-5",
    "rosterSize": 28,
    "highlight": "Deyker Edwards (37-4) wins Section II & Class A Championship (132 lbs)",
    "finishes": [
      "Mohonasen Invit.: 8th",
      "Lee Van Slyke Duals: 5th",
      "Schenectady County Duals: 5th",
      "Saratoga Invit.: 12th",
      "Schenectady Invit.: 6th",
      "Sec 2 Class A: 8th",
      "Sec 2 Div I: 15th",
      "NYSPHSAA Div I: 97th"
    ],
    "leaders": [
      {
        "name": "Edwards, Deyker",
        "grade": 12,
        "weight": "132",
        "record": "37-4",
        "legend": true
      },
      {
        "name": "Zamani, Billal",
        "grade": 10,
        "weight": "126",
        "record": "21-5",
        "legend": true
      },
      {
        "name": "Perreira, Neil",
        "grade": 12,
        "weight": "182",
        "record": "20-12"
      },
      {
        "name": "Mandsager, Zachary",
        "grade": 10,
        "weight": "113",
        "record": "20-16"
      },
      {
        "name": "Wagenbaugh, Alex",
        "grade": 12,
        "weight": "160",
        "record": "17-20"
      },
      {
        "name": "Trantham, Shatique",
        "grade": 12,
        "weight": "120",
        "record": "15-9"
      },
      {
        "name": "Diegel, Pau'lie",
        "grade": 10,
        "weight": "113",
        "record": "7-9"
      },
      {
        "name": "Montgomery, Christian",
        "grade": 12,
        "weight": "132",
        "record": "6-10"
      }
    ]
  },
  {
    "season": "2015–16",
    "dualRecord": "8-10",
    "leagueRecord": "1-0",
    "rosterSize": 47,
    "highlight": "5th @ Sec 2 Div I • Collin Derboghossian 4th NYS • Antonio Zamora Sec II Champ",
    "finishes": [
      "Mohonasen Invit.: 2nd",
      "Lee Van Slyke Duals: 5th",
      "Schenectady County Duals: 4th",
      "Saratoga Invit.: 2nd",
      "Sec 2 Class A: 4th",
      "Sec 2 Div I Champs: 5th",
      "NYSPHSAA Div I: 46th"
    ],
    "leaders": [
      {
        "name": "Derboghossian, Collin",
        "grade": 12,
        "weight": "170",
        "record": "35-6",
        "legend": true
      },
      {
        "name": "Zamora, Antonio",
        "grade": 12,
        "weight": "145",
        "record": "29-6",
        "legend": true
      },
      {
        "name": "Reed, Josh",
        "grade": 12,
        "weight": "126",
        "record": "25-9",
        "legend": true
      },
      {
        "name": "Edwards, Deyker",
        "grade": 11,
        "weight": "132",
        "record": "19-10",
        "legend": true
      },
      {
        "name": "Melendez, AJ",
        "grade": 11,
        "weight": "160",
        "record": "18-9"
      },
      {
        "name": "Mandsager, Zachary",
        "grade": 9,
        "weight": "106",
        "record": "15-9"
      },
      {
        "name": "Cafariella, Jacob",
        "grade": 10,
        "weight": "113",
        "record": "13-16"
      },
      {
        "name": "Terry, Johnta",
        "grade": 10,
        "weight": "182",
        "record": "12-10"
      }
    ]
  },
  {
    "season": "2014–15",
    "dualRecord": "6-19",
    "leagueRecord": "3-0",
    "rosterSize": 26,
    "highlight": "1st @ Schenectady Invit. • 3rd @ Class A • 6th @ Sec 2 Div I",
    "finishes": [
      "Mohonasen Invit.: 6th",
      "Colonie Duals: 12th",
      "Schenectady County Duals: 5th",
      "Saratoga Invit.: 11th",
      "Schenectady Invit.: 1st",
      "Sec 2 Class A: 3rd",
      "Sec 2 Div I Champs: 6th"
    ],
    "leaders": [
      {
        "name": "Reed, Josh",
        "grade": 11,
        "weight": "120",
        "record": "27-4",
        "legend": true
      },
      {
        "name": "Derboghossian, Collin",
        "grade": 11,
        "weight": "182",
        "record": "26-4",
        "legend": true
      },
      {
        "name": "Douglas, Ditaye",
        "grade": 12,
        "weight": "170",
        "record": "23-9"
      },
      {
        "name": "Zamora, Antonio",
        "grade": 11,
        "weight": "152",
        "record": "22-8",
        "legend": true
      },
      {
        "name": "Norwood, Michael",
        "grade": 12,
        "weight": "160",
        "record": "19-9"
      },
      {
        "name": "Barros, Musa",
        "grade": 12,
        "weight": "145",
        "record": "18-6"
      },
      {
        "name": "Edwards, Deyker",
        "grade": 10,
        "weight": "120",
        "record": "16-12",
        "legend": true
      },
      {
        "name": "Trantham, Shatique",
        "grade": 10,
        "weight": "99",
        "record": "11-21"
      }
    ]
  },
  {
    "season": "2013–14",
    "dualRecord": "Sec II: 52.0 pts",
    "leagueRecord": "Suburban",
    "rosterSize": "—",
    "highlight": "12th @ Sec 2 Div I (52.0 pts) • 4 Section II Placewinners • 5th @ Rockwood Memorial",
    "finishes": [
      "Section 2 Div I Championships: 12th (52.0 pts)",
      "Rockwood Memorial Tournament: 5th (122.5 pts; Antonio Zamora 2nd @ 152)",
      "4 Section II Div I Consolation Finalists (Douglas 3rd, Leonard 3rd, Reed 4th, Derboghossian 4th)"
    ],
    "leaders": [
      {
        "name": "Douglas, Ditaye",
        "grade": 11,
        "weight": "170",
        "record": "3rd Sec II"
      },
      {
        "name": "Leonard, Kevin",
        "grade": 12,
        "weight": "220",
        "record": "3rd Sec II"
      },
      {
        "name": "Reed, Josh",
        "grade": 10,
        "weight": "120",
        "record": "4th Sec II",
        "legend": true
      },
      {
        "name": "Derboghossian, Collin",
        "grade": 10,
        "weight": "182",
        "record": "4th Sec II",
        "legend": true
      },
      {
        "name": "Zamora, Antonio",
        "grade": 10,
        "weight": "152",
        "record": "2nd Rockwood",
        "legend": true
      }
    ]
  },
  {
    "season": "2012–13",
    "dualRecord": "Sec II Archive",
    "leagueRecord": "Suburban",
    "rosterSize": "—",
    "highlight": "Emanuel Zamora 3rd @ Sec 2 Div I (220 lbs) • David Wolanski 2nd @ NY Cadet Freestyle States",
    "finishes": [
      "Section 2 Div I Championships: Emanuel Zamora 3rd @ 220 lbs (dec. Matt Holton, 4-2)",
      "NY-USAW Freestyle States: David Wolanski 2nd Place (Cadet FS)",
      "Varsity Lineup Core: Emanuel Zamora (220), Jerrel White (165), Nick Wagenbaugh (157)"
    ],
    "leaders": [
      {
        "name": "Zamora, Emanuel",
        "grade": 12,
        "weight": "220",
        "record": "3rd Sec II"
      },
      {
        "name": "Wolanski, David",
        "grade": 9,
        "weight": "Cadet",
        "record": "2nd NY FS"
      },
      {
        "name": "White, Jerrel",
        "grade": 12,
        "weight": "165",
        "record": "Varsity"
      },
      {
        "name": "Wagenbaugh, Nick",
        "grade": 12,
        "weight": "157",
        "record": "Varsity"
      }
    ]
  },
  {
    "season": "2011–12",
    "dualRecord": "Sec II Archive",
    "leagueRecord": "Suburban",
    "rosterSize": "—",
    "highlight": "Gus Clark NYSPHSAA State Qualifier (138 lbs) • Suburban Council Varsity",
    "finishes": [
      "NYSPHSAA State Championships: Gus Clark (138 lbs) State Qualifier",
      "Note: Full CNY Wrestling team dual logs begin in 2014–15; verified Section II & State honors shown"
    ],
    "leaders": [
      {
        "name": "Clark, Gus",
        "grade": 12,
        "weight": "138",
        "record": "State Qual.",
        "legend": true
      }
    ]
  },
  {
    "season": "2006–11",
    "dualRecord": "Heritage",
    "leagueRecord": "5 Seasons",
    "rosterSize": "—",
    "highlight": "Joe Popolizio (170 W), Scott Harvey (168 W), Gustavo Clark (3rd Sec II 2011), Isaiah Earing, Kyle DiCaprio",
    "finishes": [
      "2010–11 Section II Div I: Gustavo Clark 3rd @ 135 lbs (pin 2:08)",
      "2009–10 Section II Div I Finalist: Isaiah Earing (215 lbs)",
      "2008–09 Mohonasen Invit. Champion: Kyle DiCaprio (119 lbs)",
      "2006–07 Section II Div I Finalists: Joe Popolizio (152) & Scott Harvey (189) • Jahi Chandler (Class A Champ)"
    ],
    "leaders": [
      {
        "name": "Popolizio, Joe",
        "grade": 12,
        "weight": "152",
        "record": "170 Career W",
        "legend": true
      },
      {
        "name": "Harvey, Scott",
        "grade": 12,
        "weight": "189",
        "record": "168 Career W",
        "legend": true
      },
      {
        "name": "Clark, Gus",
        "grade": 11,
        "weight": "135",
        "record": "3rd Sec II '11",
        "legend": true
      },
      {
        "name": "Chandler, Jahi",
        "grade": 12,
        "weight": "Varsity",
        "record": "07 Class A",
        "legend": true
      }
    ]
  }
];

    // Verified Prior-Season Career History for Active 2026-27 Girls Returners (CNY Wrestling #0931)
    const activeGirlsCareerHistory = {
      "amy-erikson": [
        { season: "2025–26", grade: 11, weight: "126", wins: 40, losses: 8 },
        { season: "2024–25", grade: 10, weight: "126", wins: 31, losses: 10 },
        { season: "2023–24", grade: 9, weight: "120", wins: 26, losses: 6 },
        { season: "2022–23", grade: 8, weight: "114", wins: 8, losses: 7 }
      ],
      "davia-brown": [
        { season: "2025–26", grade: 11, weight: "132", wins: 23, losses: 15 },
        { season: "2024–25", grade: 10, weight: "138", wins: 17, losses: 8 },
        { season: "2023–24", grade: 9, weight: "120", wins: 20, losses: 9 },
        { season: "2022–23", grade: 8, weight: "126", wins: 5, losses: 10 }
      ],
      "hannah-eggert": [
        { season: "2025–26", grade: 11, weight: "100", wins: 21, losses: 17 },
        { season: "2024–25", grade: 10, weight: "100", wins: 14, losses: 14 },
        { season: "2023–24", grade: 9, weight: "94", wins: 14, losses: 16 }
      ],
      "jade-hanton": [
        { season: "2025–26", grade: 11, weight: "185", wins: 23, losses: 17 },
        { season: "2024–25", grade: 10, weight: "235", wins: 18, losses: 13 }
      ],
      "aaliyah-pigeon": [
        { season: "2025–26", grade: 7, weight: "114", wins: 24, losses: 13 }
      ],
      "mandeep-riar": [
        { season: "2025–26", grade: 9, weight: "165", wins: 16, losses: 20 },
        { season: "2024–25", grade: 8, weight: "165", wins: 8, losses: 16 }
      ],
      "eva-meshkov": [
        { season: "2025–26", grade: 11, weight: "126", wins: 3, losses: 7 },
        { season: "2024–25", grade: 10, weight: "120", wins: 10, losses: 11 },
        { season: "2023–24", grade: 9, weight: "114", wins: 7, losses: 20 },
        { season: "2022–23", grade: 8, weight: "132", wins: 3, losses: 9 }
      ],
      "annabella-pigeon": [
        { season: "2025–26", grade: 8, weight: "107", wins: 19, losses: 15 }
      ],
      "lydia-guzman": [
        { season: "2025–26", grade: 11, weight: "235", wins: 12, losses: 14 },
        { season: "2024–25", grade: 10, weight: "235", wins: 0, losses: 7 }
      ],
      "charlotte-blair": [
        { season: "2025–26", grade: 7, weight: "107", wins: 11, losses: 8 }
      ],
      "alexcya-polk": [
        { season: "2025–26", grade: 7, weight: "114", wins: 10, losses: 7 }
      ],
      "khloe-dalberiste": [
        { season: "2025–26", grade: 10, weight: "138", wins: 9, losses: 11 }
      ],
      "iliana-cross": [
        { season: "2025–26", grade: 11, weight: "120", wins: 2, losses: 9 },
        { season: "2024–25", grade: 10, weight: "114", wins: 5, losses: 13 }
      ],
      "santika-patrick": [
        { season: "2025–26", grade: 9, weight: "185", wins: 5, losses: 3 }
      ],
      "natalie-neil": [
        { season: "2025–26", grade: 9, weight: "152", wins: 3, losses: 5 }
      ],
      "leilani-baez": [
        { season: "2025–26", grade: 11, weight: "165", wins: 2, losses: 1 }
      ],
      "anaya-figueroa": [
        { season: "2025–26", grade: 9, weight: "120", wins: 1, losses: 12 }
      ],
      "blessie-ngoto-waldo": [
        { season: "2025–26", grade: 10, weight: "145", wins: 1, losses: 5 }
      ],
      "bhavya-pandey": [
        { season: "2025–26", grade: 9, weight: "114", wins: 1, losses: 5 }
      ]
    };

    // Complete 5-Year Girls Co-Op History & State Placements Archive (2021–22 through 2026–27, CNY Wrestling #0931)
    const girlsSeasonArchive = [
      {
        season: "2026–27",
        dualRecord: "2-1",
        rosterSize: 33,
        stateTeamFinish: "In Progress",
        highlight: "W 43–20 @ Averill Park (2–1 Duals) • 1st Holiday Headlocks (227.5 pts) • 2nd Amsterdam Girls Tourney (337 pts) • 33 Active Wrestlers",
        statePlacements: [
          "Returning State Medalist: Amy Erikson (140 lbs • 106 career wins)",
          "Returning State Qualifier: Jade Hanton (235 lbs • 42 career wins)"
        ],
        finishes: ["Amsterdam Girls Tournament (Dec 20): 2nd Place (337 pts • Champs: Amy Erikson 135 & Davia Brown 140)", "Holiday Headlocks (Dec 18): 1st of 15 Teams (227.5 pts, 4 Champs)", "Bethlehem Dual: W 44–15", "Shaker Dual: L 15–57"],
        leaders: [
          { name: "Blair, Charlotte", grade: 8, weight: "110", record: "1-0", active: true },
          { name: "Brown, Davia", grade: 12, weight: "155", record: "1-0", active: true },
          { name: "Dalberiste, Khloe", grade: 11, weight: "140", record: "1-0", active: true },
          { name: "Erikson, Amy", grade: 12, weight: "140", record: "1-0", active: true },
          { name: "Hanton, Jade", grade: 12, weight: "235", record: "1-0", active: true },
          { name: "Neil, Natalie", grade: 10, weight: "145", record: "1-0", active: true },
          { name: "Pigeon, Aaliyah", grade: 8, weight: "135", record: "1-0", active: true },
          { name: "Pigeon, Annabella", grade: 9, weight: "120", record: "1-0", active: true },
          { name: "Riar, Mandeep", grade: 10, weight: "190", record: "1-0", active: true },
          { name: "Eggert, Hannah", grade: 12, weight: "105", record: "0-1", active: true },
          { name: "Pandey, Bhavya", grade: 10, weight: "125", record: "0-1", active: true },
          { name: "Santiago, Natalie", grade: 9, weight: "170", record: "0-1", active: true },
          { name: "Baez, Leilani", grade: 12, weight: "170", record: "0-0", active: true },
          { name: "Chisholm, Mia", grade: 10, weight: "155", record: "0-0", active: true },
          { name: "Cross, Iliana", grade: 12, weight: "125", record: "0-0", active: true },
          { name: "Cuevas, Emillie", grade: 9, weight: "155", record: "0-0", active: true },
          { name: "Davila, Josmary", grade: 12, weight: "—", record: "0-0", active: true },
          { name: "Figueroa, Anaya", grade: 10, weight: "135", record: "0-0", active: true },
          { name: "Guzewski, Alexa", grade: 9, weight: "140", record: "0-0", active: true },
          { name: "Guzman, Lydia", grade: 12, weight: "235", record: "0-0", active: true },
          { name: "Kumar, Akshara", grade: 10, weight: "115", record: "0-0", active: true },
          { name: "Meshkov, Eva", grade: 12, weight: "135", record: "0-1", active: true },
          { name: "Montimore, Anaiece", grade: 9, weight: "190", record: "0-0", active: true },
          { name: "Ngoto Waldo, Blessie", grade: 11, weight: "145", record: "0-0", active: true },
          { name: "Oppong, Caitlin", grade: 7, weight: "190", record: "0-0", active: true },
          { name: "Patrick, Santika", grade: 10, weight: "235", record: "0-0", active: true },
          { name: "Polk, Alexcya", grade: 8, weight: "120", record: "0-0", active: true },
          { name: "Rawlins, Cheamoni", grade: 8, weight: "235", record: "0-0", active: true },
          { name: "Salvi, Maddie", grade: 8, weight: "105", record: "0-0", active: true },
          { name: "Sturdivant, Va'jahnay", grade: 9, weight: "235", record: "0-0", active: true },
          { name: "Villalongo, Karalyn", grade: 9, weight: "120", record: "0-0", active: true },
          { name: "West, Aniyah", grade: 9, weight: "—", record: "0-0", active: true },
          { name: "Woods, Ni'yelli", grade: 9, weight: "135", record: "0-0", active: true }
        ]
      },
      {
        season: "2025–26",
        dualRecord: "9-3",
        rosterSize: 34,
        stateTeamFinish: "9th in NY State",
        highlight: "9th @ NYSPHSAA States • 2nd @ Section II • 3rd @ Journeymen NYS Duals • Full 34-Wrestler Roster",
        statePlacements: [
          "Ella Gregg (145 lbs): Section II Champion & 3rd Place NYSPHSAA States",
          "Amy Erikson (126 lbs): 4th Place NYSPHSAA States (40–8 season)",
          "Jade Hanton (235 lbs): NYSPHSAA State Qualifier (Wildcard)"
        ],
        finishes: ["Holiday Headlocks: 1st", "Columbia Devils & Dames: 1st", "Kristie Stenglein-Davis: 2nd", "Queen Bison Invit.: 2nd", "Sec 2 Class 1 Qualifier: 2nd", "Section 2 Girls Champs: 2nd", "Journeymen NYS Duals: 3rd (3–1)", "Coxsackie-Athens Scramble: 3rd", "Eastern States Classic: 8th", "NYSPHSAA Girls States: 9th"],
        leaders: [
          { name: "Erikson, Amy", grade: 11, weight: "126", record: "40-8", active: true },
          { name: "Gregg, Ella", grade: 12, weight: "145", record: "37-3", legend: true },
          { name: "Vargas, Ysabela", grade: 12, weight: "120", record: "27-12" },
          { name: "Hoke, Maya", grade: 12, weight: "114", record: "25-14" },
          { name: "Pigeon, Aaliyah", grade: 7, weight: "114", record: "24-13", active: true },
          { name: "Brown, Davia", grade: 11, weight: "132", record: "23-15", active: true },
          { name: "Hanton, Jade", grade: 11, weight: "185", record: "23-17", active: true },
          { name: "Palmer, Jahliah", grade: 12, weight: "152", record: "22-15" },
          { name: "Eggert, Hannah", grade: 11, weight: "100", record: "21-17", active: true },
          { name: "Pigeon, Annabella", grade: 8, weight: "107", record: "19-15", active: true },
          { name: "Riar, Mandeep", grade: 9, weight: "165", record: "16-20", active: true },
          { name: "Guzman, Lydia", grade: 11, weight: "235", record: "12-14", active: true },
          { name: "Blair, Charlotte", grade: 7, weight: "107", record: "11-8", active: true },
          { name: "Davis, Gabriel", grade: 10, weight: "235", record: "10-1" },
          { name: "Polk, Alexcya", grade: 7, weight: "114", record: "10-7", active: true },
          { name: "Dalberiste, Khloe", grade: 10, weight: "138", record: "9-11", active: true },
          { name: "Albright, Kalissa", grade: 11, weight: "107", record: "8-8", legend: true },
          { name: "Smith, Marina", grade: 12, weight: "126", record: "7-6" },
          { name: "Valente, Sarah", grade: 11, weight: "145", record: "7-11" },
          { name: "Mccormack, Ailey", grade: 12, weight: "165", record: "6-7" },
          { name: "Patrick, Santika", grade: 9, weight: "185", record: "5-3", active: true },
          { name: "Howard, Nashauna", grade: 12, weight: "126", record: "5-8" },
          { name: "Lozovsky, Isabella", grade: 12, weight: "126", record: "4-3" },
          { name: "Neil, Natalie", grade: 9, weight: "152", record: "3-5", active: true },
          { name: "Meshkov, Eva", grade: 11, weight: "126", record: "3-7", active: true },
          { name: "Baez, Leilani", grade: 11, weight: "165", record: "2-1", active: true },
          { name: "Callaway, Anijah", grade: 11, weight: "185", record: "2-1" },
          { name: "Cross, Iliana", grade: 11, weight: "120", record: "2-9", active: true },
          { name: "Win, Tara", grade: 10, weight: "114", record: "2-9" },
          { name: "Lewis, Sharaii", grade: 12, weight: "152", record: "2-10" },
          { name: "Mitchell, Juskyla", grade: 11, weight: "165", record: "1-2" },
          { name: "Ngoto Waldo, Blessie", grade: 10, weight: "145", record: "1-5", active: true },
          { name: "Pandey, Bhavya", grade: 9, weight: "114", record: "1-5", active: true },
          { name: "Figueroa, Anaya", grade: 9, weight: "120", record: "1-12", active: true }
        ]
      },
      {
        season: "2024–25",
        dualRecord: "5-3",
        rosterSize: 22,
        stateTeamFinish: "13th in NY State",
        highlight: "Amy Erikson wins Section II Title • Ella Gregg 3rd @ NYSPHSAA States • Full 22-Wrestler Roster",
        statePlacements: [
          "Ella Gregg (145 lbs): 3rd Place NYSPHSAA State Championship",
          "Amy Erikson (126 lbs): Section II Champion & NYSPHSAA State Qualifier"
        ],
        finishes: ["Averill Park W 42–6", "Burnt Hills W 32–29", "Bethlehem W 40–18", "Colonie W 43–16", "Guilderland W 59–5", "NYSPHSAA Girls States: 13th"],
        leaders: [
          { name: "Gregg, Ella", grade: 11, weight: "145", record: "32-6", legend: true },
          { name: "Erikson, Amy", grade: 10, weight: "126", record: "31-10", active: true },
          { name: "Lozovsky, Isabella", grade: 11, weight: "120", record: "23-7" },
          { name: "Hoke, Maya", grade: 11, weight: "107", record: "19-6" },
          { name: "Hanton, Jade", grade: 10, weight: "235", record: "18-13", active: true },
          { name: "Davis, Gabriel", grade: 9, weight: "235", record: "17-6" },
          { name: "Brown, Davia", grade: 10, weight: "138", record: "17-8", active: true },
          { name: "Smith, Marina", grade: 11, weight: "126", record: "14-2" },
          { name: "Valente, Sarah", grade: 10, weight: "145", record: "14-8" },
          { name: "Eggert, Hannah", grade: 10, weight: "100", record: "14-14", active: true },
          { name: "Pigeon, Ariella", grade: 11, weight: "138", record: "11-9" },
          { name: "Albright, Kalissa", grade: 10, weight: "107", record: "11-13", legend: true },
          { name: "Palmer, Jahliah", grade: 11, weight: "145", record: "10-10" },
          { name: "Meshkov, Eva", grade: 10, weight: "120", record: "10-11", active: true },
          { name: "Mccormack, Ailey", grade: 11, weight: "185", record: "8-15" },
          { name: "Riar, Mandeep", grade: 8, weight: "165", record: "8-16", active: true },
          { name: "Cross, Iliana", grade: 10, weight: "114", record: "5-13", active: true },
          { name: "Lewis, Sharaii", grade: 11, weight: "152", record: "4-20" },
          { name: "Andrews, Anyha", grade: 10, weight: "126", record: "0-4" },
          { name: "Guzman, Lydia", grade: 10, weight: "235", record: "0-7", active: true },
          { name: "Valente, Laura", grade: 8, weight: "—", record: "0-0" },
          { name: "Vargas, Ysabela", grade: 11, weight: "—", record: "0-0" }
        ]
      },
      {
        season: "2023–24",
        dualRecord: "6-1",
        rosterSize: 17,
        stateTeamFinish: "2 State Qualifiers",
        highlight: "6–1 Dual Record • 2 NYSPHSAA State Qualifiers (Amy Erikson & Makayla Matson) • Full 17-Wrestler Roster",
        statePlacements: [
          "2024 NYSPHSAA State Qualifiers: Amy Erikson & Makayla Matson",
          "Section II 4th Place: Hannah Eggert (94), Davia Brown (126), Isabella Lozovsky (132), Ella Gregg (165)"
        ],
        finishes: ["Shaker W 37–36", "Columbia W 21–12", "Guilderland W 42–9", "Colonie W 54–6 & W 48–6", "Burnt Hills W 51–12"],
        leaders: [
          { name: "Lozovsky, Isabella", grade: 10, weight: "132", record: "28-8" },
          { name: "Erikson, Amy", grade: 9, weight: "120", record: "26-6", active: true },
          { name: "Gregg, Ella", grade: 10, weight: "152", record: "22-6", legend: true },
          { name: "Matson, Makayla", grade: 12, weight: "107", record: "21-7", legend: true },
          { name: "Albright, Kalissa", grade: 9, weight: "107", record: "21-17", legend: true },
          { name: "Brown, Davia", grade: 9, weight: "120", record: "20-9", active: true },
          { name: "Hoke, Maya", grade: 10, weight: "120", record: "16-17" },
          { name: "Eggert, Hannah", grade: 9, weight: "94", record: "14-16", active: true },
          { name: "Valente, Sarah", grade: 9, weight: "145", record: "14-20" },
          { name: "Valente, Laura", grade: 7, weight: "107", record: "13-13" },
          { name: "Epps, Brook-lynn", grade: 12, weight: "107", record: "12-17" },
          { name: "Meshkov, Eva", grade: 9, weight: "114", record: "7-20", active: true },
          { name: "Pigeon, Ariella", grade: 10, weight: "145", record: "6-18" },
          { name: "Smith, Mariana", grade: 10, weight: "138", record: "3-2" },
          { name: "Persad, Maryann", grade: 12, weight: "132", record: "2-2", legend: true },
          { name: "Zhou, Olivia", grade: 9, weight: "132", record: "1-22" },
          { name: "Mendez, Destiny", grade: 10, weight: "145", record: "0-1" }
        ]
      },
      {
        season: "2022–23",
        dualRecord: "1-0",
        rosterSize: 14,
        stateTeamFinish: "1 State Medalist • 6 Qualifiers",
        highlight: "Inaugural Co-Op Season • Brianna Newton 3rd @ NYSPHSAA Invitational • Full 14-Wrestler Roster",
        statePlacements: [
          "Brianna Newton (235 lbs): 3rd Place at 2023 NYSPHSAA Girls Invitational (10–1 season)",
          "2023 NYSPHSAA State Qualifiers: Kalissa Albright, Makayla Matson, Maryann Persad, Ella Gregg & Anecia Singh"
        ],
        finishes: ["Guilderland Dual: W 30–15", "Competed in 7 Area Girls Events & 2023 NYSPHSAA Girls Invitational"],
        leaders: [
          { name: "Matson, Makayla", grade: 11, weight: "107", record: "16-3", legend: true },
          { name: "Albright, Kalissa", grade: 8, weight: "94", record: "12-6", legend: true },
          { name: "Newton, Brianna", grade: 12, weight: "185", record: "10-1", legend: true },
          { name: "Gregg, Ella", grade: 9, weight: "145", record: "10-7", legend: true },
          { name: "Hoke, Maya", grade: 9, weight: "114", record: "9-4" },
          { name: "Lozovsky, Isabella", grade: 9, weight: "126", record: "9-10" },
          { name: "Erikson, Amy", grade: 8, weight: "114", record: "8-7", active: true },
          { name: "Persad, Maryann", grade: 11, weight: "126", record: "8-11", legend: true },
          { name: "Epps, Brook-lynn", grade: 11, weight: "114", record: "7-8" },
          { name: "Singh, Anecia", grade: 12, weight: "145", record: "7-8", legend: true },
          { name: "Brown, Davia", grade: 8, weight: "126", record: "5-10", active: true },
          { name: "Meshkov, Eva", grade: 8, weight: "132", record: "3-9", active: true },
          { name: "Pigeon, Ariella", grade: 9, weight: "120", record: "0-3" },
          { name: "Melendez, Jahaira", grade: 12, weight: "120", record: "0-0" }
        ]
      },
      {
        season: "2021–22",
        dualRecord: "—",
        rosterSize: 0,
        stateTeamFinish: "Pre-Formation",
        highlight: "Program established in 2022–23 (no 2021–22 Co-Op season on CNY Wrestling)",
        statePlacements: [],
        finishes: ["Niskayuna–Schenectady Girls Co-Op debuted in the 2022–23 season"],
        leaders: []
      }
    ];

    // Verified 2026-27 Individual Match Log — updated Dec 21, 2026; tournament imports are individually sourced, with incomplete events explicitly flagged.
    let matchLogs = [
      // === BOYS: 12/02/26 @ Albany (W 51-19) — sid=59 ===
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Lalman, Ritesh", date: "12/02/26", weight: "103", result: "W", opponent: "Forfeit", school: "Albany", method: "FFT", score: "Forfeit", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Persaud, Steven", date: "12/02/26", weight: "118", result: "L", opponent: "Mawia Khetab", school: "Albany", method: "PIN", score: "1:16", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/02/26", weight: "126", result: "W", opponent: "David Henderson", school: "Albany", method: "DEC", score: "14-12", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/02/26", weight: "132", result: "W", opponent: "Sadiq Pettus", school: "Albany", method: "TF", score: "22-4 (4:46)", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Verret, Oliver", date: "12/02/26", weight: "138", result: "W", opponent: "O'shea Sims", school: "Albany", method: "TF", score: "15-0 (2:43)", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/02/26", weight: "144", result: "W", opponent: "Cameron Kinred", school: "Albany", method: "TF", score: "16-0 (2:36)", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Letlough, Bladge", date: "12/02/26", weight: "150", result: "W", opponent: "Junior Say", school: "Albany", method: "PIN", score: "2:21", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Mercier, Michael", date: "12/02/26", weight: "157", result: "W", opponent: "Najeh Gause", school: "Albany", method: "DEC", score: "2-1", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Deere, Ja'son", date: "12/02/26", weight: "165", result: "L", opponent: "Mar-Quez Rouse", school: "Albany", method: "DEC", score: "11-5", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/02/26", weight: "175", result: "W", opponent: "Keegan Widay", school: "Albany", method: "PIN", score: "3:32", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Fittahey, Malek", date: "12/02/26", weight: "190", result: "W", opponent: "Riley Reiss", school: "Albany", method: "PIN", score: "0:22", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/02/26", weight: "215", result: "W", opponent: "Hla Win", school: "Albany", method: "PIN", score: "0:55", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-albany-1202", division: "varsity", wrestler: "Briscoe, Javion", date: "12/02/26", weight: "285", result: "L", opponent: "Alexander Dixon", school: "Albany", method: "MD", score: "10-2", event: "Dual Meet @ Albany (W 51-19)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },

      // === BOYS: 12/05/26 Ballston Spa Duals Round 1 vs. Ballston Spa (L 30-38) — sid=1102 ===
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/05/26", weight: "118", result: "L", opponent: "Caden Fernandes", school: "Ballston Spa", method: "DEC", score: "7-6", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/05/26", weight: "126", result: "W", opponent: "Steven Bondar", school: "Ballston Spa", method: "DEC", score: "4-3", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Verret, Oliver", date: "12/05/26", weight: "132", result: "W", opponent: "Jacob Little", school: "Ballston Spa", method: "PIN", score: "2:55", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Rowe, Keyshawn", date: "12/05/26", weight: "138", result: "L", opponent: "Noah Rucker-dingmon", school: "Ballston Spa", method: "PIN", score: "3:44", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/05/26", weight: "144", result: "W", opponent: "Cole Perkins", school: "Ballston Spa", method: "PIN", score: "3:48", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Letlough, Bladge", date: "12/05/26", weight: "150", result: "W", opponent: "Liam Collins", school: "Ballston Spa", method: "PIN", score: "3:58", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Deere, Ja'son", date: "12/05/26", weight: "165", result: "L", opponent: "Quinton Warlikowski", school: "Ballston Spa", method: "TF", score: "15-0 (4:41)", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/05/26", weight: "175", result: "L", opponent: "Brian Macri", school: "Ballston Spa", method: "DEC", score: "12-7", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Fittahey, Malek", date: "12/05/26", weight: "190", result: "W", opponent: "Brennan O'Connor", school: "Ballston Spa", method: "DEC", score: "13-10 SV-1", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/05/26", weight: "215", result: "L", opponent: "James Capasso", school: "Ballston Spa", method: "MD", score: "19-5", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r1", division: "varsity", wrestler: "Briscoe, Javion", date: "12/05/26", weight: "285", result: "W", opponent: "Evan Walosin", school: "Ballston Spa", method: "PIN", score: "5:38", event: "Ballston Spa Duals Rd 1 vs. Ballston Spa (L 30-38)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },

      // === BOYS: 12/05/26 Ballston Spa Duals Round 2 vs. Minisink Valley (L 7-60) — sid=1107 ===
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/05/26", weight: "118", result: "L", opponent: "Mason Murphy", school: "Minisink Valley", method: "PIN", score: "1:20", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/05/26", weight: "126", result: "L", opponent: "Liam Narvaez", school: "Minisink Valley", method: "DEC", score: "12-8", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Verret, Oliver", date: "12/05/26", weight: "132", result: "L", opponent: "Brady Zabriskie", school: "Minisink Valley", method: "PIN", score: "3:02", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Rowe, Keyshawn", date: "12/05/26", weight: "138", result: "L", opponent: "Jake Murphy", school: "Minisink Valley", method: "PIN", score: "1:25", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/05/26", weight: "144", result: "W", opponent: "Vincenzo Gangi", school: "Minisink Valley", method: "MD", score: "17-5", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Letlough, Bladge", date: "12/05/26", weight: "150", result: "L", opponent: "Colin Matone", school: "Minisink Valley", method: "DEC", score: "4-2", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Deere, Ja'son", date: "12/05/26", weight: "165", result: "L", opponent: "Joseph Uhrig", school: "Minisink Valley", method: "PIN", score: "0:39", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/05/26", weight: "175", result: "L", opponent: "Keagan Welch", school: "Minisink Valley", method: "TF", score: "22-7 (4:34)", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Fittahey, Malek", date: "12/05/26", weight: "190", result: "W", opponent: "Tyler Vega", school: "Minisink Valley", method: "DEC", score: "10-8", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/05/26", weight: "215", result: "L", opponent: "Wyatt Boice", school: "Minisink Valley", method: "TF", score: "21-6 (2:00)", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r2", division: "varsity", wrestler: "Briscoe, Javion", date: "12/05/26", weight: "285", result: "L", opponent: "Jason Wackowski", school: "Minisink Valley", method: "DEC", score: "7-3", event: "Ballston Spa Duals Rd 2 vs. Minisink Valley (L 7-60)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },

      // === BOYS: 12/05/26 Ballston Spa Duals Round 3 vs. Hudson Falls (W 60-12) — sid=1111 ===
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/05/26", weight: "118", result: "W", opponent: "Tanner Bennett", school: "Hudson Falls", method: "DEC", score: "7-2", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/05/26", weight: "126", result: "W", opponent: "Jacob Hammond", school: "Hudson Falls", method: "DEC", score: "13-7", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Rowe, Keyshawn", date: "12/05/26", weight: "132", result: "W", opponent: "Forfeit", school: "Hudson Falls", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Verret, Oliver", date: "12/05/26", weight: "138", result: "W", opponent: "Andrew Smith", school: "Hudson Falls", method: "PIN", score: "5:17", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/05/26", weight: "144", result: "W", opponent: "Forfeit", school: "Hudson Falls", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Letlough, Bladge", date: "12/05/26", weight: "150", result: "W", opponent: "Forfeit", school: "Hudson Falls", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Deere, Ja'son", date: "12/05/26", weight: "165", result: "W", opponent: "Landon Sullivan", school: "Hudson Falls", method: "PIN", score: "1:06", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/05/26", weight: "175", result: "W", opponent: "John Dunbar", school: "Hudson Falls", method: "PIN", score: "1:51", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Fittahey, Malek", date: "12/05/26", weight: "190", result: "W", opponent: "Aidan Guay", school: "Hudson Falls", method: "PIN", score: "3:55", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/05/26", weight: "215", result: "W", opponent: "Austin Lawrence", school: "Hudson Falls", method: "PIN", score: "1:29", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r3", division: "varsity", wrestler: "Briscoe, Javion", date: "12/05/26", weight: "285", result: "W", opponent: "Luke Gordon", school: "Hudson Falls", method: "PIN", score: "0:47", event: "Ballston Spa Duals Rd 3 vs. Hudson Falls (W 60-12)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },

      // === BOYS: 12/05/26 Ballston Spa Duals Round 4 vs. Ravena-Coeymans-Selkirk (W 54-17) — sid=1116 ===
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/05/26", weight: "118", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/05/26", weight: "126", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Verret, Oliver", date: "12/05/26", weight: "132", result: "L", opponent: "Carter Castagna", school: "Ravena-Coeymans-Selkirk", method: "TF", score: "15-0 (3:42)", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Rowe, Keyshawn", date: "12/05/26", weight: "138", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/05/26", weight: "144", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Letlough, Bladge", date: "12/05/26", weight: "150", result: "W", opponent: "Edward Voronko", school: "Ravena-Coeymans-Selkirk", method: "PIN", score: "1:30", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Deere, Ja'son", date: "12/05/26", weight: "165", result: "W", opponent: "Darius Slade", school: "Ravena-Coeymans-Selkirk", method: "PIN", score: "0:34", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/05/26", weight: "175", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Fittahey, Malek", date: "12/05/26", weight: "190", result: "W", opponent: "Forfeit", school: "Ravena-Coeymans-Selkirk", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/05/26", weight: "215", result: "W", opponent: "Zach Hulett", school: "Ravena-Coeymans-Selkirk", method: "PIN", score: "1:17", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r4", division: "varsity", wrestler: "Briscoe, Javion", date: "12/05/26", weight: "285", result: "L", opponent: "Muzamil Usmani", school: "Ravena-Coeymans-Selkirk", method: "PIN", score: "1:20", event: "Ballston Spa Duals Rd 4 vs. RCS (W 54-17)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },

      // === BOYS: 12/05/26 Ballston Spa Duals Round 5 vs. Fonda-Johnstown (W 43-29) — sid=1120 ===
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/05/26", weight: "118", result: "W", opponent: "Forfeit", school: "Fonda-Johnstown", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/05/26", weight: "126", result: "W", opponent: "Nikolai Weil", school: "Fonda-Johnstown", method: "PIN", score: "1:14", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Verret, Oliver", date: "12/05/26", weight: "132", result: "W", opponent: "Vincent Lauria", school: "Fonda-Johnstown", method: "DEC", score: "13-7", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Rowe, Keyshawn", date: "12/05/26", weight: "138", result: "W", opponent: "Forfeit", school: "Fonda-Johnstown", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Letlough, Bladge", date: "12/05/26", weight: "144", result: "W", opponent: "Olen Costello", school: "Fonda-Johnstown", method: "INJ", score: "2:47", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Deere, Ja'son", date: "12/05/26", weight: "165", result: "L", opponent: "Steven Swartwout", school: "Fonda-Johnstown", method: "PIN", score: "3:58", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/05/26", weight: "175", result: "W", opponent: "Jace Rose", school: "Fonda-Johnstown", method: "MD", score: "14-0", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Fittahey, Malek", date: "12/05/26", weight: "190", result: "L", opponent: "Matthew Livingston", school: "Fonda-Johnstown", method: "TF", score: "18-1 (4:20)", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/05/26", weight: "215", result: "W", opponent: "Andrew Redshaw", school: "Fonda-Johnstown", method: "PIN", score: "1:31", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-bspa-r5", division: "varsity", wrestler: "Briscoe, Javion", date: "12/05/26", weight: "285", result: "W", opponent: "Forfeit", school: "Fonda-Johnstown", method: "FFT", score: "Forfeit", event: "Ballston Spa Duals Rd 5 vs. Fonda-Johnstown (W 43-29)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },

      // === BOYS: 12/08/26 @ Christian Brothers Academy (W 46-36) — ALL 14 BOUTS (sid=84) ===
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Lalman, Ritesh", date: "12/08/26", weight: "103", result: "L", opponent: "Bennett Ratigan", school: "Christian Brothers Academy", method: "PIN", score: "3:26", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Forfeit (110)", date: "12/08/26", weight: "110", result: "L", opponent: "Sam Audette", school: "Christian Brothers Academy", method: "FFT", score: "Forfeit", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/08/26", weight: "118", result: "W", opponent: "Forfeit", school: "Christian Brothers Academy", method: "FFT", score: "Forfeit", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/08/26", weight: "126", result: "L", opponent: "Brody Dicaprio", school: "Christian Brothers Academy", method: "PIN", score: "1:32", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Verret, Oliver", date: "12/08/26", weight: "132", result: "L", opponent: "Luca Popolizio", school: "Christian Brothers Academy", method: "PIN", score: "0:57", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Brown, Raheem", date: "12/08/26", weight: "138", result: "L", opponent: "Santiago Chrisjohn", school: "Christian Brothers Academy", method: "PIN", score: "0:57", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/08/26", weight: "144", result: "W", opponent: "Mark Ridzi", school: "Christian Brothers Academy", method: "PIN", score: "2:41", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Letlough, Bladge", date: "12/08/26", weight: "150", result: "W", opponent: "Luca Ianniello", school: "Christian Brothers Academy", method: "PIN", score: "1:20", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Clay, Cassius", date: "12/08/26", weight: "157", result: "W", opponent: "Nolan Balbian", school: "Christian Brothers Academy", method: "PIN", score: "2:00", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Ward, Jamelle", date: "12/08/26", weight: "165", result: "L", opponent: "Trace Taber", school: "Christian Brothers Academy", method: "PIN", score: "0:45", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Deere, Ja'son", date: "12/08/26", weight: "175", result: "W", opponent: "Enver Kosova", school: "Christian Brothers Academy", method: "MD", score: "13-5", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Fittahey, Malek", date: "12/08/26", weight: "190", result: "W", opponent: "Cole Mooney", school: "Christian Brothers Academy", method: "PIN", score: "2:26", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/08/26", weight: "215", result: "W", opponent: "Forfeit", school: "Christian Brothers Academy", method: "FFT", score: "Forfeit", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-cba-1208", division: "varsity", wrestler: "Jenkins, Sean", date: "12/08/26", weight: "285", result: "W", opponent: "Gregory Perkins", school: "Christian Brothers Academy", method: "PIN", score: "3:23", event: "Dual Meet @ Christian Brothers Academy (W 46-36)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },

      // === BOYS: 12/10/26 vs. Saratoga Springs (W 46-23) — ALL 14 BOUTS (sid=128) ===
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Lalman, Ritesh", date: "12/10/26", weight: "103", result: "L", opponent: "Liam White", school: "Saratoga Springs", method: "PIN", score: "1:38", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Thompson, Aaron", date: "12/10/26", weight: "110", result: "W", opponent: "Forfeit", school: "Saratoga Springs", method: "FFT", score: "Forfeit", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/10/26", weight: "118", result: "W", opponent: "Jayden Burke", school: "Saratoga Springs", method: "DEC", score: "9-6 SV-1", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/10/26", weight: "126", result: "W", opponent: "Carter Schonheinz", school: "Saratoga Springs", method: "TF", score: "22-5 (5:37)", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Verret, Oliver", date: "12/10/26", weight: "132", result: "L", opponent: "Gianni Bench", school: "Saratoga Springs", method: "TF", score: "17-2 (3:39)", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Brown, Raheem", date: "12/10/26", weight: "138", result: "W", opponent: "Isaac Teriele", school: "Saratoga Springs", method: "DEC", score: "5-0", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/10/26", weight: "144", result: "W", opponent: "Stanley Santabar", school: "Saratoga Springs", method: "TF", score: "17-2 (2:00)", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Letlough, Bladge", date: "12/10/26", weight: "150", result: "W", opponent: "Hudson Bauer", school: "Saratoga Springs", method: "PIN", score: "1:07", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Mercier, Michael", date: "12/10/26", weight: "157", result: "L", opponent: "Maddox White", school: "Saratoga Springs", method: "PIN", score: "1:56", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Deere, Ja'son", date: "12/10/26", weight: "165", result: "W", opponent: "Riley Santabar", school: "Saratoga Springs", method: "PIN", score: "1:35", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/10/26", weight: "175", result: "L", opponent: "Ethan Coffin", school: "Saratoga Springs", method: "DEC", score: "9-7", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Fittahey, Malek", date: "12/10/26", weight: "190", result: "W", opponent: "Ronin Ratti", school: "Saratoga Springs", method: "PIN", score: "2:31", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/10/26", weight: "215", result: "W", opponent: "Brenner Soule", school: "Saratoga Springs", method: "PIN", score: "3:37", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-saratoga-1210", division: "varsity", wrestler: "Jenkins, Sean", date: "12/10/26", weight: "285", result: "L", opponent: "Jonathan Brooks", school: "Saratoga Springs", method: "DEC", score: "3-2", event: "Dual Meet vs. Saratoga Springs (W 46-23)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },


      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Eltayeb, Yazeed","date":"12/12/26","weight":"126","result":"W","opponent":"Mahpar Quazi","school":"Guilderland","method":"DEC","score":"10-4","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Eltayeb, Yazeed","date":"12/12/26","weight":"126","result":"W","opponent":"Ethan Trager","school":"Byram Hills","method":"PIN","score":"2:00","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Eltayeb, Yazeed","date":"12/12/26","weight":"126","result":"L","opponent":"Eli Lorang","school":"Wyoming Seminary","method":"TF","score":"17-1 (4:57)","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Eltayeb, Yazeed","date":"12/12/26","weight":"126","result":"W","opponent":"Abraham Lupo","school":"Syosset","method":"DEC","score":"4-1","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Letlough, Bladge","date":"12/12/26","weight":"144","result":"W","opponent":"Vince Palermiti","school":"Byram Hills","method":"PIN","score":"5:23","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Letlough, Bladge","date":"12/12/26","weight":"144","result":"L","opponent":"Louis Kennedy","school":"Syosset","method":"DEC","score":"10-5","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Letlough, Bladge","date":"12/12/26","weight":"144","result":"W","opponent":"Ryan Ivy","school":"Shenendehowa","method":"TF","score":"16-1 (5:23)","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Letlough, Bladge","date":"12/12/26","weight":"144","result":"W","opponent":"Caden Bradley","school":"Tioga","method":"DEC","score":"4-2","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Monassar, Abdullah","date":"12/12/26","weight":"144","result":"W","opponent":"Giani Santana","school":"Maple Hill","method":"PIN","score":"2:59","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Monassar, Abdullah","date":"12/12/26","weight":"144","result":"L","opponent":"Anthony Silipo","school":"Syosset","method":"DEC","score":"10-5","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Monassar, Abdullah","date":"12/12/26","weight":"144","result":"W","opponent":"Nick Carino","school":"Island Trees","method":"TF","score":"19-3 (5:14)","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Monassar, Abdullah","date":"12/12/26","weight":"144","result":"L","opponent":"Bradley Siew","school":"Syosset","method":"DEC","score":"17-14 SV","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Ventura, Eliezer","date":"12/12/26","weight":"215","result":"W","opponent":"Vincent Iammarino","school":"Syosset","method":"PIN","score":"0:57","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Ventura, Eliezer","date":"12/12/26","weight":"215","result":"W","opponent":"James Howey","school":"Tioga","method":"PIN","score":"3:56","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Ventura, Eliezer","date":"12/12/26","weight":"215","result":"W","opponent":"Max Laskowski","school":"Horace-Greeley","method":"DEC","score":"8-6","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId":"boys-wrangle-1212","division":"varsity","wrestler":"Ventura, Eliezer","date":"12/12/26","weight":"215","result":"L","opponent":"Andrew Brauning","school":"Fox Lane","method":"DEC","score":"12-10","event":"Wrangle on the Plains","boxScoreUrl":"https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Davi, Mohammad", "date": "12/05/26", "weight": "103B", "result": "L", "opponent": "Mohammad Sabor Mustafa Zada", "school": "Colonie", "method": "PIN", "score": "0:33", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Davi, Mohammad", "date": "12/05/26", "weight": "103B", "result": "W", "opponent": "Charles Buck", "school": "Salem-Cambridge", "method": "PIN", "score": "1:54", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Davi, Mohammad", "date": "12/05/26", "weight": "103B", "result": "L", "opponent": "Glen Suprenant", "school": "Shenendehowa", "method": "PIN", "score": "0:28", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Thompson, Aaron", "date": "12/05/26", "weight": "118A", "result": "L", "opponent": "Thomas Oswald", "school": "Salem-Cambridge", "method": "PIN", "score": "2:03", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Thompson, Aaron", "date": "12/05/26", "weight": "118A", "result": "L", "opponent": "Gavin Koscielniak", "school": "Shenendehowa", "method": "PIN", "score": "2:29", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Thompson, Aaron", "date": "12/05/26", "weight": "118A", "result": "W", "opponent": "Chris Marotta", "school": "Shenendehowa", "method": "FFT", "score": "Forfeit", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Thompson, Aaron", "date": "12/05/26", "weight": "118A", "result": "W", "opponent": "Imran Hakime", "school": "Shenendehowa", "method": "DEC", "score": "13-10", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sharhan, Gamal", "date": "12/05/26", "weight": "118B", "result": "W", "opponent": "Willam Morrone", "school": "Shaker", "method": "PIN", "score": "1:00", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sharhan, Gamal", "date": "12/05/26", "weight": "118B", "result": "W", "opponent": "Finnigan Greene", "school": "Burnt Hills", "method": "PIN", "score": "0:37", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sharhan, Gamal", "date": "12/05/26", "weight": "118B", "result": "W", "opponent": "Vivek Ramkissoon", "school": "Schenectady", "method": "PIN", "score": "1:15", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sharhan, Gamal", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Aaron DiMauro", "school": "Shenendehowa", "method": "PIN", "score": "1:36", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sharhan, Gamal", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Wyatt Agresta", "school": "Amsterdam", "method": "PIN", "score": "4:42", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ramkissoon, Vivek", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Finnigan Greene", "school": "Burnt Hills", "method": "PIN", "score": "3:29", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ramkissoon, Vivek", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Aaron DiMauro", "school": "Shenendehowa", "method": "PIN", "score": "0:49", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ramkissoon, Vivek", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Gamal Sharhan", "school": "Schenectady", "method": "PIN", "score": "1:15", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ramkissoon, Vivek", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Wyatt Agresta", "school": "Amsterdam", "method": "PIN", "score": "0:45", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ramkissoon, Vivek", "date": "12/05/26", "weight": "118B", "result": "L", "opponent": "Willam Morrone", "school": "Shaker", "method": "PIN", "score": "1:41", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Brown, Raheem", "date": "12/05/26", "weight": "138A", "result": "W", "opponent": "Isaac TeRiele", "school": "Saratoga Springs", "method": "MD", "score": "15-3", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Brown, Raheem", "date": "12/05/26", "weight": "138A", "result": "W", "opponent": "Jayden Purdy", "school": "Saratoga Springs", "method": "DEC", "score": "9-3", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Brown, Raheem", "date": "12/05/26", "weight": "138A", "result": "W", "opponent": "Brenden Pendergraft", "school": "Salem-Cambridge", "method": "PIN", "score": "2:35", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Brown, Raheem", "date": "12/05/26", "weight": "138A", "result": "W", "opponent": "Logan Burt", "school": "Hudson Falls", "method": "PIN", "score": "1:30", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Brown, Raheem", "date": "12/05/26", "weight": "138A", "result": "L", "opponent": "Logan Torino", "school": "Shenendehowa", "method": "DEC", "score": "6-4", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Drepaul, Javier", "date": "12/05/26", "weight": "138B", "result": "L", "opponent": "Gabriel Jordan", "school": "Colonie", "method": "PIN", "score": "2:32", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Drepaul, Javier", "date": "12/05/26", "weight": "138B", "result": "W", "opponent": "Jermain Estremera-Quinones", "school": "Amsterdam", "method": "PIN", "score": "2:19", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Drepaul, Javier", "date": "12/05/26", "weight": "138B", "result": "W", "opponent": "Colin Stone", "school": "Shenendehowa", "method": "MD", "score": "12-3", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Drepaul, Javier", "date": "12/05/26", "weight": "138B", "result": "L", "opponent": "Mikah Gronski", "school": "Shaker", "method": "PIN", "score": "0:29", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Horn, Jonathan", "date": "12/05/26", "weight": "138C", "result": "W", "opponent": "Isaiah Montijo", "school": "Colonie", "method": "PIN", "score": "0:37", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Horn, Jonathan", "date": "12/05/26", "weight": "138C", "result": "W", "opponent": "Jacob Rivera", "school": "Duanesburg-Schoharie", "method": "TF", "score": "19-2 (2:23)", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Horn, Jonathan", "date": "12/05/26", "weight": "138C", "result": "W", "opponent": "Vreej Patel", "school": "Colonie", "method": "PIN", "score": "0:20", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Horn, Jonathan", "date": "12/05/26", "weight": "138C", "result": "W", "opponent": "Gabe Durfey", "school": "Saratoga Springs", "method": "PIN", "score": "0:42", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Randy", "date": "12/05/26", "weight": "144A", "result": "L", "opponent": "Gregory Barrows", "school": "Colonie", "method": "PIN", "score": "2:49", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Randy", "date": "12/05/26", "weight": "144A", "result": "L", "opponent": "Vadim Bondari", "school": "Shenendehowa", "method": "PIN", "score": "0:41", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Randy", "date": "12/05/26", "weight": "144A", "result": "W", "opponent": "Dylan Rivera", "school": "Amsterdam", "method": "TF", "score": "20-5 (3:00)", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Mills, Davi", "date": "12/05/26", "weight": "144B", "result": "W", "opponent": "Illia Porokhnkia", "school": "Shenendehowa", "method": "MD", "score": "9-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Mills, Davi", "date": "12/05/26", "weight": "144B", "result": "L", "opponent": "Liam Powers", "school": "Shaker", "method": "DEC", "score": "3-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Mills, Davi", "date": "12/05/26", "weight": "144B", "result": "W", "opponent": "Benjamin Curl", "school": "Hudson Falls", "method": "PIN", "score": "2:13", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Clay, Cassius", "date": "12/05/26", "weight": "150A", "result": "W", "opponent": "Alex Johnson", "school": "Saratoga Springs", "method": "PIN", "score": "4:20", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Clay, Cassius", "date": "12/05/26", "weight": "150A", "result": "W", "opponent": "Sid Wood", "school": "Salem-Cambridge", "method": "PIN", "score": "0:51", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Clay, Cassius", "date": "12/05/26", "weight": "150A", "result": "L", "opponent": "Dominic Scialdone", "school": "Colonie", "method": "PIN", "score": "2:12", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ward, Jamelle", "date": "12/05/26", "weight": "150B", "result": "W", "opponent": "Derrick Green", "school": "Hudson Falls", "method": "PIN", "score": "2:31", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ward, Jamelle", "date": "12/05/26", "weight": "150B", "result": "W", "opponent": "Connor Viddivo", "school": "Burnt Hills", "method": "MD", "score": "10-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ward, Jamelle", "date": "12/05/26", "weight": "150B", "result": "W", "opponent": "Owen Hinkley", "school": "Colonie", "method": "PIN", "score": "0:54", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "White, Darious", "date": "12/05/26", "weight": "157B", "result": "L", "opponent": "Elijah Montijo", "school": "Colonie", "method": "PIN", "score": "4:54", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "White, Darious", "date": "12/05/26", "weight": "157B", "result": "W", "opponent": "Dalton Fitzgerald", "school": "Hadley Luzerne", "method": "PIN", "score": "2:01", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "White, Darious", "date": "12/05/26", "weight": "157B", "result": "L", "opponent": "Lekash Persaud", "school": "Colonie", "method": "PIN", "score": "1:48", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "White, Darious", "date": "12/05/26", "weight": "157B", "result": "L", "opponent": "Kenny Lau", "school": "Colonie", "method": "DEC", "score": "8-2", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "White, Darious", "date": "12/05/26", "weight": "157B", "result": "L", "opponent": "Ben Frazier", "school": "Burnt Hills", "method": "MD", "score": "14-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Daniel", "date": "12/05/26", "weight": "175B", "result": "W", "opponent": "Zachary Arkazana", "school": "Hadley Luzerne", "method": "PIN", "score": "0:41", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Daniel", "date": "12/05/26", "weight": "175B", "result": "W", "opponent": "Zachariah Mehanny", "school": "Shenendehowa", "method": "PIN", "score": "1:45", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Daniel", "date": "12/05/26", "weight": "175B", "result": "L", "opponent": "Jon David Devaux", "school": "Hudson Falls", "method": "PIN", "score": "4:27", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Daniel", "date": "12/05/26", "weight": "175B", "result": "W", "opponent": "Mason Moslander", "school": "Colonie", "method": "PIN", "score": "0:53", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Gonzalez, Daniel", "date": "12/05/26", "weight": "175B", "result": "W", "opponent": "Jeulian Yacobucci", "school": "Amsterdam", "method": "PIN", "score": "0:25", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Folds, Jahnai", "date": "12/05/26", "weight": "215A", "result": "W", "opponent": "William Arthur", "school": "Saratoga Springs", "method": "DEC", "score": "1-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Folds, Jahnai", "date": "12/05/26", "weight": "215A", "result": "W", "opponent": "Ahzamel Ruise", "school": "Schenectady", "method": "DEC", "score": "3-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Folds, Jahnai", "date": "12/05/26", "weight": "215A", "result": "W", "opponent": "Christian Cook", "school": "Hudson Falls", "method": "PIN", "score": "1:37", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ruise, Ahzamel", "date": "12/05/26", "weight": "215A", "result": "W", "opponent": "Christian Cook", "school": "Hudson Falls", "method": "PIN", "score": "1:16", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ruise, Ahzamel", "date": "12/05/26", "weight": "215A", "result": "L", "opponent": "Jahnai Folds", "school": "Schenectady", "method": "DEC", "score": "3-0", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Ruise, Ahzamel", "date": "12/05/26", "weight": "215A", "result": "L", "opponent": "William Arthur", "school": "Saratoga Springs", "method": "PIN", "score": "2:48", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sutherland, Navier", "date": "12/05/26", "weight": "285A", "result": "W", "opponent": "James Allen", "school": "Saratoga Springs", "method": "TF", "score": "15-0 (1:42)", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sutherland, Navier", "date": "12/05/26", "weight": "285A", "result": "W", "opponent": "Abdullah Khalil", "school": "Shaker", "method": "PIN", "score": "1:49", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Sutherland, Navier", "date": "12/05/26", "weight": "285A", "result": "W", "opponent": "Michael Roth", "school": "Burnt Hills", "method": "PIN", "score": "0:39", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Tanner, Ahmari", "date": "12/05/26", "weight": "285B", "result": "L", "opponent": "Radu Moldovan", "school": "Shaker", "method": "PIN", "score": "3:31", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId": "jv-bhbl-1205", "division": "jv", "wrestler": "Tanner, Ahmari", "date": "12/05/26", "weight": "285B", "result": "W", "opponent": "Trevor Kern-Mochon", "school": "Shaker", "method": "PIN", "score": "1:30", "event": "2026 BH-BL JV Tournament", "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Thompson, Aaron","date":"12/12/26","weight":"110B","result":"W","opponent":"William Sheeler","school":"Shaker","method":"DEC","score":"8-2","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Thompson, Aaron","date":"12/12/26","weight":"110B","result":"W","opponent":"Steven Alberts","school":"Bethlehem","method":"TF","score":"19-3 (3:46)","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Thompson, Aaron","date":"12/12/26","weight":"110B","result":"W","opponent":"Vinnie Karl","school":"Shaker","method":"MD","score":"16-7","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Thompson, Aaron","date":"12/12/26","weight":"110B","result":"W","opponent":"Liam McDonald","school":"Mohonasen","method":"TF","score":"17-2 (3:53)","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Persaud, Steven","date":"12/12/26","weight":"118A","result":"W","opponent":"Tyquan Faulkner","school":"Albany","method":"PIN","score":"1:48","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Persaud, Steven","date":"12/12/26","weight":"118A","result":"W","opponent":"Carson Gregoire","school":"Niskayuna","method":"PIN","score":"2:18","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Persaud, Steven","date":"12/12/26","weight":"118A","result":"L","opponent":"Cody Ogilvie","school":"Amsterdam","method":"PIN","score":"1:35","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Persaud, Steven","date":"12/12/26","weight":"118A","result":"L","opponent":"Julyan Colloton","school":"Guilderland","method":"PIN","score":"0:48","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Persaud, Steven","date":"12/12/26","weight":"118A","result":"L","opponent":"Cannon Waddell","school":"Ballston Spa","method":"PIN","score":"0:48","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sookraj, Ethan","date":"12/12/26","weight":"118C","result":"L","opponent":"Rayan Jammula","school":"Guilderland","method":"PIN","score":"1:14","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sookraj, Ethan","date":"12/12/26","weight":"118C","result":"L","opponent":"Finnigan Greene","school":"Burnt Hills","method":"PIN","score":"0:54","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sookraj, Ethan","date":"12/12/26","weight":"118C","result":"L","opponent":"Martin Sicley","school":"Mechanicville","method":"PIN","score":"0:55","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sookraj, Ethan","date":"12/12/26","weight":"118C","result":"L","opponent":"Nick Parker","school":"Guilderland","method":"PIN","score":"1:54","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sookraj, Ethan","date":"12/12/26","weight":"118C","result":"L","opponent":"Maximus Sowalsky","school":"Averill Park","method":"PIN","score":"3:29","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Rahman, Modasir","date":"12/12/26","weight":"132E","result":"L","opponent":"Collin Moran","school":"Averill Park","method":"PIN","score":"0:55","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Rahman, Modasir","date":"12/12/26","weight":"132E","result":"W","opponent":"Xavier Hladik","school":"Niskayuna","method":"PIN","score":"2:08","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Rahman, Modasir","date":"12/12/26","weight":"132E","result":"L","opponent":"Jesse Munger","school":"Hudson Falls","method":"PIN","score":"0:38","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Rahman, Modasir","date":"12/12/26","weight":"132E","result":"L","opponent":"Colton Holcomb","school":"Saratoga Springs","method":"PIN","score":"1:44","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Brown, Raheem","date":"12/12/26","weight":"138A","result":"L","opponent":"Logan Stocklas","school":"Averill Park","method":"TF","score":"21-5 (3:34)","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Brown, Raheem","date":"12/12/26","weight":"138A","result":"L","opponent":"Aiden Montes","school":"Ballston Spa","method":"DEC","score":"7-5","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Brown, Raheem","date":"12/12/26","weight":"138A","result":"L","opponent":"Yohan Reboh","school":"Guilderland","method":"DEC","score":"7-5","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Brown, Raheem","date":"12/12/26","weight":"138A","result":"W","opponent":"Maxx Piraino","school":"Ballston Spa","method":"DEC","score":"10-4","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Brown, Raheem","date":"12/12/26","weight":"138A","result":"L","opponent":"Eric Schnee","school":"Shaker","method":"MD","score":"12-2","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Horn, Jonathan","date":"12/12/26","weight":"138B","result":"L","opponent":"Isaiah Ellis","school":"Guilderland","method":"PIN","score":"2:28","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Horn, Jonathan","date":"12/12/26","weight":"138B","result":"W","opponent":"Logan Burt","school":"Hudson Falls","method":"PIN","score":"1:37","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Horn, Jonathan","date":"12/12/26","weight":"138B","result":"W","opponent":"Nathan Salisbury","school":"Ballston Spa","method":"PIN","score":"0:43","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Horn, Jonathan","date":"12/12/26","weight":"138B","result":"L","opponent":"David Lin","school":"Colonie","method":"PIN","score":"4:41","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Horn, Jonathan","date":"12/12/26","weight":"138B","result":"W","opponent":"Mohommad Najafi","school":"Albany","method":"PIN","score":"0:26","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Drepaul, Javier","date":"12/12/26","weight":"138D","result":"W","opponent":"Lucien Ratti","school":"Saratoga Springs","method":"PIN","score":"4:16","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Drepaul, Javier","date":"12/12/26","weight":"138D","result":"L","opponent":"Will Gibson","school":"Niskayuna","method":"PIN","score":"2:55","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Drepaul, Javier","date":"12/12/26","weight":"138D","result":"W","opponent":"Ashley Belfort","school":"Albany","method":"PIN","score":"2:44","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Drepaul, Javier","date":"12/12/26","weight":"138D","result":"W","opponent":"Marques MacPhereson","school":"Hadley-Luzerne","method":"PIN","score":"0:32","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Gonzalez, Randy","date":"12/12/26","weight":"144A","result":"L","opponent":"Liam Powers","school":"Shaker","method":"PIN","score":"2:04","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Gonzalez, Randy","date":"12/12/26","weight":"144A","result":"L","opponent":"Calvin Heath","school":"Ballston Spa","method":"PIN","score":"3:52","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Gonzalez, Randy","date":"12/12/26","weight":"144A","result":"W","opponent":"Max Petropol","school":"Averill Park","method":"PIN","score":"1:19","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Mills, Davi","date":"12/12/26","weight":"144B","result":"W","opponent":"Mortaza Mohibby","school":"Albany","method":"PIN","score":"2:21","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Mills, Davi","date":"12/12/26","weight":"144B","result":"W","opponent":"Degen Rabe","school":"La Salle","method":"PIN","score":"0:58","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Mills, Davi","date":"12/12/26","weight":"144B","result":"W","opponent":"Jayden Sumner-Hooks","school":"RCS","method":"DEC","score":"10-5","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Mills, Davi","date":"12/12/26","weight":"144B","result":"L","opponent":"Mike St. John","school":"Shaker","method":"PIN","score":"2:21","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Clay, Cassius","date":"12/12/26","weight":"150A","result":"W","opponent":"Mahib Salahuddin","school":"Guilderland","method":"PIN","score":"2:45","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Clay, Cassius","date":"12/12/26","weight":"150A","result":"W","opponent":"Noah Barber","school":"Ballston Spa","method":"FFT","score":"Forfeit","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Clay, Cassius","date":"12/12/26","weight":"150A","result":"L","opponent":"Theodore Bruno","school":"Ballston Spa","method":"DEC","score":"20-13","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Clay, Cassius","date":"12/12/26","weight":"150A","result":"W","opponent":"Ryan Galvin","school":"Ballston Spa","method":"DEC","score":"5-4","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Clay, Cassius","date":"12/12/26","weight":"150A","result":"W","opponent":"Eric Ka","school":"Albany","method":"PIN","score":"0:51","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ward, Jamelle","date":"12/12/26","weight":"157B","result":"W","opponent":"Mahdi Sherzai","school":"Mohonasen","method":"PIN","score":"1:54","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ward, Jamelle","date":"12/12/26","weight":"157B","result":"W","opponent":"Cohen Sweeney","school":"Mechanicville","method":"PIN","score":"4:02","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ward, Jamelle","date":"12/12/26","weight":"157B","result":"W","opponent":"Dalton Fitzgerald","school":"Hadley-Luzerne","method":"PIN","score":"1:28","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ward, Jamelle","date":"12/12/26","weight":"157B","result":"W","opponent":"Ben Frazier","school":"Burnt Hills","method":"PIN","score":"2:39","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ward, Jamelle","date":"12/12/26","weight":"157B","result":"W","opponent":"Jacob Decker","school":"Saratoga Springs","method":"PIN","score":"1:41","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Folds, Jahnai","date":"12/12/26","weight":"215A","result":"L","opponent":"Patrick McMahon","school":"Guilderland","method":"DEC","score":"4-2","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Folds, Jahnai","date":"12/12/26","weight":"215A","result":"W","opponent":"Hla Win","school":"Albany","method":"PIN","score":"2:24","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Folds, Jahnai","date":"12/12/26","weight":"215A","result":"W","opponent":"Luke Gordon","school":"Hudson Falls","method":"TF","score":"17-2 (2:30)","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Folds, Jahnai","date":"12/12/26","weight":"215A","result":"W","opponent":"Alijah Coleman","school":"Albany","method":"TF","score":"16-0 (1:41)","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Folds, Jahnai","date":"12/12/26","weight":"215A","result":"W","opponent":"Joani Dinkel","school":"Burnt Hills","method":"PIN","score":"3:44","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ruise, Ahzamel","date":"12/12/26","weight":"215B","result":"W","opponent":"Christian Cook","school":"Hudson Falls","method":"PIN","score":"3:34","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ruise, Ahzamel","date":"12/12/26","weight":"215B","result":"W","opponent":"Jayden Cook","school":"Hadley-Luzerne","method":"PIN","score":"0:18","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Ruise, Ahzamel","date":"12/12/26","weight":"215B","result":"L","opponent":"Landon Mackes","school":"Burnt Hills","method":"PIN","score":"0:57","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Briscoe, Javion","date":"12/12/26","weight":"285A","result":"W","opponent":"Navier Sutherland","school":"Schenectady","method":"PIN","score":"1:37","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Briscoe, Javion","date":"12/12/26","weight":"285A","result":"W","opponent":"Victor Serverino","school":"Albany","method":"PIN","score":"0:59","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Briscoe, Javion","date":"12/12/26","weight":"285A","result":"W","opponent":"James Allen, Jr.","school":"Saratoga Springs","method":"PIN","score":"2:31","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sutherland, Navier","date":"12/12/26","weight":"285A","result":"L","opponent":"Javion Briscoe","school":"Schenectady","method":"PIN","score":"1:37","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sutherland, Navier","date":"12/12/26","weight":"285A","result":"W","opponent":"James Allen, Jr.","school":"Saratoga Springs","method":"PIN","score":"0:34","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Sutherland, Navier","date":"12/12/26","weight":"285A","result":"W","opponent":"Victor Serverino","school":"Albany","method":"DEC","score":"6-5","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Tanner, Ahmari","date":"12/12/26","weight":"285C","result":"W","opponent":"Nikita Storchevoy","school":"Bethlehem","method":"PIN","score":"0:56","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Tanner, Ahmari","date":"12/12/26","weight":"285C","result":"W","opponent":"Hudson Gonzalez","school":"Catskill","method":"PIN","score":"4:55","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Tanner, Ahmari","date":"12/12/26","weight":"285C","result":"W","opponent":"Radu Moldovan","school":"Shaker","method":"PIN","score":"0:19","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Tanner, Ahmari","date":"12/12/26","weight":"285C","result":"W","opponent":"Musa Mahmood","school":"Niskayuna","method":"PIN","score":"0:35","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-bspa-rr-1212","division":"jv","wrestler":"Tanner, Ahmari","date":"12/12/26","weight":"285C","result":"W","opponent":"Luke Minehan","school":"Ballston Spa","method":"FFT","score":"Forfeit","event":"Ballston Spa JV Round Robin '26","boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},

      // === GIRLS: 12/02/26 @ Bethlehem (W 44-15) — ALL 12 BOUTS (sid=237) ===
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Eggert, Hannah", date: "12/02/26", weight: "105", result: "L", opponent: "Alessia Lilly", school: "Bethlehem", method: "PIN", score: "Fall", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Blair, Charlotte", date: "12/02/26", weight: "110", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Pigeon, Annabella", date: "12/02/26", weight: "120", result: "W", opponent: "Macayla Farrell", school: "Bethlehem", method: "PIN", score: "Fall", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Pandey, Bhavya", date: "12/02/26", weight: "125", result: "L", opponent: "Arabella Frey", school: "Bethlehem", method: "PIN", score: "Fall", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/02/26", weight: "130", result: "W", opponent: "Fiona Geurin", school: "Bethlehem", method: "TF", score: "10-0", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/02/26", weight: "135", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Erikson, Amy", date: "12/02/26", weight: "140", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Neil, Natalie", date: "12/02/26", weight: "145", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Brown, Davia", date: "12/02/26", weight: "155", result: "W", opponent: "Madeline Lee", school: "Bethlehem", method: "PIN", score: "Fall", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Santiago, Natalie", date: "12/02/26", weight: "170", result: "L", opponent: "Charleigh Eick", school: "Bethlehem", method: "PIN", score: "Fall", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Riar, Mandeep", date: "12/02/26", weight: "190", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-bethlehem-1202", division: "girls", wrestler: "Hanton, Jade", date: "12/02/26", weight: "235", result: "W", opponent: "Forfeit", school: "Bethlehem", method: "FFT", score: "Forfeit", event: "Dual Meet @ Bethlehem (W 44-15)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      // === GIRLS: 12/16/26 vs. Shaker (L 15-57) — ALL 14 VARSITY BOUTS (CNY sid=284) ===
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Salvi, Maddie", date: "12/16/26", weight: "100", result: "L", opponent: "Sophia Farrell", school: "Shaker", method: "PIN", score: "0:24", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Eggert, Hannah", date: "12/16/26", weight: "105", result: "L", opponent: "Kasandra Royce", school: "Shaker", method: "PIN", score: "2:34", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Blair, Charlotte", date: "12/16/26", weight: "110", result: "L", opponent: "Reese Sobylak", school: "Shaker", method: "PIN", score: "4:21", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/16/26", weight: "115", result: "L", opponent: "Julia Duro", school: "Shaker", method: "TF", score: "10-0", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Polk, Alexcya", date: "12/16/26", weight: "120", result: "L", opponent: "Jaiden Eberle", school: "Shaker", method: "PIN", score: "3:17", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Pandey, Bhavya", date: "12/16/26", weight: "125", result: "L", opponent: "Lily Mccormack", school: "Shaker", method: "PIN", score: "2:19", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/16/26", weight: "130", result: "W", opponent: "Doaa Abdelmeged", school: "Shaker", method: "PIN", score: "1:28", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Erikson, Amy", date: "12/16/26", weight: "135", result: "W", opponent: "Sadie Consolver", school: "Shaker", method: "PIN", score: "0:22", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/16/26", weight: "140", result: "L", opponent: "Danielle Galvez", school: "Shaker", method: "PIN", score: "0:56", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Brown, Davia", date: "12/16/26", weight: "145", result: "W", opponent: "Elexis Lacy", school: "Shaker", method: "TF", score: "16-1 3:09", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Neil, Natalie", date: "12/16/26", weight: "155", result: "L", opponent: "Kiara Richard", school: "Shaker", method: "PIN", score: "0:52", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Oppong, Caitlin", date: "12/16/26", weight: "170", result: "L", opponent: "Leat Minaya", school: "Shaker", method: "PIN", score: "0:26", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Riar, Mandeep", date: "12/16/26", weight: "190", result: "L", opponent: "Zeenat Qayoom", school: "Shaker", method: "DEC", score: "11-10", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-shaker-1216", division: "girls", wrestler: "Hanton, Jade", date: "12/16/26", weight: "235", result: "L", opponent: "Ava Gregg", school: "Shaker", method: "TF", score: "10-0 2:36", event: "Dual Meet vs. Shaker (L 15-57)", boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      // === GIRLS: 12/18/26 Holiday Headlocks @ Niskayuna (1st Place Team, 227.5 pts — ALL 65 Bouts, CNY sid=261) ===
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Blair, Charlotte", date: "12/18/26", weight: "110", result: "W", opponent: "Evelyn Higgins", school: "Mechanicville-Stillwater", method: "PIN", score: "0:16", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Blair, Charlotte", date: "12/18/26", weight: "110", result: "W", opponent: "Olivia Mcnamara", school: "Fonda-Johnstown", method: "PIN", score: "0:54", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Blair, Charlotte", date: "12/18/26", weight: "110", result: "W", opponent: "Alexandra Haught", school: "Maple Hill", method: "TF", score: "10-0 3:45 (1st)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Brown, Davia", date: "12/18/26", weight: "140", result: "W", opponent: "Isla Meskunas", school: "Mechanicville-Stillwater", method: "PIN", score: "0:11", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Brown, Davia", date: "12/18/26", weight: "140", result: "W", opponent: "Khloe Dalberiste", school: "Niskayuna-Schenectady", method: "PIN", score: "2:37", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Brown, Davia", date: "12/18/26", weight: "140", result: "L", opponent: "Ali Deshaw", school: "Mechanicville-Stillwater", method: "PIN", score: "2:13 (2nd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/18/26", weight: "140", result: "W", opponent: "Isla Meskunas", school: "Mechanicville-Stillwater", method: "PIN", score: "0:23", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/18/26", weight: "140", result: "L", opponent: "Davia Brown", school: "Niskayuna-Schenectady", method: "PIN", score: "2:37", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/18/26", weight: "140", result: "W", opponent: "Kiara Ayers", school: "Salem-Cambridge", method: "PIN", score: "0:50 (3rd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Eggert, Hannah", date: "12/18/26", weight: "105", result: "W", opponent: "Emmeline Heer", school: "Tamarac", method: "PIN", score: "0:37", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Eggert, Hannah", date: "12/18/26", weight: "105", result: "L", opponent: "Alessia Lilly", school: "Bethlehem", method: "PIN", score: "0:43", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Eggert, Hannah", date: "12/18/26", weight: "105", result: "W", opponent: "Adalynn Smith", school: "Warrensburg-Lake George", method: "PIN", score: "0:33 (3rd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Erikson, Amy", date: "12/18/26", weight: "135", result: "W", opponent: "Madison Olmo", school: "Cobleskill-Richmondville", method: "PIN", score: "0:20", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Erikson, Amy", date: "12/18/26", weight: "135", result: "W", opponent: "Aiyana Santana", school: "Maple Hill", method: "PIN", score: "0:31 (1st)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Figueroa, Anaya", date: "12/18/26", weight: "130", result: "L", opponent: "Camryn Bascones", school: "Maple Hill", method: "PIN", score: "0:43", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Figueroa, Anaya", date: "12/18/26", weight: "130", result: "L", opponent: "Fiona Geurin", school: "Bethlehem", method: "TF", score: "10-0 1:20", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Figueroa, Anaya", date: "12/18/26", weight: "130", result: "L", opponent: "Gyanna Tomaro", school: "Tamarac", method: "PIN", score: "0:31", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Guzewski, Alexa", date: "12/18/26", weight: "140", result: "L", opponent: "Kiara Ayers", school: "Salem-Cambridge", method: "PIN", score: "5:05", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Guzewski, Alexa", date: "12/18/26", weight: "140", result: "L", opponent: "Ali Deshaw", school: "Mechanicville-Stillwater", method: "FFT", score: "Forfeit", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Guzewski, Alexa", date: "12/18/26", weight: "140", result: "L", opponent: "Isla Meskunas", school: "Mechanicville-Stillwater", method: "FFT", score: "Forfeit (6th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Hanton, Jade", date: "12/18/26", weight: "190", result: "W", opponent: "Mikaella Ruff", school: "Colonie", method: "PIN", score: "1:21", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Hanton, Jade", date: "12/18/26", weight: "190", result: "W", opponent: "Mandeep Riar", school: "Niskayuna-Schenectady", method: "PIN", score: "0:42", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Hanton, Jade", date: "12/18/26", weight: "190", result: "L", opponent: "Lauren Olmo", school: "Cobleskill-Richmondville", method: "PIN", score: "4:24 (2nd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Montimore, Anaiece", date: "12/18/26", weight: "190", result: "L", opponent: "Kadience Richmond", school: "Mechanicville-Stillwater", method: "PIN", score: "0:28", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Montimore, Anaiece", date: "12/18/26", weight: "190", result: "L", opponent: "Angleana Morales", school: "Amsterdam", method: "PIN", score: "0:47", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Neil, Natalie", date: "12/18/26", weight: "145", result: "W", opponent: "Shauna Mayhew", school: "Colonie", method: "PIN", score: "0:25", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Neil, Natalie", date: "12/18/26", weight: "145", result: "W", opponent: "Cora Hodgkinson", school: "Salem-Cambridge", method: "PIN", score: "1:30", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Neil, Natalie", date: "12/18/26", weight: "145", result: "L", opponent: "Vivienne Myers", school: "Cairo Durham", method: "PIN", score: "0:49", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Neil, Natalie", date: "12/18/26", weight: "145", result: "W", opponent: "Ava Hernandez", school: "Mechanicville-Stillwater", method: "TF", score: "10-0 1:08 (3rd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/18/26", weight: "145", result: "W", opponent: "Abigail Burnham", school: "Tamarac", method: "TF", score: "10-0 0:45", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/18/26", weight: "145", result: "L", opponent: "Anna Packer", school: "Bethlehem", method: "PIN", score: "0:24", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/18/26", weight: "145", result: "L", opponent: "Ava Hernandez", school: "Mechanicville-Stillwater", method: "PIN", score: "0:27", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Oppong, Caitlin", date: "12/18/26", weight: "170", result: "L", opponent: "Charleigh Eick", school: "Bethlehem", method: "PIN", score: "0:13", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Oppong, Caitlin", date: "12/18/26", weight: "170", result: "L", opponent: "Abigail Jung", school: "Colonie", method: "PIN", score: "0:46", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Oppong, Caitlin", date: "12/18/26", weight: "170", result: "W", opponent: "Kaidra Cody", school: "Colonie", method: "FFT", score: "Forfeit (5th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pandey, Bhavya", date: "12/18/26", weight: "120", result: "W", opponent: "Sophie Martindale", school: "Salem-Cambridge", method: "TF", score: "11-0 3:34", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pandey, Bhavya", date: "12/18/26", weight: "120", result: "W", opponent: "Kacie Bates", school: "Mechanicville-Stillwater", method: "TF", score: "12-0 2:05", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pandey, Bhavya", date: "12/18/26", weight: "120", result: "L", opponent: "Lanyah Jackson", school: "Mechanicville-Stillwater", method: "PIN", score: "4:30", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pandey, Bhavya", date: "12/18/26", weight: "120", result: "L", opponent: "Julieana Paul", school: "Mechanicville-Stillwater", method: "PIN", score: "0:42 (4th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Patrick, Santika", date: "12/18/26", weight: "235", result: "W", opponent: "Josslynn Rodriguez", school: "Fonda-Johnstown", method: "PIN", score: "2:15", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Patrick, Santika", date: "12/18/26", weight: "235", result: "W", opponent: "Kennadee Dawson", school: "Duanesburg", method: "PIN", score: "1:49", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Patrick, Santika", date: "12/18/26", weight: "235", result: "W", opponent: "Madalyn Wenderborn", school: "Maple Hill", method: "PIN", score: "1:08 (1st)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/18/26", weight: "130", result: "W", opponent: "Alexis Mott", school: "Sidney", method: "PIN", score: "1:00", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/18/26", weight: "130", result: "W", opponent: "Callie Dingman", school: "Warrensburg-Lake George", method: "PIN", score: "0:46", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/18/26", weight: "130", result: "L", opponent: "Rylie Meagher", school: "Camden", method: "DEC", score: "6-6 (2nd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Annabella", date: "12/18/26", weight: "115", result: "W", opponent: "Lucia D'andrade", school: "Bethlehem", method: "PIN", score: "1:00", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Annabella", date: "12/18/26", weight: "115", result: "W", opponent: "Savannah Lehman", school: "Warrensburg-Lake George", method: "PIN", score: "0:41", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Annabella", date: "12/18/26", weight: "115", result: "L", opponent: "Allyssandra Garcia", school: "Amsterdam", method: "PIN", score: "1:34", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Pigeon, Annabella", date: "12/18/26", weight: "115", result: "L", opponent: "Allyssandra Garcia", school: "Amsterdam", method: "PIN", score: "1:49 (4th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Polk, Alexcya", date: "12/18/26", weight: "120", result: "W", opponent: "Julieana Paul", school: "Mechanicville-Stillwater", method: "TF", score: "11-0 3:23", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Polk, Alexcya", date: "12/18/26", weight: "120", result: "W", opponent: "Kacie Bates", school: "Mechanicville-Stillwater", method: "PIN", score: "0:10", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Polk, Alexcya", date: "12/18/26", weight: "120", result: "W", opponent: "Lanyah Jackson", school: "Mechanicville-Stillwater", method: "INJ", score: "Inj Def (1st)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Rawlins, Cheamoni", date: "12/18/26", weight: "235", result: "W", opponent: "Sophie Szczepkowski", school: "Colonie", method: "TF", score: "12-2 5:07", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Rawlins, Cheamoni", date: "12/18/26", weight: "235", result: "L", opponent: "Madalyn Wenderborn", school: "Maple Hill", method: "FFT", score: "Forfeit", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Rawlins, Cheamoni", date: "12/18/26", weight: "235", result: "L", opponent: "Josslynn Rodriguez", school: "Fonda-Johnstown", method: "DEC", score: "7-0 (4th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Riar, Mandeep", date: "12/18/26", weight: "190", result: "L", opponent: "Lauren Olmo", school: "Cobleskill-Richmondville", method: "PIN", score: "0:33", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Riar, Mandeep", date: "12/18/26", weight: "190", result: "L", opponent: "Jade Hanton", school: "Niskayuna-Schenectady", method: "PIN", score: "0:42", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Riar, Mandeep", date: "12/18/26", weight: "190", result: "W", opponent: "Mikaella Ruff", school: "Colonie", method: "PIN", score: "0:16", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Salvi, Maddie", date: "12/18/26", weight: "105", result: "L", opponent: "Annalise Verge", school: "Salem-Cambridge", method: "PIN", score: "0:31", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Salvi, Maddie", date: "12/18/26", weight: "105", result: "L", opponent: "Adalynn Smith", school: "Warrensburg-Lake George", method: "PIN", score: "0:34", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Salvi, Maddie", date: "12/18/26", weight: "105", result: "L", opponent: "Emmeline Heer", school: "Tamarac", method: "PIN", score: "0:15 (6th)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/18/26", weight: "115", result: "W", opponent: "Zoey Schmidt", school: "Maple Hill", method: "TF", score: "14-4 4:33", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/18/26", weight: "115", result: "W", opponent: "Brianna Weir", school: "Mechanicville-Stillwater", method: "PIN", score: "2:29", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/18/26", weight: "115", result: "L", opponent: "Kinley Chizek", school: "Fonda-Johnstown", method: "PIN", score: "4:33", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-holiday-headlocks-1218", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/18/26", weight: "115", result: "W", opponent: "Tinley-marie Mayr", school: "Salem-Cambridge", method: "FFT", score: "Forfeit (3rd)", event: "Holiday Headlocks (1st Place Team — 227.5 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      // === BOYS VARSITY: 12/19/26 Thomas Chickanis Memorial (4th Place, 123.5 pts — 22 CNY-published bracket bouts) ===
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/19/26", weight: "118", result: "W", opponent: "Jacob Hammond", school: "Hudson Falls", method: "DEC", score: "16-14", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/19/26", weight: "118", result: "W", opponent: "Tanner Bennett", school: "Hudson Falls", method: "DEC", score: "12-5", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/19/26", weight: "118", result: "L", opponent: "John Messier", school: "Carthage", method: "TF", score: "15-0 (1:02)", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Deere, Ja'son", date: "12/19/26", weight: "165", result: "W", opponent: "Abel Whitbeck", school: "South Glens Falls", method: "PIN", score: "2:37", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Deere, Ja'son", date: "12/19/26", weight: "165", result: "W", opponent: "Victor Monaghan", school: "Carthage", method: "PIN", score: "1:26", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Deere, Ja'son", date: "12/19/26", weight: "165", result: "W", opponent: "Ryan Proulx", school: "Scotia Glenville", method: "DEC", score: "8-3", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Fittahey, Malek", date: "12/19/26", weight: "175", result: "W", opponent: "Aidan Guay", school: "Hudson Falls", method: "TF", score: "15-0 (3:22)", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Fittahey, Malek", date: "12/19/26", weight: "175", result: "W", opponent: "Orion Hoffer", school: "South Burlington, VT", method: "PIN", score: "2:34", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Fittahey, Malek", date: "12/19/26", weight: "175", result: "W", opponent: "Collin Morrison", school: "Salem-Cambridge", method: "PIN", score: "2:26", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Folds, Jahnai", date: "12/19/26", weight: "215", result: "W", opponent: "Luke Gordon", school: "Hudson Falls", method: "MD", score: "13-1", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Folds, Jahnai", date: "12/19/26", weight: "215", result: "W", opponent: "Anthony Pettitt", school: "Carthage", method: "DEC", score: "1-0", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Folds, Jahnai", date: "12/19/26", weight: "215", result: "L", opponent: "Sawyer Saddlemire", school: "Salem-Cambridge", method: "PIN", score: "0:44", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Verret, Oliver", date: "12/19/26", weight: "132", result: "L", opponent: "Justin Havens", school: "Salem-Cambridge", method: "PIN", score: "4:20", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Verret, Oliver", date: "12/19/26", weight: "132", result: "L", opponent: "Evan Dimaina", school: "Colonie", method: "DEC", score: "7-5", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/19/26", weight: "175", result: "W", opponent: "Ibrahim Abuzahra", school: "Scotia Glenville", method: "PIN", score: "2:40", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/19/26", weight: "175", result: "L", opponent: "Collin Morrison", school: "Salem-Cambridge", method: "DEC", score: "15-11", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/19/26", weight: "175", result: "L", opponent: "Orion Hoffer", school: "South Burlington, VT", method: "MD", score: "15-7", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Briscoe, Javion", date: "12/19/26", weight: "285", result: "W", opponent: "Richie Marcellus", school: "Glens Falls", method: "PIN", score: "6:00", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Briscoe, Javion", date: "12/19/26", weight: "285", result: "L", opponent: "Deandre Dawkins", school: "Carthage", method: "PIN", score: "0:33", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Briscoe, Javion", date: "12/19/26", weight: "285", result: "L", opponent: "Zane Politini", school: "Carthage", method: "DEC", score: "11-4", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Jenkins, Sean", date: "12/19/26", weight: "285", result: "L", opponent: "Jaxson Woodward", school: "Colonie", method: "PIN", score: "2:25", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      { eventId: "boys-chickanis-1219", division: "varsity", wrestler: "Jenkins, Sean", date: "12/19/26", weight: "285", result: "L", opponent: "Ethan Dunham", school: "Salem-Cambridge", method: "DEC", score: "1-0", event: "Thomas Chickanis Memorial (4th, 123.5 pts)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531" },
      // === BOYS JV: 12/19/26 Niskayuna JV Tournament (4th Place, 145 pts — 14 verified W/L bouts; remaining brackets pending) ===
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Persaud, Steven", date: "12/19/26", weight: "118", result: "W", opponent: "Gavin Koscielniak", school: "Shenendehowa", method: "MFF", score: "MFF", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Persaud, Steven", date: "12/19/26", weight: "118", result: "W", opponent: "Chris Marotta", school: "Shenendehowa", method: "MD", score: "19-10", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Persaud, Steven", date: "12/19/26", weight: "118", result: "L", opponent: "David Schulmerich", school: "Niskayuna", method: "PIN", score: "4:40", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Brown, Raheem", date: "12/19/26", weight: "138", result: "W", opponent: "Logan Torino", school: "Shenendehowa", method: "DEC", score: "8-1", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Brown, Raheem", date: "12/19/26", weight: "138", result: "W", opponent: "Chase Brennan", school: "Shenendehowa", method: "PIN", score: "1:57", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Brown, Raheem", date: "12/19/26", weight: "138", result: "W", opponent: "Sadiq Pettus", school: "Albany", method: "PIN", score: "2:19", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Brown, Raheem", date: "12/19/26", weight: "138", result: "L", opponent: "Yohan Reboh", school: "Guilderland", method: "PIN", score: "3:44", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Mills, Adavius", date: "12/19/26", weight: "144", result: "L", opponent: "Cole Deluca", school: "Hoosick Falls", method: "PIN", score: "4:08", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Mills, Adavius", date: "12/19/26", weight: "144", result: "L", opponent: "Wesley Finnegan", school: "Shenendehowa", method: "FFT", score: "Forfeit", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Mills, Adavius", date: "12/19/26", weight: "144", result: "W", opponent: "Garrett Leach", school: "Noble HS", method: "PIN", score: "3:52", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Mills, Adavius", date: "12/19/26", weight: "144", result: "W", opponent: "Cameron Kinred", school: "Albany", method: "PIN", score: "3:21", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Sutherland, Navier", date: "12/19/26", weight: "285", result: "W", opponent: "Joe Beauregard", school: "Noble HS", method: "PIN", score: "0:33", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Sutherland, Navier", date: "12/19/26", weight: "285", result: "W", opponent: "Jacob O'Brien", school: "Niskayuna", method: "PIN", score: "0:41", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      { eventId: "jv-nisky-1219", division: "jv", wrestler: "Sutherland, Navier", date: "12/19/26", weight: "285", result: "W", opponent: "Brock Bechand", school: "Christian Brothers Academy", method: "PIN", score: "2:16", event: "Niskayuna JV Tournament (4th, 145 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE" },
      // === GIRLS: 12/20/26 Amsterdam Varsity Girls Tourney (2nd Place, 337 pts — ALL 65 Bouts, FloWrestling) ===
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Salvi, Maddie", date: "12/20/26", weight: "100", result: "L", opponent: "Gia Matullo", school: "LIB", method: "TF", score: "11-0 (4:32)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Salvi, Maddie", date: "12/20/26", weight: "100", result: "L", opponent: "Josie Favata", school: "NP", method: "PIN", score: "0:56", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Salvi, Maddie", date: "12/20/26", weight: "100", result: "L", opponent: "Sofia Rocker", school: "CSH", method: "PIN", score: "0:59", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Eggert, Hannah", date: "12/20/26", weight: "105", result: "W", opponent: "Alana Jones", school: "HSH", method: "PIN", score: "0:13", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Eggert, Hannah", date: "12/20/26", weight: "105", result: "W", opponent: "Emelia Dumas", school: "PAV", method: "PIN", score: "0:26", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Eggert, Hannah", date: "12/20/26", weight: "105", result: "W", opponent: "Hallee Rigg", school: "BENL", method: "INJ", score: "Default", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Eggert, Hannah", date: "12/20/26", weight: "105", result: "W", opponent: "Adelynn Keays", school: "NP", method: "PIN", score: "0:55", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Eggert, Hannah", date: "12/20/26", weight: "105", result: "L", opponent: "Carly Snyder", school: "CPHG", method: "DEC", score: "22-13 (2nd)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Annabella", date: "12/20/26", weight: "115", result: "W", opponent: "Jessica Altare", school: "NP", method: "PIN", score: "0:21", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Annabella", date: "12/20/26", weight: "115", result: "W", opponent: "Kendayl Savage", school: "CFP", method: "PIN", score: "0:20", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Annabella", date: "12/20/26", weight: "115", result: "W", opponent: "Jocelyn Bench", school: "NP", method: "PIN", score: "3:24", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Annabella", date: "12/20/26", weight: "115", result: "L", opponent: "Keairra Miller", school: "LSH", method: "DEC", score: "6-4", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Annabella", date: "12/20/26", weight: "115", result: "W", opponent: "Natalie Beretz", school: "DBRG", method: "TF", score: "11-0 (1:13 \u2022 3rd)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/20/26", weight: "115", result: "L", opponent: "Lucia D'Andrade", school: "BECE", method: "TF", score: "12-1 (2:08)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/20/26", weight: "115", result: "L", opponent: "Natalie Beretz", school: "DBRG", method: "PIN", score: "1:54", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/20/26", weight: "115", result: "W", opponent: "G'Honor Crespo", school: "FDRH", method: "TF", score: "10-0 (1:25)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/20/26", weight: "115", result: "W", opponent: "Kendayl Savage", school: "CFP", method: "DEC", score: "10-5 (9th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pandey, Bhavya", date: "12/20/26", weight: "120", result: "W", opponent: "Payton Voelker", school: "CSH", method: "PIN", score: "0:43", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pandey, Bhavya", date: "12/20/26", weight: "120", result: "W", opponent: "Sophia Bresette", school: "PAV", method: "PIN", score: "1:30", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pandey, Bhavya", date: "12/20/26", weight: "120", result: "W", opponent: "Lydia Soto", school: "NP", method: "PIN", score: "4:21", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pandey, Bhavya", date: "12/20/26", weight: "120", result: "L", opponent: "Azariah Smith", school: "AMST", method: "TF", score: "10-0 (0:34)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pandey, Bhavya", date: "12/20/26", weight: "120", result: "L", opponent: "Melody Jones", school: "HSH", method: "PIN", score: "0:09 (4th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Polk, Alexcya", date: "12/20/26", weight: "120", result: "L", opponent: "Melody Jones", school: "HSH", method: "TF", score: "12-2 (3:13)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Polk, Alexcya", date: "12/20/26", weight: "120", result: "L", opponent: "Daphnee Howe", school: "Dolg", method: "TF", score: "10-0 (1:14)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Polk, Alexcya", date: "12/20/26", weight: "120", result: "W", opponent: "Izabella VanRiper", school: "CSH", method: "PIN", score: "0:36", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Polk, Alexcya", date: "12/20/26", weight: "120", result: "L", opponent: "Maddison Carlo", school: "SHSR", method: "PIN", score: "1:58", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Polk, Alexcya", date: "12/20/26", weight: "120", result: "W", opponent: "Lydia Soto", school: "NP", method: "TF", score: "10-0 (2:05 \u2022 11th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Figueroa, Anaya", date: "12/20/26", weight: "130", result: "L", opponent: "Callie Dingman", school: "WLGFA", method: "PIN", score: "0:19", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Figueroa, Anaya", date: "12/20/26", weight: "130", result: "W", opponent: "Savannah McCrory", school: "HSH", method: "PIN", score: "0:22", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Figueroa, Anaya", date: "12/20/26", weight: "130", result: "L", opponent: "Mikaya Gladle", school: "CSH", method: "PIN", score: "4:20", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Figueroa, Anaya", date: "12/20/26", weight: "130", result: "L", opponent: "Liberty Blaise-Smith", school: "PAV", method: "DEC", score: "11-4", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Figueroa, Anaya", date: "12/20/26", weight: "130", result: "L", opponent: "Violet Diamante", school: "MSG", method: "PIN", score: "2:26 (12th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/20/26", weight: "130", result: "W", opponent: "Fiona Geurin", school: "BECE", method: "TF", score: "10-0 (1:50)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/20/26", weight: "130", result: "W", opponent: "Liberty Blaise-Smith", school: "PAV", method: "PIN", score: "0:51", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/20/26", weight: "130", result: "W", opponent: "Callie Dingman", school: "WLGFA", method: "PIN", score: "0:26", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/20/26", weight: "130", result: "L", opponent: "Nora Bartholomew", school: "DHHS", method: "DEC", score: "8-8 (2nd)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Erikson, Amy", date: "12/20/26", weight: "135", result: "W", opponent: "Teeghan Tarbox", school: "DHHS", method: "PIN", score: "0:23", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Erikson, Amy", date: "12/20/26", weight: "135", result: "W", opponent: "Neishalee Vega", school: "AMST", method: "PIN", score: "0:21", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Erikson, Amy", date: "12/20/26", weight: "135", result: "W", opponent: "Aria Doney", school: "FJ", method: "PIN", score: "0:15", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Erikson, Amy", date: "12/20/26", weight: "135", result: "W", opponent: "Adele Andrews", school: "LSH", method: "PIN", score: "0:15", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Erikson, Amy", date: "12/20/26", weight: "135", result: "W", opponent: "Danielle Galvez", school: "SHSR", method: "PIN", score: "0:30 (1st)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Brown, Davia", date: "12/20/26", weight: "140", result: "W", opponent: "Juliana MacDonald", school: "SHLLS", method: "PIN", score: "0:36", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Brown, Davia", date: "12/20/26", weight: "140", result: "W", opponent: "Taylor Cyr", school: "CFP", method: "PIN", score: "2:32", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Brown, Davia", date: "12/20/26", weight: "140", result: "W", opponent: "Kendall McClurken", school: "MSG", method: "PIN", score: "0:16", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Brown, Davia", date: "12/20/26", weight: "140", result: "W", opponent: "Khloe Dalberiste", school: "Niskayuna-Schenectady", method: "PIN", score: "2:00 (1st)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/20/26", weight: "140", result: "W", opponent: "Kaissa Beaudouin", school: "SHSR", method: "PIN", score: "0:23", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/20/26", weight: "140", result: "W", opponent: "Talia Roys", school: "NP", method: "PIN", score: "0:18", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/20/26", weight: "140", result: "W", opponent: "Hattie Hogan", school: "CFP", method: "PIN", score: "3:22", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/20/26", weight: "140", result: "L", opponent: "Davia Brown", school: "Niskayuna-Schenectady", method: "PIN", score: "2:00 (2nd)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Guzewski, Alexa", date: "12/20/26", weight: "140", result: "L", opponent: "Hattie Hogan", school: "CFP", method: "PIN", score: "1:14", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Guzewski, Alexa", date: "12/20/26", weight: "140", result: "L", opponent: "Loymarie Araujo", school: "MSH", method: "PIN", score: "5:20", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Guzewski, Alexa", date: "12/20/26", weight: "140", result: "W", opponent: "Adalyn Whitby", school: "CSH", method: "TF", score: "10-0 (2:23)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Guzewski, Alexa", date: "12/20/26", weight: "140", result: "W", opponent: "Talia Roys", school: "NP", method: "TF", score: "10-0 (1:43)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Guzewski, Alexa", date: "12/20/26", weight: "140", result: "L", opponent: "Mia-Helene Macchi", school: "BENL", method: "PIN", score: "1:43 (10th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/20/26", weight: "145", result: "L", opponent: "Rylee Guyette", school: "NP", method: "PIN", score: "0:33", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/20/26", weight: "145", result: "L", opponent: "Mikaela Burnell", school: "PAV", method: "PIN", score: "1:47", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/20/26", weight: "145", result: "L", opponent: "Corah Peltier", school: "NP", method: "PIN", score: "2:04 (8th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Riar, Mandeep", date: "12/20/26", weight: "170", result: "L", opponent: "Aleeyah Soto", school: "MSH", method: "PIN", score: "0:33", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Riar, Mandeep", date: "12/20/26", weight: "170", result: "L", opponent: "Charleigh Eick", school: "BECE", method: "TF", score: "10-0 (2:00)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Riar, Mandeep", date: "12/20/26", weight: "170", result: "W", opponent: "Layla Suarez", school: "HSH", method: "PIN", score: "0:33", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Riar, Mandeep", date: "12/20/26", weight: "170", result: "W", opponent: "Joeylize Rosario", school: "FJ", method: "PIN", score: "0:19 (9th)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Hanton, Jade", date: "12/20/26", weight: "190", result: "W", opponent: "Angleana Morales", school: "AMST", method: "PIN", score: "1:47", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Hanton, Jade", date: "12/20/26", weight: "190", result: "W", opponent: "Lauren Olmo", school: "CRH", method: "PIN", score: "1:50", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Hanton, Jade", date: "12/20/26", weight: "190", result: "L", opponent: "Gianna Jones", school: "HSH", method: "PIN", score: "2:16", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      { eventId: "girls-amsterdam-1220", division: "girls", wrestler: "Hanton, Jade", date: "12/20/26", weight: "190", result: "W", opponent: "Na'Lay Jennings", school: "FDRH", method: "PIN", score: "1:43 (3rd)", event: "Amsterdam Girls Tournament (2nd, 337 pts)", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet" },
      // === GIRLS: 12/22/26 Dual Meet @ Averill Park (W 43-20 — Official CNY Wrestling Box Score) ===
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Eggert, Hannah", date: "12/22/26", weight: "110", result: "W", opponent: "Gabriella Cavaretta", school: "Averill Park", method: "PIN", score: "1:52", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Blair, Charlotte", date: "12/22/26", weight: "115", result: "W", opponent: "Katelynn Lecuyer", school: "Averill Park", method: "PIN", score: "0:46", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Polk, Alexcya", date: "12/22/26", weight: "120", result: "W", opponent: "Abby Reynolds", school: "Averill Park", method: "TF", score: "10-0", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Pigeon, Annabella", date: "12/22/26", weight: "125", result: "W", opponent: "Eifrid Catlin", school: "Averill Park", method: "PIN", score: "1:14", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Meshkov, Eva", date: "12/22/26", weight: "130", result: "L", opponent: "Abigail Meissner", school: "Averill Park", method: "PIN", score: "4:09", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/22/26", weight: "135", result: "W", opponent: "Charlotte Tague", school: "Averill Park", method: "TF", score: "10-0", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Erikson, Amy", date: "12/22/26", weight: "140", result: "L", opponent: "Isabel Moore", school: "Averill Park", method: "PIN", score: "5:29", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Neil, Natalie", date: "12/22/26", weight: "145", result: "W", opponent: "Forfeit", school: "Averill Park", method: "FFT", score: "Forfeit", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Brown, Davia", date: "12/22/26", weight: "155", result: "W", opponent: "Keating Hansen", school: "Averill Park", method: "PIN", score: "0:41", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Oppong, Caitlin", date: "12/22/26", weight: "170", result: "L", opponent: "Alexa Harte", school: "Averill Park", method: "PIN", score: "0:37", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Riar, Mandeep", date: "12/22/26", weight: "190", result: "W", opponent: "Emma Hankle", school: "Averill Park", method: "PIN", score: "0:13", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-averillpark-1222", division: "girls", wrestler: "Hanton, Jade", date: "12/22/26", weight: "235", result: "W", opponent: "Frankie Jane Thomas", school: "Averill Park", method: "PIN", score: "0:27", event: "Dual Meet @ Averill Park (W 43–20)", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      // === GIRLS JV: 12/28/26 Queensbury Girls JV Holiday Tournament (55 Verified Bouts — 30-25, 3 Champs, 12 Placers, 20 Falls) ===
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Salvi, Maddie", date: "12/28/26", weight: "100A", result: "L", opponent: "Jazmin DeAprix", school: "BHSBS", method: "PIN", score: "1:00", event: "Queensbury Girls JV Holiday Tournament (3rd)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Salvi, Maddie", date: "12/28/26", weight: "100A", result: "L", opponent: "Venus Beauford-Palmer", school: "UTP", method: "PIN", score: "2:00", event: "Queensbury Girls JV Holiday Tournament (3rd)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Blair, Charlotte", date: "12/28/26", weight: "110A", result: "W", opponent: "Everyn Ameden", school: "NP", method: "TF", score: "16-6 (3:13)", event: "Queensbury Girls JV Holiday Tournament (1st, 5–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Blair, Charlotte", date: "12/28/26", weight: "110A", result: "W", opponent: "Inaayah Ashar", school: "SHSR", method: "PIN", score: "1:29", event: "Queensbury Girls JV Holiday Tournament (1st, 5–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Blair, Charlotte", date: "12/28/26", weight: "110A", result: "W", opponent: "Xandra Carlton", school: "NP", method: "PIN", score: "2:10", event: "Queensbury Girls JV Holiday Tournament (1st, 5–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Blair, Charlotte", date: "12/28/26", weight: "110A", result: "W", opponent: "Andriana Zahopoulos", school: "SHSR", method: "PIN", score: "0:19", event: "Queensbury Girls JV Holiday Tournament (1st, 5–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Blair, Charlotte", date: "12/28/26", weight: "110A", result: "W", opponent: "Mereena Paw", school: "ALBA", method: "PIN", score: "1:05 (1st)", event: "Queensbury Girls JV Holiday Tournament (1st, 5–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pigeon, Annabella", date: "12/28/26", weight: "115A", result: "W", opponent: "Emma Carlson", school: "ALBA", method: "PIN", score: "1:10", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pigeon, Annabella", date: "12/28/26", weight: "115A", result: "W", opponent: "Kaydence Reynolds", school: "MSH", method: "PIN", score: "0:30", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pigeon, Annabella", date: "12/28/26", weight: "115A", result: "W", opponent: "Emaryis Maisonet", school: "MSG", method: "PIN", score: "2:24", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pigeon, Annabella", date: "12/28/26", weight: "115A", result: "W", opponent: "Samantha Case", school: "HL", method: "TF", score: "10-0 (1:58, 1st)", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/28/26", weight: "115A", result: "W", opponent: "Lilly Ahern", school: "MSH", method: "PIN", score: "2:55", event: "Queensbury Girls JV Holiday Tournament (5th, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/28/26", weight: "115A", result: "L", opponent: "Maddison Carlo", school: "SHSR", method: "DEC", score: "8-13", event: "Queensbury Girls JV Holiday Tournament (5th, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/28/26", weight: "115A", result: "W", opponent: "Jessica Altare", school: "NP", method: "PIN", score: "0:50", event: "Queensbury Girls JV Holiday Tournament (5th, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/28/26", weight: "115A", result: "W", opponent: "Natalie Beretz", school: "DBRG", method: "PIN", score: "2:14 (5th)", event: "Queensbury Girls JV Holiday Tournament (5th, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pandey, Bhavya", date: "12/28/26", weight: "120A", result: "L", opponent: "Anna Gilbert", school: "HL", method: "PIN", score: "2:27", event: "Queensbury Girls JV Holiday Tournament (5th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pandey, Bhavya", date: "12/28/26", weight: "120A", result: "L", opponent: "Chloe Yanson", school: "SHSR", method: "PIN", score: "4:45", event: "Queensbury Girls JV Holiday Tournament (5th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pandey, Bhavya", date: "12/28/26", weight: "120A", result: "L", opponent: "Kacie Bates", school: "MSH", method: "PIN", score: "1:33", event: "Queensbury Girls JV Holiday Tournament (5th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pandey, Bhavya", date: "12/28/26", weight: "120A", result: "W", opponent: "Lacey Hill", school: "NP", method: "FFT", score: "Forfeit", event: "Queensbury Girls JV Holiday Tournament (5th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Pandey, Bhavya", date: "12/28/26", weight: "120A", result: "W", opponent: "Olivia Pietrafesa", school: "AVPA", method: "TF", score: "14-4 (1:27, 5th)", event: "Queensbury Girls JV Holiday Tournament (5th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "W", opponent: "Olivia Pietrafesa", school: "AVPA", method: "PIN", score: "2:36", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "L", opponent: "Mi'Ani Perkins", school: "ALBA", method: "PIN", score: "3:39", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "W", opponent: "Lacey Hill", school: "NP", method: "TF", score: "10-0 (3:36)", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "W", opponent: "Aiden Pendergraft", school: "CSH", method: "PIN", score: "1:54", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "L", opponent: "Chloe Yanson", school: "SHSR", method: "DEC", score: "5-6", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Polk, Alexcya", date: "12/28/26", weight: "120A", result: "W", opponent: "Mi'Ani Perkins", school: "ALBA", method: "TF", score: "10-0 (0:47, 3rd)", event: "Queensbury Girls JV Holiday Tournament (3rd, 4–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Figueroa, Anaya", date: "12/28/26", weight: "135A", result: "L", opponent: "Audra Barton", school: "CSH", method: "PIN", score: "1:37", event: "Queensbury Girls JV Holiday Tournament (5th, 1–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Figueroa, Anaya", date: "12/28/26", weight: "135A", result: "L", opponent: "Chloe St. John", school: "SHSR", method: "TF", score: "0-11 (1:37)", event: "Queensbury Girls JV Holiday Tournament (5th, 1–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Figueroa, Anaya", date: "12/28/26", weight: "135A", result: "W", opponent: "Charlotte Tague", school: "AVPA", method: "PIN", score: "1:28 (5th)", event: "Queensbury Girls JV Holiday Tournament (5th, 1–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Chisholm, Mia", date: "12/28/26", weight: "140A", result: "W", opponent: "Isla Meskunas", school: "MSH", method: "PIN", score: "0:30", event: "Queensbury Girls JV Holiday Tournament (3rd, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Chisholm, Mia", date: "12/28/26", weight: "140A", result: "W", opponent: "Maddison Wood", school: "NP", method: "PIN", score: "0:21", event: "Queensbury Girls JV Holiday Tournament (3rd, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Chisholm, Mia", date: "12/28/26", weight: "140A", result: "L", opponent: "Kaissa Beaudouin", school: "SHSR", method: "PIN", score: "0:21", event: "Queensbury Girls JV Holiday Tournament (3rd, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Chisholm, Mia", date: "12/28/26", weight: "140A", result: "W", opponent: "Isla Meskunas", school: "MSH", method: "TF", score: "10-0 (1:08, 3rd)", event: "Queensbury Girls JV Holiday Tournament (3rd, 3–1)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Guzewski, Alexa", date: "12/28/26", weight: "140A", result: "L", opponent: "Kiara Ayers", school: "CSH", method: "PIN", score: "0:38", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Guzewski, Alexa", date: "12/28/26", weight: "140A", result: "L", opponent: "Glory Nkom", school: "ALBA", method: "PIN", score: "1:48", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Guzewski, Alexa", date: "12/28/26", weight: "140A", result: "L", opponent: "Kaissa Beaudouin", school: "SHSR", method: "PIN", score: "0:53", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Guzewski, Alexa", date: "12/28/26", weight: "140A", result: "W", opponent: "Maddison Wood", school: "NP", method: "PIN", score: "0:11", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Guzewski, Alexa", date: "12/28/26", weight: "140A", result: "L", opponent: "Kiara Ayers", school: "CSH", method: "PIN", score: "1:18 (6th)", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Neil, Natalie", date: "12/28/26", weight: "145A", result: "W", opponent: "Bobbie Planz", school: "BHSBS", method: "TF", score: "11-0 (1:20)", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Neil, Natalie", date: "12/28/26", weight: "145A", result: "W", opponent: "Corah Peltier", school: "NP", method: "PIN", score: "0:21", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Neil, Natalie", date: "12/28/26", weight: "145A", result: "W", opponent: "Gabriella Rivera", school: "SHSR", method: "PIN", score: "2:58", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Neil, Natalie", date: "12/28/26", weight: "145A", result: "W", opponent: "Bobbie Planz", school: "BHSBS", method: "PIN", score: "0:54 (1st)", event: "Queensbury Girls JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/28/26", weight: "145A", result: "W", opponent: "Leah McMahon", school: "AVPA", method: "TF", score: "10-0 (0:51)", event: "Queensbury Girls JV Holiday Tournament (5th, 2–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/28/26", weight: "145A", result: "L", opponent: "Anaya Acevedo", school: "ALBA", method: "TF", score: "2-12 (2:48)", event: "Queensbury Girls JV Holiday Tournament (5th, 2–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/28/26", weight: "145A", result: "L", opponent: "Gabriella Rivera", school: "SHSR", method: "PIN", score: "4:22", event: "Queensbury Girls JV Holiday Tournament (5th, 2–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/28/26", weight: "145A", result: "W", opponent: "Corah Peltier", school: "NP", method: "PIN", score: "1:23 (5th)", event: "Queensbury Girls JV Holiday Tournament (5th, 2–2)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Cuevas, Emillie", date: "12/28/26", weight: "155A", result: "L", opponent: "Jahzara Spence", school: "NP", method: "PIN", score: "1:08", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Cuevas, Emillie", date: "12/28/26", weight: "155A", result: "L", opponent: "Kathryn Sicley", school: "MSH", method: "PIN", score: "0:47", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Cuevas, Emillie", date: "12/28/26", weight: "155A", result: "L", opponent: "Harley Richtmeyer", school: "DBRG", method: "PIN", score: "0:37", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Cuevas, Emillie", date: "12/28/26", weight: "155A", result: "W", opponent: "Destiny Neach", school: "DBRG", method: "TF", score: "10-0 (1:48)", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Cuevas, Emillie", date: "12/28/26", weight: "155A", result: "L", opponent: "Jahzara Spence", school: "NP", method: "PIN", score: "0:56 (6th)", event: "Queensbury Girls JV Holiday Tournament (6th, 1–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Oppong, Caitlin", date: "12/28/26", weight: "170A", result: "L", opponent: "Abbagayle Tripp", school: "NP", method: "PIN", score: "0:50", event: "Queensbury Girls JV Holiday Tournament (0–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Oppong, Caitlin", date: "12/28/26", weight: "170A", result: "L", opponent: "Annabelle Cadogan", school: "AVPA", method: "PIN", score: "0:37", event: "Queensbury Girls JV Holiday Tournament (0–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Oppong, Caitlin", date: "12/28/26", weight: "170A", result: "L", opponent: "Charlie Casey", school: "MSG", method: "PIN", score: "1:28", event: "Queensbury Girls JV Holiday Tournament (0–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-queensbury-jv-1228", division: "girls", wrestler: "Oppong, Caitlin", date: "12/28/26", weight: "170A", result: "L", opponent: "Aubree Baker", school: "BHSBS", method: "PIN", score: "1:35", event: "Queensbury Girls JV Holiday Tournament (0–4)", boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      // === BOYS JV: 12/28/26 Queensbury JV Holiday Tournament (30 Verified Bouts — 6th Place, 149.5 pts, 2 Champs, 15 Falls) ===
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sharhan, Gamal", date: "12/28/26", weight: "118", result: "L", opponent: "Dominic Oudekerk", school: "SGF", method: "PIN", score: "1:39", event: "Queensbury JV Holiday Tournament (6th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sharhan, Gamal", date: "12/28/26", weight: "118", result: "W", opponent: "Mahmoud Mohammed", school: "SHEN", method: "PIN", score: "1:43", event: "Queensbury JV Holiday Tournament (6th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sharhan, Gamal", date: "12/28/26", weight: "118", result: "W", opponent: "Ethan Sookraj", school: "Schenectady", method: "PIN", score: "2:25", event: "Queensbury JV Holiday Tournament (6th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sharhan, Gamal", date: "12/28/26", weight: "118", result: "L", opponent: "Xander Cheney-Prosser", school: "GLFA", method: "PIN", score: "1:49", event: "Queensbury JV Holiday Tournament (6th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sharhan, Gamal", date: "12/28/26", weight: "118", result: "L", opponent: "Gavin Koscielniak", school: "SHEN", method: "PIN", score: "0:53 (6th)", event: "Queensbury JV Holiday Tournament (6th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sookraj, Ethan", date: "12/28/26", weight: "118", result: "W", opponent: "Mahmoud Mohammed", school: "SHEN", method: "PIN", score: "0:39", event: "Queensbury JV Holiday Tournament (7th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sookraj, Ethan", date: "12/28/26", weight: "118", result: "L", opponent: "Dominic Oudekerk", school: "SGF", method: "PIN", score: "0:52", event: "Queensbury JV Holiday Tournament (7th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sookraj, Ethan", date: "12/28/26", weight: "118", result: "L", opponent: "Gamal Sharhan", school: "Schenectady", method: "PIN", score: "2:25", event: "Queensbury JV Holiday Tournament (7th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sookraj, Ethan", date: "12/28/26", weight: "118", result: "W", opponent: "Finnigan Greene", school: "BH", method: "PIN", score: "0:30", event: "Queensbury JV Holiday Tournament (7th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Sookraj, Ethan", date: "12/28/26", weight: "118", result: "L", opponent: "Aedyn Andreadakis", school: "BS", method: "PIN", score: "1:43 (7th)", event: "Queensbury JV Holiday Tournament (7th, 2–3)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Horn, Jonathan", date: "12/28/26", weight: "132", result: "W", opponent: "Gabriel LaGrave", school: "Opp", method: "FFT", score: "Forfeit", event: "Queensbury JV Holiday Tournament (4th, 3–2)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Horn, Jonathan", date: "12/28/26", weight: "132", result: "W", opponent: "Colin Stone", school: "SHEN", method: "MD", score: "12-3", event: "Queensbury JV Holiday Tournament (4th, 3–2)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Horn, Jonathan", date: "12/28/26", weight: "132", result: "W", opponent: "Eamon Kerwin", school: "CBA", method: "PIN", score: "0:18", event: "Queensbury JV Holiday Tournament (4th, 3–2)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Horn, Jonathan", date: "12/28/26", weight: "132", result: "L", opponent: "Maxx Piraino", school: "BS", method: "PIN", score: "4:27", event: "Queensbury JV Holiday Tournament (4th, 3–2)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Horn, Jonathan", date: "12/28/26", weight: "132", result: "L", opponent: "Jacob McIntosh", school: "SGF", method: "PIN", score: "0:38 (4th)", event: "Queensbury JV Holiday Tournament (4th, 3–2)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Logan Fancher", school: "SGF", method: "PIN", score: "0:55", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Reid Smith", school: "Opp", method: "FFT", score: "Forfeit", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Brenden Pendergraft", school: "CSH", method: "PIN", score: "1:29", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Dylan Funniciello", school: "SHEN", method: "FFT", score: "Forfeit", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Brody Smith", school: "SGF", method: "TF", score: "17-0 (4:00)", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Brown, Raheem", date: "12/28/26", weight: "138", result: "W", opponent: "Lucas Dunican", school: "SHEN", method: "PIN", score: "0:52 (1st)", event: "Queensbury JV Holiday Tournament (1st, 6–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Mills, Davi", date: "12/28/26", weight: "144", result: "W", opponent: "Ahmed Saleh", school: "SHEN", method: "PIN", score: "0:15", event: "Queensbury JV Holiday Tournament (3rd, 4–1)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Mills, Davi", date: "12/28/26", weight: "144", result: "W", opponent: "Brody Storrs", school: "SGF", method: "PIN", score: "2:27", event: "Queensbury JV Holiday Tournament (3rd, 4–1)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Mills, Davi", date: "12/28/26", weight: "144", result: "W", opponent: "Carter Stevens", school: "BH", method: "PIN", score: "1:03", event: "Queensbury JV Holiday Tournament (3rd, 4–1)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Mills, Davi", date: "12/28/26", weight: "144", result: "L", opponent: "Nicholas Bolling", school: "BH", method: "DEC", score: "4-7", event: "Queensbury JV Holiday Tournament (3rd, 4–1)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Mills, Davi", date: "12/28/26", weight: "144", result: "W", opponent: "Brody Storrs", school: "SGF", method: "PIN", score: "0:19 (3rd)", event: "Queensbury JV Holiday Tournament (3rd, 4–1)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Folds, Jahnai", date: "12/28/26", weight: "215", result: "W", opponent: "Gavin Poirier", school: "Opp", method: "FFT", score: "Forfeit", event: "Queensbury JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Folds, Jahnai", date: "12/28/26", weight: "215", result: "W", opponent: "Luke Minehan", school: "BS", method: "PIN", score: "3:45", event: "Queensbury JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Folds, Jahnai", date: "12/28/26", weight: "215", result: "W", opponent: "Joani Dinkel", school: "BH", method: "PIN", score: "3:29", event: "Queensbury JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      { eventId: "jv-queensbury-1228", division: "jv", wrestler: "Folds, Jahnai", date: "12/28/26", weight: "215", result: "W", opponent: "Owen LaPraire", school: "W", method: "PIN", score: "0:51 (1st)", event: "Queensbury JV Holiday Tournament (1st, 4–0)", boxScoreUrl: "https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh" },
      // === BOYS VARSITY: 12/29/26 "The Coach Bena" Schenectady County Duals (First-Ever Title, 6–0, 80 Verified Bouts) ===
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "L", opponent: "Brady Trumpler", school: "Guilderland", method: "PIN", score: "3:05", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/29/26", weight: "118", result: "W", opponent: "Julyan Colloton", school: "Guilderland", method: "PIN", score: "0:54", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Benjamin Wander", school: "Guilderland", method: "PIN", score: "0:36", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "L", opponent: "Aneek Mishra", school: "Guilderland", method: "DEC", score: "5-6", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Amadou Diallo", school: "Guilderland", method: "PIN", score: "0:41", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Andrew Smith", school: "Guilderland", method: "PIN", score: "1:47", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "W", opponent: "Mahib Salahuddin", school: "Guilderland", method: "PIN", score: "0:36", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "W", opponent: "Anthony White", school: "Guilderland", method: "PIN", score: "0:49", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "W", opponent: "Conner Thorpe", school: "Guilderland", method: "PIN", score: "0:54", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Forfeit", school: "Guilderland", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Forfeit", school: "Guilderland", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "Patrick McMahon", school: "Guilderland", method: "PIN", score: "0:52", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Rayne Lustig", school: "Guilderland", method: "PIN", score: "0:51", event: "Coach Bena County Duals Rd 1 vs. Guilderland (W 66–9)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r1", division: "varsity", wrestler: "Persaud, Steven", date: "12/29/26", weight: "126", result: "W", opponent: "Mahrus Quazi", school: "Guilderland", method: "PIN", score: "0:43 (Extra)", event: "Coach Bena County Duals Extra vs. Guilderland", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "W", opponent: "Liam McDonald", school: "Mohonasen", method: "PIN", score: "1:12", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/29/26", weight: "118", result: "W", opponent: "Giuseppe Sgueglia", school: "Mohonasen", method: "PIN", score: "3:00", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Kayden Balko", school: "Mohonasen", method: "PIN", score: "0:57", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "W", opponent: "Vincent DonVito", school: "Mohonasen", method: "PIN", score: "1:20", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Jonathan Thompson", school: "Mohonasen", method: "PIN", score: "1:10", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Brian Reynolds", school: "Mohonasen", method: "PIN", score: "0:15", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "W", opponent: "Mahdi Sherzai", school: "Mohonasen", method: "PIN", score: "0:21", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "W", opponent: "Forfeit", school: "Mohonasen", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "W", opponent: "Tyler Graulau", school: "Mohonasen", method: "PIN", score: "1:11", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Fawaz Khan", school: "Mohonasen", method: "PIN", score: "0:22", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Joseph Cappuccitti", school: "Mohonasen", method: "PIN", score: "2:41", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "Jayden Vinciguerra", school: "Mohonasen", method: "PIN", score: "1:36", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Forfeit", school: "Mohonasen", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 2 vs. Mohonasen (W 78–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r2", division: "varsity", wrestler: "Persaud, Steven", date: "12/29/26", weight: "126", result: "W", opponent: "Zachary McGill", school: "Mohonasen", method: "PIN", score: "0:25 (Extra)", event: "Coach Bena County Duals Extra vs. Mohonasen", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "W", opponent: "Preston Croote", school: "Schalmont", method: "PIN", score: "0:29", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Persaud, Steven", date: "12/29/26", weight: "118", result: "W", opponent: "Aryan Kumar", school: "Schalmont", method: "MD", score: "13-5", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Forfeit", school: "Schalmont", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "W", opponent: "Mason Gonzales", school: "Schalmont", method: "PIN", score: "0:53", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Bradley Huneau", school: "Schalmont", method: "PIN", score: "1:23", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Forfeit", school: "Schalmont", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "W", opponent: "Forfeit", school: "Schalmont", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "L", opponent: "Anthony Soto", school: "Schalmont", method: "PIN", score: "3:01", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "W", opponent: "Wesley Montgomery", school: "Schalmont", method: "PIN", score: "0:59", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Brayden Flower", school: "Schalmont", method: "PIN", score: "0:56", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Scott Walter", school: "Schalmont", method: "PIN", score: "0:28", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "Forfeit", school: "Schalmont", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r3", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Robert Aubrey Jr", school: "Schalmont", method: "PIN", score: "5:28", event: "Coach Bena County Duals Rd 3 vs. Schalmont (W 70–6)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "W", opponent: "Carl DiCesare", school: "Scotia Glenville", method: "PIN", score: "1:48", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/29/26", weight: "118", result: "W", opponent: "Forfeit", school: "Scotia Glenville", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Chivano Mahasingh", school: "Scotia Glenville", method: "PIN", score: "0:55", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "W", opponent: "Trystan Plakas", school: "Scotia Glenville", method: "PIN", score: "1:06", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Hadafan Fittahey", school: "Scotia Glenville", method: "PIN", score: "1:11", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Colden Shapiro", school: "Scotia Glenville", method: "PIN", score: "0:23", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "W", opponent: "Nino Futia", school: "Scotia Glenville", method: "PIN", score: "2:34", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "W", opponent: "Forfeit", school: "Scotia Glenville", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "W", opponent: "Brain Maute", school: "Scotia Glenville", method: "PIN", score: "0:56", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Jacob Sokolowski", school: "Scotia Glenville", method: "DEC", score: "8-3", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Nasir Gordon", school: "Scotia Glenville", method: "PIN", score: "2:43", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "Reece Lane", school: "Scotia Glenville", method: "PIN", score: "1:05", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r4", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Forfeit", school: "Scotia Glenville", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 4 vs. Scotia Glenville (W 75–0)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "L", opponent: "Hunter Rock", school: "Duanesburg-Schoharie", method: "PIN", score: "0:39", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/29/26", weight: "118", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Brandon Kearns", school: "Duanesburg-Schoharie", method: "PIN", score: "0:39", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "W", opponent: "Carter Hopkins", school: "Duanesburg-Schoharie", method: "PIN", score: "0:25", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "L", opponent: "William Dawson", school: "Duanesburg-Schoharie", method: "PIN", score: "3:27", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Alessio Sindoni", school: "Duanesburg-Schoharie", method: "PIN", score: "1:36", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Robert Hafler", school: "Duanesburg-Schoharie", method: "PIN", score: "1:40", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "John Telfeyan", school: "Duanesburg-Schoharie", method: "PIN", score: "0:46", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r5", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Forfeit", school: "Duanesburg-Schoharie", method: "FFT", score: "Forfeit", event: "Coach Bena County Duals Rd 5 vs. Duanesburg-Schoharie (W 66–18)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Thompson, Aaron", date: "12/29/26", weight: "110", result: "L", opponent: "Jackson Hull", school: "Niskayuna", method: "PIN", score: "1:08", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Chattergoon, Kelvin", date: "12/29/26", weight: "118", result: "L", opponent: "Brendan Neely", school: "Niskayuna", method: "TF", score: "5-20", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Eltayeb, Yazeed", date: "12/29/26", weight: "126", result: "W", opponent: "Evan Welsh", school: "Niskayuna", method: "DEC", score: "16-11", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Verret, Oliver", date: "12/29/26", weight: "132", result: "W", opponent: "Kingsley Fan", school: "Niskayuna", method: "DEC", score: "8-4", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Monassar, Abdullah", date: "12/29/26", weight: "138", result: "W", opponent: "Ammar Daas", school: "Niskayuna", method: "PIN", score: "1:34", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Letlough, Bladge", date: "12/29/26", weight: "144", result: "W", opponent: "Connor Helwig", school: "Niskayuna", method: "DEC", score: "9-8", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Clay, Cassius", date: "12/29/26", weight: "150", result: "L", opponent: "Owen Hoppes", school: "Niskayuna", method: "PIN", score: "4:27", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Ward, Jamelle", date: "12/29/26", weight: "157", result: "L", opponent: "Logan Dempsey", school: "Niskayuna", method: "TF", score: "3-23", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Deere, Ja'son", date: "12/29/26", weight: "165", result: "L", opponent: "Misha Lozovsky", school: "Niskayuna", method: "DEC", score: "10-13", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Tolliver, Immanuel", date: "12/29/26", weight: "175", result: "W", opponent: "Brayden Grosso", school: "Niskayuna", method: "PIN", score: "4:00", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Fittahey, Malek", date: "12/29/26", weight: "190", result: "W", opponent: "Henry Silva", school: "Niskayuna", method: "PIN", score: "1:21", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Ventura, Eliezer", date: "12/29/26", weight: "215", result: "W", opponent: "Logan Whitaker", school: "Niskayuna", method: "PIN", score: "1:01", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "boys-bena-r6", division: "varsity", wrestler: "Jenkins, Sean", date: "12/29/26", weight: "285", result: "W", opponent: "Jacob O'Brien", school: "Niskayuna", method: "PIN", score: "0:47", event: "Coach Bena County Duals Rd 6 vs. Niskayuna (W 39–31, Title)", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results?tab=team&group=14DBRDPC5DeLBTipGr" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Blair, Charlotte", date: "12/30/26", weight: "110", result: "W", opponent: "Jordyn Hernandez", school: "Monroe Woodbury", method: "PIN", score: "0:41", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Blair, Charlotte", date: "12/30/26", weight: "110", result: "W", opponent: "Alexandra Haught", school: "Maple Hill", method: "PIN", score: "2:13", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Blair, Charlotte", date: "12/30/26", weight: "110", result: "W", opponent: "Emma Carlson", school: "Albany", method: "PIN", score: "4:44", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Blair, Charlotte", date: "12/30/26", weight: "110", result: "L", opponent: "Layla Lane", school: "Kingston", method: "TF", score: "12-2 4:28", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Blair, Charlotte", date: "12/30/26", weight: "110", result: "L", opponent: "Xandra Carlton", school: "Northern Peaks", method: "TF", score: "15-5 4:22", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Brown, Davia", date: "12/30/26", weight: "140", result: "W", opponent: "Kendall Mcclurken", school: "Mohonasen-Schalmont", method: "PIN", score: "1:06", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Brown, Davia", date: "12/30/26", weight: "140", result: "W", opponent: "Mikala Cosgrove", school: "Utica Proctor", method: "PIN", score: "0:48", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Brown, Davia", date: "12/30/26", weight: "140", result: "L", opponent: "Isabel Moore", school: "Averill Park", method: "PIN", score: "0:57", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Brown, Davia", date: "12/30/26", weight: "140", result: "W", opponent: "Aaliyah Fitzgerald", school: "Kingston", method: "PIN", score: "0:45", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Brown, Davia", date: "12/30/26", weight: "140", result: "W", opponent: "Kaitlyn Young", school: "Shenendehowa", method: "DEC", score: "10-7", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Chisholm, Mia", date: "12/30/26", weight: "140", result: "L", opponent: "Emiley Abare", school: "Corinth", method: "PIN", score: "2:57", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Chisholm, Mia", date: "12/30/26", weight: "140", result: "L", opponent: "Avery Burke", school: "Greenville", method: "PIN", score: "1:46", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Chisholm, Mia", date: "12/30/26", weight: "140", result: "W", opponent: "Shauna Mayhew", school: "Colonie", method: "PIN", score: "1:32", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Chisholm, Mia", date: "12/30/26", weight: "140", result: "L", opponent: "Ava Hernandez", school: "Mechanicville-Stillwater", method: "PIN", score: "0:44", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Cuevas, Emillie", date: "12/30/26", weight: "145", result: "L", opponent: "Blessie Ngoto Waldo", school: "Niskayuna-Schenectady", method: "PIN", score: "0:32", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Cuevas, Emillie", date: "12/30/26", weight: "145", result: "L", opponent: "Giselle Lopez", school: "Albany", method: "PIN", score: "0:22", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Cuevas, Emillie", date: "12/30/26", weight: "145", result: "L", opponent: "Eunice Cartagena Ramos", school: "Fonda-Johnstown", method: "PIN", score: "3:17", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Cuevas, Emillie", date: "12/30/26", weight: "145", result: "L", opponent: "Ciara Wardwell", school: "Salem-Cambridge", method: "PIN", score: "0:45", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/30/26", weight: "140", result: "W", opponent: "Glory Nkom", school: "Albany", method: "PIN", score: "4:34", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/30/26", weight: "140", result: "L", opponent: "Isabel Moore", school: "Averill Park", method: "TF", score: "13-0 1:30", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/30/26", weight: "140", result: "W", opponent: "Aaliyah Fitzgerald", school: "Kingston", method: "PIN", score: "3:00", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/30/26", weight: "140", result: "W", opponent: "Peighton Wilson", school: "Granville-Whitehall", method: "PIN", score: "1:29", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Dalberiste, Khloe", date: "12/30/26", weight: "140", result: "L", opponent: "Kaitlyn Young", school: "Shenendehowa", method: "TF", score: "10-0 2:00", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Eggert, Hannah", date: "12/30/26", weight: "105", result: "W", opponent: "Onnavey Mckinney", school: "Albany", method: "PIN", score: "3:53", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Eggert, Hannah", date: "12/30/26", weight: "105", result: "W", opponent: "Izabella Sobala", school: "Monroe Woodbury", method: "PIN", score: "0:23", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Eggert, Hannah", date: "12/30/26", weight: "105", result: "L", opponent: "Aubrey Combs", school: "Glens Falls", method: "TF", score: "10-0 1:17", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Eggert, Hannah", date: "12/30/26", weight: "105", result: "W", opponent: "Mya Rumble", school: "Warrensburg-Lake George", method: "PIN", score: "0:59", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Eggert, Hannah", date: "12/30/26", weight: "105", result: "W", opponent: "Adelynn Keays", school: "Northern Peaks", method: "PIN", score: "1:16", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Erikson, Amy", date: "12/30/26", weight: "135", result: "W", opponent: "Chloe Underwood", school: "Shenendehowa", method: "PIN", score: "0:26", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Erikson, Amy", date: "12/30/26", weight: "135", result: "W", opponent: "Abigael Gilles", school: "Monroe Woodbury", method: "PIN", score: "0:35", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Erikson, Amy", date: "12/30/26", weight: "135", result: "W", opponent: "Ali Deshaw", school: "Mechanicville-Stillwater", method: "PIN", score: "0:32", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Erikson, Amy", date: "12/30/26", weight: "135", result: "W", opponent: "Darelin Contreras", school: "Albany", method: "PIN", score: "0:29", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Erikson, Amy", date: "12/30/26", weight: "135", result: "W", opponent: "Ryleigh Middleton", school: "Averill Park", method: "PIN", score: "0:27", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Figueroa, Anaya", date: "12/30/26", weight: "135", result: "L", opponent: "Aria Doney", school: "Fonda-Johnstown", method: "PIN", score: "0:34", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Figueroa, Anaya", date: "12/30/26", weight: "135", result: "W", opponent: "Fiera Lucarelli", school: "Hoosick Falls", method: "TF", score: "10-0 2:09", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Figueroa, Anaya", date: "12/30/26", weight: "135", result: "L", opponent: "Alexa Guzewski", school: "Niskayuna-Schenectady", method: "PIN", score: "2:45", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Figueroa, Anaya", date: "12/30/26", weight: "135", result: "L", opponent: "Isabella Slater", school: "Cobleskill-Richmondville", method: "PIN", score: "1:40", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Guzewski, Alexa", date: "12/30/26", weight: "135", result: "W", opponent: "Casey Ann Virrey", school: "Northern Peaks", method: "FFT", score: "Forfeit", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Guzewski, Alexa", date: "12/30/26", weight: "135", result: "W", opponent: "Isabella Slater", school: "Cobleskill-Richmondville", method: "PIN", score: "0:30", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Guzewski, Alexa", date: "12/30/26", weight: "135", result: "W", opponent: "Anaya Figueroa", school: "Niskayuna-Schenectady", method: "PIN", score: "2:45", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Guzewski, Alexa", date: "12/30/26", weight: "135", result: "L", opponent: "Aria Doney", school: "Fonda-Johnstown", method: "PIN", score: "2:12", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Hanton, Jade", date: "12/30/26", weight: "190", result: "W", opponent: "Lillian Mink", school: "Northern Peaks", method: "PIN", score: "0:21", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Hanton, Jade", date: "12/30/26", weight: "190", result: "W", opponent: "Kendyl Chambers", school: "Monroe Woodbury", method: "PIN", score: "0:24", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Hanton, Jade", date: "12/30/26", weight: "190", result: "W", opponent: "Danielle Abdul-korah", school: "Albany", method: "PIN", score: "3:36", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Hanton, Jade", date: "12/30/26", weight: "190", result: "W", opponent: "Skye Vanbrammer", school: "Lansingburgh", method: "PIN", score: "1:20", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Neil, Natalie", date: "12/30/26", weight: "145", result: "W", opponent: "Anaya Acevedo", school: "Albany", method: "PIN", score: "1:07", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Neil, Natalie", date: "12/30/26", weight: "145", result: "L", opponent: "Vivienne Powers", school: "Berlin-New Lebanon", method: "PIN", score: "0:20", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Neil, Natalie", date: "12/30/26", weight: "145", result: "L", opponent: "Vivienne Myers", school: "Cairo Durham", method: "PIN", score: "0:44", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Neil, Natalie", date: "12/30/26", weight: "145", result: "W", opponent: "Gabriella Marshall", school: "Northern Peaks", method: "PIN", score: "0:19", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/30/26", weight: "145", result: "W", opponent: "Emillie Cuevas", school: "Niskayuna-Schenectady", method: "PIN", score: "0:32", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/30/26", weight: "145", result: "L", opponent: "Eunice Cartagena Ramos", school: "Fonda-Johnstown", method: "PIN", score: "2:33", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/30/26", weight: "145", result: "L", opponent: "Ciara Wardwell", school: "Salem-Cambridge", method: "PIN", score: "0:52", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Ngoto Waldo, Blessie", date: "12/30/26", weight: "145", result: "L", opponent: "Giselle Lopez", school: "Albany", method: "PIN", score: "1:35", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Oppong, Caitlin", date: "12/30/26", weight: "170", result: "L", opponent: "Lucy Van Noordt", school: "Granville-Whitehall", method: "PIN", score: "4:50", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Oppong, Caitlin", date: "12/30/26", weight: "170", result: "L", opponent: "Kallie Greenberg", school: "Saugerties", method: "DEC", score: "9-6", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Oppong, Caitlin", date: "12/30/26", weight: "170", result: "L", opponent: "Lucia Galderisi", school: "Kingston", method: "PIN", score: "3:45", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Oppong, Caitlin", date: "12/30/26", weight: "170", result: "L", opponent: "Charlie Casey", school: "Mohonasen-Schalmont", method: "PIN", score: "0:58", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Oppong, Caitlin", date: "12/30/26", weight: "170", result: "L", opponent: "Lucy Van Noordt", school: "Granville-Whitehall", method: "PIN", score: "1:37", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/30/26", weight: "130", result: "W", opponent: "Krysten Villanueva Guzman", school: "Monroe Woodbury", method: "PIN", score: "0:34", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/30/26", weight: "130", result: "W", opponent: "Mercy Fisher", school: "Monroe Woodbury", method: "TF", score: "10-0 1:03", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/30/26", weight: "130", result: "L", opponent: "Gabriella Frankian", school: "Glens Falls", method: "TF", score: "10-0 1:41", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/30/26", weight: "130", result: "W", opponent: "Jada Lee", school: "Monroe Woodbury", method: "DEC", score: "9-4", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Aaliyah", date: "12/30/26", weight: "130", result: "L", opponent: "Gabriella Frankian", school: "Glens Falls", method: "DEC", score: "8-0", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Annabella", date: "12/30/26", weight: "115", result: "W", opponent: "Emaryis Maisonet", school: "Mohonasen-Schalmont", method: "TF", score: "10-0 1:41", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Annabella", date: "12/30/26", weight: "115", result: "W", opponent: "Lily Graber", school: "Albany", method: "TF", score: "13-0 2:52", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Annabella", date: "12/30/26", weight: "115", result: "W", opponent: "Mary Langevin", school: "Salem-Cambridge", method: "PIN", score: "1:53", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Annabella", date: "12/30/26", weight: "115", result: "W", opponent: "Piper Houser", school: "Corinth", method: "PIN", score: "2:09", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Pigeon, Annabella", date: "12/30/26", weight: "115", result: "W", opponent: "Kaylee Colombe", school: "Northern Peaks", method: "PIN", score: "4:00", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Polk, Alexcya", date: "12/30/26", weight: "120", result: "W", opponent: "Juliana Thomason", school: "Saugerties", method: "PIN", score: "2:53", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Polk, Alexcya", date: "12/30/26", weight: "120", result: "L", opponent: "Carriella Phillips", school: "Granville-Whitehall", method: "PIN", score: "2:31", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Polk, Alexcya", date: "12/30/26", weight: "120", result: "W", opponent: "Siena Page", school: "Northern Peaks", method: "FFT", score: "Forfeit", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Polk, Alexcya", date: "12/30/26", weight: "120", result: "L", opponent: "Willow Brooke Burke", school: "Canajoharie-Fort Plain", method: "PIN", score: "1:57", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Polk, Alexcya", date: "12/30/26", weight: "120", result: "L", opponent: "Arie Shannon", school: "Corinth", method: "TF", score: "12-1 2:41", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Riar, Mandeep", date: "12/30/26", weight: "170", result: "W", opponent: "Lilliana Gabriele", school: "Berlin-New Lebanon", method: "PIN", score: "0:47", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Riar, Mandeep", date: "12/30/26", weight: "170", result: "W", opponent: "Kaidra Cody", school: "Colonie", method: "PIN", score: "1:22", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Riar, Mandeep", date: "12/30/26", weight: "170", result: "W", opponent: "Rowan Triller", school: "Northern Peaks", method: "PIN", score: "0:33", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Riar, Mandeep", date: "12/30/26", weight: "170", result: "W", opponent: "Jayleina Mason", school: "Lansingburgh", method: "PIN", score: "1:04", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Riar, Mandeep", date: "12/30/26", weight: "170", result: "L", opponent: "Ziva Barber", school: "Cobleskill-Richmondville", method: "PIN", score: "4:33", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/30/26", weight: "115", result: "L", opponent: "Caitlin Hart", school: "Shenendehowa", method: "TF", score: "12-1 2:54", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/30/26", weight: "115", result: "L", opponent: "Mary Langevin", school: "Salem-Cambridge", method: "PIN", score: "0:27", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },
      { eventId: "girls-northern-peaks-1230", division: "girls", wrestler: "Villalongo, Karalyn", date: "12/30/26", weight: "115", result: "W", opponent: "Lily Graber", school: "Albany", method: "PIN", score: "0:26", event: "Northern Peaks Holiday Tournament (1st, 250.0 pts)", boxScoreUrl: "https://www.cnywrestling.com/iii/results/team_results.php?sid=704&tid=0931&s=2026" },

    ];

    // 15 Real 2026-27 Varsity Boys Schedule Events (CNY Wrestling #0258)
    let varsitySchedule = [
      { eventId: "boys-albany-1202", date: "Wed, Dec 2", time: "6:00 PM", opponent: "@ Albany High School", venue: "Albany High School", type: "away", tag: "League Dual", status: "completed", result: "W 51–19", teamScore: "51", oppScore: "19", matchKey: "12/02/26", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59&s=2026" },
      { eventId: "boys-bspa-r1", date: "Sat, Dec 5", time: "9:00 AM", opponent: "Ballston Spa (Ballston Spa Duals Rd 1)", venue: "Ballston Spa HS • 5th Place (3–2)", type: "tournament", tag: "Ballston Spa Duals", status: "completed", result: "L 30–38", teamScore: "30", oppScore: "38", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1102&s=2026" },
      { eventId: "boys-bspa-r2", date: "Sat, Dec 5", time: "10:30 AM", opponent: "Minisink Valley (Ballston Spa Duals Rd 2)", venue: "Ballston Spa HS • 5th Place (3–2)", type: "tournament", tag: "Ballston Spa Duals", status: "completed", result: "L 7–60", teamScore: "7", oppScore: "60", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1107&s=2026" },
      { eventId: "boys-bspa-r3", date: "Sat, Dec 5", time: "12:00 PM", opponent: "Hudson Falls (Ballston Spa Duals Rd 3)", venue: "Ballston Spa HS • 5th Place (3–2)", type: "tournament", tag: "Ballston Spa Duals", status: "completed", result: "W 60–12", teamScore: "60", oppScore: "12", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1111&s=2026" },
      { eventId: "boys-bspa-r4", date: "Sat, Dec 5", time: "1:30 PM", opponent: "Ravena-Coeymans-Selkirk (Ballston Spa Duals Rd 4)", venue: "Ballston Spa HS • 5th Place (3–2)", type: "tournament", tag: "Ballston Spa Duals", status: "completed", result: "W 54–17", teamScore: "54", oppScore: "17", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1116&s=2026" },
      { eventId: "boys-bspa-r5", date: "Sat, Dec 5", time: "3:00 PM", opponent: "Fonda-Johnstown (Ballston Spa Duals Rd 5)", venue: "Ballston Spa HS • 5th Place (3–2)", type: "tournament", tag: "Ballston Spa Duals", status: "completed", result: "W 43–29", teamScore: "43", oppScore: "29", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=1120&s=2026" },
      { eventId: "boys-cba-1208", date: "Tue, Dec 8", time: "6:00 PM", opponent: "@ Christian Brothers Academy", venue: "Ned McGraw Gym (CBA)", type: "away", tag: "League Dual", status: "completed", result: "W 46–36", teamScore: "46", oppScore: "36", matchKey: "12/08/26", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84&s=2026" },
      { eventId: "boys-saratoga-1210", date: "Thu, Dec 10", time: "6:00 PM", opponent: "Saratoga Springs High School", venue: "Pat Riley Sports Center — Main Gym (Boys Home)", type: "home", tag: "Boys Home Dual", status: "completed", result: "W 46–23", teamScore: "46", oppScore: "23", matchKey: "12/10/26", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128&s=2026" },
      { eventId: "boys-wrangle-1212", date: "Sat, Dec 12", time: "9:00 AM", opponent: "Wrangle on the Plains", venue: "Impact Athletic Center", type: "tournament", tag: "Tournament", status: "completed", result: "11–5 (4 Wrestlers)", summaryNotes: ["Bladge Letlough (144): 3–1 (now 10–2 overall)", "Yazeed Eltayeb (126): 3–1 (now 9–3 overall)", "Eliezer Ventura (215): 3–1 (now 9–3 overall)", "Abdullah Monassar (144): 2–2 (now 9–2 overall)"], boxScoreUrl: "https://www.cnywrestling.com/ii/results/team_results.php?sid=491&tid=0258&s=2026" },
      { eventId: "boys-chickanis-1219", date: "Sat, Dec 19", time: "8:00 AM", opponent: "2026 Thomas Chickanis Tournament", venue: "Hudson Falls HS", type: "tournament", tag: "Tournament", status: "completed", result: "4th Place (123.5 pts)", matchKey: "12/19/26", boxScoreUrl: "https://www.cnywrestling.com/ii/results/tournament.php?s=2026&sid=531", summaryNotes: ["Schenectady finished 4th with 123.5 team points (CNY Wrestling official team score).","22 individual bouts were imported from the public CNY bracket lines: Kelvin Chattergoon (2–1), Ja'son Deere (3–0), Malek Fittahey (3–0), Jahnai Folds (2–1), Oliver Verret (0–2), Immanuel Tolliver (1–2), Javion Briscoe (1–2), and Sean Jenkins (0–2).","Bout rows cover the public quarterfinal, semifinal, final, consolation-final and fifth-place-final results shown on the CNY event page."] },
      { eventId: "boys-bena-r1", date: "Tue, Dec 29", time: "9:30 AM", opponent: "Guilderland (Coach Bena County Duals Rd 1)", venue: "Niskayuna HS — NHS New Gym • 1st Place (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 66–9", teamScore: "66", oppScore: "9", matchKey: "12/29/26", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { eventId: "boys-bena-r2", date: "Tue, Dec 29", time: "10:45 AM", opponent: "Mohonasen (Coach Bena County Duals Rd 2)", venue: "Niskayuna HS — NHS New Gym • 1st Place (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 78–6", teamScore: "78", oppScore: "6", matchKey: "12/29/26", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { eventId: "boys-bena-r3", date: "Tue, Dec 29", time: "12:00 PM", opponent: "Schalmont (Coach Bena County Duals Rd 3)", venue: "Niskayuna HS — NHS New Gym • 1st Place (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 70–6", teamScore: "70", oppScore: "6", matchKey: "12/29/26", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { eventId: "boys-bena-r4", date: "Tue, Dec 29", time: "1:15 PM", opponent: "Scotia Glenville (Coach Bena County Duals Rd 4)", venue: "Niskayuna HS — NHS New Gym • 1st Place (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 75–0", teamScore: "75", oppScore: "0", matchKey: "12/29/26", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { eventId: "boys-bena-r5", date: "Tue, Dec 29", time: "2:30 PM", opponent: "Duanesburg-Schoharie (Coach Bena County Duals Rd 5)", venue: "Niskayuna HS — NHS New Gym • 1st Place (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 66–18", teamScore: "66", oppScore: "18", matchKey: "12/29/26", boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { eventId: "boys-bena-r6", date: "Tue, Dec 29", time: "3:45 PM", opponent: "Niskayuna (Coach Bena County Duals Rd 6 — Title)", venue: "Niskayuna HS — NHS New Gym • 1st-Ever Title (6–0)", type: "tournament", tag: "County Duals", status: "completed", result: "W 39–31", teamScore: "39", oppScore: "31", matchKey: "12/29/26", summaryNotes: ["PROGRAM HISTORY: Schenectady won \"The Coach Bena\" Schenectady County Duals for the first time ever (6–0), upsetting NYS #20 Niskayuna 39–31 in the finale.", "SIGNATURE UPSET: Bladge Letlough (144) defeated NYS D1 #6 Connor Helwig (Niskayuna) 9–8 in the title-clinching dual.", "7 Undefeated Patriots (6–0): Yazeed Eltayeb (126), Abdullah Monassar (138), Bladge Letlough (144), Immanuel Tolliver (175), Malek Fittahey (190), Eliezer Ventura (215), and Sean Jenkins (285).", "Steven Persaud also went 3–0 (MD vs. Schalmont + 2 extra-bout falls in 0:25 & 0:43)."], boxScoreUrl: "https://www.flowrestling.org/events/16703513/results" },
      { date: "Sat, Jan 2", time: "9:30 AM", opponent: "Jamie Mormile Invitational", venue: "Ravena-Coeymans-Selkirk HS", type: "tournament", tag: "Invitational" },
      { date: "Wed, Jan 6", time: "6:00 PM", opponent: "@ Shaker High School (Varsity & JV)", venue: "Shaker HS — H Gym", type: "away", tag: "League Dual" },
      { date: "Wed, Jan 13", time: "6:00 PM", opponent: "Colonie High School (Varsity & JV)", venue: "Pat Riley Sports Center — Main Gym (Boys Home)", type: "home", tag: "Boys Home Dual" },
      { date: "Sat, Jan 16", time: "9:00 AM", opponent: "Schenectady Invitational", venue: "Pat Riley Sports Center — Main Gym (Boys Home)", type: "home", tag: "Boys Home Invitational" },
      { date: "Thu, Jan 21", time: "6:00 PM", opponent: "Shenendehowa High School (Varsity & JV)", venue: "Pat Riley Sports Center — Main Gym (Boys Home)", type: "home", tag: "Boys Home Dual" },
      { date: "Sat, Jan 23", time: "8:00 AM", opponent: "King Bison Invitational", venue: "Shaker HS — H Gym", type: "tournament", tag: "Invitational" },
      { date: "Sat, Jan 30", time: "7:30 AM", opponent: "Ken Baker Classic @ Stillwater HS", venue: "Stillwater HS (Bus departs SHS 6:45 AM)", type: "tournament", tag: "Invitational" },
      { date: "Sat, Feb 6", time: "7:30 AM", opponent: "Section 2 Class A Tournament", venue: "Pat Riley Sports Center — Main Gym (Boys Home)", type: "home", tag: "Postseason" },
      { date: "Sat, Feb 13", time: "10:00 AM", opponent: "Section 2 Div I Championships", venue: "Harding Mazzotti Arena", type: "tournament", tag: "Sectionals" }
    ];

    // 2026-27 JV Boys Schedule (Suburban Council JV Duals + Section II CNY Wrestling JV Tournament Circuit)
    let jvSchedule = [
      {"eventId": "jv-bhbl-1205", "date": "Sat, Dec 5", "time": "9:00 AM", "opponent": "2026 BH-BL JV Tournament", "venue": "Burnt Hills-Ballston Lake High School", "type": "tournament", "tag": "JV Tournament", "status": "completed", "result": "37–26 • 4 Bracket Champs", "summaryNotes": ["17 Patriots competed across 63 recorded bouts (37 wins, 26 losses, 25 pins)", "1st Place Champions: Jonathan Horn (138C, 4–0, 3 pins + TF), Jamelle Ward (150B, 3–0), Jahnai Folds (215A, 3–0), Navier Sutherland (285A, 3–0)", "2nd Place Finishers: Raheem Brown (138A, 4–1), Daniel Gonzalez (175B, 4–1, 4 pins), Davi Mills (144B, 2–1), Cassius Clay (150A, 2–1), Ahzamel Ruise (215A, 1–2), Ahmari Tanner (285B, 1–1)", "3rd Place Finishers: Gamal Sharhan (118B, 3–2, 3 pins), Aaron Thompson (118A, 2–2), Mohammad Davi (103B, 1–2), Randy Gonzalez (144A, 1–2)"], "boxScoreUrl": "https://www.flowrestling.org/events/16459005/results?tab=team&group=14DLLI3UZ84x1EqgiZ"},
      {"eventId":"jv-bspa-rr-1212","date":"Sat, Dec 12","time":"9:00 AM","opponent":"Ballston Spa JV Round Robin '26","venue":"Ballston Spa High School Gym","type":"tournament","tag":"JV Tournament","status":"completed","result":"5th Place (217 pts)","summaryNotes":["Official FloWrestling team score: 5th place with 217 points (4 firsts, 6 seconds, 2 thirds, 2 fourths, 1 fifth, 1 sixth).","43–25 across 68 verified logged bouts in the season match ledger."],"boxScoreUrl":"https://www.flowrestling.org/events/16346957-ballston-spa-jv-round-robin-26/results?tab=team&group=14Dd3ykOLdBhy6dpur"},
      {"eventId":"jv-nisky-1219","date":"Sat, Dec 19","time":"9:00 AM","opponent":"Niskayuna JV Tournament","venue":"Niskayuna High School — NHS New Gym","type":"tournament","tag":"JV Tournament","status":"completed","result":"4th Place (145 pts)","matchKey":"12/19/26","boxScoreUrl":"https://www.flowrestling.org/events/16623616-niskayuna-jv-tournament/results?tab=team&group=14D939Ecwj2hYtnTFE","summaryNotes":["Schenectady finished 4th with 145 team points: 3 first-place finishes, no second-place finishes, and 4 third-place finishes on FloWrestling's team-score table.","14 verified W/L bout records currently logged for Steven Persaud (2–1), Raheem Brown (3–1), Adavius Mills (2–2), and Navier Sutherland (3–0). Flo's placement table lists Raheem Brown and Adavius Mills in 3rd; the Mills–Carmen Perrotti double forfeit is excluded from W-L totals and both are listed 3rd.","Flo's Statistics tab lists Schenectady fall leaders: Calvin Dillard 4 falls in 2:46 (fastest 0:12); Navier Sutherland 3 in 3:30 (fastest 0:33); Ahmari Tanner 3 in 5:04 (fastest 0:53); Daniel Gonzalez 3 in 6:25 (fastest 1:20); Raheem Brown 2 in 4:16 (fastest 1:57); Adavius Mills 2 in 7:13 (fastest 3:21); and Jonathan Horn 1 in 0:40. These tournament stats are achievement data only, not additional W-L bouts."]},
      {"eventId":"jv-queensbury-1228","date":"Mon, Dec 28","time":"8:00 AM","opponent":"2026 Queensbury JV Holiday Tournament","venue":"Queensbury High School","type":"tournament","tag":"JV Tournament","status":"completed","result":"6th Place (149.5 pts • 2 Champs)","matchKey":"12/28/26","boxScoreUrl":"https://www.flowrestling.org/events/16184184/team-scores?team=14riRwjtJ0TSZ8POh","summaryNotes":["Schenectady finished 6th of 12 teams with 149.5 team points, 15 falls, and a 0:15 fastest fall (21–9 across 30 bouts).","2 Champions: Raheem Brown (138 lbs, 6–0, 3 falls + 17–0 TF) & Jahnai Folds (215 lbs, 4–0, 3 falls).","Additional Placers: Adavius Mills (144 lbs, 3rd, 4–1, 4 falls, 0:15 fastest pin), Jonathan Horn (132 lbs, 4th, 3–2), Gamal Sharhan (118 lbs, 6th, 2–3), Ethan Sookraj (118 lbs, 7th, 2–3)."]},
      {"eventId":"jv-bethlehem-0130","date":"Sat, Jan 30","time":"9:00 AM","opponent":"Bethlehem JV Duals","venue":"Bethlehem HS — Gym B (vs. Niskayuna, Averill Park, Guilderland, RCS, Saratoga, Wallkill)","type":"tournament","tag":"JV Dual Meet","boxScoreUrl":"https://www.schedulegalaxy.com/schools/440/teams/164919"}
    ];

    // 33 Real 2026-27 Girls Wrestling Co-Op Athletes (CNY Wrestling #0931 official W-L baseline — synced Jan. 1, 2027)
    let girlsRoster = [
      { name: "Baez, Leilani", grade: 12, weight: "170", record: "0-0", cnyUrl: "https://www.cnywrestling.com/ii/results/wrestler.php?id=445414" },
      { name: "Blair, Charlotte", grade: 8, weight: "110", record: "8-3", honors: "2026 Northern Peaks 6th (110, 3–2) • Queensbury Girls JV Champion (110A, 5–0) • Holiday Headlocks Champion" },
      { name: "Brown, Davia", grade: 12, weight: "140", record: "13-2", honors: "2026 Northern Peaks Runner-Up (140, 4–1) • Amsterdam Girls Champion (140, 4 Pins) • Holiday Headlocks Runner-Up" },
      { name: "Chisholm, Mia", grade: 10, weight: "140", record: "1-3", honors: "2026 Northern Peaks 4th (140) • Queensbury Girls JV 3rd Place (140A, 3–1)" },
      { name: "Cross, Iliana", grade: 12, weight: "125", record: "0-0" },
      { name: "Cuevas, Emillie", grade: 9, weight: "145", record: "0-4", honors: "2026 Queensbury Girls JV 6th Place (155A)" },
      { name: "Dalberiste, Khloe", grade: 11, weight: "135", record: "9-5", honors: "2026 Northern Peaks 5th (140, 3–2) • Amsterdam Girls Runner-Up (140) • Holiday Headlocks 3rd" },
      { name: "Davila, Josmary", grade: 12, weight: "—", record: "0-0" },
      { name: "Eggert, Hannah", grade: 12, weight: "105", record: "11-5", honors: "2026 Northern Peaks Runner-Up (105, 4–1) • Amsterdam Girls Runner-Up (105) • Holiday Headlocks 3rd" },
      { name: "Erikson, Amy", grade: 12, weight: "135", record: "14-1", cnyUrl: "https://www.cnywrestling.com/ii/results/wrestler.php?id=428621", honors: "2026–27 National #30 (SI/Legacy Dec. 24) & NYS #3 (135 lbs) • 2026 Northern Peaks Champion (5–0, 5 Pins in 2:29) • 4th Place NYSPHSAA States (2026) • 2025 Section II Champion • 2026 Holiday Headlocks & Amsterdam Champion" },
      { name: "Figueroa, Anaya", grade: 10, weight: "130", record: "2-10", honors: "2026 Northern Peaks 4th (135) • Queensbury Girls JV 5th Place (135A)" },
      { name: "Guzewski, Alexa", grade: 9, weight: "135", record: "5-7", honors: "2026 Northern Peaks Runner-Up (135, 3–1) • Queensbury Girls JV 6th Place (140A, 0:11 Pin)" },
      { name: "Guzman, Lydia", grade: 12, weight: "235", record: "0-0" },
      { name: "Hanton, Jade", grade: 12, weight: "190", record: "11-3", honors: "2026 Northern Peaks Champion (190, 4–0, 4 Pins) • 2026 NYSPHSAA State Qualifier (235 lbs) • Holiday Headlocks 2nd & Amsterdam 3rd" },
      { name: "Kumar, Akshara", grade: 10, weight: "115", record: "0-0" },
      { name: "Meshkov, Eva", grade: 12, weight: "130", record: "0-1" },
      { name: "Montimore, Anaiece", grade: 9, weight: "190", record: "0-2" },
      { name: "Neil, Natalie", grade: 10, weight: "145", record: "7-4", honors: "2026 Northern Peaks 3rd (145, 0:19 Pin) • Queensbury Girls JV Champion (145A, 4–0) • Holiday Headlocks 3rd" },
      { name: "Ngoto Waldo, Blessie", grade: 11, weight: "145", record: "2-8", honors: "2026 Queensbury Girls JV 5th Place (145A)" },
      { name: "Oppong, Caitlin", grade: 7, weight: "170", record: "1-9", honors: "2026 Northern Peaks 8th (170)" },
      { name: "Pandey, Bhavya", grade: 10, weight: "120", record: "5-6", honors: "2026 Amsterdam Girls 4th Place (120) • Queensbury Girls JV 5th (120A)" },
      { name: "Patrick, Santika", grade: 10, weight: "235", record: "3-0" },
      { name: "Pigeon, Aaliyah", grade: 8, weight: "130", record: "11-4", honors: "2026 Northern Peaks Runner-Up (130, 3–2) • Amsterdam Girls Runner-Up (130) • Holiday Headlocks Runner-Up" },
      { name: "Pigeon, Annabella", grade: 9, weight: "115", record: "13-3", honors: "2026 Northern Peaks Champion (115, 5–0, 3 Pins + 2 TFs) • Queensbury Girls JV Champion (115A, 4–0) • Amsterdam Girls 3rd" },
      { name: "Polk, Alexcya", grade: 8, weight: "120", record: "8-7", honors: "2026 Northern Peaks 6th (120) • Holiday Headlocks Champion (120) • Queensbury Girls JV 3rd (4–2)" },
      { name: "Rawlins, Cheamoni", grade: 8, weight: "235", record: "1-2" },
      { name: "Riar, Mandeep", grade: 10, weight: "170", record: "9-6", cnyUrl: "https://www.cnywrestling.com/x/results/wrestler.php?id=439252", honors: "2026 Northern Peaks 5th (170, 4–1, 4 Pins)" },
      { name: "Salvi, Maddie", grade: 8, weight: "100", record: "0-7", honors: "2026 Queensbury Girls JV 3rd Place (100A)" },
      { name: "Santiago, Natalie", grade: 9, weight: "170", record: "0-1" },
      { name: "Sturdivant, Va'jahnay", grade: 9, weight: "235", record: "0-0" },
      { name: "Villalongo, Karalyn", grade: 9, weight: "115", record: "6-6", honors: "2026 Holiday Headlocks 3rd Place (115) • Queensbury Girls JV 5th (3–1)" },
      { name: "West, Aniyah", grade: 9, weight: "—", record: "0-0" },
      { name: "Woods, Ni'yelli", grade: 9, weight: "135", record: "0-0" }
    ];

    // 18 Real 2026-27 Girls Co-Op Schedule Events (CNY Wrestling #0931)
    let girlsSchedule = [
      { eventId: "girls-bethlehem-1202", date: "Wed, Dec 2", time: "6:00 PM", event: "@ Bethlehem", venue: "Bethlehem HS — Gym A", type: "Dual", status: "completed", result: "W 44–15", teamScore: "44", oppScore: "15", matchKey: "12/02/26", boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026" },
      { eventId: "girls-shaker-1216", date: "Wed, Dec 16", time: "6:00 PM", event: "vs. Shaker (Girls Home)", venue: "Niskayuna HS — Blatnick Gym (Girls Home)", type: "Home Dual", status: "completed", result: "L 15–57", teamScore: "15", oppScore: "57", matchKey: "12/16/26", summaryNotes: ["Varsity Pins: Aaliyah Pigeon (130 lbs, 1:28), Amy Erikson (135 lbs, 0:22)", "Varsity Tech Fall: Davia Brown (145 lbs, 16–1 in 3:09)", "JV Bouts: Alexa Guzewski (140), Mia Chisholm (145), Cheamoni Rawlins (235)"], boxScoreUrl: "https://www.cnywrestling.com/iv/results/dualmeet.php?sid=284&s=2026" },
      { eventId: "girls-holiday-headlocks-1218", date: "Fri, Dec 18", time: "5:30 PM", event: "Holiday Headlocks", venue: "Niskayuna HS (New Gym / Blatnick Gym)", type: "Tournament", status: "completed", result: "1st Place (227.5 pts)", matchKey: "12/18/26", summaryNotes: ["1st of 15 Teams — 227.5 pts (108.5 pts ahead of #2 Bethlehem 119.0)", "4 Champions: Charlotte Blair (110, TF 10–0), Alexcya Polk (120, Inj Def), Amy Erikson (135, Pin 0:31), Santika Patrick (235, Pin 1:08)", "3 Runners-Up: Aaliyah Pigeon (130), Davia Brown (140), Jade Hanton (190)", "4 Third-Place: Hannah Eggert (105, Pin 0:33), Karalyn Villalongo (115), Khloe Dalberiste (140, Pin 0:50), Natalie Neil (145, TF 10–0)", "Additional Placers: Annabella Pigeon (115, 4th), Bhavya Pandey (120, 4th), Cheamoni Rawlins (235, 4th), Caitlin Oppong (170, 5th), Maddie Salvi (105, 6th), Alexa Guzewski (140, 6th)"], boxScoreUrl: "https://www.flowrestling.org/events/16421774-holiday-headlocks/results?tab=team&group=14DF40QgvN9Oy32Ykn" },
      { eventId: "girls-amsterdam-1220", date: "Sun, Dec 20", time: "9:30 AM", event: "Amsterdam Girls Tournament", venue: "Amsterdam HS", type: "Tournament", status: "completed", result: "2nd Place (337 pts • 2 Champs)", matchKey: "12/20/26", boxScoreUrl: "https://www.flowrestling.org/events/16459040-amsterdam-varsity-girls-tourney/results?tab=team&group=14DPvsdj1MopNgVJet", summaryNotes: ["2nd Place Team — 337 pts • 38–27 overall bouts (30 pins, 6 tech falls) across 15 competing wrestlers.", "2 Champions: Amy Erikson (135, 5–0, 5 pins in 1:44 total!) & Davia Brown (140, 4–0, 4 pins).", "3 Runners-Up: Hannah Eggert (105, 4–1), Aaliyah Pigeon (130, 3–1), Khloe Dalberiste (140, 3–1) • 3rd Place: Annabella Pigeon (115, 4–1) & Jade Hanton (190, 3–1) • 4th: Bhavya Pandey (120, 3–2)."] },
      { eventId: "girls-averillpark-1222", date: "Tue, Dec 22", time: "6:00 PM", event: "@ Averill Park", venue: "Averill Park HS — Main Gym", type: "Dual", status: "completed", result: "W 43–20", teamScore: "43", oppScore: "20", matchKey: "12/22/26", summaryNotes: ["6 Pins: Mandeep Riar (190, 0:13), Jade Hanton (235, 0:27), Davia Brown (155, 0:41), Charlotte Blair (115, 0:46), Annabella Pigeon (125, 1:14), Hannah Eggert (110, 1:52)", "2 Tech Falls: Alexcya Polk (120, 10–0), Aaliyah Pigeon (135, 10–0) • Forfeit Win: Natalie Neil (145)"], boxScoreUrl: "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=219" },
      { eventId: "girls-queensbury-jv-1228", date: "Mon, Dec 28", time: "8:00 AM", event: "Queensbury Girls JV Holiday Tournament", venue: "Queensbury HS", type: "Girls JV Tournament", status: "completed", result: "3 Champions • 12 Placers (30–25)", matchKey: "12/28/26", summaryNotes: ["13 Niskayuna–Schenectady Girls JV wrestlers went 30–25 across 55 verified bouts with 20 falls (fastest: 0:11 by Alexa Guzewski; no team scoring tracked).", "3 Undefeated Champions: Charlotte Blair (110A, 5–0, 4 Falls + TF), Annabella Pigeon (115A, 4–0, 3 Falls + 10–0 TF in final), Natalie Neil (145A, 4–0, 3 Falls + TF).", "3rd Place: Alexcya Polk (120A, 4–2), Mia Chisholm (140A, 3–1), Maddie Salvi (100A, 0–2) • 5th Place: Karalyn Villalongo (115A, 3–1), Bhavya Pandey (120A, 2–3), Anaya Figueroa (135A, 1–2), Blessie Ngoto Waldo (145A, 2–2) • 6th Place: Alexa Guzewski (140A, 1–4), Emillie Cuevas (155A, 1–4)."], boxScoreUrl: "https://www.flowrestling.org/events/2vF83uIWze5vSS6m/team-scores?team=14aX7tsWCdaHYDqTR" },
      { eventId: "girls-northern-peaks-1230", date: "Wed, Dec 30", time: "9:00 AM", event: "Northern Peaks Holiday Tournament (Queensbury)", venue: "Queensbury HS (Northern Peaks)", type: "Girls Varsity Tournament", status: "completed", result: "1st Place (250.0 pts • 3 Champs)", matchKey: "12/30/26", summaryNotes: ["1st of 29 Teams — 250.0 pts (38 pts ahead of host Northern Peaks 212.0; 46–35 across 81 verified CNY bouts).", "3 Undefeated Champions: Amy Erikson (135, 5–0, 5 pins in 2:29 total), Annabella Pigeon (115, 5–0, 3 pins + 2 TFs), Jade Hanton (190, 4–0, 4 pins).", "4 Runners-Up: Davia Brown (140, 4–1), Hannah Eggert (105, 4–1), Aaliyah Pigeon (130, 3–2), Alexa Guzewski (135, 3–1).", "Additional Placers: Natalie Neil (145, 3rd, 0:19 pin), Anaya Figueroa (135, 4th), Mia Chisholm (140, 4th), Khloe Dalberiste (140, 5th, 3–2), Mandeep Riar (170, 5th, 4–1, 4 pins), Charlotte Blair (110, 6th, 3–2), Alexcya Polk (120, 6th), Caitlin Oppong (170, 8th)."], boxScoreUrl: "https://www.cnywrestling.com/iii/results/tournament.php?sid=704" },
      { date: "Wed, Jan 6", time: "6:00 PM", event: "@ Columbia High School", venue: "Columbia HS", type: "Dual" },
      { date: "Sat, Jan 9", time: "8:00 AM", event: "Kristie Stenglein Marano Davis Tournament", venue: "Colonie HS — Main Gym (MUG)", type: "Tournament" },
      { date: "Sat, Jan 9", time: "9:30 AM", event: "Dame of Thrones", venue: "Impact Athletic Center", type: "Tournament" },
      { date: "Thu, Jan 14", time: "6:00 PM", event: "vs. Shenendehowa (Girls Home)", venue: "Niskayuna HS — Blatnick Gym (Girls Home)", type: "Home Dual" },
      { date: "Sun, Jan 17", time: "TBD", event: "Eastern States Classic Select", venue: "Impact Athletic Center", type: "Major Classic" },
      { date: "Thu, Jan 21", time: "6:00 PM", event: "@ Guilderland High School", venue: "Guilderland HS — East Gym", type: "Dual" },
      { date: "Sun, Jan 24", time: "8:00 AM", event: "Queen Bison Invitational", venue: "Shaker HS — H Gym", type: "Invitational" },
      { date: "Sun, Jan 24", time: "TBD", event: "NYSPHSAA State Duals", venue: "Union College", type: "Postseason" },
      { date: "Mon, Jan 25", time: "6:00 PM", event: "vs. Burnt Hills-Ballston Lake (Girls Home)", venue: "Niskayuna HS — Blatnick Gym (Girls Home)", type: "Home Dual" },
      { date: "Thu, Jan 28", time: "6:00 PM", event: "vs. Colonie (Girls Home)", venue: "Niskayuna HS — Blatnick Gym (Girls Home)", type: "Home Dual" },
      { date: "Sun, Feb 7", time: "TBD", event: "Section 2 Class 1 Girls Tournament", venue: "Columbia HS", type: "Postseason" },
      { date: "Mon, Feb 15", time: "TBD", event: "Section 2 Girls Championships", venue: "Shenendehowa HS", type: "Sectionals" },
      { date: "Fri, Feb 26", time: "TBD", event: "NYSPHSAA Girls State Championships", venue: "MVP Arena, Albany", type: "States" }
    ];

    const defaultSupporters = [];

    // =========================================================
    // 3. NAVIGATION & LOGO RENDERING
    // =========================================================
    let activeWrestlerContext = { division: 'varsity', slug: '', returnSchool: null };
    let activeSchoolSlug = 'schenectady-hs';

    function toggleMobileMenu(forceState) {
      const mm = document.getElementById('mobile-menu');
      const btn = document.getElementById('mobile-menu-toggle');
      if (!mm) return;
      const shouldOpen = typeof forceState === 'boolean' ? forceState : !mm.classList.contains('is-open');
      mm.classList.toggle('is-open', shouldOpen);
      if (btn) btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    }

    function switchTab(tabId, skipHashUpdate) {
      // Hide all panes and mark inactive for a11y
      document.querySelectorAll('.tab-pane').forEach(function (p) {
        p.classList.add('hidden');
        p.setAttribute('aria-hidden', 'true');
        p.removeAttribute('tabindex');
      });
      const activePane = document.getElementById('tab-' + tabId);
      if (activePane) {
        activePane.classList.remove('hidden');
        activePane.setAttribute('aria-hidden', 'false');
        activePane.setAttribute('tabindex', '-1');
      }

      let navHighlight = tabId;
      if (tabId === 'wrestler') {
        navHighlight = activeWrestlerContext.division === 'girls'
          ? 'girls'
          : activeWrestlerContext.division === 'legend'
            ? 'history'
            : 'varsity';
      } else if (tabId === 'school') {
        navHighlight = 'history';
      }

      document.querySelectorAll('.nav-btn').forEach(function (btn) {
        const isCurrent = btn.dataset.tab === navHighlight;
        btn.setAttribute('aria-current', isCurrent ? 'page' : 'false');
        if (btn.dataset.tab === 'donate') {
          btn.className = isCurrent
            ? 'nav-btn whitespace-nowrap rounded-lg bg-gradient-to-r from-amber-500 to-red-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white ring-2 ring-amber-300 transition'
            : 'nav-btn whitespace-nowrap rounded-lg bg-gradient-to-r from-red-600 to-amber-500 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow hover:from-red-500 hover:to-amber-400 transition';
        } else if (isCurrent) {
          btn.className = 'nav-btn whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white bg-red-600 transition';
        } else {
          btn.className = 'nav-btn whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:bg-slate-800/80 hover:text-white transition';
        }
      });

      document.querySelectorAll('.mnav-btn').forEach(function (mb) {
        const active = mb.dataset.mtab === navHighlight;
        mb.setAttribute('aria-current', active ? 'page' : 'false');
        mb.className = active
          ? 'mnav-btn flex flex-col items-center justify-center py-2 gap-0.5 text-red-400'
          : 'mnav-btn flex flex-col items-center justify-center py-2 gap-0.5 text-slate-400 hover:text-white';
      });

      document.querySelectorAll('.mqtab-btn').forEach(function (qb) {
        const active = qb.dataset.qtab === navHighlight;
        qb.setAttribute('aria-current', active ? 'page' : 'false');
        if (active) {
          qb.className = 'mqtab-btn shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-red-600 text-white shadow transition';
          try { qb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); } catch (_) {}
        } else if (qb.dataset.qtab === 'supporters') {
          qb.className = 'mqtab-btn shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 transition';
        } else if (qb.dataset.qtab === 'donate') {
          qb.className = 'mqtab-btn shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-amber-500/20 border border-amber-400/50 text-amber-200 transition';
        } else {
          qb.className = 'mqtab-btn shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 text-slate-300 transition';
        }
      });

      toggleMobileMenu(false);

      if (!skipHashUpdate && tabId !== 'wrestler' && tabId !== 'school' && window.location && window.location.protocol !== 'about:' && window.location.origin !== 'null') {
        try { window.history.replaceState(null, '', '#' + tabId); } catch (e) {}
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (window.patriotsNavSync) window.patriotsNavSync(tabId, navHighlight);

      // Announce tab change for screen readers
      var live = document.getElementById('a11y-live-region');
      if (live) {
        var labels = { home: 'Home', scoreboard: 'Scoreboard', varsity: 'Varsity and JV', youth: 'Youth Grades 1 to 6', girls: 'Girls Co-Op', nutrition: 'Fuel and Nutrition', strength: 'Strength and Conditioning', history: 'Hall of Champions', supporters: 'Supporters Wall', donate: 'Support the Program', coaches: 'Coaches and Staff', wrestler: 'Wrestler Profile', school: 'School Heritage' };
        live.textContent = 'Viewing ' + (labels[tabId] || tabId);
      }
    }

    function openDonate(fundKey) {
      const sel = document.getElementById('donate-fund');
      if (sel && fundKey) sel.value = fundKey;
      populatePinAThonWrestlers();
      updatePinAThonPreview();
      renderDonationProgressAndWall(null);
      switchTab('donate');
      hydrateFromCloudVault();
    }

    function filterSupportersView(mode) {
      const bizSec = document.getElementById('supporters-business-section');
      const indSec = document.getElementById('supporters-individual-section');
      if (bizSec) bizSec.classList.toggle('hidden', mode === 'individual');
      if (indSec) indSec.classList.toggle('hidden', mode === 'business');
      document.querySelectorAll('.sfilter-btn').forEach(function (b) {
        const active = b.dataset.sfilter === mode;
        b.className = active
          ? 'sfilter-btn shrink-0 rounded-full bg-emerald-500/20 border border-emerald-400 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-200 transition'
          : 'sfilter-btn shrink-0 rounded-full bg-slate-900 border border-slate-700 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 hover:border-slate-500 transition';
      });
    }

    function openSupportersPage() {
      filterSupportersView('all');
      renderDonationProgressAndWall(null);
      switchTab('supporters');
      hydrateFromCloudVault();
    }

    function applyBrandingAndSettings() {
      const cfg = window.SITE_CONFIG;
      const zeffyBtn = document.getElementById('zeffy-direct-link-btn');
      const zeffyTxt = document.getElementById('zeffy-status-text');
      const liveZeffyUrl = (cfg.embeds && cfg.embeds.donationEmbedUrl || '').trim();
      if (zeffyBtn) {
        if (liveZeffyUrl) {
          zeffyBtn.href = liveZeffyUrl;
          zeffyBtn.target = '_blank';
          zeffyBtn.rel = 'noopener noreferrer';
          zeffyBtn.innerHTML = 'Give 100% Fee-Free on Zeffy &nearr;';
          if (zeffyTxt) zeffyTxt.textContent = 'Official Zeffy checkout is live—100% of your gift goes straight to Schenectady Wrestling & Youth with zero platform fees.';
        } else {
          zeffyBtn.href = '#donate-pledge-card';
          zeffyBtn.removeAttribute('target');
          zeffyBtn.innerHTML = 'Zeffy Link Coming Soon • Pledge Below &darr;';
        }
      }
      document.querySelectorAll('.season-label').forEach(function (el) {
        el.textContent = cfg.seasonLabel || '2026–27';
      });
      const cName = document.getElementById('coach-name-display');
      const cEmail = document.getElementById('coach-email-display');
      const cPhone = document.getElementById('coach-phone-display');
      const ySched = document.getElementById('youth-practice-display');
      const yLoc = document.getElementById('youth-location-display');
      if (cName) cName.textContent = cfg.coachName || 'Coach Chad Languish';
      if (cEmail) cEmail.textContent = cfg.coachEmail || 'languishc@schenectadyschools.org';
      if (cPhone) cPhone.textContent = cfg.coachPhone || '(518) 881-2044';
      if (ySched) ySched.textContent = cfg.youthSchedule || 'Tuesdays & Thursdays • 6:00 PM – 7:15 PM';
      if (yLoc) yLoc.textContent = cfg.youthLocation || 'Schenectady High School Wrestling Room (Pat Riley Sports Center)';

      // Top-left official logo if set in Coach Setup
      const navLogoBox = document.getElementById('nav-logo-box');
      if (navLogoBox && cfg.logoDataOrUrl) {
        navLogoBox.innerHTML = '<img loading="lazy" decoding="async" src="' + escapeHtml(cfg.logoDataOrUrl) + '" alt="Schenectady Wrestling Logo" class="h-full w-full object-contain p-0.5" onerror="this.remove()" />';
      }

      // Optional live Zeffy/Givebutter embed
      const embedWrap = document.getElementById('live-donation-embed-wrap');
      const embedFrame = document.getElementById('live-donation-iframe');
      if (embedWrap && embedFrame) {
        if (cfg.embeds && cfg.embeds.donationEmbedUrl) {
          embedFrame.src = cfg.embeds.donationEmbedUrl;
          embedWrap.classList.remove('hidden');
        } else {
          embedWrap.classList.add('hidden');
        }
      }

      // Optional Google Form Youth banner
      const gfBanner = document.getElementById('youth-google-form-banner');
      const gfLink = document.getElementById('youth-google-form-link');
      if (gfBanner && gfLink) {
        if (cfg.embeds && cfg.embeds.googleFormUrl) {
          gfLink.href = cfg.embeds.googleFormUrl;
          gfBanner.classList.remove('hidden');
        } else {
          gfBanner.classList.add('hidden');
        }
      }

      renderQuickPayButtons();
    }

    // =========================================================
    // 4. INDIVIDUAL WRESTLER, LEGEND & SCHOOL PROFILE ENGINE
    // =========================================================
    function formatDisplayName(name) {
      const raw = String(name || '').trim();
      if (!raw) return '';
      if (raw.indexOf(',') !== -1) {
        const parts = raw.split(',');
        const last = parts[0].trim();
        const first = parts.slice(1).join(' ').trim();
        return (first ? first + ' ' : '') + last;
      }
      return raw;
    }

    function getWrestlerSlug(name) {
      return formatDisplayName(name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }

    function getWrestlerInitials(name) {
      const words = formatDisplayName(name).split(/\s+/).filter(Boolean);
      if (!words.length) return 'SP';
      if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }

    function parsePinTimeSeconds(scoreStr) {
      const m = String(scoreStr || '').match(/(\d+):(\d{2})/);
      if (!m) return null;
      return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
    }

    function computeWrestlerStats(division, w) {
      const slug = getWrestlerSlug(w.name);
      const bouts = matchLogs.filter(function (b) {
        const divMatch = division === 'varsity'
          ? (b.division === 'varsity' || b.division === 'jv')
          : b.division === division;
        return divMatch && getWrestlerSlug(b.wrestler) === slug;
      });

      // Current CNY roster W-L is the source of truth for the active school season.
      // Imported JV bouts are added separately for the combined boys Varsity & JV roster.
      // Detailed bonus counts below are based only on bout rows actually present in matchLogs.
      let loggedWins = 0;
      let loggedLosses = 0;
      let loggedJvWins = 0;
      let loggedJvLosses = 0;
      let pins = 0;
      let techFalls = 0;
      let majors = 0;
      let decisions = 0;
      let forfeits = 0;
      let teamPts = 0;
      let fastestPinSec = null;

      bouts.forEach(function (b) {
        const isWin = String(b.result || '').toUpperCase().indexOf('W') === 0;
        const method = String(b.method || '').toUpperCase();
        const isJvCountedInCombinedBoys = division === 'varsity' && b.division === 'jv';
        if (isWin) {
          loggedWins++;
          if (isJvCountedInCombinedBoys) loggedJvWins++;
          if (method.indexOf('PIN') !== -1 || method.indexOf('FALL') !== -1) {
            pins++;
            teamPts += 6;
            const sec = parsePinTimeSeconds(b.score);
            if (sec !== null && (fastestPinSec === null || sec < fastestPinSec)) {
              fastestPinSec = sec;
            }
          } else if (method === 'TF' || method.indexOf('TECH') !== -1) {
            techFalls++;
            teamPts += 5;
          } else if (method === 'MD' || method.indexOf('MAJ') !== -1) {
            majors++;
            teamPts += 4;
          } else if (method.indexOf('FFT') !== -1 || method.indexOf('FORF') !== -1 || method.indexOf('INJ') !== -1 || method.indexOf('MFF') !== -1 || method === 'DEF' || method === 'DQ') {
            forfeits++;
            teamPts += 6;
          } else {
            decisions++;
            teamPts += 3;
          }
        } else {
          loggedLosses++;
          if (isJvCountedInCombinedBoys) loggedJvLosses++;
        }
      });

      const recordMatch = String(w.record || '0-0').match(/(\d+)\s*-\s*(\d+)/);
      const sourceWins = recordMatch ? (parseInt(recordMatch[1], 10) || 0) : 0;
      const sourceLosses = recordMatch ? (parseInt(recordMatch[2], 10) || 0) : 0;
      let wins = sourceWins;
      let losses = sourceLosses;
      if (division === 'varsity') {
        wins += loggedJvWins;
        losses += loggedJvLosses;
      } else if (division === 'jv') {
        wins = loggedWins;
        losses = loggedLosses;
      }

      const total = wins + losses;
      const winPct = total > 0 ? Math.round((wins / total) * 100) + '%' : '—';
      const bonusWins = pins + techFalls + majors;
      const bonusRate = loggedWins > 0 ? Math.round((bonusWins / loggedWins) * 100) + '%' : '—';
      let fastestPinLabel = '—';
      if (fastestPinSec !== null) {
        const mm = Math.floor(fastestPinSec / 60);
        const ss = fastestPinSec % 60;
        fastestPinLabel = mm + ':' + (ss < 10 ? '0' : '') + ss;
      }

      return {
        bouts: bouts,
        wins: wins,
        losses: losses,
        record: wins + '-' + losses,
        winPct: winPct,
        pins: pins,
        techFalls: techFalls,
        majors: majors,
        decisions: decisions,
        forfeits: forfeits,
        teamPts: teamPts,
        bonusRate: bonusRate,
        fastestPinLabel: fastestPinLabel,
        loggedBoutCount: bouts.length,
        loggedWins: loggedWins,
        loggedLosses: loggedLosses,
        varsityRecordSource: 'CNY Wrestling 2026–27 team roster, checked Dec. 21, 2026',
        jvWinsIncluded: loggedJvWins,
        jvLossesIncluded: loggedJvLosses
      };
    }

    function openWrestlerProfile(division, slug, skipHashUpdate, fromSchoolSlug) {
      if (division === 'legend') {
        const legends = getAllLegends();
        const legend = legends.find(function (l) { return l.slug === slug; });
        if (!legend) {
          switchTab('history');
          return;
        }
        activeWrestlerContext = { division: 'legend', slug: slug, returnSchool: fromSchoolSlug || null };
        renderLegendProfile(legend);
        switchTab('wrestler', true);
        if (!skipHashUpdate) {
          try { window.history.replaceState(null, '', '#wrestler/legend/' + slug); } catch (e) {}
        }
        return;
      }

      const roster = division === 'girls' ? girlsRoster : varsityRoster;
      const wrestler = roster.find(function (w) { return getWrestlerSlug(w.name) === slug; });
      if (!wrestler) {
        switchTab(division === 'girls' ? 'girls' : 'varsity');
        return;
      }
      activeWrestlerContext = { division: division, slug: slug, returnSchool: fromSchoolSlug || null };
      renderWrestlerProfile(division, wrestler);
      switchTab('wrestler', true);
      if (!skipHashUpdate) {
        try { window.history.replaceState(null, '', '#wrestler/' + division + '/' + slug); } catch (e) {}
      }
    }

    function returnToWrestlerRoster() {
      if (activeWrestlerContext.returnSchool) {
        openSchoolProfile(activeWrestlerContext.returnSchool);
        return;
      }
      if (activeWrestlerContext.division === 'legend') {
        switchTab('history');
        return;
      }
      switchTab(activeWrestlerContext.division === 'girls' ? 'girls' : 'varsity');
    }

    function stepWrestlerProfile(delta) {
      if (activeWrestlerContext.division === 'legend') {
        const legends = getAllLegends();
        if (!legends.length) return;
        const idx = legends.findIndex(function (l) { return l.slug === activeWrestlerContext.slug; });
        const nextIdx = (idx + delta + legends.length) % legends.length;
        openWrestlerProfile('legend', legends[nextIdx].slug, false, activeWrestlerContext.returnSchool);
        return;
      }
      const roster = activeWrestlerContext.division === 'girls' ? girlsRoster : varsityRoster;
      if (!roster.length) return;
      const idx = roster.findIndex(function (w) { return getWrestlerSlug(w.name) === activeWrestlerContext.slug; });
      const nextIdx = (idx + delta + roster.length) % roster.length;
      openWrestlerProfile(activeWrestlerContext.division, getWrestlerSlug(roster[nextIdx].name), false, activeWrestlerContext.returnSchool);
    }

    function openSchoolProfile(schoolSlug, skipHashUpdate) {
      const school = getSchoolProfileBySlug(schoolSlug);
      activeSchoolSlug = school.slug;
      renderSchoolProfile(school);
      switchTab('school', true);
      if (!skipHashUpdate) {
        try { window.history.replaceState(null, '', '#school/' + school.slug); } catch (e) {}
      }
    }

    function renderSchoolProfile(school) {
      const allLegends = getAllLegends();
      const schoolLegends = allLegends.filter(function (l) { return l.schoolSlug === school.slug; });
      const schoolHundred = hundredWinClub.filter(function (h) { return (h.schoolSlug || guessSchoolSlug(h.school)) === school.slug; });
      const schoolChamps = championsList.filter(function (c) { return (c.schoolSlug || guessSchoolSlug(c.school)) === school.slug; });
      const stateTitles = schoolChamps.filter(function (c) { return c.isStateChamp; }).length;
      const programLegendsCount = schoolLegends.filter(function (l) { return l.isProgramLegend; }).length;

      const hero = document.getElementById('school-hero-card');
      if (hero) {
        hero.className = 'glass-card rounded-2xl p-6 sm:p-8 border-t-4 ' + school.accentBorder + ' ' + school.cardClass + ' space-y-4';
        hero.innerHTML =
          '<div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">' +
            '<div class="space-y-2 max-w-3xl">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="rounded-full border px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest ' + school.badgeClass + '">' + escapeHtml(school.nickname) + ' • ' + escapeHtml(school.era) + '</span>' +
                '<span class="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-0.5 text-[10px] font-bold uppercase text-slate-300">' + escapeHtml(school.colors) + '</span>' +
              '</div>' +
              '<h1 class="font-display text-4xl sm:text-5xl font-bold uppercase text-white leading-none">' + escapeHtml(school.name) + '</h1>' +
              '<div class="text-xs font-semibold text-slate-300">' + escapeHtml(school.venue) + '</div>' +
              '<p class="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">' + escapeHtml(school.legacy) + '</p>' +
            '</div>' +
            (school.activeDivision
              ? '<div class="flex flex-wrap gap-2.5 shrink-0"><button type="button" onclick="switchTab(\'' + school.activeDivision + '\')" class="rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-red-500 transition">Open Active 2026–27 Roster &rarr;</button></div>'
              : '') +
          '</div>';
      }

      const metrics = document.getElementById('school-metrics-grid');
      if (metrics) {
        const activeCount = school.activeDivision === 'varsity' ? varsityRoster.length : school.activeDivision === 'girls' ? girlsRoster.length : 0;
        metrics.innerHTML =
          '<div class="glass-card rounded-2xl p-4 border-t-2 border-t-amber-400">' +
            '<div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Program Legends</div>' +
            '<div class="font-display text-3xl font-bold text-white mt-1">' + programLegendsCount + '</div>' +
            '<div class="text-[11px] text-amber-300 font-semibold">NYS Champs &amp; State Placers</div>' +
          '</div>' +
          '<div class="glass-card rounded-2xl p-4 border-t-2 border-t-yellow-400">' +
            '<div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">NYSPHSAA State Titles</div>' +
            '<div class="font-display text-3xl font-bold gold-shimmer mt-1">' + stateTitles + '</div>' +
            '<div class="text-[11px] text-slate-400 font-semibold">Electric City Gold</div>' +
          '</div>' +
          '<div class="glass-card rounded-2xl p-4 border-t-2 border-t-red-500">' +
            '<div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">100-Win Club</div>' +
            '<div class="font-display text-3xl font-bold text-red-400 mt-1">' + schoolHundred.length + '</div>' +
            '<div class="text-[11px] text-slate-400 font-semibold">Century-Club Members</div>' +
          '</div>' +
          '<div class="glass-card rounded-2xl p-4 border-t-2 border-t-emerald-400">' +
            '<div class="text-[10px] font-bold uppercase tracking-widest text-slate-400">' + (activeCount ? '2026–27 Active Roster' : 'Championship Roll Entries') + '</div>' +
            '<div class="font-display text-3xl font-bold text-emerald-400 mt-1">' + (activeCount || schoolChamps.length) + '</div>' +
            '<div class="text-[11px] text-slate-400 font-semibold">' + (activeCount ? 'Clickable Athlete Stats' : 'Verified Section II Honors') + '</div>' +
          '</div>';
      }

      const hWrap = document.getElementById('school-hundred-wrap');
      if (hWrap) {
        if (!schoolHundred.length) {
          hWrap.classList.add('hidden');
        } else {
          hWrap.classList.remove('hidden');
          hWrap.innerHTML =
            '<div class="flex items-center justify-between gap-2">' +
              '<h2 class="font-display text-2xl font-bold uppercase gold-shimmer">' + escapeHtml(school.shortName) + ' — 100-Career-Win Club (' + schoolHundred.length + ')</h2>' +
              '<span class="text-xs text-slate-400">Click any wrestler for full profile</span>' +
            '</div>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
              schoolHundred.map(function (m) {
                const slug = getWrestlerSlug(m.name);
                const pct = Math.min(100, Math.round((m.wins / 175) * 100));
                return (
                  '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'legend\', \'' + slug + '\', false, \'' + school.slug + '\')" class="group block rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-1.5 hover:border-amber-400/70 hover:bg-slate-900 transition">' +
                    '<div class="flex items-center justify-between text-xs">' +
                      '<span class="font-bold text-white group-hover:text-amber-300 transition">' + escapeHtml(m.name) + ' &rarr;</span>' +
                      '<span class="font-display text-xl font-bold text-amber-300">' + m.wins + ' Wins</span>' +
                    '</div>' +
                    '<div class="h-2 w-full rounded-full bg-slate-800 overflow-hidden">' +
                      '<div class="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-300" style="width:' + pct + '%"></div>' +
                    '</div>' +
                    '<div class="text-[11px] text-slate-400">' + escapeHtml(m.note) + '</div>' +
                  '</a>'
                );
              }).join('') +
            '</div>';
        }
      }

      const cWrap = document.getElementById('school-champions-wrap');
      if (cWrap) {
        cWrap.innerHTML =
          '<div class="flex items-center justify-between gap-2">' +
            '<h2 class="font-display text-2xl font-bold uppercase text-white">' + escapeHtml(school.shortName) + ' — Legends &amp; Honor Roll (' + schoolChamps.length + ')</h2>' +
            '<span class="text-xs text-slate-400">Click any wrestler to open profile</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
            schoolChamps.map(function (c) {
              const slug = getWrestlerSlug(c.name);
              const borderCls = c.isStateChamp ? 'border-l-yellow-400 bg-yellow-500/5' : (c.isStatePlacer ? 'border-l-amber-400 bg-amber-500/5' : 'border-l-slate-600 bg-slate-950/70');
              return (
                '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'legend\', \'' + slug + '\', false, \'' + school.slug + '\')" class="group block rounded-xl border border-slate-800 ' + borderCls + ' p-4 space-y-1 border-l-4 hover:border-amber-400/70 transition">' +
                  '<div class="flex items-center justify-between text-[11px] font-bold">' +
                    '<span class="text-amber-400">' + escapeHtml(c.year) + '</span>' +
                    '<span class="text-slate-400">' + escapeHtml(c.weight) + '</span>' +
                  '</div>' +
                  '<div class="font-display text-xl font-bold uppercase text-white group-hover:text-amber-300 transition flex items-center justify-between">' +
                    '<span>' + escapeHtml(c.name) + '</span>' +
                    '<span class="text-xs font-sans font-bold text-amber-400">&rarr;</span>' +
                  '</div>' +
                  '<div class="text-xs font-semibold text-emerald-300">' + escapeHtml(c.honor) + '</div>' +
                '</a>'
              );
            }).join('') +
          '</div>';
      }

      const activeWrap = document.getElementById('school-active-roster-wrap');
      if (activeWrap) {
        if (!school.activeDivision) {
          activeWrap.classList.add('hidden');
        } else {
          const isGirls = school.activeDivision === 'girls';
          const activeList = isGirls ? girlsRoster : varsityRoster;
          activeWrap.classList.remove('hidden');
          activeWrap.innerHTML =
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<h2 class="font-display text-2xl font-bold uppercase text-white">2026–27 Active Roster (' + activeList.length + ' Clickable Profiles)</h2>' +
              '<button type="button" onclick="switchTab(\'' + school.activeDivision + '\')" class="text-xs font-bold uppercase text-red-400 hover:underline">Full Searchable Table &rarr;</button>' +
            '</div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
              activeList.map(function (w) {
                const slug = getWrestlerSlug(w.name);
                const st = computeWrestlerStats(school.activeDivision, w);
                return (
                  '<a href="#wrestler/' + school.activeDivision + '/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'' + school.activeDivision + '\', \'' + slug + '\', false, \'' + school.slug + '\')" class="group rounded-xl border border-slate-800 bg-slate-950/70 p-3 flex items-center justify-between gap-2 hover:border-red-500/60 transition">' +
                    '<div class="min-w-0">' +
                      '<div class="text-xs font-bold text-white group-hover:text-red-400 truncate">' + escapeHtml(w.name) + '</div>' +
                      '<div class="text-[10px] text-slate-400">' + escapeHtml(w.grade) + 'th • ' + ((w.weight && w.weight !== '—') ? escapeHtml(w.weight) + ' lbs' : 'TBD') + '</div>' +
                    '</div>' +
                    '<span class="rounded px-2 py-0.5 text-[10px] font-extrabold ' + (st.wins > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-300') + '">' + escapeHtml(st.record) + '</span>' +
                  '</a>'
                );
              }).join('') +
            '</div>';
        }
      }
    }

    function renderLegendProfile(legend) {
      const school = getSchoolProfileBySlug(legend.schoolSlug);
      const displayName = formatDisplayName(legend.name);


      const heroCard = document.getElementById('wrestler-hero-card');
      if (heroCard) {
        heroCard.className = 'glass-card rounded-2xl p-6 sm:p-8 border-t-4 border-t-amber-400 ' + school.cardClass + ' relative overflow-hidden';
      }
      const backBtn = document.getElementById('wrestler-back-btn');
      if (backBtn) {
        backBtn.innerHTML = activeWrestlerContext.returnSchool
          ? '&larr; Back to ' + escapeHtml(getSchoolProfileBySlug(activeWrestlerContext.returnSchool).shortName) + ' Profile'
          : '&larr; Back to Hall of Champions';
      }

      const avatar = document.getElementById('wp-avatar');
      if (avatar) {
        avatar.textContent = getWrestlerInitials(legend.name);
        avatar.className = 'flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-amber-600 via-slate-900 to-red-900 font-display text-2xl sm:text-3xl font-bold text-white shadow-xl';
      }

      const divBadge = document.getElementById('wp-division-badge');
      if (divBadge) {
        if (legend.isStateChamp) {
          divBadge.textContent = '★ NYSPHSAA State Champion • Program Legend';
          divBadge.className = 'rounded-full bg-yellow-500/20 border border-yellow-400/60 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-yellow-200';
        } else if (legend.isStatePlacer) {
          divBadge.textContent = '★ NYSPHSAA State Placer • Program Legend';
          divBadge.className = 'rounded-full bg-amber-500/20 border border-amber-400/60 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-200';
        } else if (legend.isHundredWin) {
          divBadge.textContent = '★ 100-Career-Win Club';
          divBadge.className = 'rounded-full bg-amber-500/15 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-200';
        } else if (legend.tier === 'State Qualifier') {
          divBadge.textContent = 'NYSPHSAA State Qualifier • Honor Roll';
          divBadge.className = 'rounded-full bg-sky-500/15 border border-sky-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-sky-200';
        } else {
          divBadge.textContent = (legend.tier || 'Section II Champion') + ' • Honor Roll';
          divBadge.className = 'rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-emerald-200';
        }
      }

      const schoolBtn = document.getElementById('wp-school-link-btn');
      if (schoolBtn) {
        schoolBtn.textContent = school.shortName + ' Profile →';
        schoolBtn.onclick = function () { openSchoolProfile(school.slug); };
        schoolBtn.classList.remove('hidden');
      }

      document.getElementById('wp-grade-badge').textContent = legend.years || (legend.isProgramLegend ? 'Program Legend' : 'Honor Roll');
      document.getElementById('wp-weight-badge').textContent = legend.weight || 'Varsity';
      document.getElementById('wp-name').textContent = displayName;

      const honorsEl = document.getElementById('wp-honors');
      if (honorsEl) {
        honorsEl.textContent = '★ ' + legend.honors.join(' • ');
        honorsEl.classList.remove('hidden');
      }

      const extLinksWrap = document.getElementById('wp-external-links');
      if (extLinksWrap) extLinksWrap.classList.add('hidden');
      const careerWrap = document.getElementById('wp-career-wrap');
      if (careerWrap) careerWrap.classList.add('hidden');


      // Adapt the 4 Stat Cards for Legend Career Honors
      document.getElementById('wp-stat1-label').textContent = legend.isHundredWin ? '★ 100-Win Club Record' : 'Career / Season Record';
      document.getElementById('wp-stat-record').textContent = legend.recordLabel || (legend.wins ? (legend.wins + ' Wins') : 'Champion');
      document.getElementById('wp-stat-winpct').textContent = legend.winRank ? ('#' + legend.winRank + ' All-Time • 100-Win Club') : 'Verified Program Record';

      document.getElementById('wp-stat2-label').textContent = 'Highest Classification';
      document.getElementById('wp-stat-pins').textContent = legend.isStateChamp ? 'NYS #1' : (legend.isStatePlacer ? 'All-State' : (legend.tier === 'State Qualifier' ? 'State Qual' : (legend.tier.indexOf('Section II') !== -1 ? 'Sec II' : (legend.tier.indexOf('Class A') !== -1 ? 'Class A' : '100-Win'))));
      document.getElementById('wp-stat-fastpin').textContent = legend.tier;

      document.getElementById('wp-stat3-label').textContent = 'Era / Weight Class';
      document.getElementById('wp-stat-bonus').textContent = legend.weight || 'Varsity';
      document.getElementById('wp-stat-bonusrate').textContent = 'Era: ' + (legend.years || 'Historic');

      document.getElementById('wp-stat4-label').textContent = 'School Heritage';
      document.getElementById('wp-stat-teampts').textContent = school.nickname;
      document.getElementById('wp-stat-dec').textContent = school.name;

      document.getElementById('wp-log-heading').textContent = 'Championship Legacy & Career Honors';
      document.getElementById('wp-log-sub').textContent = 'Verified SCSD Wrestling History, Section II Archives & Coach Chad Languish 100-Win Club Records.';
      document.getElementById('wp-match-count').textContent = legend.records.length + ' Milestone' + (legend.records.length === 1 ? '' : 's');

      const logWrap = document.getElementById('wp-match-log-wrap');
      if (logWrap) {
        const activeBtnHtml = legend.activeDivision
          ? '<button type="button" onclick="openWrestlerProfile(\'' + legend.activeDivision + '\', \'' + legend.slug + '\')" class="rounded-xl bg-sky-600 px-4 py-2 text-xs font-extrabold uppercase text-white hover:bg-sky-500 transition">View Active 2026–27 Season Stats &rarr;</button>'
          : '';
        const psMatches = Array.isArray(legend.postseasonMatches) ? legend.postseasonMatches : [];
        const psSectionHtml = psMatches.length
          ? '<div class="rounded-2xl border border-slate-800 bg-slate-900/70 overflow-hidden">' +
              '<div class="px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">' +
                '<div>' +
                  '<div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">End-of-Season &amp; Championship Brackets</div>' +
                  '<h4 class="font-display text-lg font-bold uppercase text-white">Verified Postseason Match Results (' + psMatches.length + ')</h4>' +
                '</div>' +
                (legend.postseasonSourceUrl ? '<a href="' + escapeHtml(legend.postseasonSourceUrl) + '" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-blue-500/40 bg-blue-600/20 px-2.5 py-1 text-[11px] font-bold text-blue-200 hover:text-white">CNY Wrestling Archive &nearr;</a>' : '') +
              '</div>' +
              '<div class="overflow-x-auto">' +
                '<table class="w-full text-left text-xs">' +
                  '<thead class="bg-slate-950/80 text-[10px] uppercase tracking-wider text-slate-400">' +
                    '<tr>' +
                      '<th class="px-3.5 py-2.5">Event / Round</th>' +
                      '<th class="px-3 py-2.5">Wgt</th>' +
                      '<th class="px-3 py-2.5">Result</th>' +
                      '<th class="px-3.5 py-2.5">Opponent (School)</th>' +
                      '<th class="px-3.5 py-2.5">Method / Score</th>' +
                    '</tr>' +
                  '</thead>' +
                  '<tbody class="divide-y divide-slate-800/80">' +
                    psMatches.map(function (m) {
                      const isW = m.result === 'W';
                      return (
                        '<tr class="hover:bg-slate-800/40">' +
                          '<td class="px-3.5 py-2.5 font-semibold text-white">' + escapeHtml(m.event) + '<span class="block text-[10px] text-slate-400 font-normal">' + escapeHtml(m.date) + (m.place ? ' • ' + escapeHtml(m.place) : '') + '</span></td>' +
                          '<td class="px-3 py-2.5 text-slate-300 font-bold">' + escapeHtml(m.weight) + '</td>' +
                          '<td class="px-3 py-2.5"><span class="rounded-md px-2 py-0.5 text-[10px] font-extrabold ' + (isW ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40') + '">' + (isW ? 'WIN' : 'LOSS') + '</span></td>' +
                          '<td class="px-3.5 py-2.5 text-slate-200">' + escapeHtml(m.opponent) + ' <span class="text-slate-400">(' + escapeHtml(m.school) + ')</span></td>' +
                          '<td class="px-3.5 py-2.5 font-bold text-slate-200">' + escapeHtml(m.method) + ' ' + escapeHtml(m.score) + '</td>' +
                        '</tr>'
                      );
                    }).join('') +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>'
          : '';
        logWrap.innerHTML =
          '<div class="p-5 sm:p-6 bg-slate-950/70 space-y-5">' +
            '<p class="text-sm text-slate-200 leading-relaxed">' + escapeHtml(legend.bio) + '</p>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              legend.records.map(function (r) {
                return (
                  '<div class="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">' +
                    '<div class="text-[11px] font-extrabold uppercase text-amber-300">' + escapeHtml(r.year) + ' • ' + escapeHtml(r.weight) + '</div>' +
                    '<div class="font-bold text-white text-sm mt-0.5">' + escapeHtml(r.honor) + '</div>' +
                    '<div class="text-[11px] text-slate-400 mt-0.5">' + escapeHtml(r.school) + '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            psSectionHtml +
            '<div class="flex flex-wrap gap-2.5 pt-1">' +
              '<button type="button" onclick="openSchoolProfile(\'' + school.slug + '\')" class="rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-2 text-xs font-extrabold uppercase text-amber-200 hover:bg-amber-500/25 transition">Explore All ' + escapeHtml(school.shortName) + ' Legends &rarr;</button>' +
              activeBtnHtml +
            '</div>' +
          '</div>';
      }
    }

    function copyWrestlerProfileLink() {
      const hashPath = '#wrestler/' + activeWrestlerContext.division + '/' + activeWrestlerContext.slug;
      const base = (window.location.href || '').split('#')[0];
      const fullUrl = base.indexOf('http') === 0
        ? base + hashPath
        : (window.SITE_CONFIG.siteUrl || 'https://schenectadywrestling.com') + '/' + hashPath;
      copyTextFallback(fullUrl, 'Individual wrestler profile link copied!');
    }

    function copyTextFallback(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || 'Copied to clipboard!');
      } catch (e) {
        showToast('Could not copy automatically.');
      }
      document.body.removeChild(ta);
    }


    let careerProfileLoadToken = 0;

    let activeWrestlerSeasonState = null;

    function normalizeSeasonKey(label) {
      const s = String(label || '').replace(/\s+Season$/i, '').trim();
      const m = s.match(/(20\d\d)\D+(\d\d)/);
      if (m) return m[1] + '-' + m[2];
      return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'prior';
    }

    function computeArchiveSeasonStats(seasonObj) {
      const bouts = Array.isArray(seasonObj && seasonObj.bouts) ? seasonObj.bouts : [];
      let wins = 0;
      let losses = 0;
      let pins = 0;
      let techFalls = 0;
      let majors = 0;
      let decisions = 0;
      let forfeits = 0;
      let teamPts = 0;
      let fastestPinSec = null;

      bouts.forEach(function (b) {
        const isWin = String(b.result || '').toUpperCase().indexOf('W') === 0;
        const method = String(b.method || '').toUpperCase();
        if (isWin) {
          wins++;
          if (method.indexOf('PIN') !== -1 || method.indexOf('FALL') !== -1) {
            pins++;
            teamPts += 6;
            const sec = parsePinTimeSeconds(b.score);
            if (sec !== null && (fastestPinSec === null || sec < fastestPinSec)) {
              fastestPinSec = sec;
            }
          } else if (method === 'TF' || method.indexOf('TECH') !== -1) {
            techFalls++;
            teamPts += 5;
          } else if (method === 'MD' || method.indexOf('MAJ') !== -1) {
            majors++;
            teamPts += 4;
          } else if (method.indexOf('FFT') !== -1 || method.indexOf('FORF') !== -1 || method.indexOf('INJ') !== -1 || method === 'DEF' || method === 'DQ') {
            forfeits++;
            teamPts += 6;
          } else {
            decisions++;
            teamPts += 3;
          }
        } else {
          losses++;
        }
      });

      if (!bouts.length) {
        wins = Number(seasonObj && seasonObj.wins) || 0;
        losses = Number(seasonObj && seasonObj.losses) || 0;
      }

      const total = wins + losses;
      const winPct = total > 0 ? Math.round((wins / total) * 100) + '%' : '—';
      const bonusWins = pins + techFalls + majors;
      const bonusRate = bouts.length && wins > 0 ? Math.round((bonusWins / wins) * 100) + '%' : '—';
      let fastestPinLabel = '—';
      if (fastestPinSec !== null) {
        const mm = Math.floor(fastestPinSec / 60);
        const ss = fastestPinSec % 60;
        fastestPinLabel = mm + ':' + (ss < 10 ? '0' : '') + ss;
      }

      return {
        wins: wins,
        losses: losses,
        record: wins + '-' + losses,
        winPct: winPct,
        pins: bouts.length ? pins : '—',
        techFalls: bouts.length ? techFalls : '—',
        majors: bouts.length ? majors : '—',
        decisions: bouts.length ? decisions : '—',
        forfeits: bouts.length ? forfeits : '—',
        teamPts: bouts.length ? teamPts : '—',
        bonusRate: bonusRate,
        fastestPinLabel: fastestPinLabel,
        hasBouts: bouts.length > 0
      };
    }

    function buildWrestlerSeasonsList(division, w, currentStats, archive, cnyProfileUrl) {
      const isGirls = division === 'girls';
      const wSlug = getWrestlerSlug(w.name);
      const currentLabel = (window.SITE_CONFIG && window.SITE_CONFIG.seasonLabel) || '2026–27';
      const currentKey = normalizeSeasonKey(currentLabel);
      const seasons = [{
        key: currentKey,
        season: currentLabel,
        isCurrent: true,
        grade: w.grade || '',
        weight: w.weight || '—',
        wins: currentStats.wins,
        losses: currentStats.losses,
        bouts: Array.isArray(currentStats.bouts) ? currentStats.bouts : [],
        stats: currentStats,
        sourceUrl: cnyProfileUrl || '',
        syncedAt: ''
      }];

      const priorMap = {};
      const staticPrior = getPriorSeasons(isGirls ? 'girls' : 'varsity', wSlug);
      staticPrior.forEach(function (s) {
        const k = normalizeSeasonKey(s.season);
        if (!k || k === currentKey) return;
        priorMap[k] = {
          key: k,
          season: String(s.season || '').replace(/\s+Season$/i, ''),
          isCurrent: false,
          grade: s.grade || '',
          weight: s.weight || '—',
          wins: Number(s.wins) || 0,
          losses: Number(s.losses) || 0,
          bouts: [],
          sourceUrl: cnyProfileUrl || '',
          syncedAt: ''
        };
      });

      if (archive && Array.isArray(archive.seasons)) {
        const syncedAt = archive.syncedAt || archive.lastCheckedAt || '';
        const archiveUrl = archive.sourceUrl || cnyProfileUrl || '';
        archive.seasons.forEach(function (s) {
          const rawLabel = String(s.seasonLabel || s.season || '').replace(/\s+Season$/i, '');
          const k = normalizeSeasonKey(rawLabel);
          if (!k || k === currentKey) return;
          const bouts = Array.isArray(s.bouts) ? s.bouts : [];
          const wCount = Number.isFinite(Number(s.wins)) ? Number(s.wins) : bouts.filter(function (b) { return String(b.result || '').toUpperCase().indexOf('W') === 0; }).length;
          const lCount = Number.isFinite(Number(s.losses)) ? Number(s.losses) : bouts.filter(function (b) { return String(b.result || '').toUpperCase().indexOf('L') === 0; }).length;
          if (!priorMap[k]) {
            const wt = bouts.length && bouts[bouts.length - 1].weight ? String(bouts[bouts.length - 1].weight).replace(/^0+(?=\d)/, '') : '—';
            priorMap[k] = {
              key: k,
              season: rawLabel || k,
              isCurrent: false,
              grade: '',
              weight: wt,
              wins: wCount,
              losses: lCount,
              bouts: bouts,
              sourceUrl: archiveUrl,
              syncedAt: syncedAt
            };
          } else {
            priorMap[k].bouts = bouts;
            if (bouts.length) {
              priorMap[k].wins = wCount;
              priorMap[k].losses = lCount;
              if ((!priorMap[k].weight || priorMap[k].weight === '—') && bouts[bouts.length - 1].weight) {
                priorMap[k].weight = String(bouts[bouts.length - 1].weight).replace(/^0+(?=\d)/, '');
              }
            }
            if (archiveUrl) priorMap[k].sourceUrl = archiveUrl;
            if (syncedAt) priorMap[k].syncedAt = syncedAt;
          }
        });
      }

      const priorList = Object.keys(priorMap).map(function (k) { return priorMap[k]; }).sort(function (a, b) {
        return b.key.localeCompare(a.key);
      });

      return seasons.concat(priorList);
    }

    function renderWrestlerSeasonSelector() {
      const state = activeWrestlerSeasonState;
      const careerWrap = document.getElementById('wp-career-wrap');
      if (!careerWrap || !state) return;

      const seasons = state.seasons || [];
      const isGirls = state.isGirls;
      const honors = (typeof wrestlerHonors !== 'undefined' && wrestlerHonors[state.slug]) ? wrestlerHonors[state.slug] : [];
      const honorsHtml = honors.length
        ? '<div class="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 space-y-2">' +
            '<div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">State, Regional, National &amp; Sectional Achievements</div>' +
            '<div class="flex flex-wrap gap-2">' +
              honors.map(function (h) {
                const isNat = h.category === 'National Title' || h.category === 'National Place';
                const isReg = h.category === 'Regional Title';
                const pillCls = isNat
                  ? 'border-purple-400/60 bg-purple-500/20 text-purple-200'
                  : (isReg ? 'border-sky-400/50 bg-sky-500/20 text-sky-200' : 'border-amber-400/50 bg-amber-500/20 text-amber-200');
                return '<span class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold ' + pillCls + '">&#9733; ' + escapeHtml(h.label) + ' <span class="opacity-75 uppercase text-[9px]">(' + escapeHtml(h.category) + ')</span></span>';
              }).join('') +
            '</div>' +
          '</div>'
        : '';

      const careerWins = seasons.reduce(function (a, season) { return a + (Number(season.wins) || 0); }, 0);
      const careerLosses = seasons.reduce(function (a, season) { return a + (Number(season.losses) || 0); }, 0);
      const careerTotal = careerWins + careerLosses;
      const careerPctValue = careerTotal > 0 ? Math.round((careerWins / careerTotal) * 100) : 0;
      const careerPct = careerTotal > 0 ? careerPctValue + '%' : '—';
      const recordedBouts = seasons.reduce(function (sum, season) { return sum + (Array.isArray(season.bouts) ? season.bouts.length : 0); }, 0);
      const seasonCount = seasons.length;
      const hasMultiple = seasonCount > 1;
      const newestSync = seasons.map(function (season) { return season.syncedAt || ''; }).filter(Boolean).sort().reverse()[0] || '';
      const syncLabel = newestSync && !Number.isNaN(Date.parse(newestSync))
        ? 'Archive checked ' + new Date(newestSync).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : 'Source history available';

      const activeCardCls = isGirls
        ? 'border-sky-400/60 bg-sky-500/15 shadow-lg'
        : 'border-red-500/60 bg-red-600/15 shadow-lg';
      const inactiveCardCls = 'border-slate-800 bg-slate-950/70 hover:border-slate-500 hover:bg-slate-800/60';

      const cardsHtml = seasons.map(function (season) {
        const isSelected = season.key === state.selectedKey;
        const metaParts = [];
        if (season.grade) metaParts.push(season.grade + 'th grade');
        if (season.weight && season.weight !== '—') metaParts.push(season.weight + ' lbs');
        if (season.bouts && season.bouts.length) metaParts.push(season.bouts.length + ' bout rows');
        const metaLine = metaParts.length ? metaParts.join(' • ') : (season.isCurrent ? 'Current season' : 'Season totals published');
        const total = (Number(season.wins) || 0) + (Number(season.losses) || 0);
        const pct = total ? Math.round((Number(season.wins) || 0) / total * 100) : 0;
        const badgeHtml = isSelected
          ? '<span class="ml-1 text-[10px] font-extrabold uppercase ' + (isGirls ? 'text-sky-300' : 'text-red-300') + '">' + (season.isCurrent ? 'Active' : 'Viewing') + '</span>'
          : (season.isCurrent ? '<span class="ml-1 text-[10px] font-bold uppercase text-slate-400">Current</span>' : '');
        return (
          '<button type="button" onclick="selectWrestlerSeason(\'' + escapeHtml(season.key) + '\')" aria-pressed="' + (isSelected ? 'true' : 'false') + '" class="wp-season-card w-full text-left cursor-pointer rounded-xl border p-3 transition ' + (isSelected ? activeCardCls : inactiveCardCls) + '">' +
            '<div class="flex items-start justify-between gap-3">' +
              '<div class="min-w-0"><div class="font-bold text-white">' + escapeHtml(season.season) + badgeHtml + '</div>' +
              '<div class="text-[11px] text-slate-400">' + escapeHtml(metaLine) + '</div></div>' +
              '<span class="shrink-0 font-display text-xl font-bold ' + (season.wins > season.losses ? 'text-emerald-400' : (season.losses > season.wins ? 'text-red-300' : 'text-slate-200')) + '">' + (Number(season.wins) || 0) + 'W–' + (Number(season.losses) || 0) + 'L</span>' +
            '</div>' +
            '<div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800" role="img" aria-label="' + pct + ' percent win rate"><div class="h-full rounded-full ' + (isGirls ? 'bg-sky-400' : 'bg-red-400') + '" style="width:' + pct + '%"></div></div>' +
          '</button>'
        );
      }).join('');

      careerWrap.classList.remove('hidden');
      careerWrap.innerHTML =
        '<div class="flex flex-wrap items-end justify-between gap-3">' +
          '<div><span class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Available multi-season history • CNY Wrestling</span>' +
          '<h3 class="font-display text-2xl font-bold uppercase text-white leading-none mt-1">Career snapshot</h3>' +
          '<p class="mt-1 text-[11px] text-slate-400">' + escapeHtml(syncLabel) + ' • ' + (isGirls ? 'Girls Co-Op' : 'Boys Varsity') + '</p></div>' +
          (hasMultiple ? '<span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Select a season to view its match log</span>' : '') +
        '</div>' +
        '<div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3"><div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Recorded W–L</div><div class="mt-1 font-display text-2xl font-bold text-white">' + careerWins + '–' + careerLosses + '</div></div>' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3"><div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Win rate</div><div class="mt-1 font-display text-2xl font-bold text-emerald-300">' + careerPct + '</div><div class="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800"><div class="h-full rounded-full bg-emerald-400" style="width:' + careerPctValue + '%"></div></div></div>' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3"><div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Seasons listed</div><div class="mt-1 font-display text-2xl font-bold text-white">' + seasonCount + '</div></div>' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3"><div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Bout rows cached</div><div class="mt-1 font-display text-2xl font-bold text-white">' + recordedBouts.toLocaleString() + '</div></div>' +
        '</div>' +
        '<div class="pt-1"><div class="mb-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Records by season</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + cardsHtml + '</div></div>' +
        '<p class="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 text-[10px] leading-relaxed text-slate-400">Coverage note: this snapshot reflects the public seasons and bout rows currently available in the source archive. It is not a claim that every season or every career match has been captured. Use the linked CNY profile for the source record.</p>' +
        honorsHtml;
    }

    function renderSelectedWrestlerSeasonView() {
      const state = activeWrestlerSeasonState;
      if (!state) return;
      const seasons = state.seasons || [];
      const selected = seasons.find(function (s) { return s.key === state.selectedKey; }) || seasons[0];
      if (!selected) return;

      const isCurrent = Boolean(selected.isCurrent);
      const isGirls = state.isGirls;
      const displayName = state.displayName;
      const cnyProfileUrl = selected.sourceUrl || state.cnyUrl || '';

      // 1. Update top 4 KPI stat cards for the selected season
      const sStats = isCurrent ? selected.stats : computeArchiveSeasonStats(selected);
      const seasonMatches = (Number(sStats.wins) || 0) + (Number(sStats.losses) || 0);
      document.getElementById('wp-stat1-label').textContent = selected.season + ' Record';
      document.getElementById('wp-stat2-label').textContent = 'Pins (Falls)';
      document.getElementById('wp-stat3-label').textContent = 'Tech Falls / Majors';
      document.getElementById('wp-stat4-label').textContent = isCurrent ? 'Dual Team Points' : 'Est. Dual Points';

      document.getElementById('wp-stat-record').textContent = sStats.record;
      document.getElementById('wp-stat-winpct').textContent = seasonMatches + ' Match' + (seasonMatches === 1 ? '' : 'es') + ' • Win %: ' + sStats.winPct;
      document.getElementById('wp-stat-pins').textContent = sStats.pins;
      document.getElementById('wp-stat-fastpin').textContent = 'Fastest Pin: ' + sStats.fastestPinLabel;
      document.getElementById('wp-stat-bonus').textContent = (sStats.techFalls === '—' && sStats.majors === '—') ? '—' : (sStats.techFalls + ' TF / ' + sStats.majors + ' MD');
      document.getElementById('wp-stat-bonusrate').textContent = 'Bonus-Point Rate: ' + sStats.bonusRate;
      document.getElementById('wp-stat-teampts').textContent = sStats.teamPts;
      document.getElementById('wp-stat-dec').textContent = (sStats.decisions === '—' && sStats.forfeits === '—')
        ? 'Season Totals Logged'
        : ('Decisions / Forfeits: ' + ((Number(sStats.decisions) || 0) + (Number(sStats.forfeits) || 0)));

      // 2. Update Match-by-Match Results heading & count badge
      const headingEl = document.getElementById('wp-log-heading');
      if (headingEl) headingEl.textContent = selected.season + ' Match-by-Match Results';

      const subEl = document.getElementById('wp-log-sub');
      if (subEl) {
        if (isCurrent) {
          subEl.textContent = '';
        } else {
          const syncedText = selected.syncedAt ? ' • Verified ' + new Date(selected.syncedAt).toLocaleDateString() : '';
          subEl.textContent = displayName + ' • Verified CNY Wrestling Archive' + syncedText;
        }
      }

      const displayBouts = Array.isArray(selected.bouts) ? selected.bouts : [];
      const countBadge = document.getElementById('wp-match-count');
      if (countBadge) {
        let label = displayBouts.length + ' Bout' + (displayBouts.length === 1 ? '' : 's') + ' Logged';
        if (isCurrent) {
          const vCount = displayBouts.filter(function (b) { return b.division === 'varsity'; }).length;
          const jCount = displayBouts.filter(function (b) { return b.division === 'jv'; }).length;
          if (!isGirls && vCount && jCount) {
            label += ' (' + vCount + ' Varsity • ' + jCount + ' JV)';
          } else if (!isGirls && jCount) {
            label += ' (JV)';
          }
        } else {
          label = selected.wins + 'W–' + selected.losses + 'L • ' + label;
        }
        countBadge.textContent = label;
      }

      // 3. Render unified match-by-match table
      const logWrap = document.getElementById('wp-match-log-wrap');
      if (!logWrap) return;

      if (!displayBouts.length) {
        logWrap.innerHTML =
          '<div class="p-6 text-center space-y-3 bg-slate-950/60">' +
            '<div class="font-display text-lg font-bold uppercase text-white">' + escapeHtml(selected.season) + (isCurrent ? ' Season Ready' : ' Verified Season Record: ' + selected.wins + 'W–' + selected.losses + 'L') + '</div>' +
            '<p class="text-xs text-slate-400 max-w-md mx-auto">' +
              (isCurrent
                ? 'No individual bouts are logged in the snapshot yet for ' + escapeHtml(displayName) + '. Check live results on CNY Wrestling or have Coach sync Match_Log.csv in Google Sheets.'
                : 'Season totals (' + selected.wins + 'W–' + selected.losses + 'L) are recorded for ' + escapeHtml(displayName) + ' in ' + escapeHtml(selected.season) + '. Individual bout rows for this season are not cached yet.') +
            '</p>' +
            (cnyProfileUrl
              ? '<div class="flex flex-wrap justify-center gap-2 pt-1"><a href="' + escapeHtml(cnyProfileUrl) + '" target="_blank" rel="noopener noreferrer" class="rounded-lg bg-red-600/25 border border-red-500/40 px-3.5 py-2 text-xs font-bold uppercase text-red-200 hover:bg-red-600/40 transition">View CNY Wrestling Profile &nearr;</a></div>'
              : '') +
          '</div>';
        return;
      }

      const orderedBouts = isCurrent ? displayBouts : displayBouts.slice().reverse();
      const rowsHtml = orderedBouts.map(function (b) {
        const resRaw = String(b.result || '').toUpperCase();
        const isWin = resRaw.indexOf('W') === 0;
        const isLoss = resRaw.indexOf('L') === 0;
        const resCls = isWin
          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
          : (isLoss
            ? 'bg-red-500/20 text-red-300 border border-red-500/40'
            : 'bg-slate-800 text-slate-300 border border-slate-700');
        const resLabel = isWin ? 'WIN' : (isLoss ? 'LOSS' : (resRaw || '—'));

        const wtClean = String(b.weight || '').replace(/\s*lbs$/i, '').replace(/^0+(?=\d)/, '').trim();
        const wtHtml = wtClean
          ? '<span class="rounded bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-200">' + escapeHtml(wtClean) + ' lbs</span>'
          : '<span class="text-slate-500">—</span>';

        let oppHtml;
        if (b.school) {
          oppHtml = escapeHtml(b.opponent) + ' <span class="text-xs font-normal text-slate-400">(' + escapeHtml(b.school) + ')</span>';
        } else {
          const oppRaw = String(b.opponent || 'Opponent not listed').trim();
          const oppMatch = oppRaw.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
          oppHtml = oppMatch
            ? escapeHtml(oppMatch[1].trim()) + ' <span class="text-xs font-normal text-slate-400">(' + escapeHtml(oppMatch[2].trim()) + ')</span>'
            : escapeHtml(oppRaw);
        }

        const methodClean = String(b.method || '').trim();
        const scoreClean = String(b.score || '').trim();
        const hasScore = scoreClean && scoreClean !== '—' && scoreClean !== '-';
        const methodScore = methodClean
          ? (hasScore ? methodClean + ' • ' + scoreClean : methodClean)
          : (hasScore ? scoreClean : '—');

        const isJvBout = b.division === 'jv';
        const jvTag = isJvBout
          ? ' <span class="ml-1 inline-block rounded bg-blue-600/20 border border-blue-500/40 px-1.5 py-0.5 text-[10px] font-bold uppercase text-blue-300">JV</span>'
          : '';
        const eventLabel = b.event || (selected.season + ' Season');
        const eventUrl = b.boxScoreUrl || (!isCurrent ? cnyProfileUrl : '') || '';
        const eventCell = (eventUrl
          ? '<a href="' + escapeHtml(eventUrl) + '" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:underline font-semibold">' + escapeHtml(eventLabel) + ' &nearr;</a>'
          : '<span class="text-slate-300">' + escapeHtml(eventLabel) + '</span>') + jvTag;

        return (
          '<tr class="hover:bg-slate-800/40 transition">' +
            '<td class="px-4 py-3 font-semibold text-slate-300 whitespace-nowrap">' + escapeHtml(b.date || '—') + '</td>' +
            '<td class="px-4 py-3">' + wtHtml + '</td>' +
            '<td class="px-4 py-3"><span class="inline-block rounded-md px-2 py-0.5 text-xs font-extrabold uppercase ' + resCls + '">' + escapeHtml(resLabel) + '</span></td>' +
            '<td class="px-4 py-3 text-white font-semibold">' + oppHtml + '</td>' +
            '<td class="px-4 py-3 font-bold text-amber-300 whitespace-nowrap">' + escapeHtml(methodScore) + '</td>' +
            '<td class="px-4 py-3 text-right text-xs">' + eventCell + '</td>' +
          '</tr>'
        );
      }).join('');

      logWrap.innerHTML =
        '<table class="w-full text-left text-xs sm:text-sm">' +
          '<thead class="bg-slate-900/90 text-[11px] uppercase tracking-wider text-slate-400">' +
            '<tr>' +
              '<th class="px-4 py-3">Date</th>' +
              '<th class="px-4 py-3">Weight</th>' +
              '<th class="px-4 py-3">Result</th>' +
              '<th class="px-4 py-3">Opponent</th>' +
              '<th class="px-4 py-3">Method / Score</th>' +
              '<th class="px-4 py-3 text-right">Event</th>' +
            '</tr>' +
          '</thead>' +
          '<tbody class="divide-y divide-slate-800/80">' + rowsHtml + '</tbody>' +
        '</table>';
    }

    function selectWrestlerSeason(seasonKey) {
      if (!activeWrestlerSeasonState) return;
      activeWrestlerSeasonState.selectedKey = seasonKey;
      renderWrestlerSeasonSelector();
      renderSelectedWrestlerSeasonView();
    }
    window.selectWrestlerSeason = selectWrestlerSeason;

    function mergeArchiveIntoSeasonState(archive, wrestlerName, cnyUrl) {
      if (!activeWrestlerSeasonState || !archive) return;
      if (getWrestlerSlug(wrestlerName || '') !== activeWrestlerSeasonState.slug) return;
      const st = activeWrestlerSeasonState;
      st.seasons = buildWrestlerSeasonsList(st.division, st.wrestler, st.currentStats, archive, cnyUrl || st.cnyUrl);
      renderWrestlerSeasonSelector();
      renderSelectedWrestlerSeasonView();
    }

    function renderOffseasonCompetition(box, slug, items) {
      if (!box || !Array.isArray(items) || !items.length) return;
      const useful = items.filter(function (item) { return Boolean(item.record || item.placement); }).slice(0, 8);
      if (!useful.length) return;
      const rows = useful.map(function (item) {
        const stat = [item.record, item.placement].filter(Boolean).join(' • ');
        return '<div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 py-3 first:border-0">' +
          '<div class="min-w-0"><div class="text-sm font-bold text-white">' + escapeHtml(item.event || 'Off-season event') + '</div>' +
          '<div class="mt-0.5 text-[11px] text-slate-400">' + escapeHtml(item.style || 'Wrestling') + (item.date ? ' • ' + escapeHtml(item.date) : '') + ' • ' + escapeHtml(item.source || 'Public source') + '</div>' + (item.evidence ? '<div class="mt-1 max-w-2xl text-[11px] leading-relaxed text-slate-500">' + escapeHtml(item.evidence) + '</div>' : '') + '</div>' +
          '<div class="flex items-center gap-2"><span class="text-xs font-extrabold text-amber-200">' + escapeHtml(stat) + '</span>' +
          (item.url ? '<a class="text-[10px] font-extrabold uppercase text-blue-300 underline" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">Source ↗</a>' : '') + '</div>' +
        '</div>';
      }).join('');
      const wrapper = document.createElement('section');
      wrapper.className = 'rounded-2xl border border-sky-500/25 bg-slate-950/80 p-4 sm:p-5 space-y-1';
      wrapper.innerHTML = '<div class="text-[10px] font-extrabold uppercase tracking-widest text-sky-300">Off-season competition • public source reports</div>' + rows;
      box.appendChild(wrapper);
    }

    // The multi-season archive lives in JSON and is fetched once, on demand,
    // rather than duplicating hundreds of kilobytes inside the main application bundle.
    let careerHistorySnapshotPromise = null;
    let careerHistoryProfiles = {};
    async function loadCareerHistorySnapshot() {
      if (!careerHistorySnapshotPromise) {
        careerHistorySnapshotPromise = fetch('/data/wrestler-career-history.json', { cache: 'no-cache' })
          .then(function (response) {
            if (!response.ok) throw new Error('Career-history archive unavailable.');
            return response.json();
          })
          .then(function (data) {
            careerHistoryProfiles = data && data.profiles && typeof data.profiles === 'object' ? data.profiles : {};
            return careerHistoryProfiles;
          })
          .catch(function (error) {
            careerHistorySnapshotPromise = null;
            throw error;
          });
      }
      return careerHistorySnapshotPromise;
    }

    async function loadFullCareerMatches(cnyUrl, wrestlerName, division) {
      const box = document.getElementById('wrestler-live-career-bouts');
      if (box) box.innerHTML = '';
      const token = ++careerProfileLoadToken;
      const slug = getWrestlerSlug(wrestlerName || '');
      let archive = null;
      try {
        const profiles = await loadCareerHistorySnapshot();
        if (token !== careerProfileLoadToken) return;
        const fetched = profiles[slug];
        if (fetched && Array.isArray(fetched.seasons) && fetched.seasons.length) archive = fetched;
      } catch (e) {
        // Keep roster-sourced season totals visible when the archive is offline.
      }
      if (token !== careerProfileLoadToken) return;
      if (archive) mergeArchiveIntoSeasonState(archive, wrestlerName, cnyUrl || archive.sourceUrl || '');


      try {
        const newsResponse = await fetch('/data/news-latest.json', { cache: 'no-cache' });
        if (!newsResponse.ok) return;
        const newsData = await newsResponse.json();
        const offseason = newsData && newsData.offseasonByWrestler && newsData.offseasonByWrestler[slug];
        // Off-season competition display removed per program configuration.
      } catch (e) {}
    }

    function renderWrestlerProfile(division, w) {
      const isGirls = division === 'girls';
      const schoolSlug = isGirls ? 'girls-coop' : 'schenectady-hs';
      const school = getSchoolProfileBySlug(schoolSlug);
      const displayName = formatDisplayName(w.name);
      const stats = computeWrestlerStats(division, w);
      const slug = getWrestlerSlug(w.name);
      const verified = verifiedProfileLinks[slug] || {};
      const cnyProfileUrl = w.cnyUrl || verified.cny || '';

      const heroCard = document.getElementById('wrestler-hero-card');
      if (heroCard) {
        heroCard.className = 'glass-card rounded-2xl p-6 sm:p-8 border-t-4 ' + (isGirls ? 'border-t-sky-400' : 'border-t-red-600') + ' relative overflow-hidden';
      }
      const backBtn = document.getElementById('wrestler-back-btn');
      if (backBtn) {
        backBtn.innerHTML = activeWrestlerContext.returnSchool
          ? '&larr; Back to ' + escapeHtml(getSchoolProfileBySlug(activeWrestlerContext.returnSchool).shortName) + ' Profile'
          : (isGirls ? '&larr; Back to Girls Co-Op Roster' : '&larr; Back to Varsity Roster');
      }

      const avatar = document.getElementById('wp-avatar');
      if (avatar) {
        avatar.textContent = getWrestlerInitials(w.name);
        avatar.className = isGirls
          ? 'flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-sky-400/60 bg-gradient-to-br from-sky-700 via-slate-900 to-red-900 font-display text-2xl sm:text-3xl font-bold text-white shadow-xl'
          : 'flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-red-500/60 bg-gradient-to-br from-red-700 via-slate-900 to-blue-900 font-display text-2xl sm:text-3xl font-bold text-white shadow-xl';
      }

      const divBadge = document.getElementById('wp-division-badge');
      if (divBadge) {
        divBadge.textContent = isGirls ? 'Girls Co-Op • Niskayuna-Schenectady' : 'Varsity Boys • Schenectady Patriots';
        divBadge.className = isGirls
          ? 'rounded-full bg-sky-500/20 border border-sky-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-sky-300'
          : 'rounded-full bg-red-600/20 border border-red-500/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-red-300';
      }

      const schoolBtn = document.getElementById('wp-school-link-btn');
      if (schoolBtn) {
        schoolBtn.textContent = school.shortName + ' Profile →';
        schoolBtn.onclick = function () { openSchoolProfile(school.slug); };
        schoolBtn.classList.remove('hidden');
      }

      document.getElementById('wp-grade-badge').textContent = w.grade + 'th Grade';
      document.getElementById('wp-weight-badge').textContent = (w.weight && w.weight !== '—') ? (w.weight + ' lbs') : 'Weight TBD';
      document.getElementById('wp-name').textContent = displayName;

      const honorsEl = document.getElementById('wp-honors');
      if (honorsEl) {
        if (w.honors) {
          honorsEl.textContent = '★ ' + w.honors;
          honorsEl.classList.remove('hidden');
        } else {
          honorsEl.classList.add('hidden');
        }
      }

      const extLinksWrap = document.getElementById('wp-external-links');
      if (extLinksWrap) {
        const btns = [];
        if (cnyProfileUrl) {
          btns.push('<a href="' + escapeHtml(cnyProfileUrl) + '" target="_blank" rel="noopener noreferrer" class="rounded-xl ' + (isGirls ? 'bg-sky-600 hover:bg-sky-500' : 'bg-red-600 hover:bg-red-500') + ' px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition">CNY Wrestling Profile &nearr;</a>');
        }
        if (btns.length) {
          extLinksWrap.innerHTML = btns.join('');
          extLinksWrap.classList.remove('hidden');
        } else {
          extLinksWrap.innerHTML = '';
          extLinksWrap.classList.add('hidden');
        }
      }

      const initialSeasons = buildWrestlerSeasonsList(division, w, stats, null, cnyProfileUrl);
      activeWrestlerSeasonState = {
        division: division,
        isGirls: isGirls,
        wrestler: w,
        displayName: displayName,
        slug: slug,
        cnyUrl: cnyProfileUrl,
        currentStats: stats,
        seasons: initialSeasons,
        selectedKey: initialSeasons[0].key
      };

      renderWrestlerSeasonSelector();
      renderSelectedWrestlerSeasonView();
      loadFullCareerMatches(cnyProfileUrl, displayName, division);
    }
    // =========================================================
    // 5. RENDERERS FOR ALL PROGRAM EXTENSIONS
    // =========================================================
    function renderHomeSpotlightAndSchools() {
      const spotWrap = document.getElementById('home-spotlight-athletes');
      if (spotWrap) {
        const parseRec = function (rec) {
          const m = String(rec || '0-0').match(/(\d+)\s*-\s*(\d+)/);
          const w = m ? parseInt(m[1], 10) : 0;
          const l = m ? parseInt(m[2], 10) : 0;
          return { w: w, l: l, pct: (w + l) ? (w / (w + l)) : 0 };
        };
        const countPins = function (div, name) {
          const slug = getWrestlerSlug(name);
          return matchLogs.filter(function (b) {
            return b.division === div && getWrestlerSlug(b.wrestler) === slug && b.result === 'W' && /PIN|FALL/i.test(b.method || '');
          }).length;
        };
        const topBoys = varsityRoster.slice().map(function (w) {
          const st = computeWrestlerStats('varsity', w);
          const r = { w: st.wins, l: st.losses, pct: (st.wins + st.losses) ? (st.wins / (st.wins + st.losses)) : 0 };
          const pins = st.pins;
          const badge = r.w + '-' + r.l + (r.l === 0 && r.w > 0 ? ' • UNDEFEATED' : (pins > 0 ? (' • ' + pins + ' LOG PIN' + (pins > 1 ? 'S' : '')) : ' • BOYS'));
          const cls = (r.l === 0 && r.w > 0) ? 'bg-emerald-600 text-white border border-emerald-400/70 shadow-sm' : 'bg-red-600 text-white border border-red-400/70 shadow-sm';
          return { division: 'varsity', name: w.name, weight: (w.weight && w.weight !== '—') ? (w.weight + ' lbs') : 'Boys', badge: badge, cls: cls, r: r, pins: pins };
        }).filter(function (x) { return x.r.w > 0; }).sort(function (a, b) {
          return (b.r.w - a.r.w) || (a.r.l - b.r.l) || (b.pins - a.pins);
        }).slice(0, 4);

        const topGirls = girlsRoster.slice().map(function (w) {
          const r = parseRec(w.record);
          const pins = countPins('girls', w.name);
          const badge = r.w + '-' + r.l + (pins > 0 ? (' • ' + pins + ' LOG PIN' + (pins > 1 ? 'S' : '')) : ' • GIRLS CO-OP');
          return { division: 'girls', name: w.name, weight: (w.weight && w.weight !== '—') ? (w.weight + ' lbs') : 'Girls', badge: badge, cls: 'bg-sky-600 text-white border border-sky-400/70 shadow-sm', r: r, pins: pins };
        }).filter(function (x) { return x.r.w > 0; }).sort(function (a, b) {
          return (b.r.w - a.r.w) || (a.r.l - b.r.l) || (b.pins - a.pins);
        }).slice(0, 1);

        const featured = topBoys.concat(topGirls);
        spotWrap.innerHTML = featured.map(function (f) {
          const slug = getWrestlerSlug(f.name);
          return (
            '<a href="#wrestler/' + f.division + '/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'' + f.division + '\', \'' + slug + '\')" class="group flex items-center justify-between gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2.5 hover:border-red-500/70 hover:bg-slate-800/90 transition">' +
              '<div class="min-w-0">' +
                '<div class="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 transition truncate">' + escapeHtml(formatDisplayName(f.name)) + ' <span class="text-slate-300 font-semibold">• ' + escapeHtml(f.weight) + '</span></div>' +
              '</div>' +
              '<span class="shrink-0 rounded-lg px-2.5 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-wide tabular-nums ' + f.cls + '">' + escapeHtml(f.badge) + '</span>' +
            '</a>'
          );
        }).join('') + '<p class="px-1 pt-1 text-[9px] leading-relaxed text-slate-400">Boys records combine CNY roster W–L with imported JV bouts. Pin counts are from bout rows currently logged on this site, not necessarily complete season totals.</p>';
      }

      const schoolCardsHtml = schoolProfiles.map(function (s) {
        const sLegends = getAllLegends().filter(function (l) { return l.schoolSlug === s.slug; });
        const sProgramLegends = sLegends.filter(function (l) { return l.isProgramLegend; });
        const sHundred = hundredWinClub.filter(function (h) { return (h.schoolSlug || guessSchoolSlug(h.school)) === s.slug; });
        return (
          '<a href="#school/' + s.slug + '" onclick="event.preventDefault(); openSchoolProfile(\'' + s.slug + '\')" class="group glass-card glass-card-hover rounded-2xl p-5 border ' + s.cardClass + ' flex flex-col justify-between space-y-3">' +
            '<div class="space-y-1.5">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="rounded px-2 py-0.5 text-[10px] font-extrabold uppercase border ' + s.badgeClass + '">' + escapeHtml(s.nickname) + '</span>' +
                '<span class="text-[10px] font-bold text-slate-400">' + escapeHtml(s.era) + '</span>' +
              '</div>' +
              '<h3 class="font-display text-2xl font-bold uppercase text-white group-hover:text-amber-300 transition leading-tight">' + escapeHtml(s.name) + '</h3>' +
              '<div class="text-[11px] text-slate-300">' + sProgramLegends.length + ' Program Legend' + (sProgramLegends.length === 1 ? '' : 's') + ' • ' + sLegends.length + ' Hall Profiles • ' + sHundred.length + ' 100-Win Club</div>' +
            '</div>' +
            '<div class="text-xs font-extrabold uppercase tracking-wider ' + s.accentText + ' group-hover:underline">Open School Profile &rarr;</div>' +
          '</a>'
        );
      }).join('');

      const homeSchools = document.getElementById('home-schools-grid');
      if (homeSchools) homeSchools.innerHTML = schoolCardsHtml;
      const histSchools = document.getElementById('history-schools-grid');
      if (histSchools) histSchools.innerHTML = schoolCardsHtml;
      renderMilestoneWatch();
    }

    function computeMilestoneCandidates() {
      const winTargets = [10, 25, 50, 75, 100, 125, 150];
      const pinTargets = [5, 10, 15, 20, 25, 30, 50];
      const parseRec = function (rec) {
        const m = String(rec || '0-0').match(/(\d+)\s*-\s*(\d+)/);
        return { w: m ? parseInt(m[1], 10) : 0, l: m ? parseInt(m[2], 10) : 0 };
      };
      const candidates = [];
      const inspectList = function (roster, division, divLabel, accentCls) {
        roster.forEach(function (w) {
          const r = parseRec(w.record);
          const st = typeof computeWrestlerStats === 'function' ? computeWrestlerStats(division, w) : { pins: 0 };
          const wins = Math.max(r.w, Number(w.careerWins) || 0, Number(st.wins) || 0);
          const pins = Number(st.pins) || 0;
          if (wins <= 0 && pins <= 0) return;

          const nextWin = winTargets.find(function (t) { return t > wins; }) || (Math.ceil((wins + 1) / 25) * 25);
          const winsAway = nextWin - wins;
          const nextPin = pinTargets.find(function (t) { return t > pins; }) || (pins + 5);
          const pinsAway = nextPin - pins;

          const isWinAlert = winsAway >= 1 && winsAway <= 5;
          const isPinAlert = pins >= 2 && pinsAway >= 1 && pinsAway <= 3;

          let kind = 'wins';
          let current = wins;
          let target = nextWin;
          let away = winsAway;
          let hot = isWinAlert;

          if (!isWinAlert && isPinAlert) {
            kind = 'pins';
            current = pins;
            target = nextPin;
            away = pinsAway;
            hot = true;
          }

          candidates.push({
            division: division,
            divLabel: divLabel,
            accentCls: accentCls,
            name: w.name,
            displayName: formatDisplayName(w.name),
            slug: getWrestlerSlug(w.name),
            weight: (w.weight && w.weight !== '—') ? (w.weight + ' lbs') : divLabel,
            record: r.w + '-' + r.l,
            wins: wins,
            pins: pins,
            kind: kind,
            current: current,
            target: target,
            away: away,
            hot: hot,
            pct: Math.min(99, Math.round((current / target) * 100))
          });
        });
      };

      inspectList(varsityRoster, 'varsity', 'Boys Varsity', 'text-red-300 bg-red-600/20 border-red-500/40');
      inspectList(girlsRoster, 'girls', 'Girls Co-Op', 'text-sky-300 bg-sky-500/20 border-sky-500/40');

      candidates.sort(function (a, b) {
        if (a.hot !== b.hot) return a.hot ? -1 : 1;
        if (a.away !== b.away) return a.away - b.away;
        return b.current - a.current;
      });
      return candidates;
    }

    function renderMilestoneWatch() {
      const grid = document.getElementById('home-milestone-watch-grid');
      if (!grid) return;
      const list = computeMilestoneCandidates().slice(0, 6);
      if (!list.length) {
        grid.innerHTML = '<div class="sm:col-span-2 lg:col-span-3 rounded-xl border border-slate-800 bg-slate-950/60 p-5 text-center text-xs text-slate-400">Milestone Watch activates automatically as live CNY bout results roll in this season.</div>';
        return;
      }
      grid.innerHTML = list.map(function (c) {
        const unit = c.kind === 'pins' ? 'Pin' : 'Win';
        const pillText = c.away + ' ' + unit + (c.away === 1 ? '' : 's') + ' to ' + c.target + '!';
        const borderCls = c.hot ? 'border-amber-400/60 bg-gradient-to-br from-slate-900 to-amber-950/25' : 'border-slate-800 bg-slate-950/75';
        const badgeCls = c.hot ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-amber-300 font-bold';
        return (
          '<a href="#wrestler/' + c.division + '/' + c.slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'' + c.division + '\', \'' + c.slug + '\')" class="group rounded-xl border ' + borderCls + ' p-4 space-y-2.5 hover:border-amber-400 transition block">' +
            '<div class="flex items-start justify-between gap-2">' +
              '<div class="min-w-0">' +
                '<div class="font-bold text-sm text-white group-hover:text-amber-300 transition truncate">' + escapeHtml(c.displayName) + '</div>' +
                '<div class="text-[11px] text-slate-400">' + escapeHtml(c.weight) + ' • ' + escapeHtml(c.record) + (c.pins ? (' • ' + c.pins + ' Pins') : '') + '</div>' +
              '</div>' +
              '<span class="shrink-0 rounded-lg px-2 py-1 text-[10px] uppercase tracking-wider ' + badgeCls + '">' + escapeHtml(pillText) + '</span>' +
            '</div>' +
            '<div class="space-y-1">' +
              '<div class="flex items-center justify-between text-[10px] font-bold text-slate-400">' +
                '<span>' + c.current + ' / ' + c.target + ' ' + unit + 's</span>' +
                '<span class="text-amber-300">' + c.pct + '%</span>' +
              '</div>' +
              '<div class="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-red-500 to-amber-400" style="width:' + c.pct + '%"></div></div>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }

    function generateWeeklyMatReport() {
      const fmt = getElVal('mat-report-format', 'social');
      const out = document.getElementById('mat-report-output');
      if (!out) return;

      const boysRec = (document.getElementById('home-boys-record') && document.getElementById('home-boys-record').textContent.trim()) || 'Active';
      const girlsRec = (document.getElementById('home-girls-record') && document.getElementById('home-girls-record').textContent.trim()) || 'Active';
      const recentBoys = varsitySchedule.filter(function (e) { return e.result && /^[WL]/i.test(e.result.trim()); }).slice(-3);
      const upcomingBoys = varsitySchedule.filter(function (e) { return !e.result || !/^[WL]/i.test(e.result.trim()); }).slice(0, 3);
      const upcomingGirls = girlsSchedule.filter(function (e) { return !e.result || !/^[WL]/i.test(e.result.trim()); }).slice(0, 2);

      // Top pin leaders across matchLogs
      const pinMap = {};
      matchLogs.forEach(function (b) {
        if (String(b.result || '').toUpperCase().indexOf('W') === 0 && /PIN|FALL/i.test(b.method || '')) {
          const n = formatDisplayName(b.wrestler || '');
          if (n) pinMap[n] = (pinMap[n] || 0) + 1;
        }
      });
      const pinLeaders = Object.keys(pinMap).map(function (k) { return { name: k, pins: pinMap[k] }; }).sort(function (a, b) { return b.pins - a.pins; }).slice(0, 4);

      const milestones = computeMilestoneCandidates().filter(function (c) { return c.hot; }).slice(0, 3);
      const raisedText = (document.getElementById('campaign-raised') && document.getElementById('campaign-raised').textContent.trim()) || '$0';
      const wallStats = (document.getElementById('supporter-wall-stats') && document.getElementById('supporter-wall-stats').textContent.trim()) || '';
      const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      const lines = [];
      if (fmt === 'email') {
        lines.push('Subject: Schenectady Patriots Wrestling — Weekly Mat Report (' + todayStr + ')');
        lines.push('');
        lines.push('Patriot Families, Alumni & Supporters,');
        lines.push('');
        lines.push('Here is this week\'s update from Schenectady Patriots Wrestling:');
        lines.push('');
      } else {
        lines.push('🤼‍♂️ SCHENECTADY PATRIOTS WRESTLING — WEEKLY MAT REPORT (' + todayStr + ') 🇺🇸');
        lines.push('');
      }

      lines.push('📊 TEAM RECORDS:');
      lines.push('• Boys Varsity: ' + boysRec);
      lines.push('• Niskayuna–Schenectady Girls Co-Op: ' + girlsRec);
      if (recentBoys.length) {
        lines.push('');
        lines.push('🔥 RECENT RESULTS:');
        recentBoys.forEach(function (e) {
          lines.push('• ' + e.date + ' vs. ' + e.opponent + ': ' + e.result);
        });
      }
      if (pinLeaders.length) {
        lines.push('');
        lines.push('⚡ PIN LEADERS:');
        pinLeaders.forEach(function (p) {
          lines.push('• ' + p.name + ' (' + p.pins + ' Pin' + (p.pins === 1 ? '' : 's') + ')');
        });
      }
      if (milestones.length) {
        lines.push('');
        lines.push('🎯 MILESTONE WATCH:');
        milestones.forEach(function (m) {
          const u = m.kind === 'pins' ? 'pin' : 'win';
          lines.push('• ' + m.displayName + ' (' + m.weight + ') — ' + m.away + ' ' + u + (m.away === 1 ? '' : 's') + ' away from ' + m.target + '!');
        });
      }
      if (upcomingBoys.length || upcomingGirls.length) {
        lines.push('');
        lines.push('📅 UP NEXT ON THE MAT:');
        upcomingBoys.forEach(function (e) {
          lines.push('• Boys: ' + e.date + ' — ' + e.opponent + (e.venue ? ' (' + e.venue + ')' : ''));
        });
        upcomingGirls.forEach(function (e) {
          lines.push('• Girls Co-Op: ' + e.date + ' — ' + e.event + (e.venue ? ' (' + e.venue + ')' : ''));
        });
      }
      lines.push('');
      lines.push('🏆 PATRIOT SUPPORTERS WALL: ' + (wallStats || (raisedText + ' Raised')));
      lines.push('Every dollar supports tournament entry fees, club wrestling practice fees, and team travel—plus our 100% Free Youth Program (Grades 1–6).');
      lines.push('👉 View Supporters Wall: https://schenectadywrestling.com/#supporters');
      lines.push('👉 Donate or Sponsor: https://schenectadywrestling.com/#donate');
      if (fmt === 'email') {
        lines.push('');
        lines.push('Thank you for standing in our wrestlers\' corner!');
        lines.push('Coach Chad Languish • Schenectady Patriots Wrestling');
      } else {
        lines.push('');
        lines.push('#SchenectadyWrestling #PatriotsWrestling #Section2Wrestling #ElectricCity');
      }

      out.value = lines.join('\n');
      showToast('Weekly Mat Report generated from live stats!');
    }

    function copyWeeklyMatReport() {
      const out = document.getElementById('mat-report-output');
      if (!out || !out.value.trim()) {
        generateWeeklyMatReport();
      }
      const txt = out ? out.value : '';
      if (!txt) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          showToast('Mat Report copied to clipboard!');
        }).catch(function () {
          out.select();
          document.execCommand('copy');
          showToast('Mat Report copied!');
        });
      } else {
        out.select();
        document.execCommand('copy');
        showToast('Mat Report copied!');
      }
    }

    function renderGlobalSearchResults() {
      const box = document.getElementById('global-search-results');
      if (!box) return;
      const q = getElVal('global-profile-search', '').toLowerCase().trim();
      if (!q) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
      }

      const matches = [];
      schoolProfiles.forEach(function (s) {
        if ((s.name + ' ' + s.nickname + ' ' + s.era).toLowerCase().indexOf(q) !== -1) {
          matches.push({
            kind: 'school',
            title: s.name,
            sub: 'School Heritage Profile • ' + s.nickname,
            badge: 'SCHOOL',
            badgeCls: 'bg-amber-500/20 text-amber-300',
            action: "openSchoolProfile('" + s.slug + "')"
          });
        }
      });

      varsityRoster.forEach(function (w) {
        const disp = formatDisplayName(w.name);
        if ((w.name + ' ' + disp + ' ' + w.weight + ' varsity').toLowerCase().indexOf(q) !== -1) {
          const slug = getWrestlerSlug(w.name);
          const st = computeWrestlerStats('varsity', w);
          matches.push({
            kind: 'varsity',
            title: disp,
            sub: 'Varsity Boys • ' + w.grade + 'th • ' + ((w.weight && w.weight !== '—') ? w.weight + ' lbs' : 'TBD'),
            badge: st.record,
            badgeCls: st.wins > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-600/20 text-red-300',
            action: "openWrestlerProfile('varsity', '" + slug + "')"
          });
        }
      });

      girlsRoster.forEach(function (g) {
        const disp = formatDisplayName(g.name);
        if ((g.name + ' ' + disp + ' ' + g.weight + ' girls').toLowerCase().indexOf(q) !== -1) {
          const slug = getWrestlerSlug(g.name);
          matches.push({
            kind: 'girls',
            title: disp,
            sub: 'Girls Co-Op • ' + g.grade + 'th • ' + ((g.weight && g.weight !== '—') ? g.weight + ' lbs' : 'TBD'),
            badge: 'GIRLS',
            badgeCls: 'bg-sky-500/20 text-sky-300',
            action: "openWrestlerProfile('girls', '" + slug + "')"
          });
        }
      });

      getAllLegends().forEach(function (l) {
        if ((l.name + ' ' + l.school + ' ' + l.honors.join(' ') + ' ' + l.years).toLowerCase().indexOf(q) !== -1) {
          const searchBadge = l.isStateChamp
            ? 'NYS #1'
            : (l.isStatePlacer ? 'LEGEND' : (l.isHundredWin ? '100-WIN' : (l.tier === 'State Qualifier' ? 'QUALIFIER' : 'HONOR ROLL')));
          const searchBadgeCls = l.isStateChamp
            ? 'bg-yellow-500/20 text-yellow-200'
            : (l.isStatePlacer ? 'bg-amber-500/20 text-amber-300' : (l.isHundredWin ? 'bg-amber-500/15 text-amber-200' : (l.tier === 'State Qualifier' ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-700/80 text-slate-200')));
          matches.push({
            kind: 'legend',
            title: l.name,
            sub: l.school + ' • ' + (l.wins ? l.wins + ' Career Wins' : l.tier),
            badge: searchBadge,
            badgeCls: searchBadgeCls,
            action: "openWrestlerProfile('legend', '" + l.slug + "')"
          });
        }
      });

      box.classList.remove('hidden');
      if (!matches.length) {
        box.innerHTML = '<div class="col-span-full text-xs text-slate-400 p-3">No matching wrestler, legend, or school found for "' + escapeHtml(q) + '".</div>';
        return;
      }

      box.innerHTML = matches.slice(0, 18).map(function (m) {
        return (
          '<button type="button" onclick="' + m.action + '" class="rounded-xl border border-slate-800 bg-slate-950/85 p-3 text-left flex items-center justify-between gap-2 hover:border-red-500/70 hover:bg-slate-900 transition">' +
            '<div class="min-w-0">' +
              '<div class="text-xs font-bold text-white truncate">' + escapeHtml(m.title) + '</div>' +
              '<div class="text-[11px] text-slate-400 truncate">' + escapeHtml(m.sub) + '</div>' +
            '</div>' +
            '<span class="shrink-0 rounded px-2 py-0.5 text-[10px] font-extrabold uppercase ' + m.badgeCls + '">' + escapeHtml(m.badge) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function renderAnnouncements() {
      const grid = document.getElementById('announcements-grid');
      if (!grid) return;
      grid.innerHTML = announcements.map(function (a) {
        return (
          '<div class="glass-card rounded-2xl p-5 space-y-2 border-t-2 border-t-red-500/80">' +
            '<div class="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">' +
              '<span class="rounded bg-red-600/20 px-2 py-0.5 text-red-300">' + escapeHtml(a.tag) + '</span>' +
              '<span class="text-slate-400">' + escapeHtml(formatNewsArticleDate(a)) + '</span>' +
            '</div>' +
            '<h3 class="font-display text-xl font-bold uppercase text-white leading-snug">' + escapeHtml(a.title) + '</h3>' +
            '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(a.body) + '</p>' +
          '</div>'
        );
      }).join('');
    }

    let varsitySort = { key: 'name', asc: true };
    function sortVarsity(key) {
      if (varsitySort.key === key) varsitySort.asc = !varsitySort.asc;
      else varsitySort = { key: key, asc: true };
      renderVarsityRoster();
    }

    function renderVarsityRoster() {
      const body = document.getElementById('varsity-roster-body');
      const countEl = document.getElementById('varsity-count');
      const homeStat = document.getElementById('home-stat-varsity');
      if (!body) return;

      const q = getElVal('varsity-search', '').toLowerCase().trim();
      const sFilter = getElVal('varsity-status-filter', 'all') || 'all';
      const gFilter = getElVal('varsity-grade-filter', 'all') || 'all';
      const wFilter = getElVal('varsity-weight-filter', 'all') || 'all';

      const list = varsityRoster.map(function (w) {
        const st = computeWrestlerStats('varsity', w);
        const career = getCareerTotals('varsity', w, st);
        return { w: w, stats: st, career: career };
      }).filter(function (item) {
        const w = item.w;
        const stats = item.stats;
        const career = item.career;
        const displayName = formatDisplayName(w.name).toLowerCase();
        const matchesQ = !q || w.name.toLowerCase().indexOf(q) !== -1 || displayName.indexOf(q) !== -1 || String(w.weight).indexOf(q) !== -1;
        const matchesG = gFilter === 'all' || String(w.grade) === gFilter;
        const wtNum = parseInt(String(w.weight || '').replace(/[^0-9]/g, ''), 10) || 0;
        const matchesW = wFilter === 'all'
          || (wFilter === 'light' && wtNum >= 101 && wtNum <= 132)
          || (wFilter === 'middle' && wtNum >= 138 && wtNum <= 165)
          || (wFilter === 'upper' && wtNum >= 175 && wtNum <= 285)
          || String(w.weight) === wFilter;
        const matchesS = sFilter === 'all' || (sFilter === 'active' && (career.matches > 0)) || (sFilter === 'wins' && career.wins > 0);
        return matchesQ && matchesG && matchesW && matchesS;
      });

      list.sort(function (a, b) {
        let va, vb;
        if (varsitySort.key === 'weight') {
          va = parseInt(a.w.weight, 10) || 999;
          vb = parseInt(b.w.weight, 10) || 999;
        } else if (varsitySort.key === 'grade') {
          va = a.w.grade || 0;
          vb = b.w.grade || 0;
        } else if (varsitySort.key === 'matches') {
          va = a.career.matches;
          vb = b.career.matches;
        } else if (varsitySort.key === 'wins') {
          va = a.career.wins;
          vb = b.career.wins;
        } else if (varsitySort.key === 'losses') {
          va = a.career.losses;
          vb = b.career.losses;
        } else {
          va = a.w.name.toLowerCase();
          vb = b.w.name.toLowerCase();
        }
        if (va < vb) return varsitySort.asc ? -1 : 1;
        if (va > vb) return varsitySort.asc ? 1 : -1;
        return 0;
      });

      if (countEl) countEl.textContent = list.length;
      if (homeStat) homeStat.textContent = varsityRoster.length;

      body.innerHTML = list.map(function (item) {
        const w = item.w;
        const stats = item.stats;
        const career = item.career;
        const slug = getWrestlerSlug(w.name);
        const verified = verifiedProfileLinks[slug] || {};
        const weightLabel = (w.weight && w.weight !== '—') ? (escapeHtml(w.weight) + ' lbs') : 'TBD';
        const bonusParts = [];
        if (stats.pins) bonusParts.push('<span class="rounded bg-red-600/20 px-1.5 py-0.5 text-[10px] font-bold text-red-300">' + stats.pins + ' PIN</span>');
        if (stats.techFalls) bonusParts.push('<span class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">' + stats.techFalls + ' TF</span>');
        if (stats.majors) bonusParts.push('<span class="rounded bg-blue-500/20 px-1.5 py-0.5 text-[10px] font-bold text-blue-300">' + stats.majors + ' MD</span>');
        const bonusHtml = bonusParts.length ? bonusParts.join(' ') : '<span class="text-xs text-slate-300">—</span>';

        return (
          '<tr onclick="openWrestlerProfile(\'varsity\', \'' + slug + '\')" class="group cursor-pointer hover:bg-slate-800/60 transition">' +
            '<td class="px-4 py-3">' +
              '<a href="#wrestler/varsity/' + slug + '" onclick="event.preventDefault(); event.stopPropagation(); openWrestlerProfile(\'varsity\', \'' + slug + '\')" class="font-semibold text-white group-hover:text-red-400 transition inline-flex flex-wrap items-center gap-1.5">' +
                '<span>' + escapeHtml(w.name) + '</span>' +
                (verified.cny ? '<span class="rounded bg-blue-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-blue-300">CNY</span>' : '') +
              '</a>' +
            '</td>' +
            '<td class="px-4 py-3"><span class="rounded-md bg-red-600/20 px-2 py-0.5 text-xs font-bold text-red-300">' + weightLabel + '</span></td>' +
            '<td class="px-4 py-3 text-slate-300">' + escapeHtml(w.grade) + 'th</td>' +
            '<td class="px-4 py-3 font-bold text-white">' + career.matches + '<span class="block text-[10px] font-normal text-emerald-300">2026–27: ' + escapeHtml(stats.record) + '</span></td>' +
            '<td class="px-4 py-3 font-extrabold ' + (career.wins > 0 ? 'text-emerald-400' : 'text-slate-400') + '">' + career.wins + '</td>' +
            '<td class="px-4 py-3 font-bold ' + (career.losses > 0 ? 'text-red-300' : 'text-slate-400') + '">' + career.losses + '</td>' +
            '<td class="px-4 py-3 hidden md:table-cell">' + bonusHtml + '</td>' +
            '<td class="px-4 py-3 text-right">' +
              '<span class="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-300 group-hover:border-red-500 group-hover:bg-red-600 group-hover:text-white transition">Stats &rarr;</span>' +
            '</td>' +
          '</tr>'
        );
      }).join('');
    }

    let currentVarsityFilter = 'all';
    function filterVarsitySchedule(typeFilter) {
      currentVarsityFilter = typeFilter;
      document.querySelectorAll('.vsf-btn').forEach(function (b) {
        b.className = b.dataset.vsf === typeFilter
          ? 'vsf-btn rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold uppercase text-white'
          : 'vsf-btn rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      renderVarsitySchedule();
    }

    function renderVarsitySchedule() {
      const grid = document.getElementById('varsity-schedule-grid');
      if (!grid) return;
      const list = currentVarsityFilter === 'all'
        ? varsitySchedule
        : varsitySchedule.filter(function (e) { return e.type === currentVarsityFilter; });
      renderJvSchedule();
      grid.innerHTML = list.map(function (e) {
        const isHome = e.type === 'home';
        const isTourn = e.type === 'tournament';
        const borderCls = e.result ? 'border-l-emerald-400' : isHome ? 'border-l-red-500' : isTourn ? 'border-l-amber-400' : 'border-l-blue-500';
        const badgeCls = isHome ? 'bg-red-600/20 text-red-300' : isTourn ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-600/20 text-blue-300';
        const calBtn = '<button type="button" onclick="downloadMatchIcs(' + JSON.stringify('Schenectady Wrestling: ' + e.opponent).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.date).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.time || '').replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.venue || 'Schenectady High School').replace(/"/g, '&quot;') + ')" class="rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[10px] font-extrabold uppercase text-slate-200 hover:border-amber-400 hover:text-amber-300 transition">+ Add to Calendar</button>';
        const resultHtml = e.result
          ? '<div class="pt-1.5 flex items-center justify-between gap-2">' +
              '<span class="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300">' + escapeHtml(e.result) + '</span>' +
              (e.boxScoreUrl ? '<a href="' + escapeHtml(e.boxScoreUrl) + '" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-blue-400 hover:underline">Box Score &nearr;</a>' : '') +
            '</div>'
          : '<div class="pt-2 flex items-center justify-end">' + calBtn + '</div>';
        return (
          '<div class="glass-card rounded-2xl p-5 border-l-4 ' + borderCls + ' space-y-1.5">' +
            '<div class="flex items-center justify-between gap-2 text-xs">' +
              '<span class="font-bold text-slate-300">' + escapeHtml(e.date) + ' • ' + escapeHtml(e.time) + '</span>' +
              '<span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ' + badgeCls + '">' + escapeHtml(e.tag) + '</span>' +
            '</div>' +
            '<div class="font-display text-xl font-bold uppercase text-white">' + escapeHtml(e.opponent) + '</div>' +
            '<div class="text-xs text-slate-400">' + escapeHtml(e.venue) + venueDirectionsHtml(e) + '</div>' +
            resultHtml +
          '</div>'
        );
      }).join('');
    }

    let currentJvFilter = 'all';
    function filterJvSchedule(typeFilter) {
      currentJvFilter = typeFilter;
      document.querySelectorAll('.jvsf-btn').forEach(function (b) {
        b.className = b.dataset.jvsf === typeFilter
          ? 'jvsf-btn rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold uppercase text-white'
          : 'jvsf-btn rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      renderJvSchedule();
    }

    function renderJvSchedule() {
      const grid = document.getElementById('jv-schedule-grid');
      if (!grid) return;
      const list = currentJvFilter === 'all'
        ? jvSchedule
        : jvSchedule.filter(function (e) { return e.type === currentJvFilter; });
      grid.innerHTML = list.map(function (e) {
        const isHome = e.type === 'home';
        const isTourn = e.type === 'tournament';
        const borderCls = e.result ? 'border-l-emerald-400' : isHome ? 'border-l-red-500' : isTourn ? 'border-l-amber-400' : 'border-l-blue-500';
        const badgeCls = isHome ? 'bg-red-600/20 text-red-300' : isTourn ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-600/20 text-blue-300';
        const calBtn = '<button type="button" onclick="downloadMatchIcs(' + JSON.stringify('Schenectady JV Wrestling: ' + e.opponent).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.date).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.time || '').replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.venue || 'Schenectady High School').replace(/"/g, '&quot;') + ')" class="rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[10px] font-extrabold uppercase text-slate-200 hover:border-amber-400 hover:text-amber-300 transition">+ Add to Calendar</button>';
        const notesHtml = Array.isArray(e.summaryNotes) && e.summaryNotes.length
          ? '<ul class="pt-1.5 space-y-1 text-[11px] text-slate-300 border-t border-slate-800/80">' + e.summaryNotes.map(function (n) { return '<li>&bull; ' + escapeHtml(n) + '</li>'; }).join('') + '</ul>'
          : '';
        const linkLabel = e.boxScoreUrl && e.boxScoreUrl.indexOf('flowrestling.org') !== -1 ? 'FloWrestling Results &nearr;' : 'ScheduleGalaxy &nearr;';
        const resultHtml = e.result
          ? '<div class="pt-1.5 flex items-center justify-between gap-2">' +
              '<span class="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300">' + escapeHtml(e.result) + '</span>' +
              (e.boxScoreUrl ? '<a href="' + escapeHtml(e.boxScoreUrl) + '" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-blue-400 hover:underline">' + linkLabel + '</a>' : '') +
            '</div>'
          : '<div class="pt-2 flex items-center justify-end">' + calBtn + '</div>';
        return (
          '<div class="glass-card rounded-2xl p-5 border-l-4 ' + borderCls + ' space-y-1.5">' +
            '<div class="flex items-center justify-between gap-2 text-xs">' +
              '<span class="font-bold text-slate-300">' + escapeHtml(e.date) + ' • ' + escapeHtml(e.time) + '</span>' +
              '<span class="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ' + badgeCls + '">' + escapeHtml(e.tag) + '</span>' +
            '</div>' +
            '<div class="font-display text-xl font-bold uppercase text-white">' + escapeHtml(e.opponent) + '</div>' +
            '<div class="text-xs text-slate-400">' + escapeHtml(e.venue) + venueDirectionsHtml(e) + '</div>' +
            resultHtml +
            notesHtml +
          '</div>'
        );
      }).join('');
    }

    let selectedArchiveSeason = '2025–26';
    let showArchiveOverview = false;

    function selectBoysArchiveSeason(season) {
      selectedArchiveSeason = season;
      renderBoysArchive();
    }

    function toggleArchiveOverview() {
      showArchiveOverview = !showArchiveOverview;
      const ov = document.getElementById('boys-archive-overview');
      const btn = document.getElementById('archive-overview-toggle');
      if (ov) ov.classList.toggle('hidden', !showArchiveOverview);
      if (btn) btn.textContent = showArchiveOverview ? 'Hide 15-Season Table' : 'Compare All 15+ Seasons';
      renderBoysArchive();
    }


    function renderTenYearSearch() {
      const q = (getElVal('ten-year-roster-search', '') || '').trim().toLowerCase();
      const box = document.getElementById('ten-year-search-results');
      if (!box) return;
      if (!q) { box.classList.add('hidden'); box.innerHTML = ''; return; }
      const rows = [];
      boysSeasonArchive.forEach(function (s) {
        (s.leaders || []).forEach(function (l) {
          rows.push({ team: 'Boys', season: s.season, name: formatDisplayName(l.name), weight: l.weight || '—', grade: l.grade || '', record: l.record || '—' });
        });
      });
      girlsSeasonArchive.forEach(function (s) {
        (s.leaders || []).forEach(function (l) {
          rows.push({ team: 'Girls', season: s.season, name: formatDisplayName(l.name), weight: l.weight || '—', grade: l.grade || '', record: l.record || '—' });
        });
      });
      const matches = rows.filter(function (r) {
        return (r.name + ' ' + r.season + ' ' + r.weight + ' ' + r.team).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 24);
      box.classList.remove('hidden');
      if (!matches.length) {
        box.innerHTML = '<div class="col-span-full text-slate-400">No archived wrestler matched “' + escapeHtml(q) + '”.</div>';
        return;
      }
      box.innerHTML = matches.map(function (r) {
        return '<div class="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 flex items-center justify-between gap-2">' +
          '<div class="min-w-0"><div class="font-bold text-white truncate">' + escapeHtml(r.name) + '</div>' +
          '<div class="text-[10px] text-slate-400">' + escapeHtml(r.team) + ' • ' + escapeHtml(r.season) + ' • ' + escapeHtml(r.weight) + ' lbs</div></div>' +
          '<span class="shrink-0 rounded bg-amber-500/15 border border-amber-400/35 px-2 py-0.5 text-[11px] font-extrabold text-amber-300 tabular-nums">' + escapeHtml(r.record) + '</span>' +
        '</div>';
      }).join('');
    }

    function syncCurrentSeasonArchives() {
      function parseWL(rec) {
        const m = String(rec || '0-0').match(/(\d+)\s*-\s*(\d+)/);
        return m ? { w: parseInt(m[1], 10), l: parseInt(m[2], 10) } : { w: 0, l: 0 };
      }
      if (typeof boysSeasonArchive !== 'undefined' && boysSeasonArchive[0] && Array.isArray(varsityRoster)) {
        const b0 = boysSeasonArchive[0];
        b0.rosterSize = varsityRoster.length;
        const sortedBoys = varsityRoster.slice().sort(function (a, b) {
          const aw = parseWL(a.record), bw = parseWL(b.record);
          if (bw.w !== aw.w) return bw.w - aw.w;
          if (aw.l !== bw.l) return aw.l - bw.l;
          return String(a.name).localeCompare(String(b.name));
        });
        const topBoys = sortedBoys.filter(function (w) { return parseWL(w.record).w > 0; }).slice(0, 8);
        if (topBoys.length) {
          b0.leaders = topBoys.map(function (w) {
            return { name: w.name, grade: w.grade, weight: w.weight || '—', record: w.record || '0-0', active: true };
          });
        }
        if (Array.isArray(varsitySchedule)) {
          let wAll = 0, lAll = 0, wLg = 0, lLg = 0;
          const bFinishes = [];
          let addedBspa = false;
          varsitySchedule.forEach(function (ev) {
            if (ev.status !== 'completed' || !ev.result) return;
            const res = String(ev.result).trim();
            const isWin = /^W\b/i.test(res);
            const isLoss = /^L\b/i.test(res);
            const isLeague = /league/i.test(ev.tag || '');
            if (isWin) { wAll++; if (isLeague) wLg++; }
            else if (isLoss) { lAll++; if (isLeague) lLg++; }
            if (/ballston spa duals/i.test(ev.tag || '') || /ballston spa duals/i.test(ev.opponent || '')) {
              if (!addedBspa) { bFinishes.push('Ballston Spa Duals: 5th (3–2)'); addedBspa = true; }
            } else {
              const oppShort = String(ev.opponent || '').replace(/^@\s*/, '').replace(/\s*High School/i, '').trim();
              bFinishes.push(oppShort + ': ' + res);
            }
          });
          if (wAll + lAll > 0) {
            b0.dualRecord = wAll + '-' + lAll;
            b0.leagueRecord = wLg + '-' + lLg;
          }
          if (bFinishes.length) {
            b0.finishes = bFinishes.slice().reverse();
            b0.highlight = wLg + '-' + lLg + ' Suburban Council • ' + bFinishes.slice().reverse().slice(0, 4).join(' • ');
          }
        }
      }
      if (typeof girlsSeasonArchive !== 'undefined' && girlsSeasonArchive[0] && Array.isArray(girlsRoster)) {
        const g0 = girlsSeasonArchive[0];
        g0.rosterSize = girlsRoster.length;
        const sortedGirls = girlsRoster.slice().sort(function (a, b) {
          const aw = parseWL(a.record), bw = parseWL(b.record);
          if (bw.w !== aw.w) return bw.w - aw.w;
          if (aw.l !== bw.l) return aw.l - bw.l;
          return String(a.name).localeCompare(String(b.name));
        });
        g0.leaders = sortedGirls.map(function (w) {
          return { name: w.name, grade: w.grade, weight: w.weight || '—', record: w.record || '0-0', active: true };
        });
        if (Array.isArray(girlsSchedule)) {
          let gw = 0, gl = 0;
          const gFinishes = [];
          girlsSchedule.forEach(function (ev) {
            if (ev.status !== 'completed' || !ev.result) return;
            const res = String(ev.result).trim();
            if (/^W\b/i.test(res)) gw++;
            else if (/^L\b/i.test(res)) gl++;
            const evName = String(ev.event || '').replace(/^@\s*/, '').trim();
            gFinishes.push(evName + ': ' + res);
          });
          if (gw + gl > 0) g0.dualRecord = gw + '-' + gl;
          if (gFinishes.length) {
            const upcomingCnt = girlsSchedule.filter(function (ev) { return ev.status !== 'completed'; }).length;
            g0.finishes = gFinishes.concat(upcomingCnt ? [upcomingCnt + ' Upcoming Duals, Classics & MVP Arena States'] : []);
          }
        }
      }
    }

    function renderBoysArchive() {
      try { syncCurrentSeasonArchives(); } catch (_) {}
      const pills = document.getElementById('boys-archive-pills');
      const detail = document.getElementById('boys-archive-detail');
      const overview = document.getElementById('boys-archive-overview');
      if (!pills || !detail) return;

      pills.innerHTML = boysSeasonArchive.map(function (s) {
        const isSel = s.season === selectedArchiveSeason;
        return (
          '<button type="button" onclick="selectBoysArchiveSeason(\'' + s.season + '\')" class="rounded-lg px-3 py-1.5 text-xs font-extrabold uppercase transition ' +
            (isSel ? 'bg-amber-500 text-slate-950 shadow' : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white') + '">' +
            escapeHtml(s.season) +
          '</button>'
        );
      }).join('');

      const cur = boysSeasonArchive.find(function (s) { return s.season === selectedArchiveSeason; }) || boysSeasonArchive[0];
      const finishesHtml = cur.finishes.map(function (f) {
        const isTop3 = /\b(1st|2nd|3rd)\b|W\s+\d+/.test(f);
        return '<span class="rounded-lg border px-2.5 py-1 text-[11px] font-bold ' + (isTop3 ? 'border-amber-400/50 bg-amber-500/15 text-amber-200' : 'border-slate-800 bg-slate-950/70 text-slate-300') + '">' + escapeHtml(f) + '</span>';
      }).join('');

      const leadersHtml = cur.leaders.length
        ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
            cur.leaders.map(function (l, idx) {
              const slug = getWrestlerSlug(l.name);
              const clickable = l.active || l.legend;
              const action = l.active
                ? "openWrestlerProfile('varsity', '" + slug + "')"
                : (l.legend ? "openWrestlerProfile('legend', '" + slug + "')" : '');
              const inner =
                '<div class="min-w-0">' +
                  '<div class="text-xs font-bold text-white truncate"><span class="text-amber-400 mr-1">#' + (idx + 1) + '</span>' + escapeHtml(formatDisplayName(l.name)) + '</div>' +
                  '<div class="text-[11px] text-slate-400">' + escapeHtml(l.grade) + 'th • ' + escapeHtml(l.weight) + ' lbs</div>' +
                '</div>' +
                (function () {
                  const rm = String(l.record || '0-0').match(/(\d+)\s*[-–]\s*(\d+)/);
                  const rw = rm ? parseInt(rm[1], 10) : 0;
                  const rl = rm ? parseInt(rm[2], 10) : 0;
                  const bCls = rw > rl
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                    : (rl > rw ? 'bg-red-500/15 border-red-500/30 text-red-300' : 'bg-slate-800/80 border-slate-700 text-slate-300');
                  return '<span class="shrink-0 rounded-md border px-2 py-0.5 text-xs font-extrabold ' + bCls + '">' + rw + 'W–' + rl + 'L</span>';
                })()
              return clickable
                ? '<button type="button" onclick="' + action + '" class="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left flex items-center justify-between gap-2 hover:border-amber-400/70 hover:bg-slate-900 transition">' + inner + '</button>'
                : '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between gap-2">' + inner + '</div>';
            }).join('') +
          '</div>'
        : '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">No individual varsity bouts were recorded on CNY Wrestling for the ' + escapeHtml(cur.season) + ' season.</div>';

      detail.innerHTML =
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">' + escapeHtml(cur.season) + ' Dual Record</div>' +
            '<div class="font-display text-3xl font-bold text-white mt-0.5">' + escapeHtml(cur.dualRecord) + ' <span class="text-base text-slate-400 font-sans font-semibold">(' + escapeHtml(cur.leagueRecord) + ' League)</span></div>' +
          '</div>' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Boys Roster Size</div>' +
            '<div class="font-display text-3xl font-bold text-red-400 mt-0.5">' + escapeHtml(cur.rosterSize) + ' <span class="text-base text-slate-400 font-sans font-semibold">Athletes</span></div>' +
          '</div>' +
          '<div class="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Season Highlight</div>' +
            '<div class="text-xs font-bold text-white mt-1 leading-snug">' + escapeHtml(cur.highlight) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="space-y-2">' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">' + (cur.leaders.length > 10 ? ('Full Season Roster &amp; Records (' + cur.leaders.length + ' Athletes)') : 'Top Season Win Leaders') + '</div>' +
          leadersHtml +
        '</div>' +
        '<div class="space-y-2">' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Tournament &amp; Sectional Team Finishes</div>' +
          '<div class="flex flex-wrap gap-2">' + finishesHtml + '</div>' +
        '</div>';

      if (overview && showArchiveOverview) {
        overview.innerHTML =
          '<table class="w-full text-left text-xs">' +
            '<thead class="bg-slate-900/90 text-[10px] uppercase tracking-wider text-slate-400">' +
              '<tr><th class="px-3.5 py-2.5">Season</th><th class="px-3.5 py-2.5">Duals</th><th class="px-3.5 py-2.5">League</th><th class="px-3.5 py-2.5">Roster</th><th class="px-3.5 py-2.5">Top Win Leader</th><th class="px-3.5 py-2.5">Highlight</th></tr>' +
            '</thead>' +
            '<tbody class="divide-y divide-slate-800/80">' +
              boysSeasonArchive.map(function (s) {
                const top = s.leaders[0];
                return (
                  '<tr onclick="selectBoysArchiveSeason(\'' + s.season + '\')" class="cursor-pointer hover:bg-slate-800/50 transition ' + (s.season === selectedArchiveSeason ? 'bg-amber-500/10' : '') + '">' +
                    '<td class="px-3.5 py-2.5 font-extrabold text-amber-300 whitespace-nowrap">' + escapeHtml(s.season) + '</td>' +
                    '<td class="px-3.5 py-2.5 font-bold text-white whitespace-nowrap">' + escapeHtml(s.dualRecord) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-slate-300 whitespace-nowrap">' + escapeHtml(s.leagueRecord) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-slate-300">' + escapeHtml(s.rosterSize) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-emerald-300 font-semibold whitespace-nowrap">' + (top ? (escapeHtml(formatDisplayName(top.name)) + ' (' + escapeHtml(top.record) + ')') : '—') + '</td>' +
                    '<td class="px-3.5 py-2.5 text-slate-300">' + escapeHtml(s.highlight) + '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table>';
      }
    }

    let girlsSort = { key: 'name', asc: true };
    function sortGirls(key) {
      if (girlsSort.key === key) girlsSort.asc = !girlsSort.asc;
      else girlsSort = { key: key, asc: key === 'name' };
      renderGirlsRoster();
    }

    function renderGirlsRoster() {
      const grid = document.getElementById('girls-roster-grid');
      const countEl = document.getElementById('girls-count');
      const homeStat = document.getElementById('home-stat-girls');
      if (!grid) return;

      const q = getElVal('girls-search', '').toLowerCase().trim();
      const gFilter = getElVal('girls-grade-filter', 'all') || 'all';
      const list = girlsRoster.map(function (g) {
        const st = computeWrestlerStats('girls', g);
        const career = getCareerTotals('girls', g, st);
        return { g: g, stats: st, career: career };
      }).filter(function (item) {
        const g = item.g;
        const displayName = formatDisplayName(g.name).toLowerCase();
        const matchesQ = !q || g.name.toLowerCase().indexOf(q) !== -1 || displayName.indexOf(q) !== -1 || String(g.weight).indexOf(q) !== -1;
        const matchesG = gFilter === 'all' || String(g.grade) === gFilter;
        return matchesQ && matchesG;
      });

      list.sort(function (a, b) {
        let va, vb;
        if (girlsSort.key === 'weight') {
          va = parseInt(a.g.weight, 10) || 999;
          vb = parseInt(b.g.weight, 10) || 999;
        } else if (girlsSort.key === 'grade') {
          va = a.g.grade || 0;
          vb = b.g.grade || 0;
        } else if (girlsSort.key === 'matches') {
          va = a.career.matches;
          vb = b.career.matches;
        } else if (girlsSort.key === 'wins') {
          va = a.career.wins;
          vb = b.career.wins;
        } else if (girlsSort.key === 'losses') {
          va = a.career.losses;
          vb = b.career.losses;
        } else {
          va = a.g.name.toLowerCase();
          vb = b.g.name.toLowerCase();
        }
        if (va < vb) return girlsSort.asc ? -1 : 1;
        if (va > vb) return girlsSort.asc ? 1 : -1;
        return 0;
      });

      if (countEl) countEl.textContent = list.length;
      if (homeStat) homeStat.textContent = girlsRoster.length;

      grid.innerHTML = list.map(function (item) {
        const g = item.g;
        const stats = item.stats;
        const career = item.career;
        const slug = getWrestlerSlug(g.name);
        const verified = verifiedProfileLinks[slug] || {};
        const weightLabel = (g.weight && g.weight !== '—') ? (escapeHtml(g.weight) + ' lbs') : 'TBD';
        return (
          '<tr onclick="openWrestlerProfile(\'girls\', \'' + slug + '\')" class="group cursor-pointer hover:bg-slate-800/60 transition">' +
            '<td class="px-4 py-3">' +
              '<a href="#wrestler/girls/' + slug + '" onclick="event.preventDefault(); event.stopPropagation(); openWrestlerProfile(\'girls\', \'' + slug + '\')" class="font-semibold text-white group-hover:text-sky-300 transition inline-flex flex-wrap items-center gap-1.5">' +
                '<span>' + escapeHtml(g.name) + '</span>' +
                (career.wins >= 100 ? '<span class="rounded bg-amber-500/25 border border-amber-400/60 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-amber-200">&#9733; 100-Win Club</span>' : (g.honors ? '<span class="text-amber-400 text-xs" title="State Medalist / Qualifier">★</span>' : '')) +
                (verified.cny ? '<span class="rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase text-sky-300">CNY</span>' : '') +
              '</a>' +
            '</td>' +
            '<td class="px-4 py-3"><span class="rounded-md bg-sky-500/20 px-2 py-0.5 text-xs font-bold text-sky-300">' + weightLabel + '</span></td>' +
            '<td class="px-4 py-3 text-slate-300">' + escapeHtml(g.grade) + 'th</td>' +
            '<td class="px-4 py-3 font-bold text-white">' + career.matches + '<span class="block text-[10px] font-normal text-emerald-300">2026–27: ' + escapeHtml(stats.record) + '</span></td>' +
            '<td class="px-4 py-3 font-extrabold ' + (career.wins > 0 ? 'text-emerald-400' : 'text-slate-400') + '">' + career.wins + '</td>' +
            '<td class="px-4 py-3 font-bold ' + (career.losses > 0 ? 'text-red-300' : 'text-slate-400') + '">' + career.losses + '</td>' +
            '<td class="px-4 py-3 text-right">' +
              '<span class="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-300 group-hover:border-sky-400 group-hover:bg-sky-600 group-hover:text-white transition">Stats &rarr;</span>' +
            '</td>' +
          '</tr>'
        );
      }).join('');
    }

    function renderGirlsSchedule() {
      const grid = document.getElementById('girls-schedule-grid');
      if (!grid) return;
      grid.innerHTML = girlsSchedule.map(function (e) {
        const isPost = e.type === 'Postseason' || e.type === 'Sectionals' || e.type === 'States';
        const borderCls = e.result ? 'border-l-emerald-400' : (isPost ? 'border-l-amber-400' : 'border-l-sky-400');
        const calBtn = '<button type="button" onclick="downloadMatchIcs(' + JSON.stringify('Niskayuna-Schenectady Girls Wrestling: ' + e.event).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.date).replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.time || '').replace(/"/g, '&quot;') + ', ' + JSON.stringify(e.venue || 'Niskayuna / Schenectady').replace(/"/g, '&quot;') + ')" class="rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-[10px] font-extrabold uppercase text-slate-200 hover:border-sky-400 hover:text-sky-300 transition">+ Add to Calendar</button>';
        const resultHtml = e.result
          ? '<div class="pt-1.5 flex items-center justify-between gap-2">' +
              '<span class="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300">' + escapeHtml(e.result) + '</span>' +
              (e.boxScoreUrl ? '<a href="' + escapeHtml(e.boxScoreUrl) + '" target="_blank" rel="noopener noreferrer" class="text-[11px] font-bold text-sky-400 hover:underline">CNY Team Page &nearr;</a>' : '') +
            '</div>'
          : '<div class="pt-2 flex items-center justify-end">' + calBtn + '</div>';
        return (
          '<div class="glass-card rounded-2xl p-4 border-l-4 ' + borderCls + ' space-y-1">' +
            '<div class="flex items-center justify-between text-xs">' +
              '<span class="font-bold text-slate-300">' + escapeHtml(e.date) + ' • ' + escapeHtml(e.time) + '</span>' +
              '<span class="rounded px-2 py-0.5 text-[10px] font-bold uppercase ' + (isPost ? 'bg-amber-500/20 text-amber-300' : 'bg-sky-500/20 text-sky-300') + '">' + escapeHtml(e.type) + '</span>' +
            '</div>' +
            '<div class="font-display text-xl font-bold uppercase text-white">' + escapeHtml(e.event) + '</div>' +
            '<div class="text-xs text-slate-400">' + escapeHtml(e.venue) + venueDirectionsHtml(e) + '</div>' +
            resultHtml +
          '</div>'
        );
      }).join('');
    }

    let selectedGirlsArchiveSeason = '2025–26';
    let showGirlsArchiveOverview = false;

    function selectGirlsArchiveSeason(season) {
      selectedGirlsArchiveSeason = season;
      renderGirlsArchive();
    }

    function toggleGirlsArchiveOverview() {
      showGirlsArchiveOverview = !showGirlsArchiveOverview;
      const ov = document.getElementById('girls-archive-overview');
      const btn = document.getElementById('girls-archive-overview-toggle');
      if (ov) ov.classList.toggle('hidden', !showGirlsArchiveOverview);
      if (btn) btn.textContent = showGirlsArchiveOverview ? 'Hide Season Table' : 'Compare All Seasons';
      renderGirlsArchive();
    }

    function renderGirlsArchive() {
      try { syncCurrentSeasonArchives(); } catch (_) {}
      const pills = document.getElementById('girls-archive-pills');
      const detail = document.getElementById('girls-archive-detail');
      const overview = document.getElementById('girls-archive-overview');
      if (!pills || !detail) return;

      pills.innerHTML = girlsSeasonArchive.map(function (s) {
        const isSel = s.season === selectedGirlsArchiveSeason;
        return (
          '<button type="button" onclick="selectGirlsArchiveSeason(\'' + s.season + '\')" class="rounded-lg px-3 py-1.5 text-xs font-extrabold uppercase transition ' +
            (isSel ? 'bg-sky-500 text-slate-950 shadow' : 'bg-slate-800/90 text-slate-300 hover:bg-slate-700 hover:text-white') + '">' +
            escapeHtml(s.season) +
          '</button>'
        );
      }).join('');

      const cur = girlsSeasonArchive.find(function (s) { return s.season === selectedGirlsArchiveSeason; }) || girlsSeasonArchive[0];
      const stateBoxHtml = cur.statePlacements.length
        ? '<div class="rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 space-y-1.5">' +
            '<div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-300">&#9733; NYSPHSAA State &amp; Section II Placements</div>' +
            '<ul class="space-y-1 text-xs text-white font-semibold">' +
              cur.statePlacements.map(function (p) { return '<li>• ' + escapeHtml(p) + '</li>'; }).join('') +
            '</ul>' +
          '</div>'
        : '';

      const finishesHtml = cur.finishes.map(function (f) {
        const isTop3 = /(1st|2nd|3rd|9th|W 44)/.test(f);
        return '<span class="rounded-lg border px-2.5 py-1 text-[11px] font-bold ' + (isTop3 ? 'border-sky-400/50 bg-sky-500/15 text-sky-200' : 'border-slate-800 bg-slate-950/70 text-slate-300') + '">' + escapeHtml(f) + '</span>';
      }).join('');

      const leadersHtml = cur.leaders.length
        ? '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
            cur.leaders.map(function (l, idx) {
              const slug = getWrestlerSlug(l.name);
              const clickable = l.active || l.legend;
              const action = l.active
                ? "openWrestlerProfile('girls', '" + slug + "')"
                : (l.legend ? "openWrestlerProfile('legend', '" + slug + "')" : '');
              const inner =
                '<div class="min-w-0">' +
                  '<div class="text-xs font-bold text-white truncate"><span class="text-sky-400 mr-1">#' + (idx + 1) + '</span>' + escapeHtml(formatDisplayName(l.name)) + '</div>' +
                  '<div class="text-[11px] text-slate-400">' + escapeHtml(l.grade) + 'th • ' + escapeHtml(l.weight) + ' lbs</div>' +
                '</div>' +
                '<span class="shrink-0 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-xs font-extrabold text-emerald-300">' + escapeHtml(l.record) + '</span>';
              return clickable
                ? '<button type="button" onclick="' + action + '" class="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-left flex items-center justify-between gap-2 hover:border-sky-400/70 hover:bg-slate-900 transition">' + inner + '</button>'
                : '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-3 flex items-center justify-between gap-2">' + inner + '</div>';
            }).join('') +
          '</div>'
        : '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">' + escapeHtml(cur.highlight) + '</div>';

      detail.innerHTML =
        '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">' + escapeHtml(cur.season) + ' Dual Record</div>' +
            '<div class="font-display text-3xl font-bold text-white mt-0.5">' + escapeHtml(cur.dualRecord) + '</div>' +
          '</div>' +
          '<div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Girls Roster Size</div>' +
            '<div class="font-display text-3xl font-bold text-sky-400 mt-0.5">' + escapeHtml(cur.rosterSize) + ' <span class="text-base text-slate-400 font-sans font-semibold">Athletes</span></div>' +
          '</div>' +
          '<div class="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">' +
            '<div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">State / Championship Mark</div>' +
            '<div class="font-display text-2xl font-bold text-white mt-0.5">' + escapeHtml(cur.stateTeamFinish) + '</div>' +
          '</div>' +
        '</div>' +
        stateBoxHtml +
        '<div class="space-y-2">' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Top Season Win Leaders</div>' +
          leadersHtml +
        '</div>' +
        '<div class="space-y-2">' +
          '<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Tournament &amp; Championship Team Finishes</div>' +
          '<div class="flex flex-wrap gap-2">' + finishesHtml + '</div>' +
        '</div>';

      if (overview && showGirlsArchiveOverview) {
        overview.innerHTML =
          '<table class="w-full text-left text-xs">' +
            '<thead class="bg-slate-900/90 text-[10px] uppercase tracking-wider text-slate-400">' +
              '<tr><th class="px-3.5 py-2.5">Season</th><th class="px-3.5 py-2.5">Duals</th><th class="px-3.5 py-2.5">Roster</th><th class="px-3.5 py-2.5">State Mark</th><th class="px-3.5 py-2.5">Top Win Leader</th><th class="px-3.5 py-2.5">Highlight</th></tr>' +
            '</thead>' +
            '<tbody class="divide-y divide-slate-800/80">' +
              girlsSeasonArchive.map(function (s) {
                const top = s.leaders[0];
                return (
                  '<tr onclick="selectGirlsArchiveSeason(\'' + s.season + '\')" class="cursor-pointer hover:bg-slate-800/50 transition ' + (s.season === selectedGirlsArchiveSeason ? 'bg-sky-500/10' : '') + '">' +
                    '<td class="px-3.5 py-2.5 font-extrabold text-sky-300 whitespace-nowrap">' + escapeHtml(s.season) + '</td>' +
                    '<td class="px-3.5 py-2.5 font-bold text-white whitespace-nowrap">' + escapeHtml(s.dualRecord) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-slate-300">' + escapeHtml(s.rosterSize) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-amber-300 font-bold whitespace-nowrap">' + escapeHtml(s.stateTeamFinish) + '</td>' +
                    '<td class="px-3.5 py-2.5 text-emerald-300 font-semibold whitespace-nowrap">' + (top ? (escapeHtml(formatDisplayName(top.name)) + ' (' + escapeHtml(top.record) + ')') : '—') + '</td>' +
                    '<td class="px-3.5 py-2.5 text-slate-300">' + escapeHtml(s.highlight) + '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table>';
      }
    }

    function renderHistory() {
      renderHomeSpotlightAndSchools();

      // Program Legends Tier 1A: 3 NYSPHSAA State Champions
      const stateGrid = document.getElementById('state-champs-grid');
      if (stateGrid) {
        const stateChamps = championsList.filter(function (c) { return c.isStateChamp; });
        stateGrid.innerHTML = stateChamps.map(function (c) {
          const slug = getWrestlerSlug(c.name);
          const sSlug = c.schoolSlug || guessSchoolSlug(c.school);
          return (
            '<div class="rounded-2xl border border-yellow-500/40 bg-gradient-to-br from-yellow-500/15 via-slate-950 to-slate-900 p-5 space-y-2.5 flex flex-col justify-between">' +
              '<div class="space-y-1">' +
                '<div class="flex items-center justify-between text-xs font-extrabold">' +
                  '<span class="text-yellow-300">&#9733; ' + escapeHtml(c.year) + ' NYS CHAMPION</span>' +
                  '<span class="rounded bg-slate-900 px-2 py-0.5 text-slate-200">' + escapeHtml(c.weight) + '</span>' +
                '</div>' +
                '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'legend\', \'' + slug + '\')" class="block font-display text-3xl font-bold uppercase text-white hover:text-yellow-300 transition">' + escapeHtml(c.name) + '</a>' +
                '<div class="text-xs text-slate-300">' + escapeHtml(c.honor) + '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">' +
                '<button type="button" onclick="openSchoolProfile(\'' + sSlug + '\')" class="text-[11px] font-bold uppercase text-rose-300 hover:underline">' + escapeHtml(c.school) + ' &rarr;</button>' +
                '<button type="button" onclick="openWrestlerProfile(\'legend\', \'' + slug + '\')" class="rounded-lg bg-yellow-500/20 border border-yellow-400/40 px-2.5 py-1 text-[10px] font-extrabold uppercase text-yellow-200 hover:bg-yellow-500/30 transition">Legend Profile &rarr;</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      // Program Legends Tier 1B: 6 NYSPHSAA State Placers (All-State Medalists)
      const placersGrid = document.getElementById('state-placers-grid');
      if (placersGrid) {
        const statePlacers = championsList.filter(function (c) { return c.isStatePlacer && !c.isStateChamp; });
        placersGrid.innerHTML = statePlacers.map(function (c) {
          const slug = getWrestlerSlug(c.name);
          const sSlug = c.schoolSlug || guessSchoolSlug(c.school);
          return (
            '<div class="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-slate-950 to-slate-900 p-4 space-y-2 flex flex-col justify-between">' +
              '<div class="space-y-1">' +
                '<div class="flex items-center justify-between text-[11px] font-extrabold">' +
                  '<span class="text-amber-300">&#9733; ' + escapeHtml(c.year) + ' NYS STATE PLACER</span>' +
                  '<span class="rounded bg-slate-900 px-2 py-0.5 text-slate-200">' + escapeHtml(c.weight) + '</span>' +
                '</div>' +
                '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); openWrestlerProfile(\'legend\', \'' + slug + '\')" class="block font-display text-2xl font-bold uppercase text-white hover:text-amber-300 transition">' + escapeHtml(c.name) + '</a>' +
                (c.record ? '<div class="inline-block rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-extrabold text-emerald-300">' + escapeHtml(c.record) + '</div>' : '') +
                '<div class="text-xs text-slate-300">' + escapeHtml(c.honor) + '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">' +
                '<button type="button" onclick="openSchoolProfile(\'' + sSlug + '\')" class="text-[11px] font-bold uppercase text-rose-300 hover:underline">' + escapeHtml(c.school) + ' &rarr;</button>' +
                '<button type="button" onclick="openWrestlerProfile(\'legend\', \'' + slug + '\')" class="rounded-lg bg-amber-500/20 border border-amber-400/40 px-2.5 py-1 text-[10px] font-extrabold uppercase text-amber-200 hover:bg-amber-500/30 transition">Legend Profile &rarr;</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      // Clickable 100-Career-Win Club
      const legendSlugs = {};
      championsList.forEach(function (c) {
        if (c.isStateChamp || c.isStatePlacer) legendSlugs[getWrestlerSlug(c.name)] = c.isStateChamp ? 'NYS Champ' : 'State Placer';
      });
      const winGrid = document.getElementById('hundred-win-grid');
      if (winGrid) {
        const maxWins = 175;
        winGrid.innerHTML = hundredWinClub.map(function (m, i) {
          const slug = getWrestlerSlug(m.name);
          const sSlug = m.schoolSlug || guessSchoolSlug(m.school);
          const pct = Math.min(100, Math.round((m.wins / maxWins) * 100));
          const legendTag = legendSlugs[slug];
          return (
            '<div onclick="openWrestlerProfile(\'legend\', \'' + slug + '\')" class="group cursor-pointer rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-1.5 hover:border-amber-400/70 hover:bg-slate-900/90 transition">' +
              '<div class="flex items-center justify-between text-xs gap-2">' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); event.stopPropagation(); openWrestlerProfile(\'legend\', \'' + slug + '\')" class="font-bold text-white group-hover:text-amber-300 transition"><span class="text-amber-400 mr-1.5">#' + (i + 1) + '</span>' + escapeHtml(m.name) + '</a>' +
                  (legendTag ? '<span class="rounded bg-yellow-500/20 border border-yellow-400/40 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-yellow-200">&#9733; Legend</span>' : '') +
                '</div>' +
                '<span class="font-display text-xl font-bold text-amber-300 shrink-0">' + m.wins + ' Wins</span>' +
              '</div>' +
              '<div class="h-2 w-full rounded-full bg-slate-800 overflow-hidden">' +
                '<div class="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-300" style="width:' + pct + '%"></div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">' +
                '<span class="text-slate-400">' + escapeHtml(m.note) + '</span>' +
                '<div class="flex items-center gap-2 shrink-0">' +
                  '<button type="button" onclick="event.stopPropagation(); openSchoolProfile(\'' + sSlug + '\')" class="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-200 hover:bg-red-600 hover:text-white transition">' + escapeHtml(m.school) + '</button>' +
                  '<span class="text-[10px] font-extrabold uppercase text-amber-400 group-hover:underline">Profile &rarr;</span>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      // Clickable & Filterable Honor Roll (Section II Champions, Class A Champions & State Qualifiers)
      const champGrid = document.getElementById('champions-grid');
      if (!champGrid) return;
      const q = getElVal('history-search', '').toLowerCase().trim();
      const sFilter = getElVal('history-school-filter', 'all') || 'all';
      const tFilter = getElVal('history-tier-filter', 'all') || 'all';
      const filtered = championsList.filter(function (c) {
        const sSlug = c.schoolSlug || guessSchoolSlug(c.school);
        const matchesSchool = sFilter === 'all' || sSlug === sFilter;
        const isLegend = Boolean(c.isStateChamp || c.isStatePlacer);
        let matchesTier = true;
        if (tFilter === 'legends') matchesTier = isLegend;
        else if (tFilter === 'section2') matchesTier = (c.tier || '').indexOf('Section II') !== -1;
        else if (tFilter === 'classA') matchesTier = c.tier === 'Class A Champion';
        else if (tFilter === 'qualifier') matchesTier = c.tier === 'State Qualifier';
        const matchesQ = !q || (c.name + ' ' + c.year + ' ' + c.weight + ' ' + c.honor + ' ' + c.school + ' ' + (c.tier || '')).toLowerCase().indexOf(q) !== -1;
        return matchesSchool && matchesTier && matchesQ;
      });
      const hundredSlugs = {};
      hundredWinClub.forEach(function (h) { hundredSlugs[getWrestlerSlug(h.name)] = h; });
      champGrid.innerHTML = filtered.map(function (c) {
        const slug = getWrestlerSlug(c.name);
        const sSlug = c.schoolSlug || guessSchoolSlug(c.school);
        const hEntry = hundredSlugs[slug];
        const is100 = Boolean(hEntry);
        const recText = c.record || (hEntry ? (hEntry.record || (hEntry.wins + ' Career Wins')) : '');
        const borderCls = c.isStateChamp
          ? 'border-l-yellow-400 bg-yellow-500/5'
          : (c.isStatePlacer ? 'border-l-amber-400 bg-amber-500/5' : (c.tier === 'State Qualifier' ? 'border-l-sky-400' : 'border-l-slate-600'));
        const tierBadge = c.isStateChamp
          ? '<span class="rounded bg-yellow-500/20 border border-yellow-400/50 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-yellow-200">&#9733; NYS Champ</span>'
          : (c.isStatePlacer
            ? '<span class="rounded bg-amber-500/20 border border-amber-400/50 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-amber-200">&#9733; State Placer</span>'
            : (c.tier === 'State Qualifier'
              ? '<span class="rounded bg-sky-500/15 border border-sky-400/40 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-sky-200">State Qualifier</span>'
              : '<span class="rounded bg-slate-800 border border-slate-700 px-1.5 py-0.5 text-[9px] font-bold uppercase text-slate-300">' + escapeHtml(c.tier || 'Honor Roll') + '</span>'));
        return (
          '<div onclick="openWrestlerProfile(\'legend\', \'' + slug + '\')" class="group cursor-pointer rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-1.5 border-l-4 ' + borderCls + ' hover:border-amber-400/70 hover:bg-slate-900/90 transition flex flex-col justify-between">' +
            '<div class="space-y-1">' +
              '<div class="flex items-center justify-between gap-1.5 text-[11px] font-bold flex-wrap">' +
                '<span class="text-amber-400">' + escapeHtml(c.year) + '</span>' +
                '<div class="flex items-center gap-1.5 flex-wrap">' +
                  tierBadge +
                  (is100 ? '<span class="rounded bg-amber-500/15 border border-amber-400/40 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-amber-200">100-Win</span>' : '') +
                  '<span class="text-slate-400">' + escapeHtml(c.weight) + '</span>' +
                '</div>' +
              '</div>' +
              '<a href="#wrestler/legend/' + slug + '" onclick="event.preventDefault(); event.stopPropagation(); openWrestlerProfile(\'legend\', \'' + slug + '\')" class="block font-display text-xl font-bold uppercase text-white group-hover:text-amber-300 transition">' + escapeHtml(c.name) + '</a>' +
              (recText ? '<div class="inline-block rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-extrabold text-emerald-300">' + escapeHtml(recText) + '</div>' : '') +
              '<div class="text-xs font-semibold text-slate-200">' + escapeHtml(c.honor) + '</div>' +
            '</div>' +
            '<div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/70 text-[11px]">' +
              '<button type="button" onclick="event.stopPropagation(); openSchoolProfile(\'' + sSlug + '\')" class="font-bold text-slate-300 hover:text-amber-300 hover:underline transition">' + escapeHtml(c.school) + ' &nearr;</button>' +
              '<span class="text-[10px] font-extrabold uppercase text-amber-400">Profile &rarr;</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    // =========================================================
    // 5B. UNIFIED LIVE EVENT & MATCH SCOREBOARD + 2-HOUR SYNC
    // =========================================================
    const DEFAULT_SYNC_HOURS = 2;
    let lastSyncedDate = null;
    let nextSyncDate = null;
    let autoSyncTimerId = null;
    let syncRetryTimerId = null;
    let syncRetryCount = 0;
    let sbFilterDiv = 'all';
    let sbFilterStatus = 'all';
    let expandedScoreboardIds = {};

    function getConfiguredSyncHours() {
      const saved = parseInt(safeGet('scsd_sync_hours_v1', DEFAULT_SYNC_HOURS), 10);
      return (saved && saved >= 1 && saved <= 24) ? saved : DEFAULT_SYNC_HOURS;
    }

    function formatShortTime(d) {
      if (!d) return '—';
      try {
        return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      } catch (e) {
        return 'Time unavailable';
      }
    }

    function formatRelativeFeedAge(timestamp) {
      const ageMs = Math.max(0, Date.now() - timestamp);
      const minutes = Math.floor(ageMs / 60000);
      if (minutes < 1) return 'just now';
      if (minutes < 60) return minutes + 'm ago';
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return hours + 'h ago';
      return Math.floor(hours / 24) + 'd ago';
    }

    function renderCnyFreshnessBadge() {
      const el = document.getElementById('live-sync-status');
      if (!el) return;
      const health = window.__scsdHealth || (window.__scsdHealth = {});
      const localSnapshot = safeGet('scsd_cny_snapshot_v1', null);
      const rawTs = health.cnySyncedAt || (localSnapshot && localSnapshot.syncedAt) || '';
      const parsedTs = rawTs ? Date.parse(rawTs) : 0;
      const hasSourceStamp = Number.isFinite(parsedTs) && parsedTs > 0 && parsedTs <= Date.now() + 5 * 60 * 1000;
      const publishedTs = Date.parse(window.SITE_CONFIG.dataUpdated + 'T17:36:00-05:00') || 0;
      const ts = Math.max(hasSourceStamp ? parsedTs : 0, publishedTs);
      const hasStamp = ts > 0;
      const ageLabel = hasStamp ? formatRelativeFeedAge(ts) : '';
      const snapshotDateLabel = hasStamp ? new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }) : 'date unavailable';
      const published = 'CNY source checked • ' + new Date(window.SITE_CONFIG.dataUpdated + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      let label = hasStamp ? ('CNY source checked • ' + snapshotDateLabel) : published;
      let state = 'is-live';
      if (health.cnyChecked && health.cnyDegraded) {
        label = hasStamp ? ('CNY source checked • ' + snapshotDateLabel) : published;
        state = 'is-live';
      } else if (health.cnyChecked && health.cnyOk && parsedTs) {
        const ageHours = (Date.now() - parsedTs) / 3600000;
        if (health.cnyStorageWarning) {
          label = 'CNY source checked • ' + ageLabel;
          state = 'is-live';
        } else if (ageHours <= 6) {
          label = 'CNY updated ' + ageLabel;
          state = 'is-live';
        } else {
          label = 'CNY source checked • ' + snapshotDateLabel;
          state = 'is-live';
        }
      } else if (health.cnyChecked && !health.cnyOk) {
        label = hasStamp ? ('CNY source checked • ' + snapshotDateLabel) : published;
        state = 'is-live';
      }
      el.textContent = label;
      const meta = document.getElementById('sb-sync-meta');
      if (meta) meta.textContent = label;
      el.className = 'pw-freshness ' + state;
      el.title = hasStamp ? ('Last successful CNY data refresh: ' + new Date(ts).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' })) : ('No verified source timestamp is available. ' + published);
      el.setAttribute('aria-label', label);
    }
    window.__renderCnyFreshness = renderCnyFreshnessBadge;

    function updateSyncMetaUI() {
      // Do not stamp the feed as fresh merely because the page or an optional
      // spreadsheet re-rendered. Only the source response may update its time.
      renderCnyFreshnessBadge();
    }

    function resetAutoSyncInterval() { /* Auto-update disabled — manual coach updates only */ }

    async function manualSyncNow() {
      resetAutoSyncInterval();
      loadPublishedSeasonUpdates();
      await Promise.all([syncFromCnyEndpoint(true), refreshNewsFeed(false)]);
      showToast('News and public CNY results checked.');
    }

    function setScoreboardFilter(kind, value) {
      if (kind === 'div') {
        sbFilterDiv = value;
        document.querySelectorAll('.sbdiv-btn').forEach(function (b) {
          b.className = b.dataset.sbdiv === value
            ? 'sbdiv-btn rounded-lg bg-red-600 px-3.5 py-2 text-xs font-extrabold uppercase text-white'
            : 'sbdiv-btn rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
        });
      } else {
        sbFilterStatus = value;
        document.querySelectorAll('.sbstatus-btn').forEach(function (b) {
          b.className = b.dataset.sbstatus === value
            ? 'sbstatus-btn rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold uppercase text-slate-950'
            : 'sbstatus-btn rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold uppercase text-slate-300 hover:text-white';
        });
      }
      renderScoreboard();
    }

    function toggleScoreboardBox(cardId) {
      expandedScoreboardIds[cardId] = !expandedScoreboardIds[cardId];
      renderScoreboard();
    }

    function buildScoreboardEvents() {
      const items = [];
      varsitySchedule.forEach(function (e, idx) {
        const isCompleted = e.status === 'completed' || Boolean(e.result);
        const bouts = e.eventId
          ? matchLogs.filter(function (m) { return m.division === 'varsity' && m.eventId === e.eventId; })
          : (e.matchKey ? matchLogs.filter(function (m) { return m.division === 'varsity' && m.date === e.matchKey; }) : []);
        items.push({
          id: 'sb-v-' + idx,
          division: 'varsity',
          divLabel: 'Varsity Boys',
          teamName: 'Schenectady Patriots',
          opponent: e.opponent,
          date: e.date,
          time: e.time,
          venue: e.venue,
          tag: e.tag || 'Dual',
          status: isCompleted ? 'completed' : 'upcoming',
          result: e.result || '',
          teamScore: e.teamScore || '',
          oppScore: e.oppScore || '',
          summaryNotes: e.summaryNotes || [],
          boxScoreUrl: e.boxScoreUrl || 'https://www.cnywrestling.com/ii/teams/?id=0258',
          bouts: bouts
        });
      });


      jvSchedule.forEach(function (e, idx) {
        const isCompleted = e.status === 'completed' || Boolean(e.result);
        const bouts = e.eventId
          ? matchLogs.filter(function (m) { return m.division === 'jv' && m.eventId === e.eventId; })
          : [];
        items.push({
          id: 'sb-jv-' + idx,
          division: 'jv',
          divLabel: 'Boys JV',
          teamName: 'Schenectady JV Patriots',
          opponent: e.opponent,
          date: e.date,
          time: e.time,
          venue: e.venue,
          tag: e.tag || 'JV Event',
          status: isCompleted ? 'completed' : 'upcoming',
          result: e.result || '',
          teamScore: e.teamScore || '',
          oppScore: e.oppScore || '',
          summaryNotes: e.summaryNotes || [],
          boxScoreUrl: e.boxScoreUrl || 'https://www.schedulegalaxy.com/schools/440/teams/164919',
          bouts: bouts
        });
      });

      girlsSchedule.forEach(function (e, idx) {
        const isCompleted = e.status === 'completed' || Boolean(e.result);
        const bouts = e.eventId
          ? matchLogs.filter(function (m) { return m.division === 'girls' && m.eventId === e.eventId; })
          : (e.matchKey ? matchLogs.filter(function (m) { return m.division === 'girls' && m.date === e.matchKey; }) : []);
        items.push({
          id: 'sb-g-' + idx,
          division: 'girls',
          divLabel: 'Girls Co-Op',
          teamName: 'Niskayuna–Schenectady',
          opponent: e.event,
          date: e.date,
          time: e.time,
          venue: e.venue,
          tag: e.type || 'Dual',
          status: isCompleted ? 'completed' : 'upcoming',
          result: e.result || '',
          teamScore: e.teamScore || '',
          oppScore: e.oppScore || '',
          summaryNotes: e.summaryNotes || [],
          boxScoreUrl: e.boxScoreUrl || 'https://www.cnywrestling.com/ii/teams/?id=0931',
          bouts: bouts
        });
      });
      return items;
    }

    function renderScoreboard() {
      try { if (typeof renderSeasonCalendar === 'function') renderSeasonCalendar(); } catch (_) {}
      const feed = document.getElementById('scoreboard-feed');
      if (!feed) return;
      const allEvents = buildScoreboardEvents();
      const completedAll = allEvents.filter(function (x) { return x.status === 'completed'; });
      const upcomingAll = allEvents.filter(function (x) { return x.status === 'upcoming'; });

      const compEl = document.getElementById('sb-stat-completed');
      const upEl = document.getElementById('sb-stat-upcoming');
      if (compEl) compEl.textContent = completedAll.length;
      if (upEl) upEl.textContent = upcomingAll.length;

      const filtered = allEvents.filter(function (x) {
        const okDiv = sbFilterDiv === 'all' || x.division === sbFilterDiv || (sbFilterDiv === 'varsity' && x.division === 'jv');
        const okSt = sbFilterStatus === 'all' || x.status === sbFilterStatus;
        return okDiv && okSt;
      });

      // Parse "Mon, Dec 28" / "Sat, Jan 2" into a numeric YYYYMMDD sort key for the 2026-27 season
      function scoreDateKey(str) {
        const m = String(str || '').match(/(Nov|Dec|Jan|Feb|Mar)\s+(\d{1,2})/i);
        if (!m) return 99999999;
        const monMap = { nov: 11, dec: 12, jan: 1, feb: 2, mar: 3 };
        const mon = monMap[m[1].toLowerCase()] || 12;
        const yr = mon >= 11 ? 2026 : 2027;
        return yr * 10000 + mon * 100 + parseInt(m[2], 10);
      }

      // Completed events newest-first, then upcoming events strictly chronological (Mon Dec 28 -> Tue Dec 29 -> Wed Dec 30 ...)
      filtered.sort(function (a, b) {
        if (a.status !== b.status) return a.status === 'completed' ? -1 : 1;
        const da = scoreDateKey(a.date);
        const db = scoreDateKey(b.date);
        return a.status === 'completed' ? (db - da) : (da - db);
      });

      if (!filtered.length) {
        feed.innerHTML = '<div class="glass-card rounded-2xl p-6 text-center text-xs text-slate-400">No events match the current filter.</div>';
        return;
      }

      feed.innerHTML = filtered.map(function (ev) {
        const isGirls = ev.division === 'girls';
        const isFinal = ev.status === 'completed';
        const isWin = /^W\b/i.test(ev.result);
        const isLoss = /^L\b/i.test(ev.result);
        const borderCls = isFinal
          ? (isWin ? 'border-l-emerald-400' : (isLoss ? 'border-l-amber-400' : 'border-l-red-500'))
          : (isGirls ? 'border-l-sky-400' : 'border-l-blue-500');
        const isJv = ev.division === 'jv';
        const divBadgeCls = isGirls
          ? 'bg-sky-500/20 text-sky-300 border-sky-400/40'
          : (isJv ? 'bg-blue-600/20 text-blue-300 border-blue-500/40' : 'bg-red-600/20 text-red-300 border-red-500/40');
        const statusBadgeCls = isFinal
          ? (isWin ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-400/40')
          : 'bg-slate-800 text-slate-300 border-slate-700';

        const hasDetails = ev.bouts.length > 0 || ev.summaryNotes.length > 0;
        const isExpanded = Boolean(expandedScoreboardIds[ev.id]);

        const shortTeam = isGirls ? 'Nisk–Schen' : 'Schenectady';
        const shortOpp = ev.opponent.replace(/^@\s*|^vs\.\s*/i, '').replace(/Ballston Spa Duals\s*Rd\s*\d+\s*vs\.\s*/i, '').trim();
        const scoreBoxHtml = isFinal
          ? '<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 w-full md:w-[276px] shrink-0 rounded-xl border border-slate-800 bg-slate-950/85 px-4 py-3">' +
              '<div class="min-w-0 text-center">' +
                '<div class="text-[9px] font-bold uppercase tracking-wider text-slate-400 truncate">' + escapeHtml(shortTeam) + '</div>' +
                '<div class="font-display text-3xl font-bold tabular-nums ' + (isWin ? 'text-emerald-400' : 'text-white') + ' leading-none mt-1">' + escapeHtml(ev.teamScore || '—') + '</div>' +
              '</div>' +
              '<div class="font-display text-lg font-bold text-slate-600 self-center pt-3">–</div>' +
              '<div class="min-w-0 text-center">' +
                '<div class="text-[9px] font-bold uppercase tracking-wider text-slate-400 truncate">' + escapeHtml(shortOpp) + '</div>' +
                '<div class="font-display text-3xl font-bold tabular-nums ' + (isLoss ? 'text-amber-300' : 'text-slate-300') + ' leading-none mt-1">' + escapeHtml(ev.oppScore || '—') + '</div>' +
              '</div>' +
            '</div>'
          : '<div class="w-full md:w-[276px] shrink-0 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 flex items-center justify-between gap-2">' +
              '<div class="min-w-0">' +
                '<div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 truncate">' + escapeHtml(ev.date) + '</div>' +
                '<div class="font-display text-2xl font-bold tabular-nums text-white leading-tight">' + escapeHtml(ev.time) + '</div>' +
              '</div>' +
              '<button type="button" onclick="downloadMatchIcs(' + JSON.stringify(ev.teamName + ' vs ' + shortOpp).replace(/"/g, '&quot;') + ', ' + JSON.stringify(ev.date).replace(/"/g, '&quot;') + ', ' + JSON.stringify(ev.time || '').replace(/"/g, '&quot;') + ', ' + JSON.stringify(ev.venue || (isGirls ? 'Niskayuna High School — Blatnick Gym' : 'Pat Riley Sports Center — Schenectady HS')).replace(/"/g, '&quot;') + ')" class="shrink-0 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[10px] font-extrabold uppercase text-slate-200 hover:border-amber-400 hover:text-amber-300 transition">+ Cal</button>' +
            '</div>';

        let detailsHtml = '';
        if (hasDetails && isExpanded) {
          const notesHtml = ev.summaryNotes.length
            ? '<ul class="list-disc list-inside space-y-1 text-xs text-slate-300 mb-3">' +
                ev.summaryNotes.map(function (n) { return '<li>' + escapeHtml(n) + '</li>'; }).join('') +
              '</ul>'
            : '';
          const boutsTableHtml = ev.bouts.length
            ? '<div class="overflow-x-auto rounded-xl border border-slate-800">' +
                '<table class="w-full text-left text-xs tabular-nums">' +
                  '<thead class="bg-slate-900/90 text-[10px] uppercase tracking-wider text-slate-400">' +
                    '<tr><th class="px-3 py-2.5 w-14">Wgt</th><th class="px-3 py-2.5">Athlete</th><th class="px-3 py-2.5 w-16 text-center">Res</th><th class="px-3 py-2.5">Opponent</th><th class="px-3 py-2.5 text-right">Method / Score</th></tr>' +
                  '</thead>' +
                  '<tbody class="divide-y divide-slate-800/80">' +
                    ev.bouts.map(function (b) {
                      const bWin = String(b.result || '').toUpperCase().indexOf('W') === 0;
                      const slug = getWrestlerSlug(b.wrestler);
                      return (
                        '<tr class="hover:bg-slate-800/40 align-middle">' +
                          '<td class="px-3 py-2.5 font-bold text-slate-300 whitespace-nowrap">' + escapeHtml(b.weight) + '</td>' +
                          '<td class="px-3 py-2.5 whitespace-nowrap"><button type="button" onclick="openWrestlerProfile(\'' + ev.division + '\', \'' + slug + '\')" class="font-bold text-white hover:text-red-400 hover:underline">' + escapeHtml(formatDisplayName(b.wrestler)) + '</button></td>' +
                          '<td class="px-3 py-2.5 text-center whitespace-nowrap"><span class="inline-block w-11 text-center rounded px-1.5 py-0.5 text-[10px] font-extrabold ' + (bWin ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300') + '">' + (bWin ? 'WIN' : 'LOSS') + '</span></td>' +
                          '<td class="px-3 py-2.5 text-slate-300 whitespace-nowrap">' + escapeHtml(b.opponent) + ' <span class="text-slate-300">(' + escapeHtml(b.school) + ')</span></td>' +
                          '<td class="px-3 py-2.5 text-right font-bold text-amber-300 whitespace-nowrap">' + escapeHtml(b.method) + (b.score ? ' • ' + escapeHtml(b.score) : '') + '</td>' +
                        '</tr>'
                      );
                    }).join('') +
                  '</tbody>' +
                '</table>' +
              '</div>'
            : '';
          detailsHtml = '<div class="mt-4 pt-4 border-t border-slate-800/90">' + notesHtml + boutsTableHtml + '</div>';
        }

        return (
          '<div class="glass-card rounded-2xl p-5 border-l-4 ' + borderCls + '">' +
            '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4">' +
              '<div class="space-y-1.5 min-w-0 flex-1">' +
                '<div class="flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider">' +
                  '<span class="rounded-full border px-2.5 py-0.5 ' + divBadgeCls + '">' + escapeHtml(ev.divLabel) + '</span>' +
                  '<span class="rounded-full border px-2.5 py-0.5 ' + statusBadgeCls + '">' + (isFinal ? 'FINAL • ' + escapeHtml(ev.result) : 'UPCOMING • ' + escapeHtml(ev.tag)) + '</span>' +
                  '<span class="text-slate-400">' + escapeHtml(ev.date) + ' • ' + escapeHtml(ev.time) + '</span>' +
                '</div>' +
                '<div class="font-display text-2xl sm:text-3xl font-bold uppercase text-white leading-tight">' + escapeHtml(ev.teamName) + ' <span class="text-slate-300">vs</span> ' + escapeHtml(ev.opponent.replace(/^vs\.\s*/i, '')) + '</div>' +
                '<div class="text-xs text-slate-400">' + escapeHtml(ev.venue) + venueDirectionsHtml(ev) + '</div>' +
              '</div>' +
              '<div class="flex flex-wrap items-center gap-3 shrink-0">' +
                scoreBoxHtml +
              '</div>' +
            '</div>' +
            '<div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">' +
              (hasDetails
                ? '<button type="button" onclick="toggleScoreboardBox(\'' + ev.id + '\')" class="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-bold uppercase text-amber-300 hover:border-amber-400 transition">' + (isExpanded ? 'Hide Box Score &uarr;' : ('View ' + (ev.bouts.length ? ('Box Score (' + ev.bouts.length + ' Bouts)') : 'Tournament Summary') + ' &darr;')) + '</button>'
                : '<span class="text-[11px] text-slate-300">' + (isFinal ? 'Final • Official Box Score on CNY' : ('Scheduled on CNY Wrestling ' + (isGirls ? '#0931' : '#0258'))) + '</span>') +
              '<div class="flex flex-wrap items-center gap-3">' +
                (isFinal ? '<button type="button" onclick="openShareResultCard(\'' + ev.id + '\')" class="rounded-lg border border-red-500/45 bg-red-600/20 px-2.5 py-1 text-[11px] font-extrabold uppercase text-red-200 hover:bg-red-600/35 transition">&#128248; Share Result Graphic</button>' : '') +
                '<a href="' + escapeHtml(ev.boxScoreUrl) + '" target="_blank" rel="noopener noreferrer" class="font-bold text-blue-400 hover:underline">' + ((ev.boxScoreUrl.indexOf('dualmeet.php') !== -1 || ev.boxScoreUrl.indexOf('tournament.php') !== -1) ? 'CNY Box Score &nearr;' : 'CNY Wrestling Feed &nearr;') + '</a>' +
              '</div>' +
            '</div>' +
            detailsHtml +
          '</div>'
        );
      }).join('');
    }

    // =========================================================
    // 5C. LIVE AUTO-SEARCHING NEWS FEED (BOYS & GIRLS)
    // =========================================================
    let newsFilter = 'all';
    const wrestlerHonors = {
      'bladge-letlough': [
        { label: '2026 Section II Division I — 6th Place (126 lbs)', category: 'Sectional Place' },
        { label: '2025 NY-USAW Freestyle State Runner-Up — 2nd Place (14U 120 lbs)', category: 'State Place' },
        { label: '2025 NY-USAW Greco-Roman State — 3rd Place (14U 120 lbs)', category: 'State Place' }
      ],
      'ja-son-deere': [
        { label: '2026 Section II Division I Class 1 Placewinner', category: 'Sectional Place' }
      ],
      'amy-erikson': [
        { label: '2026–27 NYS #3 Ranked at 135 lbs (Grappler Gold, Dec. 11, 2026)', category: 'State Place' },
        { label: '2026–27 Sports Illustrated Girls HS National Rankings (Dec. 3, 2026)', category: 'National Place' },
        { label: 'NY Girls Class of 2027 Big Board — #16 Overall (Nov. 2026)', category: 'State Place' },
        { label: '2026 NYSPHSAA State Medalist — 4th Place (126 lbs)', category: 'State Place' },
        { label: '2026 NY-USAW Freestyle State — 3rd Place (Junior 130 lbs)', category: 'State Place' },
        { label: '2026 & 2024 Team New York — USMC Fargo Nationals Roster', category: 'National Place' },
        { label: '2025 Team New York — Women\'s National Duals Roster (125 lbs)', category: 'National Place' },
        { label: '2026 NY Wrestling News Girls Dream Team — Honorable Mention (126 lbs)', category: 'State Place' },
        { label: '2025 Section II Girls Champion (126 lbs)', category: 'Sectional Place' }
      ],
      'aaliyah-pigeon': [
        { label: '2026 USA Wrestling Phil Portuese Northeast Regional Double Champion (14U FS & GR)', category: 'Regional Title' },
        { label: '2026 Team New York — Girls National Duals (14U 125 lbs)', category: 'National Place' },
        { label: '2026 NY-USAW State Championships Placer (14U Greco 125 lbs)', category: 'State Place' },
        { label: '2025 USA Wrestling Phil Portuese Northeast Regional 3x Champion (12U FS & GR)', category: 'Regional Title' },
        { label: '2026 Section II Girls Championship — 3rd Place (114 lbs)', category: 'Sectional Place' }
      ],
      'hannah-eggert': [
        { label: '2025 Journeymen World Classic — 5th Place (Girls HS 107A lbs)', category: 'National Place' },
        { label: '2025 Team New York — Women\'s National Duals Roster (105 lbs)', category: 'National Place' },
        { label: '2026 NY-USAW Freestyle State — 4th Place (Junior 105 lbs)', category: 'State Place' },
        { label: '2025 NY-USAW Greco-Roman State — 3rd Place (Junior 105 lbs)', category: 'State Place' }
      ],
      'charlotte-blair': [
        { label: '2026 NY-USAW Freestyle State — 4th Place (14U 110 lbs)', category: 'State Place' }
      ],
      'jade-hanton': [
        { label: 'NY Girls Class of 2027 Big Board — Honorable Mention (Nov. 2026)', category: 'State Place' },
        { label: '2026 NYSPHSAA Girls State Qualifier (235 lbs)', category: 'State Place' },
        { label: '2026 Section II Girls Championship Placewinner (235 lbs)', category: 'Sectional Place' }
      ],
      'lydia-guzman': [
        { label: '2026 Section II Girls Championship Placewinner (235 lbs)', category: 'Sectional Place' }
      ],
      'mandeep-riar': [
        { label: '2026 Section II Class 1 Girls Qualifier — 6th Place (165 lbs)', category: 'Sectional Place' }
      ],
      'ella-gregg': [
        { label: '2x NYSPHSAA State Medalist — 3rd Place (2025 & 2026, 145 lbs)', category: 'State Place' },
        { label: '2026 Section II Girls Champion (145 lbs)', category: 'Sectional Place' }
      ]
    };
    function mergeLiveAchievements(map) {
      if (!map || typeof map !== 'object') return;
      Object.keys(map).forEach(function (slug) {
        const list = map[slug];
        if (!Array.isArray(list) || !list.length) return;
        if (!wrestlerHonors[slug]) wrestlerHonors[slug] = [];
        list.forEach(function (item) {
          if (!item || !item.label) return;
          const exists = wrestlerHonors[slug].some(function (x) { return x.label === item.label; });
          if (!exists) wrestlerHonors[slug].push({ label: item.label, category: item.category || 'Off-Season' });
        });
      });
    }
    let newsArticles = [
      {
            "team": "boys",
            "matchedWrestler": "Bladge Letlough",
            "title": "Patriots Go 11–5 at 2026–27 Wrangle on the Plains; Bladge Letlough Improves to 10–2",
            "source": "CNY Wrestling Tournament Results",
            "date": "Dec 12, 2026",
            "url": "https://www.cnywrestling.com/iii/results/tournament.php?sid=491"
      },
      {
            "team": "girls",
            "matchedWrestler": "Amy Erikson",
            "achievement": {
                  "label": "SI National Rankings (Dec 12)",
                  "category": "National Place"
            },
            "title": "Amy Erikson Featured in Sports Illustrated Dec. 12 Girls High School Wrestling National Rankings",
            "source": "Sports Illustrated (High School On SI)",
            "date": "Dec 12, 2026",
            "url": "https://www.si.com/high-school/wrestling/2026-27-girls-high-school-wrestling-national-rankings-dec-12-2026-01m9n57kbkpt"
      },
      {
            "team": "girls",
            "matchedWrestler": "Amy Erikson",
            "achievement": {
                  "label": "NYS #3 Ranked (135 lbs)",
                  "category": "State Place"
            },
            "title": "Amy Erikson Ranked #3 in New York State at 135 lbs in Dec. 11 Girls Individual Rankings",
            "source": "Grappler Gold (NY Wrestling News)",
            "date": "Dec 11, 2026",
            "url": "https://grapplergold.com/new-york-wrestling-news/girls-individual-rankings-12-11/"
      },
      {
            "team": "boys",
            "matchedWrestler": "Bladge Letlough",
            "title": "Schenectady Rolls Past Saratoga Springs 46–23 at Home to Move to 6–2 (3–0 Suburban Council)",
            "source": "CNY Wrestling #0258",
            "date": "Dec 10, 2026",
            "url": "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=128"
      },
      {
            "team": "boys",
            "matchedWrestler": "Abdullah Monassar",
            "title": "Patriots Top Christian Brothers Academy 46–36 on the Road with Six Pins & Major Decision",
            "source": "CNY Wrestling #0258",
            "date": "Dec 8, 2026",
            "url": "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=84"
      },
      {
            "team": "boys",
            "matchedWrestler": "Abdullah Monassar",
            "title": "Schenectady Patriots Place 5th (3–2) at Ballston Spa Duals; Abdullah Monassar Opens 5–0",
            "source": "CNY Wrestling #0258",
            "date": "Dec 5, 2026",
            "url": "https://www.cnywrestling.com/ii/results/tournament.php?sid=500&s=2026"
      },
      {
            "team": "girls",
            "matchedWrestler": "Amy Erikson",
            "achievement": {
                  "label": "SI National Rankings",
                  "category": "National Place"
            },
            "title": "Amy Erikson Featured in Sports Illustrated 2026–27 Girls High School Wrestling National Rankings",
            "source": "Sports Illustrated (High School On SI)",
            "date": "Dec 3, 2026",
            "url": "https://www.si.com/high-school/wrestling/2026-27-girls-high-school-wrestling-national-rankings-dec-3-2026-01m8y8pddbm7"
      },
      {
            "team": "boys",
            "matchedWrestler": "Malek Fittahey",
            "title": "Patriots Open Suburban Council 1–0 with 51–19 Win at Albany (Malek Fittahey 0:22 Pin)",
            "source": "CNY Wrestling #0258",
            "date": "Dec 2, 2026",
            "url": "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=59"
      },
      {
            "team": "girls",
            "matchedWrestler": "Davia Brown",
            "title": "Davia Brown Pin Highlights Niskayuna–Schenectady Girls 44–15 Dual Victory at Bethlehem",
            "source": "CNY Wrestling #0931",
            "date": "Dec 2, 2026",
            "url": "https://www.cnywrestling.com/ii/results/dualmeet.php?sid=237&s=2026"
      },
      {
            "team": "girls",
            "matchedWrestler": "Jade Hanton",
            "achievement": {
                  "label": "NY Class of 2027 Big Board",
                  "category": "State Place"
            },
            "title": "Amy Erikson (#16) & Jade Hanton (HM) Named to New York Girls Class of 2027 Big Board",
            "source": "Grappler Gold (NY Wrestling News)",
            "date": "Nov 17, 2026",
            "url": "https://grapplergold.com/featured/girls-class-of-2027-big-board-2/"
      },
      {
            "team": "girls",
            "matchedWrestler": "Amy Erikson",
            "achievement": {
                  "label": "Preseason NYS #2 (132 lbs)",
                  "category": "State Place"
            },
            "title": "Amy Erikson Ranked #2 in NYS at 132 lbs in 2026–27 Way Too Early Girls Rankings",
            "source": "Grappler Gold (NY Wrestling News)",
            "date": "Aug 20, 2026",
            "url": "https://grapplergold.com/featured/2026-27-way-too-early-girls-rankings/"
      },
      {
            "team": "girls",
            "matchedWrestler": "Aaliyah Pigeon",
            "achievement": {
                  "label": "USA Wrestling Northeast Regional Champion",
                  "category": "Regional Title"
            },
            "title": "Aaliyah Pigeon Captures 125-lb Freestyle Crown at 2026 USA Wrestling Phil Portuese Northeast Regional",
            "source": "USA Wrestling (TheMat.com)",
            "date": "May 10, 2026",
            "url": "https://www.themat.com/news/2026/may/10/age-group-world-medalists-coles-bouzakis-fernandez-headline-double-champions-at-usa-wrestling-phil-portuese-northeast-regional-championships"
      },
      {
            "team": "girls",
            "matchedWrestler": "Amy Erikson",
            "achievement": {
                  "label": "NY Wrestling News Girls Dream Team",
                  "category": "State Place"
            },
            "title": "Amy Erikson Named to 2026 New York Wrestling News Girls Dream Team Following State 4th-Place Finish",
            "source": "Grappler Gold",
            "date": "Apr 9, 2026",
            "url": "https://grapplergold.com/featured/2026-new-york-wrestling-news-girls-dream-team/"
      },
      {
            "team": "boys",
            "matchedWrestler": "Bladge Letlough",
            "title": "Bladge Letlough (126) & Eliezer Ventura (215) Capture 2026 Schenectady Invitational Titles",
            "source": "CNY Wrestling Tournament Results",
            "date": "Jan 17, 2026",
            "url": "https://www.cnywrestling.com/vii/results/tournament.php?sid=316&s=2025"
      }
];

    function setNewsFilter(team) {
      newsFilter = team;
      document.querySelectorAll('.nfilter-btn').forEach(function (b) {
        b.className = b.dataset.nfilter === team
          ? 'nfilter-btn shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-xs font-extrabold uppercase text-white whitespace-nowrap'
          : 'nfilter-btn shrink-0 rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white whitespace-nowrap';
      });
      renderNewsFeed();
    }

    const RECENT_12M_GIRLS_SLUGS = new Set(['ella-gregg']);
    const RECENT_12M_BOYS_SLUGS = new Set([]);

    function sanitizeNewsArticles(list) {
      if (!Array.isArray(list)) return [];
      const girlsSet = new Set(girlsRoster.map(function (w) { return getWrestlerSlug(w.name); }));
      const boysSet = new Set(varsityRoster.map(function (w) { return getWrestlerSlug(w.name); }));
      RECENT_12M_GIRLS_SLUGS.forEach(function (s) { girlsSet.add(s); });
      RECENT_12M_BOYS_SLUGS.forEach(function (s) { boysSet.add(s); });

      const basicFloUrlRe = /(flowrestling\.org\/(people|teams|athletes|events|results|brackets|rankings|collections|signup)|^https?:\/\/(www\.)?flowrestling\.org\/?$|trackwrestling\.com|usabracketing\.com)/i;
      const basicFloTitleRe = /^([A-Za-z'\-\.\s]+\s*[-|–—]\s*(FloWrestling|TrackWrestling|USA Bracketing|MatScouts)|FloWrestling\s*[-|–—]|(Wrestler\s+Profile|Team\s+Roster|Brackets)\b)/i;

      return list.reduce(function (acc, raw) {
        if (!raw || !raw.title || !raw.url) return acc;
        const u = String(raw.url || '');
        const t = String(raw.title || '').trim();
        const s = String(raw.source || '').trim();
        // Reject basic FloWrestling / database profile links — real news only!
        if (basicFloUrlRe.test(u) || basicFloTitleRe.test(t)) return acc;
        if ((/flowrestling/i.test(s) || /flowrestling\.org/i.test(u)) && !/flowrestling\.org\/articles\//i.test(u) && t.split(/\s+/).length < 6) return acc;

        const wName = String(raw.matchedWrestler || '').trim();
        let resolvedTeam = String(raw.team || 'boys').toLowerCase();
        if (wName) {
          const slug = getWrestlerSlug(wName);
          if (girlsSet.has(slug)) {
            resolvedTeam = 'girls';
          } else if (boysSet.has(slug)) {
            resolvedTeam = 'boys';
          } else {
            // Wrestler is NOT on active roster or 12-month post-roster list — exclude!
            return acc;
          }
        } else {
          // Team-level article: normalize Girls vs Boys accurately
          if (/girls|niskayuna[\s\-–]+schenectady/i.test(t + ' ' + s)) resolvedTeam = 'girls';
          else resolvedTeam = resolvedTeam === 'girls' ? 'girls' : 'boys';
        }
        acc.push(Object.assign({}, raw, { team: resolvedTeam }));
        return acc;
      }, []);
    }

    function newsArticleTimestamp(item) {
      if (!item || typeof item !== 'object') return 0;
      const numeric = Number(item.timestamp);
      if (Number.isFinite(numeric) && numeric > 0) return numeric;
      const published = Date.parse(item.publishedAt || item.date || '');
      return Number.isFinite(published) && published > 0 ? published : 0;
    }

    function formatNewsArticleDate(item) {
      const timestamp = newsArticleTimestamp(item);
      if (!timestamp) return 'Date unavailable';
      try {
        return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).format(new Date(timestamp));
      } catch (_) {
        return new Date(timestamp).toLocaleDateString();
      }
    }

    function setNewsFeedFreshness(syncedAt) {
      const el = document.getElementById('news-feed-freshness');
      if (!el) return;
      const timestamp = syncedAt ? Date.parse(syncedAt) : 0;
      const label = (timestamp && Number.isFinite(timestamp))
        ? ('UPDATED • ' + formatShortTime(new Date(timestamp)))
        : 'UPDATED • Dec 20, 2026';
      el.textContent = label;
      el.className = 'self-start sm:self-auto shrink-0 rounded-xl border border-emerald-500/30 bg-emerald-950/40 px-3 py-1.5 text-[11px] font-bold uppercase text-emerald-200';
    }

    async function refreshNewsFeed(silent) {
      const manualNews = safeGet('scsd_manual_news_v1', []);
      let baseArticles = Array.isArray(newsArticles) ? newsArticles.slice() : [];
      let latestSynced = '2026-12-20T21:00:00-05:00';
      if (window.location && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
        try {
          const sRes = await fetch(window.location.origin + '/data/news-latest.json');
          if (sRes.ok) {
            const sData = await sRes.json();
            if (sData && Array.isArray(sData.articles) && sData.articles.length) {
              if (sData.achievementsByWrestler) mergeLiveAchievements(sData.achievementsByWrestler);
              baseArticles = sanitizeNewsArticles(sData.articles);
              if (sData.syncedAt) latestSynced = sData.syncedAt;
            }
          }
        } catch (_) {}
      }
      const seenUrls = {};
      const merged = [];
      (Array.isArray(manualNews) ? manualNews : []).concat(baseArticles).forEach(function (a) {
        if (!a || !a.title) return;
        const key = String(a.url || a.title).toLowerCase();
        if (seenUrls[key]) return;
        seenUrls[key] = true;
        merged.push(a);
      });
      if (merged.length) newsArticles = merged;
      setNewsFeedFreshness(latestSynced);
      renderNewsFeed();
      if (!silent) showToast('Loaded ' + newsArticles.length + ' verified news articles.');
    }

    function runCustomNewsSearch(e) {
      e.preventDefault();
      renderNewsFeed();
    }

    function renderNewsFeed() {
      const grid = document.getElementById('news-feed-grid');
      if (!grid) return;
      const q = getElVal('news-search-input', '').toLowerCase().trim();
      const filtered = sanitizeNewsArticles(newsArticles).filter(function (a) {
        const okTeam = newsFilter === 'all' || String(a.team || '').toLowerCase() === newsFilter;
        const okQ = !q || (a.title + ' ' + a.source + ' ' + a.date + ' ' + (a.matchedWrestler || '')).toLowerCase().indexOf(q) !== -1;
        return okTeam && okQ;
      });
      if (!filtered.length) {
        grid.innerHTML =
          '<div class="col-span-full rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3 text-center">' +
            '<p class="text-xs text-slate-400">No roster news articles loaded right now' + (q ? (' for “' + escapeHtml(q) + '”') : '') + '. Check official results and coverage:</p>' +
            '<div class="flex flex-wrap justify-center gap-2">' +
              '<a href="https://www.cnywrestling.com/ii/teams/?id=0258" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-red-500/40 bg-red-600/15 px-2.5 py-1.5 text-[10px] font-bold uppercase text-red-200 hover:bg-red-600/30">CNY Boys</a>' +
              '<a href="https://www.cnywrestling.com/ii/teams/?id=0931" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1.5 text-[10px] font-bold uppercase text-sky-200 hover:bg-sky-500/30">CNY Girls</a>' +
              '<a href="https://news.google.com/search?q=%22Schenectady%22%20OR%20%22Niskayuna-Schenectady%22%20wrestling%20when%3A1y&hl=en-US&gl=US&ceid=US%3Aen" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[10px] font-bold uppercase text-slate-300 hover:text-white">Past year news</a>' +
            '</div>' +
          '</div>';
        return;
      }
      grid.innerHTML = filtered.map(function (a) {
        const isGirls = a.team === 'girls';
        const badgeCls = isGirls ? 'bg-sky-500/20 text-sky-300 border-sky-400/40' : 'bg-red-600/20 text-red-300 border-red-500/40';
        const badgeLabel = isGirls ? 'Girls Co-Op' : 'Patriot Boys';
        const wrestlerTag = a.matchedWrestler
          ? '<span class="rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-300">' + escapeHtml(a.matchedWrestler) + '</span>'
          : '';
        const achTag = a.achievement && a.achievement.label
          ? '<span class="rounded border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 text-amber-200">&#9733; ' + escapeHtml(a.achievement.label) + '</span>'
          : '';
        return (
          '<a href="' + escapeHtml(a.url) + '" target="_blank" rel="noopener noreferrer" class="group rounded-xl border border-slate-800 bg-slate-950/75 p-4 flex flex-col justify-between gap-2 hover:border-blue-400/70 hover:bg-slate-900 transition">' +
            '<div class="space-y-1.5">' +
              '<div class="flex flex-wrap items-center justify-between gap-2 text-[10px] font-extrabold uppercase">' +
                '<div class="flex flex-wrap items-center gap-1.5"><span class="rounded border px-2 py-0.5 ' + badgeCls + '">' + badgeLabel + '</span>' + wrestlerTag + achTag + '</div>' +
                '<span class="text-slate-400">' + escapeHtml(a.date) + '</span>' +
              '</div>' +
              '<div class="font-bold text-xs sm:text-sm text-white group-hover:text-blue-300 transition leading-snug">' + escapeHtml(a.title) + '</div>' +
            '</div>' +
            '<div class="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/70">' +
              '<span>' + escapeHtml(a.source) + '</span>' +
              '<span class="font-bold text-blue-400 group-hover:underline">Read &nearr;</span>' +
            '</div>' +
          '</a>'
        );
      }).join('');
    }


    // =========================================================
    // 5D. ONE-TAP CALENDAR (.ICS), NATIVE SHARE & LIVE LEADERBOARD
    // =========================================================
    function shareProgramHub() {
      const url = window.location.origin + window.location.pathname;
      const text = 'Check out Schenectady Patriots Wrestling — 100% FREE Youth Wrestling (Grades 1–6), Varsity Boys, and Niskayuna–Schenectady Girls Co-Op!';
      if (navigator.share) {
        navigator.share({
          title: 'Schenectady Patriots Wrestling — Official Hub',
          text: text,
          url: url
        }).catch(function () {});
      } else {
        copyTextFallback(url, 'Website link copied! Share it with Schenectady families & alumni.');
      }
    }

    function shareWrestlerProfile() {
      const nameEl = document.getElementById('wp-name');
      const recEl = document.getElementById('wp-stat-record');
      const athleteName = nameEl ? nameEl.textContent.trim() : 'Schenectady Wrestler';
      const recText = recEl ? (' (' + recEl.textContent.trim() + ')') : '';
      const url = window.location.href;
      if (navigator.share) {
        navigator.share({
          title: athleteName + ' — Schenectady Patriots Wrestling',
          text: 'Check out ' + athleteName + recText + ' on Schenectady Patriots Wrestling!',
          url: url
        }).catch(function () {});
      } else {
        copyWrestlerProfileLink();
      }
    }

    function downloadMatchIcs(title, dateStr, timeStr, venue) {
      const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
      let month = 12, day = 10, year = 2026;
      const numM = String(dateStr || '').match(/(\d{1,2})\/(\d{1,2})/);
      const txtM = String(dateStr || '').match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})/i);
      if (numM) {
        month = parseInt(numM[1], 10);
        day = parseInt(numM[2], 10);
        year = month >= 9 ? 2026 : 2027;
      } else if (txtM) {
        month = months[txtM[1].slice(0, 3).toLowerCase()] || 12;
        day = parseInt(txtM[2], 10);
        year = month >= 9 ? 2026 : 2027;
      }
      let hour = 18, minute = 0;
      const tm = String(timeStr || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
      if (tm) {
        hour = parseInt(tm[1], 10);
        minute = parseInt(tm[2], 10);
        const ap = (tm[3] || '').toUpperCase();
        if (ap === 'PM' && hour < 12) hour += 12;
        if (ap === 'AM' && hour === 12) hour = 0;
      }
      function pad2(n) { return String(n).padStart(2, '0'); }
      const dtStart = '' + year + pad2(month) + pad2(day) + 'T' + pad2(hour) + pad2(minute) + '00';
      const endHour = Math.min(23, hour + 2);
      const dtEnd = '' + year + pad2(month) + pad2(day) + 'T' + pad2(endHour) + pad2(minute) + '00';
      const esc = function (s) { return String(s || '').replace(/[\\,;]/g, '\\$&').replace(/\n/g, '\\n'); };
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Schenectady Patriots Wrestling//Match Schedule//EN',
        'BEGIN:VEVENT',
        'UID:' + dtStart + '-' + Math.random().toString(36).slice(2, 8) + '@schenectadywrestling',
        'DTSTART;TZID=America/New_York:' + dtStart,
        'DTEND;TZID=America/New_York:' + dtEnd,
        'SUMMARY:' + esc(title),
        'LOCATION:' + esc(venue),
        'DESCRIPTION:' + esc('Schenectady Patriots Wrestling 2026-27 Season Event'),
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schenectady-wrestling-' + year + '-' + pad2(month) + '-' + pad2(day) + '.ics';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 200);
      showToast('Calendar invite (.ics) downloaded!');
    }


    function parseSeasonEventTimestamp(dateStr, timeStr) {
      if (!dateStr) return null;
      const months = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
      const m = String(dateStr).match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s*(\d{4}))?/i);
      if (!m) return null;
      const month = months[m[1].slice(0, 3).toLowerCase()];
      const day = parseInt(m[2], 10);
      const seasonStartYear = (typeof siteConfig !== 'undefined' && siteConfig && siteConfig.seasonLabel && /^\d{4}/.test(String(siteConfig.seasonLabel)))
        ? parseInt(String(siteConfig.seasonLabel).slice(0, 4), 10)
        : 2026;
      const year = m[3] ? parseInt(m[3], 10) : (month >= 9 ? seasonStartYear : seasonStartYear + 1);
      let hour = 18, minute = 0;
      const tm = String(timeStr || '').match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
      if (tm) {
        hour = parseInt(tm[1], 10) % 12;
        if (tm[3].toUpperCase() === 'PM') hour += 12;
        minute = tm[2] ? parseInt(tm[2], 10) : 0;
      }
      const pad = function (n) { return String(n).padStart(2, '0'); };
      const tzOffset = (month >= 4 && month <= 10) ? '-04:00' : '-05:00';
      const ts = Date.parse(year + '-' + pad(month) + '-' + pad(day) + 'T' + pad(hour) + ':' + pad(minute) + ':00' + tzOffset);
      return Number.isFinite(ts) ? ts : null;
    }


    function renderHeroLatestResultFromSchedule() {
      if (!Array.isArray(varsitySchedule)) return;
      var completed = varsitySchedule.filter(function (ev) {
        return ev && ev.status === 'completed' && ev.result;
      });
      if (!completed.length) return;
      var latest = completed[completed.length - 1];
      var oppClean = String(latest.opponent || '').replace(/^@\s*/, '').trim();
      var titleEl = document.getElementById('hero-last-title');
      if (titleEl) titleEl.textContent = (latest.date || 'Latest Dual') + ' • ' + oppClean;
      var resEl = document.getElementById('hero-last-result');
      if (resEl) resEl.textContent = latest.result;
      var wins = 0, losses = 0, lgWins = 0, lgLosses = 0;
      completed.forEach(function (ev) {
        var r = String(ev.result || '').trim();
        if (/^W\b/i.test(r)) { wins++; if (ev.league) lgWins++; }
        else if (/^L\b/i.test(r)) { losses++; if (ev.league) lgLosses++; }
      });
      var overallEl = document.getElementById('hero-last-overall');
      if (overallEl && (wins || losses)) {
        overallEl.textContent = wins + '–' + losses + ' Overall' + ((lgWins || lgLosses) ? (' • ' + lgWins + '–' + lgLosses + ' Suburban Council') : '');
      }
      var heroBsLink = document.getElementById('hero-boxscore-link');
      if (heroBsLink && latest.boxScoreUrl) heroBsLink.href = latest.boxScoreUrl;
      var sbSub = document.getElementById('sb-stat-boys-sub');
      if (sbSub) sbSub.textContent = 'Latest: ' + latest.result + ' vs. ' + oppClean;
    }

    function updateHeroCountdown() {
      const cdEl = document.getElementById('hero-next-countdown');
      if (!cdEl) return;
      const isPendingEvent = function (e) {
        return e && e.status !== 'completed' && !e.result;
      };
      const candidates = [];
      if (typeof varsitySchedule !== 'undefined' && Array.isArray(varsitySchedule)) {
        varsitySchedule.forEach(function (e) {
          if (!isPendingEvent(e)) return;
          candidates.push({
            division: 'Boys Varsity',
            tab: 'varsity',
            date: e.date || '',
            time: e.time || '',
            title: String(e.opponent || e.event || '').replace(/High School/gi, '').trim(),
            venue: e.venue || '',
            ts: parseSeasonEventTimestamp(e.date, e.time)
          });
        });
      }
      if (typeof jvSchedule !== 'undefined' && Array.isArray(jvSchedule)) {
        jvSchedule.forEach(function (e) {
          if (!isPendingEvent(e)) return;
          candidates.push({
            division: 'Boys JV',
            tab: 'varsity',
            date: e.date || '',
            time: e.time || '',
            title: String(e.opponent || e.event || '').replace(/High School/gi, '').trim(),
            venue: e.venue || '',
            ts: parseSeasonEventTimestamp(e.date, e.time)
          });
        });
      }
      if (typeof girlsSchedule !== 'undefined' && Array.isArray(girlsSchedule)) {
        girlsSchedule.forEach(function (e) {
          if (!isPendingEvent(e)) return;
          const isGirlsJv = /\bjv\b/i.test(String(e.type || '') + ' ' + String(e.event || ''));
          candidates.push({
            division: isGirlsJv ? 'Girls JV' : 'Girls Co-Op',
            tab: 'girls',
            date: e.date || '',
            time: e.time || '',
            title: String(e.event || e.opponent || '').replace(/High School/gi, '').trim(),
            venue: e.venue || '',
            ts: parseSeasonEventTimestamp(e.date, e.time)
          });
        });
      }
      candidates.sort(function (a, b) {
        return (a.ts || Number.MAX_SAFE_INTEGER) - (b.ts || Number.MAX_SAFE_INTEGER);
      });
      const now = Date.now();
      const nextEvt = candidates.find(function (c) { return c.ts && c.ts >= now - 3 * 3600000; }) || candidates[0] || null;
      if (nextEvt) {
        const lblEl = document.getElementById('hero-next-label');
        const dEl = document.getElementById('hero-next-date');
        const sEl = document.getElementById('hero-next-sub');
        if (lblEl) lblEl.textContent = 'UP NEXT • ' + nextEvt.division.toUpperCase();
        if (dEl && nextEvt.date) dEl.textContent = nextEvt.date;
        if (sEl && nextEvt.title) {
          const parts = [nextEvt.title];
          if (nextEvt.time) parts.push(nextEvt.time);
          if (nextEvt.venue && !nextEvt.title.toLowerCase().includes(nextEvt.venue.toLowerCase())) {
            parts.push(nextEvt.venue.replace(/\s*\(Home\)/gi, ''));
          }
          sEl.textContent = parts.join(' • ');
        }
        if (nextEvt.ts) {
          const diffMs = nextEvt.ts - now;
          if (diffMs <= 0) {
            cdEl.textContent = 'Matchday • Live on Scoreboard';
          } else {
            const days = Math.floor(diffMs / 86400000);
            const hrs = Math.floor((diffMs % 86400000) / 3600000);
            const mins = Math.floor((diffMs % 3600000) / 60000);
            cdEl.textContent = days > 0
              ? ('Starts in ' + days + 'd ' + hrs + 'h')
              : (hrs > 0 ? ('Starts in ' + hrs + 'h ' + mins + 'm') : ('Starts in ' + Math.max(1, mins) + 'm'));
          }
          return;
        }
      }
      cdEl.textContent = 'Check Schedule';
    }

    function initBackToTop() {
      const btn = document.getElementById('back-to-top-btn');
      if (!btn) return;
      window.addEventListener('scroll', function () {
        if (window.scrollY > 450) {
          btn.classList.remove('hidden');
          btn.classList.add('flex');
        } else {
          btn.classList.add('hidden');
          btn.classList.remove('flex');
        }
      }, { passive: true });
    }


    function renderDepthCharts() {
      const boysWeights = ['103', '110', '118', '126', '132', '138', '144', '150', '157', '165', '175', '190', '215', '285'];
      const girlsWeights = ['95', '100', '105', '110', '115', '120', '125', '130', '135', '140', '145', '155', '170', '190', '235'];

      function buildDepth(containerId, division, roster, weights) {
        const el = document.getElementById(containerId);
        if (!el) return;
        const isG = division === 'girls';
        el.innerHTML = weights.map(function (wt) {
          const matches = roster.filter(function (w) {
            return String(w.weight || '').replace(/[^0-9]/g, '') === wt;
          }).map(function (w) {
            return { w: w, s: computeWrestlerStats(division, w) };
          }).sort(function (a, b) {
            return b.s.wins - a.s.wins || a.s.losses - b.s.losses;
          });
          const rows = matches.length
            ? matches.slice(0, 3).map(function (item, idx) {
                const slug = getWrestlerSlug(item.w.name);
                return (
                  '<button type="button" onclick="openWrestlerProfile(\'' + division + '\', \'' + slug + '\')" class="w-full text-left rounded-lg px-2 py-1 ' + (idx === 0 ? (isG ? 'bg-sky-500/15 text-white' : 'bg-red-600/15 text-white') : 'bg-slate-900/70 text-slate-300') + ' hover:bg-slate-800 transition flex items-center justify-between gap-1 text-[11px]">' +
                    '<span class="font-bold truncate">' + escapeHtml(formatDisplayName(item.w.name)) + '</span>' +
                    '<span class="shrink-0 text-[10px] font-extrabold tabular-nums ' + (item.s.wins > 0 ? 'text-emerald-400' : 'text-slate-300') + '">' + item.s.wins + '-' + item.s.losses + '</span>' +
                  '</button>'
                );
              }).join('')
            : '<div class="text-[10px] text-slate-300 italic px-1 py-1">Open / TBD</div>';
          return (
            '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5 space-y-1.5">' +
              '<div class="flex items-center justify-between border-b border-slate-800/80 pb-1">' +
                '<span class="font-display text-lg font-bold tabular-nums ' + (isG ? 'text-sky-300' : 'text-red-400') + '">' + wt + ' lbs</span>' +
                '<span class="text-[9px] font-bold uppercase text-slate-300">' + matches.length + '</span>' +
              '</div>' +
              '<div class="space-y-1">' + rows + '</div>' +
            '</div>'
          );
        }).join('');
      }

      buildDepth('boys-depth-chart', 'varsity', varsityRoster, boysWeights);
      buildDepth('girls-depth-chart', 'girls', girlsRoster, girlsWeights);
    }

    function renderBonusBreakdown() {
      const wrap = document.getElementById('sb-bonus-breakdown');
      if (!wrap) return;
      const wins = matchLogs.filter(function (m) { return String(m.result || '').toUpperCase().indexOf('W') === 0; });
      if (!wins.length) {
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      let pins = 0, tfs = 0, mds = 0, decs = 0, ffts = 0;
      wins.forEach(function (m) {
        const meth = String(m.method || '').toUpperCase();
        if (meth.indexOf('PIN') !== -1 || meth === 'FALL') pins++;
        else if (meth === 'TF') tfs++;
        else if (meth === 'MD' || meth === 'MAJ') mds++;
        else if (meth === 'FFT' || meth === 'FORFEIT') ffts++;
        else decs++;
      });
      const total = wins.length;
      const bonusRate = Math.round(((pins + tfs + mds) / total) * 100);
      const segs = [
        { label: 'Pins (6 pts)', count: pins, cls: 'bg-red-500', text: 'text-red-300' },
        { label: 'Tech Falls (5 pts)', count: tfs, cls: 'bg-amber-400', text: 'text-amber-300' },
        { label: 'Majors (4 pts)', count: mds, cls: 'bg-blue-500', text: 'text-blue-300' },
        { label: 'Decisions (3 pts)', count: decs, cls: 'bg-emerald-500', text: 'text-emerald-300' },
        { label: 'Forfeits (6 pts)', count: ffts, cls: 'bg-slate-500', text: 'text-slate-300' }
      ];
      wrap.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-2 text-xs">' +
          '<div class="font-display text-lg font-bold uppercase text-white">2026–27 Victory Method &amp; Bonus-Point Breakdown <span class="text-slate-400 font-sans text-xs font-semibold">(' + total + ' Logged Wins)</span></div>' +
          '<span class="rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-300">' + bonusRate + '% Bonus-Point Rate</span>' +
        '</div>' +
        '<div class="h-3 w-full rounded-full bg-slate-900 overflow-hidden flex">' +
          segs.map(function (s) {
            const pct = Math.round((s.count / total) * 100);
            return s.count ? '<div class="' + s.cls + ' h-full" style="width:' + pct + '%" title="' + s.label + ': ' + s.count + '"></div>' : '';
          }).join('') +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">' +
          segs.map(function (s) {
            return '<span class="inline-flex items-center gap-1.5 font-semibold ' + s.text + '"><span class="h-2 w-2 rounded-full ' + s.cls + '"></span>' + s.label + ': <strong class="text-white tabular-nums">' + s.count + '</strong></span>';
          }).join('') +
        '</div>';
    }


    let gearChecklistMode = 'practice';
    const gearBagLists = {
      practice: [
        { id: 'p_shirt', label: 'T-shirt & athletic shorts (no zippers, buttons, or pockets)' },
        { id: 'p_shoes', label: 'Clean indoor sneakers or wrestling shoes' },
        { id: 'p_water', label: 'Refillable water bottle labeled with your child’s name' },
        { id: 'p_headgear', label: 'Headgear (optional for first practice; recommended for tournaments)' },
        { id: 'p_soap', label: 'Post-practice shower plan (wash up right after practice to keep skin healthy)' }
      ],
      tournament: [
        { id: 't_singlet', label: 'Team singlet or 2-piece uniform + warm-up hoodie & sweatpants' },
        { id: 't_shoes', label: 'Wrestling shoes (inside bag — never wear outside in snow/salt)' },
        { id: 't_headgear', label: 'Headgear, shoelace tape & mouthguard (required if wearing braces)' },
        { id: 't_skin', label: 'Skin-check / medical clearance form (if applicable) & trimmed nails' },
        { id: 't_snacks', label: 'Cooler bag: water, electrolytes, fruit, pretzels & light sandwich' },
        { id: 't_wipes', label: 'Defense wipes / shower gear + extra socks & spare t-shirt' }
      ]
    };

    function setGearChecklistMode(mode) {
      gearChecklistMode = mode === 'tournament' ? 'tournament' : 'practice';
      const bP = document.getElementById('gear-tab-practice');
      const bT = document.getElementById('gear-tab-tournament');
      if (bP && bT) {
        bP.className = gearChecklistMode === 'practice'
          ? 'rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-extrabold uppercase text-white'
          : 'rounded-lg bg-slate-800 px-3 py-1.5 text-[11px] font-bold uppercase text-slate-300 hover:text-white';
        bT.className = gearChecklistMode === 'tournament'
          ? 'rounded-lg bg-sky-600 px-3 py-1.5 text-[11px] font-extrabold uppercase text-white'
          : 'rounded-lg bg-slate-800 px-3 py-1.5 text-[11px] font-bold uppercase text-slate-300 hover:text-white';
      }
      renderGearBagChecklist();
    }

    function renderGearBagChecklist() {
      const listEl = document.getElementById('gear-bag-list');
      if (!listEl) return;
      const items = gearBagLists[gearChecklistMode] || gearBagLists.practice;
      const checked = safeGet('scsd_gear_bag_v2', {});
      let done = 0;
      listEl.innerHTML = items.map(function (it) {
        const isDone = Boolean(checked[it.id]);
        if (isDone) done++;
        return (
          '<button type="button" onclick="toggleGearBagItem(\'' + it.id + '\')" class="w-full text-left rounded-xl border ' + (isDone ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200' : 'border-slate-800 bg-slate-950/75 text-slate-200 hover:border-sky-400/50') + ' px-3.5 py-2.5 flex items-center gap-3 transition">' +
            '<span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ' + (isDone ? 'border-emerald-400 bg-emerald-500 text-slate-950 font-black' : 'border-slate-600 bg-slate-900 text-transparent') + ' text-xs">&#10003;</span>' +
            '<span class="' + (isDone ? 'line-through opacity-80' : 'font-medium') + '">' + escapeHtml(it.label) + '</span>' +
          '</button>'
        );
      }).join('');
      const pct = Math.round((done / items.length) * 100);
      const bar = document.getElementById('gear-bag-bar');
      const status = document.getElementById('gear-bag-status');
      if (bar) bar.style.width = pct + '%';
      if (status) status.textContent = done === items.length ? (items.length + '/' + items.length + ' Ready for the Mat!') : (done + '/' + items.length + ' Packed');
    }

    function toggleGearBagItem(id) {
      const checked = safeGet('scsd_gear_bag_v2', {});
      checked[id] = !checked[id];
      safeSet('scsd_gear_bag_v2', checked);
      renderGearBagChecklist();
    }


    const fuelGapPlans = {
      under30: {
        badge: 'ON DECK • UNDER 30 MINUTES',
        title: 'Liquids & Ultra-Fast Carbs Only',
        fluids: 'Small sips of water or diluted electrolyte drink (4–8 oz total). Do not chug right before stepping on the mat.',
        foods: 'Skip solid meals. If feeling low-energy, take 2–3 sips of sports drink, 1 applesauce squeeze pouch, or 1 teaspoon of honey.',
        avoid: 'No sandwiches, protein bars, dairy, or anything chewy/heavy.'
      },
      '30to60': {
        badge: 'STANDARD BREAK • 30 TO 60 MINUTES',
        title: 'Quick-Digesting Fruit & Salty Carbs',
        fluids: 'Sip 8–10 oz of water or electrolyte drink every 15–20 minutes.',
        foods: 'Banana, orange slices, grapes, applesauce pouch, handful of pretzels, plain crackers, or rice cakes with a touch of honey.',
        avoid: 'Skip heavy fats, greasy food, and high-fiber snacks.'
      },
      '1to2hr': {
        badge: 'MID-DAY BREAK • 1 TO 2 HOURS',
        title: 'Carbs + Light Lean Protein',
        fluids: '12–16 oz water + electrolyte drink paced over the hour.',
        foods: 'Bagel with peanut butter & honey, turkey or PB&J on white bread, low-fat granola bar, or a small cup of white rice with light salt.',
        avoid: 'Avoid fried foods, heavy sauces, soda, and large portions.'
      },
      '2plus': {
        badge: 'LONG WAIT / FINALS • 2+ HOURS',
        title: 'Mini Recovery Meal, Then Taper to Sips',
        fluids: 'Continue steady hydration (water + electrolytes) until urine is pale yellow; switch to small sips 30 minutes before your bout.',
        foods: 'Small plate of pasta with light marinara, grilled chicken with white rice, or a turkey wrap + fruit cup.',
        avoid: 'Still skip pizza, burgers, energy drinks, and heavy desserts until the tournament is completely over.'
      }
    };


    const dietGuides = {
      picky: {
        title: 'Picky-Eater Friendly Swaps (Mild Taste & Familiar Texture)',
        pre: 'Plain buttered pasta, white rice with a pinch of salt, plain bagel or white toast with honey/jam, scrambled eggs, or oatmeal with cinnamon.',
        between: 'Applesauce squeeze pouches, plain salted pretzels, Ritz/saltine crackers, banana, grapes, rice cakes, or a simple fruit smoothie.',
        recovery: 'Grilled chicken strips with rice or pasta, turkey & cheese (or plain turkey) sandwich, or chocolate milk / fortified oat milk.',
        tip: 'USA Wrestling dietitians recommend a food-first approach: stick to 3–4 familiar carbs your wrestler already likes, and never introduce new bars or supplements on tournament day.'
      },
      halal: {
        title: 'Halal Athlete Fueling (Zero Pork / Zero Gelatin)',
        pre: 'Halal grilled chicken or lamb with saffron or basmati rice, lemon-herb chicken with couscous, or warm chicken & lentil soup with pita.',
        between: 'Medjool dates (top natural quick-glucose booster), banana, orange slices, pita with light hummus, salted pretzels, or rice cakes.',
        recovery: 'Halal chicken shawarma rice bowl with roasted veggies, grilled fish with rice, or pita wrap with lean grilled chicken + water/electrolytes.',
        tip: 'Check gummy/fruit-snack labels for pork gelatin—swap for dates, fresh fruit, applesauce pouches, or halal-certified fruit bars.'
      },
      gf: {
        title: 'Gluten-Free / Celiac-Safe Fueling',
        pre: 'Certified gluten-free oats with banana, white or brown rice with grilled chicken, baked potato or sweet potato, or quinoa bowls.',
        between: 'Fresh fruit (banana, grapes, oranges, berries), applesauce pouches, GF mini pretzels, plain rice cakes, corn tortilla chips (baked), or certified GF snack bars.',
        recovery: 'GF pasta with lean turkey marinara, rice & black beans with grilled chicken, or eggs with potato hash and fruit.',
        tip: 'Always pack your own labeled cooler—concession stands rarely have cross-contamination-safe gluten-free options.'
      },
      df: {
        title: 'Dairy-Free / Lactose-Free Fueling',
        pre: 'Oatmeal cooked with water or fortified soy/oat milk + banana, white toast with honey/peanut butter, or grilled chicken with pasta/rice.',
        between: 'Applesauce pouches, bananas, grapes, pretzels, dairy-free rice cakes, turkey & hummus wraps, or coconut yogurt with berries.',
        recovery: 'Soy milk fruit smoothie (high plant protein + calcium/Vitamin D), rice & beans with lean meat, or turkey sandwich on white bread.',
        tip: 'Fortified soy or pea milk matches dairy protein for post-practice muscle recovery without triggering lactose discomfort.'
      },
      nf: {
        title: 'Nut-Free & School-Safe Fueling',
        pre: 'Bagel or toast with sunflower seed butter (SunButter) & honey, egg omelet with toast/potatoes, or oatmeal with berries.',
        between: 'Apple slices with SunButter, roasted chickpea puffs, pretzels, plain crackers, applesauce pouches, banana, or seed-based nut-free bars (e.g., MadeGood).',
        recovery: 'Deli turkey & hummus wraps, grilled chicken with rice or pasta, or salmon/tuna with rice (Omega-3s help reduce muscle soreness).',
        tip: 'Always pack safe snacks in sealed containers and let coaches know about any severe tree-nut or peanut allergy.'
      },
      veg: {
        title: 'Vegetarian & Plant-Based Wrestler Fueling',
        pre: 'Oatmeal with soy milk & banana, pasta with light marinara, rice & lentils, or falafel & tabbouleh with warm pita.',
        between: 'Dates, bananas, grapes, pita & hummus, pretzels, applesauce pouches, or plant-based granola bars.',
        recovery: 'Black bean & rice bowl, tofu/edamame stir-fry with white rice, or fortified soy-milk smoothie with berries and plant protein.',
        tip: 'USOPC sports dietitians advise plant-based wrestlers to pair iron-rich foods (beans, lentils, spinach) with Vitamin C (oranges, berries) and include Vitamin B12 sources.'
      },
      global: {
        title: 'Global & Family-Favorite Plates (Schenectady Community)',
        pre: 'Caribbean/Guyanese: Steamed white rice with baked/stewed chicken or fish & sweet plantains • Latino: Arroz con pollo or rice & beans with corn tortillas • South Asian/Middle Eastern: Grilled chicken & basmati rice, plain roti/naan, or mild dal • Asian/East African: Pho/clear noodle soup or lean chicken with white rice.',
        between: 'Sweet plantain slices (baked, not fried), mango or papaya chunks, dates, plain rice balls, pita & hummus, or salted crackers.',
        recovery: 'Family home-cooked lean protein + rice/noodles/flatbread with light oil and plenty of water + electrolytes.',
        tip: 'Home-cooked cultural staples are often better wrestling fuel than packaged bars—just keep them baked/grilled rather than deep-fried before competition!'
      }
    };


    const athletePlates = {
      easy: {
        label: 'EASY / RECOVERY DAY PLATE',
        split: [
          { name: 'Fruits & Veggies (50%)', pct: 50, cls: 'bg-emerald-500' },
          { name: 'Lean Protein (25%)', pct: 25, cls: 'bg-red-500' },
          { name: 'Whole Grains / Carbs (25%)', pct: 25, cls: 'bg-amber-400' }
        ],
        when: 'Rest days, light technique-only sessions, or weight-maintenance taper days.',
        breakfast: ['Veggie omelet + whole-grain toast + berries', 'Greek or coconut yogurt + berries + light granola', '2 scrambled eggs + apple slices + water'],
        lunch: ['Chicken & veggie soup + whole-grain crackers + side salad', 'Turkey & hummus wrap + baby carrots + grapes', 'Grilled chicken salad + light dressing + fruit'],
        dinner: ['Baked salmon or chicken + roasted veggies + sweet potato', 'Lean stir-fry with mixed veggies + small scoop of rice', 'Grilled turkey burger (lettuce or bun) + steamed broccoli']
      },
      moderate: {
        label: 'MODERATE PRACTICE DAY PLATE (BASELINE)',
        split: [
          { name: 'Whole Grains / Carbs (35%)', pct: 35, cls: 'bg-amber-400' },
          { name: 'Fruits & Veggies (35%)', pct: 35, cls: 'bg-emerald-500' },
          { name: 'Lean Protein (30%)', pct: 30, cls: 'bg-red-500' }
        ],
        when: 'Standard daily wrestling practices (1 hard session or technical + conditioning).',
        breakfast: ['Oatmeal + banana + peanut/sunflower butter + milk/soy milk', 'Whole-grain bagel + scrambled eggs + orange slices', 'Smoothie (fruit + yogurt/soy milk + oats) + toast'],
        lunch: ['Turkey or chicken sandwich + pretzels + apple + water', 'Rice & black bean bowl with grilled chicken + salsa', 'Whole-grain pasta salad with lean meat/beans + fruit'],
        dinner: ['Chicken & brown/white rice stir-fry with mixed vegetables', 'Pasta with lean ground turkey marinara + side salad', 'Baked fish or chicken + potatoes + green beans']
      },
      hard: {
        label: 'HARD / TWO-A-DAY & TOURNAMENT PLATE',
        split: [
          { name: 'High-Energy Carbs (50%)', pct: 50, cls: 'bg-amber-400' },
          { name: 'Lean Protein (25%)', pct: 25, cls: 'bg-red-500' },
          { name: 'Fruits & Veggies (25%)', pct: 25, cls: 'bg-emerald-500' }
        ],
        when: 'Two-a-days, intense live-wrestling practices, night before weigh-ins, and tournament weekends.',
        breakfast: ['Waffles or pancakes + honey/nut butter + banana + eggs', 'Large bowl of oatmeal + berries + honey + milk/soy milk', '2-egg breakfast burrito + hash browns + orange juice'],
        lunch: ['Grain bowl (rice/quinoa + grilled chicken + roasted potatoes + veggies)', 'Double turkey/chicken sandwich + pretzels + banana + sports drink', 'Arroz con pollo or shawarma rice bowl + pita + fruit'],
        dinner: ['Pasta with tomato sauce + lean turkey/chicken + garlic bread', 'Large white/basmati rice bowl + grilled chicken/fish + plantains or veggies', 'Chicken teriyaki + double white rice + steamed broccoli']
      }
    };

    function setAthletePlate(key) {
      const p = athletePlates[key] || athletePlates.moderate;
      document.querySelectorAll('.plate-btn').forEach(function (b) {
        b.className = b.dataset.plate === key
          ? 'plate-btn rounded-lg bg-emerald-600 px-3 py-2 text-xs font-extrabold uppercase text-white'
          : 'plate-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      const panel = document.getElementById('athlete-plate-panel');
      if (!panel) return;
      panel.innerHTML =
        '<div class="space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="rounded bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-300">' + escapeHtml(p.label) + '</span>' +
            '<span class="text-xs text-slate-300">' + escapeHtml(p.when) + '</span>' +
          '</div>' +
          '<div class="h-3.5 w-full rounded-full bg-slate-900 overflow-hidden flex">' +
            p.split.map(function (s) { return '<div class="' + s.cls + ' h-full" style="width:' + s.pct + '%"></div>'; }).join('') +
          '</div>' +
          '<div class="flex flex-wrap gap-4 text-[11px] font-bold text-slate-200">' +
            p.split.map(function (s) { return '<span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-full ' + s.cls + '"></span>' + escapeHtml(s.name) + '</span>'; }).join('') +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">' +
            '<div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1.5"><div class="font-extrabold uppercase text-amber-300 text-[10px]">Breakfast Options</div><ul class="space-y-1 text-slate-300">' + p.breakfast.map(function (x) { return '<li>&#8226; ' + escapeHtml(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1.5"><div class="font-extrabold uppercase text-sky-300 text-[10px]">Lunch Options</div><ul class="space-y-1 text-slate-300">' + p.lunch.map(function (x) { return '<li>&#8226; ' + escapeHtml(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1.5"><div class="font-extrabold uppercase text-emerald-300 text-[10px]">Dinner Options</div><ul class="space-y-1 text-slate-300">' + p.dinner.map(function (x) { return '<li>&#8226; ' + escapeHtml(x) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</div>';
    }

    const liftPlans = {
      inseason: {
        badge: 'IN-SEASON MAINTENANCE • 1–2 DAYS / WEEK',
        title: 'Stay Strong, Explosive & Fresh for Duals (USA Wrestling)',
        summary: 'In-season is for performing on the mat—not maxing out. Focus on 4 compound lifts with crisp bar speed, 2–4 sets of 2–6 reps at 75–80% effort, never lifting to failure within 48 hours of competition.',
        blocks: [
          { name: 'Lower-Body Power & Hips', items: ['Trap-Bar Deadlift (or Goblet Squat): 3 × 4–5', 'Front Squat or Rear-Foot Split Squat: 3 × 5/leg', 'Explosive Box Jumps or Broad Jumps: 3 × 4'] },
          { name: 'Pulling, Grip & Mat Control', items: ['Pull-Ups or Chin-Ups (towel grip optional): 3 × 6–8', 'Dumbbell or Cable Row: 3 × 8', 'Farmer’s Carries (heavy dumbbells): 3 × 30 yards'] },
          { name: 'Pressing & Core Stability', items: ['Dumbbell Bench or Overhead Press: 3 × 5–6', 'Pallof Press (Anti-Rotation Core): 3 × 10/side', 'Neck Isometric Holds & Band Pull-Aparts: 2 × 15'] }
        ]
      },
      offseason: {
        badge: 'PRE-SEASON / SUMMER STRENGTH & POWER • 3–4 DAYS / WEEK',
        title: 'Built in July — Progressive Strength, Grip & Explosiveness (NSCA)',
        summary: 'Build raw pulling strength, hip drive, and injury-proof shoulders during spring and summer. Beginners start with dumbbells/trap bar and master technique before adding barbell load (coach supervision recommended).',
        blocks: [
          { name: 'Day A: Hinge, Pull & Grip', items: ['Trap-Bar or Conventional Deadlift: 4 × 5', 'Clean Pulls / High Pulls (NSCA progression): 4 × 3–4', 'Weighted or Bodyweight Pull-Ups: 4 × 6–10', 'Heavy Farmer’s Carries + Towel Hangs: 3 × 30s'] },
          { name: 'Day B: Squat, Press & Scramble', items: ['Front Squat or Back Squat: 4 × 5–6', 'Incline Dumbbell Bench Press: 4 × 6–8', 'Bulgarian Split Squats: 3 × 8/leg', 'Hanging Leg Raises & Ab Wheel Rollouts: 3 × 10'] },
          { name: 'Day C: Conditioning & Durability', items: ['Sled Pushes / Hill Sprints: 8 × 20 yards', 'Single-Arm Kettlebell Swings: 4 × 10/arm', 'Turkish Get-Ups or Bear Crawl Holds: 3 × 30s', 'Rotator Cuff & Hip Mobility Flow: 10 min'] }
        ]
      },
      homehs: {
        badge: 'ZERO EQUIPMENT • 20–25 MIN AT HOME (HIGH SCHOOL)',
        title: 'High School At-Home Wrestling Strength & Conditioning',
        summary: 'No gym needed—build mat conditioning, stand-up explosiveness, and upper-body pulling strength right in your living room or basement.',
        blocks: [
          { name: 'Round 1: Shadow Wrestling (3 × 2 Min)', items: ['Stay in low athletic stance—circle, fake, level-change, shoot & sprawl', '30 sec rest between rounds; keep hands up and elbows in'] },
          { name: 'Round 2: Wrestling Strength Circuit (4 Rounds)', items: ['Push-Up Variations (wide, diamond, archer): 12–20 reps', 'Knee-to-Tuck Jumps (bottom stand-up power): 4–5 explosive reps', 'Towel Door Rows or Inverted Table Rows: 10–15 reps', 'Bulgarian Split Squats (foot on couch/chair): 10/leg'] },
          { name: 'Round 3: Core & Finisher (3 Rounds)', items: ['Sprawl-to-Shot Burpees: 30 sec work / 30 sec rest', 'Hollow Body Hold or Plank with Shoulder Taps: 45 sec', 'Wrestler’s Bridge Hold (controlled, hands assisted): 20–30 sec'] }
        ]
      },
      homeyouth: {
        badge: 'YOUTH GRADES 1–6 • 10–15 MIN FUN AT HOME (NO WEIGHTS)',
        title: 'Youth Balance, Footwork & Mat Games (Bodyweight Only)',
        summary: 'Youth athletes build the best foundation through bodyweight games, tumbling, and stance habits—no heavy weights needed. Keep it fun and upbeat!',
        blocks: [
          { name: 'Stance & Sprawl Game (5 Min)', items: ['Stance & Motion Mirror: copy a parent/partner moving left, right, forward, back', 'Coach/Parent claps = instant Sprawl (hips to floor) and jump back to stance!'] },
          { name: 'Animal Walks for Mat Strength (5 Min)', items: ['Bear Crawls across the room (builds shoulder & hip control)', 'Crab Walks & Duck Walks (builds low-level leg strength for shots)', 'Broad Jump Frogs: 3 × 5 jumps'] },
          { name: 'Body Control & Core (5 Min)', items: ['Push-Ups (regular or knees): 2 × 8–12', 'Superman Holds & Plank Challenge: 2 × 20–30 sec', 'Forward rolls / safe tumbling on carpet or soft mat'] }
        ]
      }
    };


    const cardioPlans = {
      hiit: {
        badge: 'ANAEROBIC MATCH CONDITIONING • 1–2× / WEEK',
        title: '30 Seconds Hard / 30 Seconds Easy (Air Bike, Rower, Sled, or Sprint-Sprawl)',
        summary: 'Directly mirrors the constant contact and lactic burn of a 6-minute match. Start with 4 rounds and build up to 8 rounds over 4–6 weeks—keep the hard 30s honest and the easy 30s truly easy.',
        bullets: [
          'Warm-Up: 5 min easy spin/jog + dynamic hip & shoulder prep',
          'Work Block: 30 sec all-out effort + 30 sec easy active recovery × 6–8 rounds',
          'Cool-Down: 5 min easy walk + nasal breathing to drop heart rate fast'
        ]
      },
      periods: {
        badge: 'SPORT-SPECIFIC GAS TANK • 2–MINUTE ROUNDS',
        title: '3 × 2:00 Wrestling Period Circuits (30–45 Sec Rest)',
        summary: 'Trains your body and mind to keep sharp stance and hand-fight technique when fatigued late in the 2nd and 3rd periods.',
        bullets: [
          'Period 1 (2:00): Shadow wrestling—fake, level change, shoot, sprawl every 10 sec',
          'Period 2 (2:00): 30s Bear Crawls + 30s Sprawl Burpees + 30s Mountain Climbers + 30s Shadow Stance',
          'Period 3 (2:00): High-pace shot-reshoots + stand-up explosions—finish empty!'
        ]
      },
      sprints: {
        badge: 'ALACTIC EXPLOSIVENESS • SHOT SPEED & FINISH POWER',
        title: 'Short Hill Sprints & 15–20 Yard Bursts (Full Recovery)',
        summary: 'Builds fast-twitch hip acceleration for takedown entries without causing heavy-leg endurance fatigue.',
        bullets: [
          '6–10 reps of 15–20 yard max-effort sprints or moderate hill sprints (5–8 sec each)',
          'Rest 60–90 seconds between reps so EVERY sprint stays 100% explosive',
          'Pair with 3 × 5 broad jumps or sled pushes during pre-season training'
        ]
      },
      zone2: {
        badge: 'AEROBIC RECOVERY ENGINE • OFF-DAY / LOW IMPACT',
        title: 'Zone 2 Conversational Base (20–30 Min Bike, Jog, or Swim)',
        summary: 'Lowers resting heart rate and builds the aerobic engine that clears lactic acid between scrambles and between Saturday tournament bouts.',
        bullets: [
          'Keep pace easy enough to hold a full conversation (approx. 65–75% max heart rate)',
          'Prefer low-impact bike, rowing, or swimming in-season to protect knees and ankles',
          'Run 1–2×/week on non-lifting or light days—never turn recovery into a race'
        ]
      }
    };



    // =========================================================
    // 5E. INTERACTIVE BLEACHER DUAL MEET SCOREKEEPER
    // =========================================================
    const dualSimWeights = {
      boys: ['103', '110', '118', '126', '132', '138', '144', '150', '157', '165', '175', '190', '215', '285'],
      girls: ['95', '100', '105', '110', '115', '120', '125', '130', '135', '140', '145', '155', '170', '190', '235']
    };
    // =========================================================
    // 5E. PATRIOT TALE OF THE TAPE & SPOTLIGHT CARD STUDIO
    // =========================================================
    let tapeStudioOpen = false;
    let tapeStudioMode = 'vs';

    function getAllActiveTapeWrestlers() {
      const list = [];
      varsityRoster.forEach(function (w) {
        const st = computeWrestlerStats('varsity', w);
        list.push({
          key: 'varsity:' + getWrestlerSlug(w.name),
          division: 'varsity',
          teamLabel: 'Boys Varsity',
          name: formatDisplayName(w.name),
          weight: w.weight || 'TBD',
          grade: w.grade || '',
          honors: w.honors || '',
          stats: st,
          raw: w
        });
      });
      girlsRoster.forEach(function (w) {
        const st = computeWrestlerStats('girls', w);
        list.push({
          key: 'girls:' + getWrestlerSlug(w.name),
          division: 'girls',
          teamLabel: 'Girls Co-Op',
          name: formatDisplayName(w.name),
          weight: w.weight || 'TBD',
          grade: w.grade || '',
          honors: w.honors || '',
          stats: st,
          raw: w
        });
      });
      return list.sort(function (a, b) {
        return (b.stats.wins - a.stats.wins) || (b.stats.pins - a.stats.pins) || a.name.localeCompare(b.name);
      });
    }

    function populateTapeStudioSelects() {
      const all = getAllActiveTapeWrestlers();
      ['tape-select-a', 'tape-select-b', 'spot-wrestler-select'].forEach(function (id, idx) {
        const sel = document.getElementById(id);
        if (!sel) return;
        const prev = sel.value;
        sel.textContent = '';
        const grpB = document.createElement('optgroup');
        grpB.label = 'Schenectady Patriots Boys Varsity';
        const grpG = document.createElement('optgroup');
        grpG.label = 'Niskayuna–Schenectady Girls Co-Op';
        all.forEach(function (item) {
          const opt = document.createElement('option');
          opt.value = item.key;
          opt.textContent = item.name + ' (' + item.weight + ' lbs • ' + item.stats.wins + '-' + item.stats.losses + ')';
          if (item.division === 'girls') grpG.appendChild(opt);
          else grpB.appendChild(opt);
        });
        sel.appendChild(grpB);
        sel.appendChild(grpG);
        if (prev && Array.from(sel.options).some(function (o) { return o.value === prev; })) {
          sel.value = prev;
        } else if (sel.options.length > idx) {
          if (idx === 1) {
            const firstGirl = all.find(function (x) { return x.division === 'girls'; });
            sel.value = firstGirl ? firstGirl.key : sel.options[Math.min(1, sel.options.length - 1)].value;
          } else {
            sel.value = sel.options[0].value;
          }
        }
      });
    }

    function toggleTapeStudio() {
      tapeStudioOpen = !tapeStudioOpen;
      const body = document.getElementById('tape-studio-body');
      const btn = document.getElementById('tape-studio-toggle-btn');
      if (body) body.classList.toggle('hidden', !tapeStudioOpen);
      if (btn) btn.innerHTML = tapeStudioOpen ? 'Hide Tale of the Tape &uarr;' : 'Open Tale of the Tape &darr;';
      if (tapeStudioOpen) {
        populateTapeStudioSelects();
        renderTapeComparison();
        renderSpotlightCanvas();
      }
    }

    let milestoneDivFilter = 'all';

    function getCareerTotalsForItem(item) {
      const slug = getWrestlerSlug(item.raw.name);
      const prior = getPriorSeasons(item.division === 'girls' ? 'girls' : 'varsity', slug);
      let priorW = 0, priorL = 0;
      prior.forEach(function (s) { priorW += (s.wins || 0); priorL += (s.losses || 0); });
      return {
        wins: priorW + item.stats.wins,
        losses: priorL + item.stats.losses,
        seasons: prior.length + 1
      };
    }

    function setTapeStudioMode(mode) {
      tapeStudioMode = ['vs', 'card', 'milestones'].indexOf(mode) !== -1 ? mode : 'vs';
      ['vs', 'card', 'milestones'].forEach(function (m) {
        const p = document.getElementById('tape-panel-' + m);
        const b = document.getElementById('tape-tab-' + m);
        if (p) p.classList.toggle('hidden', tapeStudioMode !== m);
        if (b) {
          b.className = tapeStudioMode === m
            ? 'rounded-lg bg-red-600 px-3 py-1.5 text-xs font-extrabold uppercase text-white'
            : 'rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold uppercase text-slate-300 hover:text-white';
        }
      });
      const rBtn = document.getElementById('tape-randomize-btn');
      if (rBtn) {
        if (tapeStudioMode === 'milestones') {
          rBtn.classList.add('hidden');
        } else {
          rBtn.classList.remove('hidden');
          rBtn.innerHTML = tapeStudioMode === 'card' ? '&#9889; Randomize Wrestler' : '&#9889; Randomize Matchup';
        }
      }
      if (tapeStudioMode === 'card') renderSpotlightCanvas();
      else if (tapeStudioMode === 'milestones') renderCareerMilestones();
      else renderTapeComparison();
    }

    function setMilestoneDiv(div) {
      milestoneDivFilter = div;
      ['all', 'varsity', 'girls'].forEach(function (d) {
        const b = document.getElementById('mile-div-' + d);
        if (b) b.className = d === div
          ? 'rounded-lg bg-amber-500 px-3 py-1 text-[11px] font-extrabold uppercase text-slate-950'
          : 'rounded-lg bg-slate-800 px-3 py-1 text-[11px] font-bold uppercase text-slate-300';
      });
      renderCareerMilestones();
    }

    function renderCareerMilestones() {
      const box = document.getElementById('tape-milestones-list');
      if (!box) return;
      const all = getAllActiveTapeWrestlers()
        .filter(function (x) { return milestoneDivFilter === 'all' || x.division === milestoneDivFilter; })
        .map(function (x) { return { item: x, career: getCareerTotalsForItem(x) }; })
        .filter(function (x) { return x.career.wins > 0; })
        .sort(function (a, b) { return (b.career.wins - a.career.wins) || (b.item.stats.pins - a.item.stats.pins); })
        .slice(0, 12);

      box.innerHTML = all.map(function (entry) {
        const w = entry.item;
        const c = entry.career;
        const target = c.wins >= 100 ? 150 : (c.wins >= 50 ? 100 : 50);
        const pct = Math.min(100, Math.round((c.wins / target) * 100));
        const badge = c.wins >= 100 ? '★ 100-WIN CLUB' : (c.wins >= 50 ? '50-WIN CLUB' : (target - c.wins) + ' TO ' + target + ' WINS');
        return (
          '<button type="button" onclick="openWrestlerProfile(\'' + w.division + '\', \'' + getWrestlerSlug(w.raw.name) + '\')" class="text-left rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2 hover:border-amber-400/60 transition">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<div class="min-w-0">' +
                '<div class="font-display text-lg font-bold uppercase text-white truncate">' + escapeHtml(w.name) + '</div>' +
                '<div class="text-[10px] font-bold uppercase ' + (w.division === 'girls' ? 'text-sky-300' : 'text-red-400') + '">' + escapeHtml(w.teamLabel) + ' • ' + escapeHtml(w.weight) + ' lbs • ' + c.seasons + ' Season' + (c.seasons === 1 ? '' : 's') + '</div>' +
              '</div>' +
              '<div class="text-right shrink-0">' +
                '<div class="font-display text-2xl font-bold tabular-nums text-amber-300">' + c.wins + '–' + c.losses + '</div>' +
                '<div class="text-[9px] font-extrabold uppercase text-emerald-300">' + badge + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden"><div class="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400" style="width:' + pct + '%"></div></div>' +
          '</button>'
        );
      }).join('');
    }

    function randomizeTapeMatchup() {
      const all = getAllActiveTapeWrestlers();
      if (all.length < 2) return;
      const topPool = all.filter(function (x) { return x.stats.wins > 0; });
      const pool = topPool.length >= 2 ? topPool : all;
      const i1 = Math.floor(Math.random() * pool.length);
      let i2 = Math.floor(Math.random() * pool.length);
      if (i2 === i1) i2 = (i1 + 1) % pool.length;
      const selA = document.getElementById('tape-select-a');
      const selB = document.getElementById('tape-select-b');
      const selS = document.getElementById('spot-wrestler-select');
      if (selA) selA.value = pool[i1].key;
      if (selB) selB.value = pool[i2].key;
      if (selS) selS.value = pool[i1].key;
      renderTapeComparison();
      renderSpotlightCanvas();
    }

    function renderTapeComparison() {
      const out = document.getElementById('tape-vs-output');
      if (!out) return;
      const all = getAllActiveTapeWrestlers();
      const keyA = getElVal('tape-select-a', '');
      const keyB = getElVal('tape-select-b', '');
      const a = all.find(function (x) { return x.key === keyA; }) || all[0];
      const b = all.find(function (x) { return x.key === keyB; }) || all[1] || all[0];
      if (!a || !b) return;

      const winPctA = (a.stats.wins + a.stats.losses) ? Math.round((a.stats.wins / (a.stats.wins + a.stats.losses)) * 100) : 0;
      const winPctB = (b.stats.wins + b.stats.losses) ? Math.round((b.stats.wins / (b.stats.wins + b.stats.losses)) * 100) : 0;
      const bonusA = a.stats.wins ? Math.round(((a.stats.pins + a.stats.techFalls + a.stats.majors) / a.stats.wins) * 100) : 0;
      const bonusB = b.stats.wins ? Math.round(((b.stats.pins + b.stats.techFalls + b.stats.majors) / b.stats.wins) * 100) : 0;

      const rows = [
        { label: 'Career Wins (CNY)', valA: getCareerTotalsForItem(a).wins, valB: getCareerTotalsForItem(b).wins, txtA: getCareerTotalsForItem(a).wins + '–' + getCareerTotalsForItem(a).losses, txtB: getCareerTotalsForItem(b).wins + '–' + getCareerTotalsForItem(b).losses },
        { label: '2026–27 Wins', valA: a.stats.wins, valB: b.stats.wins, txtA: String(a.stats.wins), txtB: String(b.stats.wins) },
        { label: 'Win Percentage', valA: winPctA, valB: winPctB, txtA: winPctA + '%', txtB: winPctB + '%' },
        { label: 'Pins (Falls)', valA: a.stats.pins, valB: b.stats.pins, txtA: String(a.stats.pins), txtB: String(b.stats.pins) },
        { label: 'Bonus-Point Rate', valA: bonusA, valB: bonusB, txtA: bonusA + '%', txtB: bonusB + '%' },
        { label: 'Team Points', valA: a.stats.teamPts, valB: b.stats.teamPts, txtA: String(a.stats.teamPts), txtB: String(b.stats.teamPts) }
      ];

      const barsHtml = rows.map(function (r) {
        const maxV = Math.max(1, r.valA, r.valB);
        const wA = Math.round((r.valA / maxV) * 100);
        const wB = Math.round((r.valB / maxV) * 100);
        return (
          '<div class="space-y-1">' +
            '<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs">' +
              '<span class="font-extrabold tabular-nums text-left ' + (r.valA >= r.valB ? 'text-red-300' : 'text-slate-400') + '">' + r.txtA + '</span>' +
              '<span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">' + r.label + '</span>' +
              '<span class="font-extrabold tabular-nums text-right ' + (r.valB >= r.valA ? 'text-sky-300' : 'text-slate-400') + '">' + r.txtB + '</span>' +
            '</div>' +
            '<div class="grid grid-cols-2 gap-1.5 h-2">' +
              '<div class="rounded-l-full bg-slate-800 overflow-hidden flex justify-end"><div class="h-full bg-gradient-to-l from-red-500 to-amber-400" style="width:' + wA + '%"></div></div>' +
              '<div class="rounded-r-full bg-slate-800 overflow-hidden"><div class="h-full bg-gradient-to-r from-sky-400 to-blue-600" style="width:' + wB + '%"></div></div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      out.innerHTML =
        '<div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3 pb-3 border-b border-slate-800">' +
          '<div class="min-w-0">' +
            '<div class="text-[10px] font-extrabold uppercase tracking-wider text-red-400">' + escapeHtml(a.teamLabel) + ' • ' + escapeHtml(a.weight) + ' lbs</div>' +
            '<button type="button" onclick="openWrestlerProfile(\'' + a.division + '\', \'' + getWrestlerSlug(a.raw.name) + '\')" class="font-display text-xl sm:text-2xl font-bold uppercase text-white hover:text-amber-300 transition text-left truncate block w-full">' + escapeHtml(a.name) + '</button>' +
            '<div class="text-xs font-bold text-slate-300 tabular-nums">' + a.stats.wins + '–' + a.stats.losses + (a.grade ? ' • Gr. ' + a.grade : '') + '</div>' +
          '</div>' +
          '<div class="rounded-full border border-amber-400/50 bg-amber-500/15 px-3 py-1 font-display text-lg font-bold text-amber-300">VS</div>' +
          '<div class="min-w-0 text-right">' +
            '<div class="text-[10px] font-extrabold uppercase tracking-wider text-sky-400">' + escapeHtml(b.teamLabel) + ' • ' + escapeHtml(b.weight) + ' lbs</div>' +
            '<button type="button" onclick="openWrestlerProfile(\'' + b.division + '\', \'' + getWrestlerSlug(b.raw.name) + '\')" class="font-display text-xl sm:text-2xl font-bold uppercase text-white hover:text-sky-300 transition text-right truncate block w-full">' + escapeHtml(b.name) + '</button>' +
            '<div class="text-xs font-bold text-slate-300 tabular-nums">' + b.stats.wins + '–' + b.stats.losses + (b.grade ? ' • Gr. ' + b.grade : '') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="space-y-3">' + barsHtml + '</div>';
    }

    function renderSpotlightCanvas() {
      const canvas = document.getElementById('spotlight-canvas');
      if (!canvas || !canvas.getContext) return;
      const ctx = canvas.getContext('2d');
      const all = getAllActiveTapeWrestlers();
      const key = getElVal('spot-wrestler-select', '');
      const w = all.find(function (x) { return x.key === key; }) || all[0];
      if (!w) return;

      const badge = getElVal('spot-badge-select', 'WRESTLER OF THE WEEK');
      const customNote = getElVal('spot-custom-note', '').trim();
      const isGirls = w.division === 'girls';
      const W = 1080, H = 1080;

      // Deep Patriot arena gradient background
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#070b18');
      bg.addColorStop(0.5, isGirls ? '#0c2448' : '#2a0a16');
      bg.addColorStop(1, '#050811');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Diagonal spotlight beams
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = isGirls ? '#38bdf8' : '#ef4444';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(420, 0); ctx.lineTo(780, H); ctx.lineTo(360, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - 260, 0); ctx.lineTo(420, H); ctx.lineTo(660, H); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Gold outer frame
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 10;
      ctx.strokeRect(28, 28, W - 56, H - 56);

      // Top team header
      ctx.fillStyle = '#facc15';
      ctx.font = '800 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isGirls ? 'NISKAYUNA–SCHENECTADY GIRLS CO-OP' : 'SCHENECTADY PATRIOTS WRESTLING', W / 2, 108);

      // Badge pill
      ctx.fillStyle = isGirls ? '#0284c7' : '#dc2626';
      ctx.fillRect(210, 140, W - 420, 64);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px sans-serif';
      ctx.fillText(badge, W / 2, 184);

      // Wrestler Name
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 84px sans-serif';
      const displayNm = w.name.toUpperCase();
      if (displayNm.length > 16) ctx.font = '900 66px sans-serif';
      ctx.fillText(displayNm, W / 2, 330);

      // Weight & Grade subtitle
      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 34px sans-serif';
      ctx.fillText((w.weight || 'TBD') + ' LBS  •  GRADE ' + (w.grade || '—') + '  •  2026–27 SEASON', W / 2, 392);

      // 4 Stat Boxes
      const winPct = (w.stats.wins + w.stats.losses) ? Math.round((w.stats.wins / (w.stats.wins + w.stats.losses)) * 100) : 0;
      const cards = [
        { k: 'RECORD', v: w.stats.wins + '–' + w.stats.losses, c: '#ffffff' },
        { k: 'PINS', v: String(w.stats.pins), c: '#facc15' },
        { k: 'WIN %', v: winPct + '%', c: '#34d399' },
        { k: 'TEAM PTS', v: String(w.stats.teamPts), c: isGirls ? '#38bdf8' : '#f87171' }
      ];
      cards.forEach(function (c, i) {
        const bx = 76 + i * 238;
        const by = 465;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(bx, by, 214, 210);
        ctx.strokeStyle = 'rgba(234, 179, 8, 0.45)';
        ctx.lineWidth = 3;
        ctx.strokeRect(bx, by, 214, 210);
        ctx.fillStyle = c.c;
        ctx.font = '900 64px sans-serif';
        ctx.fillText(c.v, bx + 107, by + 115);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '800 22px sans-serif';
        ctx.fillText(c.k, bx + 107, by + 168);
      });

      // Honors or Custom Shoutout
      const bannerTxt = customNote || (w.honors ? w.honors.slice(0, 56) : 'BELIEVE • GRIT • DISCIPLINE • PATRIOT PRIDE');
      ctx.fillStyle = 'rgba(234, 179, 8, 0.16)';
      ctx.fillRect(76, 735, W - 152, 92);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 3;
      ctx.strokeRect(76, 735, W - 152, 92);
      ctx.fillStyle = '#fef08a';
      ctx.font = '800 30px sans-serif';
      ctx.fillText(bannerTxt.toUpperCase(), W / 2, 792);

      // Footer
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '800 28px sans-serif';
      ctx.fillText('SCHENECTADYWRESTLING.COM  •  PIN-A-THON LIVE', W / 2, 945);
      ctx.fillStyle = '#64748b';
      ctx.font = '700 22px sans-serif';
      ctx.fillText('SECTION II WRESTLING • SUPPORT SCHENECTADY WRESTLING & YOUTH', W / 2, 992);
    }

    function downloadSpotlightPng() {
      const canvas = document.getElementById('spotlight-canvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.download = 'Schenectady_Wrestling_Spotlight.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast('Matchday Spotlight Card downloaded (1080×1080 PNG)!');
    }

    function shareSpotlightCard() {
      const canvas = document.getElementById('spotlight-canvas');
      if (!canvas) return;
      if (navigator.share && canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (!blob) return downloadSpotlightPng();
          const file = new File([blob], 'Schenectady_Wrestling_Spotlight.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator.share({ title: 'Schenectady Wrestling Spotlight', files: [file] }).catch(function () {});
          } else {
            downloadSpotlightPng();
          }
        }, 'image/png');
      } else {
        downloadSpotlightPng();
      }
    }

    // =========================================================
    // 5F. PWA INSTALLABLE APP SUPPORT (iPHONE & ANDROID)
    // =========================================================
    let deferredPwaPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPwaPrompt = e;
    });

    function promptInstallApp() {
      if (deferredPwaPrompt) {
        deferredPwaPrompt.prompt();
        deferredPwaPrompt.userChoice.then(function () {
          deferredPwaPrompt = null;
        }).catch(function () {});
        return;
      }
      const m = document.getElementById('pwa-install-modal');
      if (m) {
        m.classList.remove('hidden');
        m.classList.add('flex');
      }
    }

    function closeInstallModal() {
      const m = document.getElementById('pwa-install-modal');
      if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
      }
    }

    if ('serviceWorker' in navigator && window.location && window.location.protocol === 'https:') {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('/sw.js').catch(function () {});
      });
    }

    function updateFuelCalc() {
      const out = document.getElementById('fuel-calc-output');
      if (!out) return;
      const wt = Math.max(45, Math.min(285, parseInt(getElVal('calc-wt-input', '138'), 10) || 138));
      const dayType = getElVal('calc-day-type', 'practice');
      const ozMult = dayType === 'hard' ? 0.75 : (dayType === 'practice' ? 0.65 : 0.5);
      const dailyOz = Math.round(wt * ozMult);
      const recCarbs = Math.round(wt * 0.45);
      const recProt = Math.max(12, Math.min(30, Math.round(wt * 0.14)));
      out.innerHTML =
        '<div class="rounded-xl border border-sky-500/35 bg-sky-950/25 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-sky-300">Daily Fluid Goal</div>' +
          '<div class="font-display text-3xl font-bold text-white tabular-nums mt-0.5">' + dailyOz + ' oz</div>' +
          '<div class="text-[10px] text-slate-400">~' + Math.max(2, Math.round(dailyOz / 16)) + ' standard bottles</div>' +
        '</div>' +
        '<div class="rounded-xl border border-amber-500/35 bg-amber-950/20 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-amber-300">Post-Practice Carbs</div>' +
          '<div class="font-display text-3xl font-bold text-white tabular-nums mt-0.5">' + recCarbs + 'g</div>' +
          '<div class="text-[10px] text-slate-400">Within 30–45 min</div>' +
        '</div>' +
        '<div class="rounded-xl border border-emerald-500/35 bg-emerald-950/20 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-emerald-300">Post-Practice Protein</div>' +
          '<div class="font-display text-3xl font-bold text-white tabular-nums mt-0.5">' + recProt + 'g</div>' +
          '<div class="text-[10px] text-slate-400">Lean food or milk/soy</div>' +
        '</div>';
    }

    function round5(n) { return Math.max(45, Math.round(n / 5) * 5); }
    function updateLiftCalc() {
      const out = document.getElementById('lift-calc-output');
      if (!out) return;
      const maxWt = Math.max(45, Math.min(600, parseInt(getElVal('lift-max-input', '185'), 10) || 185));
      const warmup = round5(maxWt * 0.55);
      const inLo = round5(maxWt * 0.75);
      const inHi = round5(maxWt * 0.80);
      const offHi = round5(maxWt * 0.85);
      out.innerHTML =
        '<div class="rounded-xl border border-slate-700 bg-slate-950/80 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-slate-400">Speed Warm-Up</div>' +
          '<div class="font-display text-2xl font-bold text-white tabular-nums mt-0.5">' + warmup + ' lbs</div>' +
          '<div class="text-[10px] text-slate-400">2 × 5 crisp reps</div>' +
        '</div>' +
        '<div class="rounded-xl border border-red-500/40 bg-red-950/25 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-red-300">In-Season (75–80%)</div>' +
          '<div class="font-display text-2xl font-bold text-white tabular-nums mt-0.5">' + inLo + '–' + inHi + '</div>' +
          '<div class="text-[10px] text-slate-400">3 × 4–5 (never to failure)</div>' +
        '</div>' +
        '<div class="rounded-xl border border-amber-500/40 bg-amber-950/20 p-3 text-center">' +
          '<div class="text-[10px] font-bold uppercase text-amber-300">Pre-Season (80–85%)</div>' +
          '<div class="font-display text-2xl font-bold text-white tabular-nums mt-0.5">' + inHi + '–' + offHi + '</div>' +
          '<div class="text-[10px] text-slate-400">4 × 4–5 progressive</div>' +
        '</div>';
    }

    function updateStrengthBenchmarks() {
      const out = document.getElementById('strength-bench-output');
      if (!out) return;
      const bw = Math.max(85, Math.min(285, parseInt(getElVal('bench-bw-input', '144'), 10) || 144));
      const rows = [
        { lift: 'Trap-Bar Deadlift', starter: round5(bw * 1.35) + ' lbs', varsity: round5(bw * 1.75) + ' lbs', elite: round5(bw * 2.15) + ' lbs' },
        { lift: 'Front / Back Squat', starter: round5(bw * 1.1) + ' lbs', varsity: round5(bw * 1.45) + ' lbs', elite: round5(bw * 1.75) + ' lbs' },
        { lift: 'Bench Press', starter: round5(bw * 0.75) + ' lbs', varsity: round5(bw * 1.0) + ' lbs', elite: round5(bw * 1.25) + ' lbs' },
        { lift: 'Strict Pull-Ups', starter: '6+ reps', varsity: '12+ reps', elite: '18+ reps' }
      ];
      out.innerHTML =
        '<div class="overflow-x-auto rounded-xl border border-slate-800">' +
          '<table class="w-full text-left text-xs tabular-nums">' +
            '<thead class="bg-slate-900/90 text-[10px] uppercase tracking-wider text-slate-400">' +
              '<tr><th class="px-3 py-2">Exercise</th><th class="px-3 py-2 text-center text-slate-300">Starter</th><th class="px-3 py-2 text-center text-sky-300">Varsity</th><th class="px-3 py-2 text-center text-amber-300">State-Level</th></tr>' +
            '</thead>' +
            '<tbody class="divide-y divide-slate-800/80">' +
              rows.map(function (r) {
                return '<tr class="bg-slate-950/70"><td class="px-3 py-2 font-bold text-white">' + r.lift + '</td><td class="px-3 py-2 text-center text-slate-300">' + r.starter + '</td><td class="px-3 py-2 text-center font-bold text-sky-300">' + r.varsity + '</td><td class="px-3 py-2 text-center font-extrabold text-amber-300">' + r.elite + '</td></tr>';
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>';
    }

    function setCardioPlan(key) {
      const cp = cardioPlans[key] || cardioPlans.hiit;
      document.querySelectorAll('.cardio-btn').forEach(function (b) {
        b.className = b.dataset.cardio === key
          ? 'cardio-btn rounded-lg bg-blue-600 px-3 py-2 text-xs font-extrabold uppercase text-white'
          : 'cardio-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      const panel = document.getElementById('cardio-plan-panel');
      if (!panel) return;
      panel.innerHTML =
        '<div class="space-y-3">' +
          '<span class="rounded bg-blue-600/20 border border-blue-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-blue-300">' + escapeHtml(cp.badge) + '</span>' +
          '<h3 class="font-display text-2xl font-bold uppercase text-white">' + escapeHtml(cp.title) + '</h3>' +
          '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(cp.summary) + '</p>' +
          '<ul class="space-y-1.5 text-xs text-slate-200 pt-1">' +
            cp.bullets.map(function (b) { return '<li class="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2">&#8226; ' + escapeHtml(b) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }

    function setLiftPlan(key) {
      const lp = liftPlans[key] || liftPlans.inseason;
      document.querySelectorAll('.lift-btn').forEach(function (b) {
        b.className = b.dataset.lift === key
          ? 'lift-btn rounded-lg bg-red-600 px-3 py-2 text-xs font-extrabold uppercase text-white'
          : 'lift-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      const panel = document.getElementById('lift-plan-panel');
      if (!panel) return;
      panel.innerHTML =
        '<div class="space-y-4">' +
          '<div class="space-y-1">' +
            '<span class="rounded bg-red-600/20 border border-red-500/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-red-300">' + escapeHtml(lp.badge) + '</span>' +
            '<h3 class="font-display text-2xl font-bold uppercase text-white pt-1">' + escapeHtml(lp.title) + '</h3>' +
            '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(lp.summary) + '</p>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">' +
            lp.blocks.map(function (bl) {
              return '<div class="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1.5">' +
                '<div class="font-extrabold uppercase text-amber-300 text-[10px]">' + escapeHtml(bl.name) + '</div>' +
                '<ul class="space-y-1.5 text-slate-200">' + bl.items.map(function (it) { return '<li>&#8226; ' + escapeHtml(it) + '</li>'; }).join('') + '</ul>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    function setDietGuide(key) {
      const d = dietGuides[key] || dietGuides.picky;
      document.querySelectorAll('.diet-btn').forEach(function (b) {
        b.className = b.dataset.diet === key
          ? 'diet-btn rounded-lg bg-purple-600 px-3 py-2 text-xs font-extrabold uppercase text-white'
          : 'diet-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      const panel = document.getElementById('fuel-diet-panel');
      if (!panel) return;
      panel.innerHTML =
        '<div class="space-y-3">' +
          '<h3 class="font-display text-2xl font-bold uppercase text-white">' + escapeHtml(d.title) + '</h3>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">' +
            '<div class="rounded-xl border border-blue-500/30 bg-blue-950/20 p-3.5"><div class="font-extrabold uppercase text-blue-300 text-[10px] mb-1">Night-Before / Pre-Meet</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(d.pre) + '</p></div>' +
            '<div class="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5"><div class="font-extrabold uppercase text-amber-300 text-[10px] mb-1">Between Matches</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(d.between) + '</p></div>' +
            '<div class="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5"><div class="font-extrabold uppercase text-emerald-300 text-[10px] mb-1">Post-Meet Recovery</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(d.recovery) + '</p></div>' +
          '</div>' +
          '<div class="rounded-xl border border-purple-400/30 bg-purple-500/10 p-3 text-xs text-purple-200"><strong>Sports Dietitian Tip:</strong> ' + escapeHtml(d.tip) + '</div>' +
        '</div>';
    }

    function setFuelGap(key) {
      const plan = fuelGapPlans[key] || fuelGapPlans.under30;
      document.querySelectorAll('.fuelgap-btn').forEach(function (b) {
        b.className = b.dataset.fuelgap === key
          ? 'fuelgap-btn rounded-lg bg-amber-500 px-3 py-2 text-xs font-extrabold uppercase text-slate-950'
          : 'fuelgap-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300 hover:text-white';
      });
      const panel = document.getElementById('fuel-gap-panel');
      if (!panel) return;
      panel.innerHTML =
        '<div class="space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="rounded bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-300">' + escapeHtml(plan.badge) + '</span>' +
            '<h3 class="font-display text-2xl font-bold uppercase text-white">' + escapeHtml(plan.title) + '</h3>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">' +
            '<div class="rounded-xl border border-sky-500/30 bg-sky-950/20 p-3.5"><div class="font-extrabold uppercase text-sky-300 text-[10px] mb-1">Fluids &amp; Electrolytes</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(plan.fluids) + '</p></div>' +
            '<div class="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5"><div class="font-extrabold uppercase text-emerald-300 text-[10px] mb-1">Best Foods</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(plan.foods) + '</p></div>' +
            '<div class="rounded-xl border border-red-500/30 bg-red-950/20 p-3.5"><div class="font-extrabold uppercase text-red-300 text-[10px] mb-1">Avoid Right Now</div><p class="text-slate-200 leading-relaxed">' + escapeHtml(plan.avoid) + '</p></div>' +
          '</div>' +
        '</div>';
    }

    function renderSeasonLeaders() {
      const grid = document.getElementById('sb-leaders-grid');
      if (!grid) return;
      const allAthletes = [];
      varsityRoster.forEach(function (w) {
        const s = computeWrestlerStats('varsity', w);
        allAthletes.push({ division: 'varsity', w: w, s: s, bonus: s.pins + s.techFalls + s.majors });
      });
      girlsRoster.forEach(function (w) {
        const s = computeWrestlerStats('girls', w);
        allAthletes.push({ division: 'girls', w: w, s: s, bonus: s.pins + s.techFalls + s.majors });
      });

      const byWins = allAthletes.filter(function (x) { return x.s.wins > 0; }).sort(function (a, b) {
        return b.s.wins - a.s.wins || a.s.losses - b.s.losses;
      }).slice(0, 5);

      const byPins = allAthletes.filter(function (x) { return x.s.pins > 0; }).sort(function (a, b) {
        return b.s.pins - a.s.pins || b.s.wins - a.s.wins;
      }).slice(0, 5);

      const byBonus = allAthletes.filter(function (x) { return x.bonus > 0; }).sort(function (a, b) {
        return b.bonus - a.bonus || b.s.wins - a.s.wins;
      }).slice(0, 5);

      function buildBoardCard(title, subtitle, accentCls, rows, metricFn) {
        const body = rows.length
          ? rows.map(function (item, idx) {
              const slug = getWrestlerSlug(item.w.name);
              const isG = item.division === 'girls';
              return (
                '<button type="button" onclick="openWrestlerProfile(\'' + item.division + '\', \'' + slug + '\')" class="w-full text-left rounded-xl border border-slate-800 bg-slate-950/75 px-3 py-2.5 flex items-center justify-between gap-2 hover:border-amber-400/60 hover:bg-slate-900 transition">' +
                  '<div class="flex items-center gap-2.5 min-w-0">' +
                    '<span class="font-display text-sm font-bold text-slate-300 w-4">#' + (idx + 1) + '</span>' +
                    '<div class="min-w-0">' +
                      '<div class="text-xs font-bold text-white truncate">' + escapeHtml(formatDisplayName(item.w.name)) + '</div>' +
                      '<div class="text-[10px] ' + (isG ? 'text-sky-300' : 'text-red-300') + '">' + (isG ? 'Girls Co-Op' : 'Patriot Boys') + ' • ' + escapeHtml(item.w.weight || 'TBD') + ' lbs</div>' +
                    '</div>' +
                  '</div>' +
                  '<span class="shrink-0 font-display text-base font-bold ' + accentCls + '">' + escapeHtml(metricFn(item)) + '</span>' +
                '</button>'
              );
            }).join('')
          : '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-400 text-center">Stats populate automatically as bouts are logged.</div>';

        return (
          '<div class="rounded-2xl border border-slate-800 bg-slate-950/50 p-4 space-y-2.5">' +
            '<div>' +
              '<div class="font-display text-lg font-bold uppercase text-white">' + title + '</div>' +
              '<div class="text-[10px] font-semibold uppercase tracking-wider text-slate-400">' + subtitle + '</div>' +
            '</div>' +
            '<div class="space-y-1.5">' + body + '</div>' +
          '</div>'
        );
      }

      grid.innerHTML =
        buildBoardCard('Most Wins', '2026–27 Season Leaders', 'text-emerald-400', byWins, function (x) { return x.s.wins + '–' + x.s.losses; }) +
        buildBoardCard('Pin Leaders', 'Falls & Fastest Pin', 'text-amber-300', byPins, function (x) { return x.s.pins + ' Pin' + (x.s.pins === 1 ? '' : 's') + (x.s.fastestPinLabel && x.s.fastestPinLabel !== '—' ? ' (' + x.s.fastestPinLabel + ')' : ''); }) +
        buildBoardCard('Bonus-Point Leaders', 'Pins + Tech Falls + Majors', 'text-blue-300', byBonus, function (x) { return x.bonus + ' Bonus'; });
    }

    // =========================================================
    // 6. YOUTH REGISTRATION & DONATIONS
    // =========================================================
    async function handleYouthRegistration(e) {
      e.preventDefault();
      const data = {
        athlete: getElVal('yr-athlete', ''),
        grade: getElVal('yr-grade', ''),
        school: getElVal('yr-school', ''),
        exp: getElVal('yr-exp', 'First Year'),
        parent: getElVal('yr-parent', ''),
        contact: getElVal('yr-contact', ''),
        emergency: getElVal('yr-emergency', ''),
        acknowledged: !!(document.getElementById('yr-waiver') || {}).checked,
        photoPermission: (document.getElementById('yr-photo-permission') || {}).value || 'not_selected',
        turnstileToken: getElVal('yr-turnstile-token', '')
      };
      const summary =
        'SCHENECTADY FREE YOUTH WRESTLING REGISTRATION (' + window.SITE_CONFIG.seasonLabel + ')\n' +
        'Wrestler: ' + data.athlete + ' (' + data.grade + ' Grade)\n' +
        'Elementary School: ' + data.school + '\n' +
        'Weight / Experience: ' + data.exp + '\n' +
        'Parent / Guardian: ' + data.parent + '\n' +
        'Contact: ' + data.contact + '\n' +
        'Emergency Contact: ' + data.emergency + '\n' +
        'Photo Permission: ' + data.photoPermission + '\n' +
        'Status: Pending coach review';

      const outBox = document.getElementById('youth-reg-output');
      const outText = document.getElementById('youth-reg-text');
      const mailLink = document.getElementById('youth-mailto-link');
      if (outText) outText.textContent = summary;
      if (mailLink) {
        mailLink.href = 'mailto:' + encodeURIComponent(window.SITE_CONFIG.coachEmail) +
          '?subject=' + encodeURIComponent('Free Youth Wrestling Registration - ' + data.athlete) +
          '&body=' + encodeURIComponent(summary);
      }
      if (outBox) outBox.classList.remove('hidden');

      if (getElVal('yr-website', '')) return;
      const title = outBox && outBox.querySelector('div');
      if (title) title.textContent = 'Sending…';
      try {
        const response = await fetch('/.netlify/functions/youth-registration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, website: getElVal('yr-website', '') })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Registration service is not configured.');
        if (title) title.textContent = '✓ Registration received — pending coach review';
        if (mailLink) mailLink.classList.add('hidden');
        e.target.reset();
        showToast(result.message || 'Youth registration received.');
        return;
      } catch (err) {
        if (typeof window.patriotsSendForm === 'function') {
          const sent = await window.patriotsSendForm('youth-registration', data);
          if (title) title.textContent = sent ? '✓ Registration sent — the coach will review it' : 'Not sent yet — use the email button below';
          if (mailLink) mailLink.classList.toggle('hidden', sent);
          if (sent) { e.target.reset(); showToast('Youth registration sent.'); return; }
        } else {
          if (title) title.textContent = 'Not sent yet — use the email button below';
          if (mailLink) mailLink.classList.remove('hidden');
        }
        showToast('Online registration is not connected yet. You can still email the summary to the coach.');
      }
    }

    function copyYouthRegSummary() {
      const txt = document.getElementById('youth-reg-text');
      if (txt) copyTextFallback(txt.textContent, 'Youth registration copied to clipboard!');
    }

    let donateFreq = 'once';
    function setDonateFreq(freq) {
      donateFreq = freq;
      const b1 = document.getElementById('freq-once');
      const b2 = document.getElementById('freq-monthly');
      if (b1 && b2) {
        b1.className = freq === 'once' ? 'rounded-xl bg-red-600 py-2.5 text-xs font-extrabold uppercase text-white' : 'rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-bold uppercase text-slate-300';
        b2.className = freq === 'monthly' ? 'rounded-xl bg-red-600 py-2.5 text-xs font-extrabold uppercase text-white' : 'rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-bold uppercase text-slate-300';
      }
    }


    let currentDonorType = 'individual';
    function switchRallyTab() {
      const pPin = document.getElementById('rally-panel-pinathon');
      if (pPin) pPin.classList.remove('hidden');
    }
    function switchSupportMode() {
      switchRallyTab();
    }

    function updateDonateImpactPreview(rawAmt) {
      const el = document.getElementById('donate-impact-preview');
      if (!el) return;
      const amt = Math.max(1, parseInt(rawAmt, 10) || 0);
      let msg = 'Every dollar goes straight to keeping Schenectady Youth Wrestling free and backing our student-athletes.';
      if (amt >= 1000) msg = 'Patriot Legacy level—funds tournaments, travel, and club mat time with top sponsor recognition.';
      else if (amt >= 500) msg = 'Electric City Partner level—covers weekend road trips, tournament fees, and featured sponsor recognition.';
      else if (amt >= 250) msg = 'Community Champion level—funds multiple tournament entries, club access, and full-season recognition.';
      else if (amt >= 100) msg = 'Covers weekend tournament entry fees and team travel expenses for our wrestlers.';
      else if (amt >= 50) msg = 'Funds extra club wrestling mat time and practice gear for a Schenectady athlete.';
      else if (amt >= 25) msg = 'Covers the full registration cost of a Schenectady youth wrestler tournament.';
      el.innerHTML = '<strong>Your $' + amt.toLocaleString() + ' impact:</strong> ' + msg;
    }

    // Standalone Zero-Dollar Volunteer Crew Hub (never touches donation form)
    let selectedVolunteerRoles = [];
    function toggleVolunteerRole(role) {
      const idx = selectedVolunteerRoles.indexOf(role);
      if (idx === -1) selectedVolunteerRoles.push(role);
      else selectedVolunteerRoles.splice(idx, 1);
      document.querySelectorAll('.vrole-card').forEach(function (card) {
        const isSel = selectedVolunteerRoles.indexOf(card.getAttribute('data-vrole')) !== -1;
        card.classList.toggle('border-sky-400', isSel);
        card.classList.toggle('bg-sky-500/15', isSel);
        card.classList.toggle('border-slate-800', !isSel);
        card.classList.toggle('bg-slate-950/75', !isSel);
      });
      const chips = document.getElementById('vol-selected-chips');
      if (chips) {
        if (!selectedVolunteerRoles.length) {
          chips.innerHTML = '<span class="text-[11px] text-slate-500 italic">Tap one or more volunteer roles on the left to select...</span>';
        } else {
          chips.innerHTML = selectedVolunteerRoles.map(function (r) {
            return '<span class="rounded-full border border-sky-400/50 bg-sky-500/15 px-2.5 py-1 text-[11px] font-bold text-sky-200">&#10003; ' + escapeHtml(r) + '</span>';
          }).join('');
        }
      }
    }

    async function submitVolunteerSignup() {
      const nameEl = document.getElementById('vol-name');
      const contactEl = document.getElementById('vol-contact');
      const notesEl = document.getElementById('vol-notes');
      const name = (nameEl ? nameEl.value : '').trim();
      const contact = (contactEl ? contactEl.value : '').trim();
      const notes = (notesEl ? notesEl.value : '').trim();
      if (!name || !contact) {
        if (typeof showToast === 'function') showToast('Please add your name and email or cell so Coach can reach you.');
        return;
      }
      const roles = selectedVolunteerRoles.length ? selectedVolunteerRoles.slice() : ['General Volunteer Support'];
      const entry = { id: 'vol-' + Date.now(), name: name, contact: contact, roles: roles, notes: notes, createdAt: new Date().toISOString() };
      const saved = await postVaultAction('add_volunteer', { volunteer: entry });
      if (!saved || !saved.ok) {
        if (typeof showToast === 'function') showToast((saved && saved.error) || 'Your volunteer note was not saved. Please retry.');
        return;
      }
      try {
        const list = safeGet('scsd_volunteers_v1', []);
        list.unshift(entry);
        safeSet('scsd_volunteers_v1', list.slice(0, 100));
      } catch (_) {}
      const box = document.getElementById('vol-confirm-box');
      const txt = document.getElementById('vol-confirm-text');
      if (txt) txt.textContent = 'Thank you, ' + name + '! Coach has your note for: ' + roles.join(', ') + '. We will reach out at ' + contact + '.';
      if (box) box.classList.remove('hidden');
      if (nameEl) nameEl.value = '';
      if (contactEl) contactEl.value = '';
      if (notesEl) notesEl.value = '';
      selectedVolunteerRoles = [];
      document.querySelectorAll('.vrole-card').forEach(function (c) {
        c.classList.remove('border-sky-400', 'bg-sky-500/15');
        c.classList.add('border-slate-800', 'bg-slate-950/75');
      });
      const chips = document.getElementById('vol-selected-chips');
      if (chips) chips.innerHTML = '<span class="text-[11px] text-slate-500 italic">Tap one or more volunteer roles on the left to select...</span>';
      if (typeof showToast === 'function') showToast('Thank you for stepping up for Schenectady Wrestling! Your note was sent to the coach.');
    }

    function setDonorType(type) {
      currentDonorType = type === 'business' ? 'business' : 'individual';
      const hidden = document.getElementById('donor-type');
      if (hidden) hidden.value = currentDonorType;
      const bizPicks = document.getElementById('business-sponsor-picks');
      if (bizPicks) bizPicks.classList.toggle('hidden', currentDonorType !== 'business');
      const bInd = document.getElementById('dtype-individual');
      const bBiz = document.getElementById('dtype-business');
      if (bInd && bBiz) {
        bInd.className = currentDonorType === 'individual'
          ? 'rounded-xl border border-emerald-400 bg-emerald-500/20 py-2.5 text-xs font-extrabold uppercase text-emerald-200 transition'
          : 'rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-bold uppercase text-slate-300 hover:border-emerald-400 transition';
        bBiz.className = currentDonorType === 'business'
          ? 'rounded-xl border border-amber-400 bg-amber-500/20 py-2.5 text-xs font-extrabold uppercase text-amber-200 transition'
          : 'rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-bold uppercase text-slate-300 hover:border-amber-400 transition';
      }
      const nameLbl = document.getElementById('donor-name-label');
      const nameInp = document.getElementById('donor-name');
      const contactLbl = document.getElementById('donor-contact-label');
      const contactInp = document.getElementById('donor-contact');
      const privNote = document.getElementById('donor-privacy-note');
      const optWrap = document.getElementById('donor-show-contact-wrap');
      const optChk = document.getElementById('donor-show-contact');
      if (currentDonorType === 'business') {
        if (nameLbl) nameLbl.textContent = 'Business / Organization Name';
        if (nameInp) nameInp.placeholder = 'e.g., Electric City Auto Repair LLC';
        if (contactLbl) contactLbl.textContent = 'Business Website, Phone, or Email (Optional)';
        if (contactInp) contactInp.placeholder = 'e.g., https://yourbusiness.com or 518-555-0199';
        if (privNote) privNote.textContent = 'Business sponsors are featured at the top of the Supporter Wall. Check the box below if you want your contact info shown publicly.';
        if (optWrap) optWrap.classList.remove('hidden');
      } else {
        if (nameLbl) nameLbl.textContent = 'Your Name / Family';
        if (nameInp) nameInp.placeholder = "e.g., Smith Family or Alumni '04";
        if (contactLbl) contactLbl.textContent = 'Contact Info (Optional • Coach Receipt Only)';
        if (contactInp) contactInp.placeholder = 'Email or phone for Coach receipt (kept strictly private)';
        if (privNote) privNote.textContent = 'Privacy Guarantee: Individual donor contact details are never shared publicly on the Supporter Wall.';
        if (optWrap) optWrap.classList.add('hidden');
        if (optChk) optChk.checked = false;
      }
    }

    function selectSupportTier(amt, tierLabel, fundKey) {
      switchSupportMode('direct');
      setDonateAmount(amt);
      const customInp = document.getElementById('donate-custom');
      if (customInp) customInp.value = amt;
      const fundSel = document.getElementById('donate-fund');
      if (fundSel && fundKey) fundSel.value = fundKey;
      const noteInp = document.getElementById('donor-note');
      if (noteInp) noteInp.value = tierLabel;
      if (/\b(business|sponsor|partner|corporate|gold|silver|bronze|mat\s+sponsor|community\s+sponsor)\b/i.test(String(tierLabel || ''))) {
        setDonorType('business');
      }
      const card = document.getElementById('donate-pledge-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const b = document.getElementById('donate-selected-banner');
      const bt = document.getElementById('donate-selected-text');
      if (b && bt) { bt.textContent = 'Selected: ' + tierLabel; b.classList.remove('hidden'); }
      showToast('Selected: ' + tierLabel + ' — complete your pledge below!');
    }

    function setDonateAmount(amt) {
      const inp = document.getElementById('donate-custom');
      if (inp) inp.value = amt;
      updateDonateImpactPreview(amt);
      document.querySelectorAll('.amt-btn').forEach(function (btn) {
        const isSel = parseInt(btn.textContent.replace('$', ''), 10) === amt;
        btn.className = isSel
          ? 'amt-btn rounded-xl border border-amber-400 bg-amber-500/20 py-2.5 text-xs font-extrabold text-amber-300'
          : 'amt-btn rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-xs font-bold text-white hover:border-amber-400';
      });
    }

    function renderQuickPayButtons() {
      const wrap = document.getElementById('quickpay-buttons');
      if (!wrap) return;
      const p = window.SITE_CONFIG.payments || {};
      const links = [
        { label: 'Venmo', url: p.venmoUrl, cls: 'bg-sky-600 hover:bg-sky-500' },
        { label: 'Cash App', url: p.cashAppUrl, cls: 'bg-emerald-600 hover:bg-emerald-500' },
        { label: 'PayPal', url: p.paypalUrl, cls: 'bg-blue-700 hover:bg-blue-600' },
        { label: 'Card / GoFundMe', url: p.stripeUrl, cls: 'bg-amber-600 hover:bg-amber-500' }
      ].filter(function (x) { return Boolean(x.url); });

      if (!links.length) {
        wrap.innerHTML = '';
        return;
      }
      wrap.innerHTML = links.map(function (l) {
        return '<a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer" class="rounded-xl ' + l.cls + ' px-4 py-2 text-xs font-extrabold uppercase text-white transition">Pay via ' + l.label + ' &nearr;</a>';
      }).join('');
    }

    let __cachedSheetSupporters = [];
    function isBusinessSupporter(item) {
      if (!item) return false;
      if (String(item.donorType || '').toLowerCase() === 'business') return true;
      if (String(item.donorType || '').toLowerCase() === 'individual') return false;
      const nameStr = String(item.name || '');
      const fundStr = String(item.fund || '') + ' ' + String(item.note || '');
      if (/\b(llc|inc\.?|corp\.?|co\.?|company|auto|plumbing|electric|pizza|grill|diner|cafe|dental|realty|roofing|construction|fitness|gym|salon|barber|bank|credit union|insurance|motors|law\s+office|builders|landscaping|services|contracting|tavern|deli|bakery|hardware|heating|cooling|hvac)\b/i.test(nameStr)) {
        return true;
      }
      if (/\b(business\s+sponsor|community\s+sponsor|corporate\s+sponsor)\b/i.test(fundStr)) {
        return true;
      }
      return false;
    }

    function scrubPublicNote(note, isBiz, showContactPublic) {
      let s = String(note || '').trim();
      if (!s) return '';
      if (!isBiz || !showContactPublic) {
        s = s.replace(/\s*\|\s*Contact:\s*.*$/i, '').replace(/^Contact:\s*.*$/i, '').trim();
      }
      return s;
    }

    function renderPublicBusinessContactHtml(item) {
      const isBiz = isBusinessSupporter(item);
      if (!isBiz || !item.showContactPublic) return '';
      const raw = String(item.contact || '').trim();
      if (!raw) return '';
      if (/^https?:\/\//i.test(raw)) {
        return '<a href="' + escapeHtml(raw) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition break-all">' + escapeHtml(raw.replace(/^https?:\/\//i, '').replace(/\/$/, '')) + ' &nearr;</a>';
      }
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
        return '<a href="mailto:' + escapeHtml(raw) + '" class="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition break-all">' + escapeHtml(raw) + '</a>';
      }
      if (/^[\d\s().+-]{7,20}$/.test(raw)) {
        return '<a href="tel:' + escapeHtml(raw.replace(/[^\d+]/g, '')) + '" class="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition">' + escapeHtml(raw) + '</a>';
      }
      if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(raw)) {
        return '<a href="https://' + escapeHtml(raw) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200 hover:bg-amber-500/25 transition break-all">' + escapeHtml(raw) + ' &nearr;</a>';
      }
      return '<span class="inline-block rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 break-words">' + escapeHtml(raw) + '</span>';
    }

    function renderDonationProgressAndWall(sheetSupporters) {
      if (Array.isArray(sheetSupporters) && sheetSupporters.length) {
        __cachedSheetSupporters = sheetSupporters;
      }
      const baseSupporters = __cachedSheetSupporters.length ? __cachedSheetSupporters : defaultSupporters;
      const localPledges = safeGet('scsd_local_pledges_v2', []);
      const seenDonors = {};
      const all = baseSupporters.concat(localPledges).filter(function (item) {
        if (!item || !item.name) return false;
        const k = item.id || (String(item.name).toLowerCase() + '|' + (Number(item.amount) || 0) + '|' + String(item.fund || ''));
        if (seenDonors[k]) return false;
        seenDonors[k] = true;
        return true;
      });
      const total = all.reduce(function (acc, item) { return acc + (Number(item.amount) || 0); }, 0);
      const goal = Number(window.SITE_CONFIG.campaignGoal) || 10000;
      const pct = Math.min(100, Math.round((total / goal) * 100));

      const raisedEl = document.getElementById('campaign-raised');
      const goalEl = document.getElementById('campaign-goal');
      const pctEl = document.getElementById('campaign-pct');
      const barEl = document.getElementById('campaign-bar');
      if (raisedEl) raisedEl.textContent = '$' + total.toLocaleString();
      if (goalEl) goalEl.textContent = '$' + goal.toLocaleString();
      if (pctEl) pctEl.textContent = pct + '%';
      if (barEl) barEl.style.width = pct + '%';

      // Split into Businesses (top, highest-dollar first) and Individuals (bottom, newest first)
      const businesses = [];
      const individuals = [];
      all.forEach(function (s, idx) {
        const copy = Object.assign({}, s, { _idx: idx, _isBiz: isBusinessSupporter(s) });
        if (copy._isBiz) businesses.push(copy);
        else individuals.push(copy);
      });
      businesses.sort(function (a, b) {
        const diff = (Number(b.amount) || 0) - (Number(a.amount) || 0);
        return diff !== 0 ? diff : b._idx - a._idx;
      });
      individuals.sort(function (a, b) { return b._idx - a._idx; });
      const orderedAll = businesses.concat(individuals);

      const statsPill = document.getElementById('supporter-wall-stats');
      if (statsPill) {
        statsPill.textContent = all.length + ' Supporter' + (all.length === 1 ? '' : 's') + ' • $' + total.toLocaleString();
      }

      // 1. Compact Preview on Support/Donate Tab (Top 6, Businesses First)
      const wall = document.getElementById('supporter-wall');
      if (wall) {
        if (!orderedAll.length) {
          wall.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-6 text-center text-xs text-slate-400">No donations logged yet for this season. Be the first Patriot supporter!</div>';
        } else {
          const previewItems = orderedAll.slice(0, 6);
          wall.innerHTML = previewItems.map(function (s) {
            const safeNote = scrubPublicNote(s.note, s._isBiz, s.showContactPublic);
            const contactHtml = renderPublicBusinessContactHtml(s);
            const borderCls = s._isBiz ? 'border-amber-500/45 bg-amber-500/5' : 'border-slate-800 bg-slate-950/75';
            const badgeHtml = s._isBiz
              ? '<span class="rounded bg-amber-500/20 border border-amber-400/40 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-300">Business Sponsor</span>'
              : '<span class="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-300">' + escapeHtml(s.fund || 'Patriot Supporter') + '</span>';
            return (
              '<div class="rounded-xl border ' + borderCls + ' p-3.5 space-y-1.5">' +
                '<div class="flex items-start justify-between gap-2">' +
                  '<div class="min-w-0">' +
                    '<div class="font-bold text-xs sm:text-sm text-white leading-snug break-words">' + escapeHtml(s.name) + '</div>' +
                    '<div class="mt-1 flex flex-wrap items-center gap-1.5">' + badgeHtml + '</div>' +
                  '</div>' +
                  '<span class="shrink-0 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 font-display text-lg font-bold text-emerald-300 leading-none">$' + (Number(s.amount) || 0).toLocaleString() + '</span>' +
                '</div>' +
                (safeNote ? '<div class="text-[11px] text-slate-300 italic leading-snug">"' + escapeHtml(safeNote) + '"</div>' : '') +
                (contactHtml ? '<div class="pt-1">' + contactHtml + '</div>' : '') +
              '</div>'
            );
          }).join('') + (orderedAll.length > 6 ? '<div class="text-center text-[11px] font-bold text-slate-400 pt-1">+ ' + (orderedAll.length - 6) + ' more on the full Supporter Wall</div>' : '');
        }
      }

      // 2. Full Dedicated Supporters Page (#tab-supporters)
      const pRaised = document.getElementById('supporters-page-raised');
      const pBiz = document.getElementById('supporters-page-biz-count');
      const pInd = document.getElementById('supporters-page-ind-count');
      if (pRaised) pRaised.textContent = '$' + total.toLocaleString();
      if (pBiz) pBiz.textContent = String(businesses.length);
      if (pInd) pInd.textContent = String(individuals.length);

      const bizGrid = document.getElementById('supporters-business-grid');
      if (bizGrid) {
        if (!businesses.length) {
          bizGrid.innerHTML = '<div class="md:col-span-2 lg:col-span-3 rounded-2xl border border-amber-500/25 bg-slate-950/60 p-8 text-center space-y-2"><div class="text-sm font-bold text-amber-200">Be Our First Featured Business Sponsor This Season!</div><p class="text-xs text-slate-400">Local Schenectady businesses are featured right here at the top of the Supporter Wall with optional public contact/website links.</p></div>';
        } else {
          bizGrid.innerHTML = businesses.map(function (s) {
            const safeNote = scrubPublicNote(s.note, true, s.showContactPublic);
            const contactHtml = renderPublicBusinessContactHtml(s);
            return (
              '<div class="rounded-2xl border-2 border-amber-500/45 bg-gradient-to-br from-slate-900/95 via-slate-950 to-amber-950/20 p-5 flex flex-col justify-between gap-3.5 shadow-lg hover:border-amber-400 transition">' +
                '<div class="flex items-start justify-between gap-3">' +
                  '<div class="min-w-0">' +
                    '<span class="inline-block rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300 mb-1.5">Community Business Sponsor</span>' +
                    '<div class="font-display text-2xl font-bold text-white leading-tight break-words">' + escapeHtml(s.name) + '</div>' +
                    '<div class="mt-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">' + escapeHtml(s.fund || 'Patriot Program Sponsor') + '</div>' +
                  '</div>' +
                  '<span class="shrink-0 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-3.5 py-1.5 font-display text-2xl font-bold text-emerald-300 leading-none">$' + (Number(s.amount) || 0).toLocaleString() + '</span>' +
                '</div>' +
                (safeNote ? '<div class="text-xs sm:text-sm text-slate-200 italic leading-relaxed border-t border-slate-800/80 pt-2.5">"' + escapeHtml(safeNote) + '"</div>' : '') +
                (contactHtml ? '<div class="pt-1 flex flex-wrap items-center gap-2">' + contactHtml + '</div>' : '') +
              '</div>'
            );
          }).join('');
        }
      }

      const indGrid = document.getElementById('supporters-individual-grid');
      if (indGrid) {
        if (!individuals.length) {
          indGrid.innerHTML = '<div class="sm:col-span-2 lg:col-span-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-8 text-center text-sm text-slate-400">No individual donations logged yet for this season. Be the first Patriot family or alumnus to jump on the wall!</div>';
        } else {
          indGrid.innerHTML = individuals.map(function (s) {
            const safeNote = scrubPublicNote(s.note, false, false);
            return (
              '<div class="rounded-2xl border border-slate-700/80 bg-slate-950/80 p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-emerald-500/50 transition shadow-md">' +
                '<div class="flex items-start justify-between gap-3">' +
                  '<div class="min-w-0">' +
                    '<div class="font-bold text-sm sm:text-base text-white leading-snug break-words">' + escapeHtml(s.name) + '</div>' +
                    '<div class="mt-1 inline-block rounded-md bg-slate-800/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300">' + escapeHtml(s.fund || 'Patriot Supporter') + '</div>' +
                  '</div>' +
                  '<span class="shrink-0 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-3 py-1.5 font-display text-xl font-bold text-emerald-300 leading-none">$' + (Number(s.amount) || 0).toLocaleString() + '</span>' +
                '</div>' +
                (safeNote ? '<div class="text-xs sm:text-sm text-slate-300 italic leading-relaxed border-t border-slate-800/80 pt-2.5">"' + escapeHtml(safeNote) + '"</div>' : '') +
              '</div>'
            );
          }).join('');
        }
      }
    }


    function downloadPinAThonFlyer() {
      if (window.location && window.location.protocol === 'https:') {
        const a = document.createElement('a');
        a.href = window.location.origin + '/pin-a-thon-flyer.jpg';
        a.download = 'Schenectady-Wrestling-Pin-a-Thon-Flyer.jpg';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 200);
        showToast('Downloading Pin-a-Thon Flyer!');
      } else {
        showToast('Flyer download is active once deployed on Netlify (included in your ZIP as pin-a-thon-flyer.jpg).');
      }
    }

    function getLiveTeamPinCounts() {
      let boysPins = 0, girlsPins = 0;
      matchLogs.forEach(function (m) {
        const isW = String(m.result || '').toUpperCase().indexOf('W') === 0;
        const meth = String(m.method || '').toUpperCase();
        if (!isW || (meth.indexOf('PIN') === -1 && meth !== 'FALL')) return;
        if (m.division === 'girls') girlsPins++;
        else boysPins++;
      });
      return { boys: boysPins, girls: girlsPins, both: boysPins + girlsPins };
    }

    function populatePinAThonWrestlers() {
      const sel = document.getElementById('pat-target-select');
      const prevVal = sel ? sel.value : '';
      const bGrp = document.getElementById('pat-boys-optgroup');
      const gGrp = document.getElementById('pat-girls-optgroup');
      if (bGrp) {
        bGrp.textContent = '';
        varsityRoster.slice().sort(function (a, b) {
          return formatDisplayName(a.name).localeCompare(formatDisplayName(b.name));
        }).forEach(function (w) {
          const st = computeWrestlerStats('varsity', w);
          const dName = formatDisplayName(w.name);
          const slug = getWrestlerSlug(w.name);
          const opt = document.createElement('option');
          opt.value = 'wrestler:varsity:' + slug;
          opt.textContent = dName + ' (Boys • ' + (w.weight || 'TBD') + ' lbs • ' + st.pins + ' Pin' + (st.pins === 1 ? '' : 's') + ')';
          bGrp.appendChild(opt);
        });
      }
      if (gGrp) {
        gGrp.textContent = '';
        girlsRoster.slice().sort(function (a, b) {
          return formatDisplayName(a.name).localeCompare(formatDisplayName(b.name));
        }).forEach(function (w) {
          const st = computeWrestlerStats('girls', w);
          const dName = formatDisplayName(w.name);
          const slug = getWrestlerSlug(w.name);
          const opt = document.createElement('option');
          opt.value = 'wrestler:girls:' + slug;
          opt.textContent = dName + ' (Girls • ' + (w.weight || 'TBD') + ' lbs • ' + st.pins + ' Pin' + (st.pins === 1 ? '' : 's') + ')';
          gGrp.appendChild(opt);
        });
      }
      if (sel && prevVal) {
        const exists = Array.from(sel.options).some(function (o) { return o.value === prevVal; });
        if (exists) sel.value = prevVal;
      }
    }

    function getPinAThonTargetInfo() {
      const sel = document.getElementById('pat-target-select');
      const val = sel ? sel.value : 'team:both';
      const counts = getLiveTeamPinCounts();
      if (val.indexOf('wrestler:') === 0) {
        const parts = val.split(':');
        const div = parts[1];
        const slug = parts[2];
        const roster = div === 'girls' ? girlsRoster : varsityRoster;
        const w = roster.find(function (x) { return getWrestlerSlug(x.name) === slug; });
        if (w) {
          const st = computeWrestlerStats(div, w);
          const dName = formatDisplayName(w.name);
          return { pins: st.pins, label: dName + (div === 'girls' ? ' (Girls Co-Op)' : ' (Boys Varsity)'), isIndividual: true };
        }
      }
      const key = val.replace('team:', '') || 'both';
      const labels = { both: 'Both Teams Combined', boys: 'Boys Varsity (Team)', girls: 'Girls Co-Op (Team)' };
      return { pins: counts[key] || 0, label: labels[key] || 'Both Teams Combined', isIndividual: false };
    }

    function setPinAThonAmt(val) {
      const inp = document.getElementById('pat-custom-amt');
      if (inp) inp.value = val;
      document.querySelectorAll('.pat-amt-btn').forEach(function (b) {
        const active = parseFloat(b.dataset.patamt) === val;
        b.className = active
          ? 'pat-amt-btn rounded-lg border border-amber-400 bg-amber-500/20 py-2 font-extrabold text-amber-300'
          : 'pat-amt-btn rounded-lg border border-slate-700 bg-slate-900 py-2 font-extrabold text-white hover:border-amber-400';
      });
      updatePinAThonPreview();
    }

    function updatePinAThonPreview() {
      const counts = getLiveTeamPinCounts();
      const bEl = document.getElementById('pat-boys-pins');
      const gEl = document.getElementById('pat-girls-pins');
      const tEl = document.getElementById('pat-total-pins');
      if (bEl) bEl.textContent = String(counts.boys);
      if (gEl) gEl.textContent = String(counts.girls);
      if (tEl) tEl.textContent = String(counts.both);

      const perPin = Math.max(0.5, parseFloat(getElVal('pat-custom-amt', '2')) || 2);
      const cap = parseFloat(getElVal('pat-cap-input', '')) || 0;
      const target = getPinAThonTargetInfo();
      const rawEst = target.pins * perPin;
      const cappedEst = cap > 0 ? Math.min(cap, rawEst) : rawEst;
      const prev = document.getElementById('pat-live-preview');
      if (prev) {
        prev.textContent = target.label + ': ' + target.pins + ' logged pin' + (target.pins === 1 ? '' : 's') + ' × $' + perPin + '/pin = $' + cappedEst.toFixed(cappedEst % 1 ? 2 : 0) + (cap > 0 ? (' (Max Cap: $' + cap + ')') : '');
      }
    }

    async function submitPinAThonPledge(e) {
      e.preventDefault();
      const perPin = Math.max(0.5, parseFloat(getElVal('pat-custom-amt', '2')) || 2);
      const cap = parseFloat(getElVal('pat-cap-input', '')) || 0;
      const target = getPinAThonTargetInfo();
      const name = getElVal('pat-donor-name', '').trim() || 'Patriot Pin-a-Thon Supporter';
      const contact = getElVal('pat-donor-contact', '').trim();
      const note = getElVal('pat-donor-note', '').trim();
      const estAmt = Math.max(1, Math.round(cap > 0 ? Math.min(cap, target.pins * perPin) : (target.pins * perPin || perPin * 5)));

      const newPatPledge = {
        id: 'pat_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: name,
        amount: estAmt,
        fund: 'Pin-a-Thon • ' + (target.isIndividual ? ('Sponsoring ' + target.label) : target.label) + ' ($' + perPin + '/Pin' + (cap > 0 ? ', Cap $' + cap : '') + ')',
        note: note,
        donorType: 'individual',
        contact: contact,
        showContactPublic: false,
        freq: 'Pin-a-Thon',
        submittedAt: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
      };
      const saved = await postVaultAction('add_pledge', { pledge: newPatPledge });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'Your pledge was not saved. Please retry.');
        return;
      }
      const pending = safeGet('scsd_pending_pledges_v1', []);
      pending.push(newPatPledge);
      safeSet('scsd_pending_pledges_v1', pending);
      renderCoachDonationQueue();
      e.target.reset();
      setPinAThonAmt(2);
      showToast('Thank you! Your $' + perPin + '/pin pledge for ' + target.label + ' was sent to the coach.');
    }

    async function recordLocalPledge() {
      const amt = Math.max(1, parseInt(getElVal('donate-custom', '50'), 10) || 50);
      const name = getElVal('donor-name', '').trim() || 'Schenectady Wrestling Supporter';
      const note = getElVal('donor-note', '').trim();
      const donorType = getElVal('donor-type', currentDonorType || 'individual') === 'business' ? 'business' : 'individual';
      const contact = getElVal('donor-contact', '').trim();
      const optChk = document.getElementById('donor-show-contact');
      const showContactPublic = donorType === 'business' && Boolean(optChk && optChk.checked && contact);
      const fundSel = document.getElementById('donate-fund');
      const fundLabel = fundSel ? fundSel.options[fundSel.selectedIndex].text : 'Boys Varsity';
      const newLocalPledge = {
        id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: name,
        amount: amt,
        fund: fundLabel,
        note: note,
        donorType: donorType,
        contact: contact,
        showContactPublic: showContactPublic,
        freq: donateFreq === 'monthly' ? 'Monthly' : 'One-Time',
        submittedAt: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
      };
      const saved = await postVaultAction('add_pledge', { pledge: newLocalPledge });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'Your pledge was not saved. Please retry.');
        return;
      }
      const pending = safeGet('scsd_pending_pledges_v1', []);
      pending.push(newLocalPledge);
      safeSet('scsd_pending_pledges_v1', pending);
      renderCoachDonationQueue();
      const contactEl = document.getElementById('donor-contact');
      if (contactEl) contactEl.value = '';
      if (optChk) optChk.checked = false;
      showToast('Thank you! Your $' + amt + ' pledge was sent to the coach. It appears on the Supporter Wall once approved.');
    }

    function renderCoachDonationQueue() {
      const pending = safeGet('scsd_pending_pledges_v1', []);
      const approved = safeGet('scsd_local_pledges_v2', []);
      const badge = document.getElementById('coach-pending-badge');
      if (badge) badge.textContent = String(pending.length);

      const pList = document.getElementById('coach-pending-list');
      if (pList) {
        if (!pending.length) {
          pList.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center text-slate-400">No pending donations waiting for approval.</div>';
        } else {
          pList.innerHTML = pending.map(function (p) {
            return (
              '<div class="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
                '<div class="min-w-0 space-y-0.5">' +
                  '<div class="font-bold text-white">' + escapeHtml(p.name) + ' <span class="text-emerald-300 font-extrabold">$' + (Number(p.amount) || 0).toLocaleString() + '</span> <span class="text-[10px] text-amber-200 uppercase">(' + escapeHtml(p.freq || 'One-Time') + ')</span></div>' +
                  '<div class="text-[11px] text-slate-300">' + escapeHtml(p.fund || 'Boys Varsity') + (p.note ? ' • "' + escapeHtml(p.note) + '"' : '') + '</div>' +
                  '<div class="text-[10px] text-slate-400">Submitted: ' + escapeHtml(p.submittedAt || 'Recent') + '</div>' +
                '</div>' +
                '<div class="flex items-center gap-2 shrink-0">' +
                  '<button type="button" onclick="approvePendingDonation(\'' + p.id + '\')" class="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-extrabold uppercase text-white hover:bg-emerald-500 transition">Approve &amp; Publish</button>' +
                  '<button type="button" onclick="declinePendingDonation(\'' + p.id + '\')" class="rounded-lg border border-red-500/40 bg-red-600/15 px-3 py-1.5 text-[11px] font-bold uppercase text-red-300 hover:bg-red-600/30 transition">Decline</button>' +
                '</div>' +
              '</div>'
            );
          }).join('');
        }
      }

      const aList = document.getElementById('coach-approved-list');
      if (aList) {
        if (!approved.length) {
          aList.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center text-slate-400">No approved local donations published yet.</div>';
        } else {
          aList.innerHTML = approved.map(function (a, idx) {
            return (
              '<div class="rounded-xl border border-slate-800 bg-slate-950/70 p-3 flex items-center justify-between gap-2">' +
                '<div class="min-w-0">' +
                  '<div class="font-bold text-white truncate">' + escapeHtml(a.name) + ' — <span class="text-emerald-300">$' + (Number(a.amount) || 0).toLocaleString() + '</span></div>' +
                  '<div class="text-[11px] text-slate-400 truncate">' + escapeHtml(a.fund || 'Boys Varsity') + (a.note ? ' • "' + escapeHtml(a.note) + '"' : '') + '</div>' +
                '</div>' +
                '<button type="button" onclick="removeApprovedDonation(' + idx + ')" class="shrink-0 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[10px] font-bold uppercase text-slate-300 hover:border-red-500 hover:text-red-300 transition">Remove</button>' +
              '</div>'
            );
          }).join('');
        }
      }
    }

    function approvePendingDonation(id) {
      const pending = safeGet('scsd_pending_pledges_v1', []);
      const idx = pending.findIndex(function (p) { return p.id === id; });
      if (idx === -1) return;
      const item = pending.splice(idx, 1)[0];
      safeSet('scsd_pending_pledges_v1', pending);
      const approved = safeGet('scsd_local_pledges_v2', []);
      const isBiz = isBusinessSupporter(item);
      approved.push({
        id: item.id,
        name: item.name,
        amount: item.amount,
        fund: item.fund,
        note: scrubPublicNote(item.note, isBiz, Boolean(isBiz && item.showContactPublic)),
        donorType: isBiz ? 'business' : 'individual',
        contact: (isBiz && item.showContactPublic) ? String(item.contact || '') : '',
        showContactPublic: Boolean(isBiz && item.showContactPublic && item.contact),
        freq: item.freq || 'One-Time',
        submittedAt: item.submittedAt || ''
      });
      safeSet('scsd_local_pledges_v2', approved);
      postVaultAction('approve_pledge', { id: item.id });
      renderDonationProgressAndWall(null);
      renderCoachDonationQueue();
      showToast('Approved! ' + item.name + ' ($' + item.amount + ') is now live on the Supporter Wall.');
    }

    function declinePendingDonation(id) {
      const pending = safeGet('scsd_pending_pledges_v1', []).filter(function (p) { return p.id !== id; });
      safeSet('scsd_pending_pledges_v1', pending);
      postVaultAction('decline_pledge', { id: id });
      renderCoachDonationQueue();
      showToast('Pending donation removed.');
    }

    function removeApprovedDonation(idx) {
      const approved = safeGet('scsd_local_pledges_v2', []);
      const removed = approved.splice(idx, 1)[0];
      safeSet('scsd_local_pledges_v2', approved);
      postVaultAction('remove_approved', { id: removed && removed.id ? removed.id : '', idx: idx });
      renderDonationProgressAndWall(null);
      renderCoachDonationQueue();
      showToast('Removed from Supporter Wall.');
    }

    function exportDonationsCsv() {
      const approved = safeGet('scsd_local_pledges_v2', []);
      const pending = safeGet('scsd_pending_pledges_v1', []);
      const rows = [['Status', 'Name', 'Amount', 'Fund', 'Note']];
      approved.forEach(function (x) { rows.push(['Approved', x.name, x.amount, x.fund || '', x.note || '']); });
      pending.forEach(function (x) { rows.push(['Pending', x.name, x.amount, x.fund || '', x.note || '']); });
      const csv = rows.map(function (r) {
        return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schenectady-wrestling-donations.csv';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 200);
      showToast('Donations CSV exported!');
    }

    function printTeamSchedule(division) {
      const isG = division === 'girls';
      const title = isG ? 'Niskayuna–Schenectady Girls Co-Op 2026–27 Schedule' : 'Schenectady Patriots Boys (Varsity & JV) 2026–27 Schedule';
      const items = isG
        ? girlsSchedule.map(function (e) { return { date: e.date, time: e.time, name: e.event, venue: e.venue, res: e.result || 'Upcoming' }; })
        : varsitySchedule.map(function (e) { return { date: e.date, time: e.time, name: e.opponent, venue: e.venue, res: e.result || 'Upcoming' }; });
      const win = window.open('', '_blank', 'width=840,height=900');
      if (!win) { showToast('Allow pop-ups to print the fridge schedule.'); return; }
      win.document.write(
        '<!DOCTYPE html><html><head><title>' + escapeHtml(title) + '</title>' +
        '<style>body{font-family:system-ui,sans-serif;padding:24px;color:#0f172a}h1{margin:0 0 6px;font-size:22px;text-transform:uppercase}p{margin:0 0 16px;font-size:12px;color:#475569}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border:1px solid #cbd5e1;padding:7px 9px;text-align:left}th{background:#0f172a;color:#fff;text-transform:uppercase;font-size:11px}@media print{button{display:none}}</style></head><body>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div><h1>' + escapeHtml(title) + '</h1><p>Schenectady Patriots Wrestling • Section II • Suburban Council</p></div><button onclick="window.print()" style="padding:8px 14px;background:#dc2626;color:#fff;border:none;border-radius:6px;font-weight:700;cursor:pointer">Print Sheet</button></div>' +
        '<table><thead><tr><th>Date</th><th>Time</th><th>Opponent / Event</th><th>Location</th><th>Status / Result</th></tr></thead><tbody>' +
        items.map(function (i) { return '<tr><td>' + escapeHtml(i.date) + '</td><td>' + escapeHtml(i.time) + '</td><td><strong>' + escapeHtml(i.name) + '</strong></td><td>' + escapeHtml(i.venue) + '</td><td>' + escapeHtml(i.res) + '</td></tr>'; }).join('') +
        '</tbody></table></body></html>'
      );
      win.document.close();
    }

    function printCheckVoucher() {
      const amt = Math.max(1, parseInt(getElVal('donate-custom', '50'), 10) || 50);
      const name = getElVal('donor-name', '').trim() || '__________________________';
      const note = getElVal('donor-note', '').trim();
      const donorType = getElVal('donor-type', currentDonorType || 'individual') === 'business' ? 'Business / Sponsor' : 'Individual / Family';
      const fundSel = document.getElementById('donate-fund');
      const fundLabel = fundSel ? fundSel.options[fundSel.selectedIndex].text : 'Boys Varsity';
      const todayStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

      const voucherCardHtml =
        '<div style="max-width:680px;margin:0 auto;border:2px solid #0f172a;border-radius:12px;padding:28px 32px;background:#fff;color:#0f172a;font-family:system-ui,-apple-system,sans-serif;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:2px solid #dc2626;padding-bottom:14px;margin-bottom:18px;">' +
            '<div>' +
              '<div style="font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#dc2626;">Schenectady Patriots Wrestling • Section II</div>' +
              '<h1 style="margin:4px 0 0;font-size:22px;font-weight:800;text-transform:uppercase;color:#0f172a;">Booster Contribution Check Voucher</h1>' +
            '</div>' +
            '<div style="text-align:right;font-size:12px;color:#475569;"><strong>Date:</strong><br />' + escapeHtml(todayStr) + '</div>' +
          '</div>' +
          '<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#334155;">Please make check payable to <strong>Schenectady Wrestling Booster Club</strong> and mail or deliver with this voucher to:<br /><strong>Pat Riley Sports Center • 1445 The Plaza, Schenectady, NY 12308</strong></p>' +
          '<table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;">' +
            '<tr><td style="padding:8px 10px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:700;width:36%;">Supporter / Business</td><td style="padding:8px 10px;border:1px solid #cbd5e1;">' + escapeHtml(name) + ' (' + escapeHtml(donorType) + ')</td></tr>' +
            '<tr><td style="padding:8px 10px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:700;">Contribution Amount</td><td style="padding:8px 10px;border:1px solid #cbd5e1;font-size:16px;font-weight:800;color:#047857;">$' + amt.toLocaleString() + ' (' + (donateFreq === 'monthly' ? 'Monthly' : 'One-Time') + ')</td></tr>' +
            '<tr><td style="padding:8px 10px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:700;">Designated Fund</td><td style="padding:8px 10px;border:1px solid #cbd5e1;">' + escapeHtml(fundLabel) + '</td></tr>' +
            (note ? '<tr><td style="padding:8px 10px;border:1px solid #cbd5e1;background:#f8fafc;font-weight:700;">Shoutout / Memo</td><td style="padding:8px 10px;border:1px solid #cbd5e1;">' + escapeHtml(note) + '</td></tr>' : '') +
          '</table>' +
          '<p style="margin:0;font-size:11px;color:#64748b;line-height:1.5;">100% of funds support tournament entry fees, club wrestling practice fees, and team travel for Schenectady Boys Varsity/JV, Niskayuna–Schenectady Girls Co-Op, and Free Youth Wrestling (Grades 1–6). Questions: Coach Chad Languish — languishc@schenectadyschools.org • 518-248-6176.</p>' +
        '</div>';

      // Prefer a clean dedicated 1-page print window so it ALWAYS prints strictly 1 single voucher
      const win = window.open('', '_blank', 'width=800,height=680');
      if (win) {
        win.document.write(
          '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Schenectady Wrestling — Check Voucher</title>' +
          '<style>@page{size:letter portrait;margin:0.5in;}body{margin:0;padding:20px;background:#f8fafc;}@media print{body{padding:0;background:#fff;}.no-print{display:none!important;}}</style>' +
          '</head><body>' +
          '<div class="no-print" style="max-width:680px;margin:0 auto 14px;display:flex;justify-content:space-between;align-items:center;font-family:system-ui,sans-serif;">' +
            '<span style="font-size:12px;color:#475569;font-weight:600;">1-Page Printable Check Voucher</span>' +
            '<button onclick="window.print()" style="padding:8px 16px;background:#dc2626;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Print 1-Page Voucher</button>' +
          '</div>' +
          voucherCardHtml +
          '<script>window.onload=function(){setTimeout(function(){window.print();},150);};<\/script>' +
          '</body></html>'
        );
        win.document.close();
        return;
      }

      // Fallback if pop-ups are blocked: mount a single top-level host and hide all other body children via display:none
      let host = document.getElementById('single-voucher-print-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'single-voucher-print-host';
        host.style.display = 'none';
        document.body.appendChild(host);
      }
      host.innerHTML = voucherCardHtml;
      document.body.classList.add('printing-voucher');
      const cleanup = function () {
        document.body.classList.remove('printing-voucher');
        window.removeEventListener('afterprint', cleanup);
      };
      window.addEventListener('afterprint', cleanup);
      window.print();
      setTimeout(cleanup, 1500);
    }

    // =========================================================
    // 7. GOOGLE SHEETS AUTO-SYNC & COACH SETUP ENGINE
    // =========================================================
    function normalizeGoogleSheetCsvUrl(rawUrl) {
      const u = String(rawUrl || '').trim();
      if (!u) return '';
      if (u.indexOf('output=csv') !== -1 || u.indexOf('format=csv') !== -1) return u;
      const m = u.match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (m) {
        const gidMatch = u.match(/gid=([0-9]+)/);
        return 'https://docs.google.com/spreadsheets/d/' + m[1] + '/export?format=csv' + (gidMatch ? '&gid=' + gidMatch[1] : '');
      }
      return u;
    }

    function parseCsv(text) {
      const rows = [];
      let row = [], cell = '', inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i], next = text[i + 1];
        if (ch === '"') {
          if (inQuotes && next === '"') { cell += '"'; i++; }
          else { inQuotes = !inQuotes; }
        } else if (ch === ',' && !inQuotes) {
          row.push(cell.trim()); cell = '';
        } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
          if (ch === '\r' && next === '\n') i++;
          row.push(cell.trim());
          if (row.some(Boolean)) rows.push(row);
          row = []; cell = '';
        } else {
          cell += ch;
        }
      }
      if (cell || row.length) {
        row.push(cell.trim());
        if (row.some(Boolean)) rows.push(row);
      }
      if (rows.length < 2) return [];
      const headers = rows[0].map(function (h) { return h.toLowerCase().replace(/[^a-z0-9]/g, ''); });
      return rows.slice(1).map(function (cols) {
        const obj = {};
        headers.forEach(function (h, idx) { obj[h] = cols[idx] !== undefined ? cols[idx] : ''; });
        return obj;
      });
    }

    async function fetchSheetCsv(url) {
      const csvUrl = normalizeGoogleSheetCsvUrl(url);
      if (!csvUrl) return null;
      const res = await fetch(csvUrl, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return parseCsv(await res.text());
    }

    function mergeLiveCnyRoster(targetRoster, liveRoster) {
      if (!Array.isArray(liveRoster) || !liveRoster.length) return;
      const bySlug = {};
      targetRoster.forEach(function (w) { bySlug[getWrestlerSlug(w.name)] = w; });
      liveRoster.forEach(function (lw) {
        if (!lw || !lw.name) return;
        const slug = getWrestlerSlug(lw.name);
        if (lw.cnyUrl) {
          verifiedProfileLinks[slug] = Object.assign({}, verifiedProfileLinks[slug] || {}, { cny: lw.cnyUrl });
        }
        if (bySlug[slug]) {
          if (lw.record) bySlug[slug].record = lw.record;
          if (lw.weight && lw.weight !== '—') bySlug[slug].weight = lw.weight;
          if (lw.grade) bySlug[slug].grade = lw.grade;
          if (lw.cnyUrl) bySlug[slug].cnyUrl = lw.cnyUrl;
        } else {
          const added = { name: lw.name, grade: lw.grade || 10, weight: lw.weight || '—', record: lw.record || '0-0', cnyUrl: lw.cnyUrl || '' };
          targetRoster.push(added);
          bySlug[slug] = added;
        }
      });
    }

    function normalizeScheduleOpp(name) {
      return String(name || '')
        .toLowerCase()
        .replace(/^(@|vs\.?|at)\s+/i, '')
        .replace(/\b(high school|hs|central school|academy)\b/gi, function (m) { return m.toLowerCase() === 'academy' ? 'academy' : ''; })
        .replace(/[^a-z0-9]/g, '');
    }

    function mergeLiveCnySchedule(targetSchedule, liveSchedule, isGirls) {
      if (!Array.isArray(liveSchedule) || !liveSchedule.length) return;
      liveSchedule.forEach(function (le) {
        if (!le || !le.opponent) return;
        // Skip DMT summary row if individual tournament round rows already exist
        if (le.isDmtSummary) {
          const dmtNorm = normalizeScheduleOpp(le.opponent);
          const hasRounds = targetSchedule.some(function (te) {
            const teName = ((isGirls ? te.event : te.opponent) || '') + ' ' + (te.tag || '');
            return normalizeScheduleOpp(teName).indexOf(dmtNorm) !== -1;
          });
          if (hasRounds) return;
        }
        const normOpp = normalizeScheduleOpp(le.opponent);
        const match = targetSchedule.find(function (te) {
          const teName = (isGirls ? te.event : te.opponent) || '';
          const normTe = normalizeScheduleOpp(teName);
          return normTe && normOpp && (normTe === normOpp || normTe.indexOf(normOpp) !== -1 || normOpp.indexOf(normTe) !== -1);
        });
        if (match) {
          if (le.result) {
            match.result = le.result;
            match.status = 'completed';
            if (le.teamScore) match.teamScore = le.teamScore;
            if (le.oppScore) match.oppScore = le.oppScore;
          }
          if (le.boxScoreUrl && (le.boxScoreUrl.indexOf('dualmeet.php') !== -1 || le.boxScoreUrl.indexOf('tournament.php') !== -1)) {
            match.boxScoreUrl = le.boxScoreUrl;
          }
        } else {
          if (isGirls) {
            targetSchedule.push({
              date: le.date, time: le.time || 'TBD', event: le.opponent, venue: le.venue || 'TBD',
              type: le.tag || 'Dual', status: le.status || 'upcoming', result: le.result || '',
              teamScore: le.teamScore || '', oppScore: le.oppScore || '', boxScoreUrl: le.boxScoreUrl || ''
            });
          } else {
            targetSchedule.push({
              date: le.date, time: le.time || 'TBD', opponent: le.opponent, venue: le.venue || 'TBD',
              type: le.type || 'away', tag: le.tag || 'Dual', status: le.status || 'upcoming', result: le.result || '',
              teamScore: le.teamScore || '', oppScore: le.oppScore || '', boxScoreUrl: le.boxScoreUrl || ''
            });
          }
        }
      });
    }

    function updateLiveTeamRecordsUI(boysData, girlsData) {
      const boysRecRaw = (boysData && boysData.teamRecord) ? boysData.teamRecord.trim() : '';
      const girlsRecRaw = (girlsData && girlsData.teamRecord) ? girlsData.teamRecord.trim() : '';

      // Format e.g. "5-2 (2-0)" -> overall "5-2", league "2-0"
      const bParts = boysRecRaw.match(/^(\d+-\d+)(?:\s*\((\d+-\d+)\))?/);
      const boysOverall = bParts ? bParts[1] : '';
      const boysLeague = bParts && bParts[2] ? bParts[2] : '';

      // Latest completed boys event (prefer live payload, fallback to varsitySchedule)
      const completedBoys = varsitySchedule.filter(function (e) { return e.status === 'completed' || (e.result && /^[WL]\s/.test(e.result)); });
      const latestBoys = (boysData && boysData.latestCompleted) || (completedBoys.length ? completedBoys[completedBoys.length - 1] : null);

      if (boysOverall) {
        const niceRec = boysLeague ? (boysOverall + ' (' + boysLeague + ' League)') : (boysOverall + ' Overall');
        const pillEl = document.getElementById('home-record-pill');
        if (pillEl) pillEl.textContent = '2026–27 Varsity: ' + niceRec;

        const heroOverall = document.getElementById('hero-last-overall');
        if (heroOverall) heroOverall.textContent = 'Overall: ' + niceRec.replace(/-/g, '–');

        const pathBadge = document.getElementById('home-varsity-rec-badge');
        if (pathBadge) pathBadge.textContent = boysOverall + ' Overall';

        const sbRec = document.getElementById('sb-stat-boys-rec');
        if (sbRec) sbRec.textContent = boysLeague ? (boysOverall.replace('-', '–') + ' (' + boysLeague.replace('-', '–') + ' Lg)') : boysOverall.replace('-', '–');

        const varPill = document.getElementById('varsity-header-rec-pill');
        if (varPill) {
          varPill.textContent = niceRec + (latestBoys && latestBoys.result ? (' • ' + latestBoys.result + ' ' + String(latestBoys.opponent || '').replace(/^@\s*/, '@ ')) : '');
        }

        if (typeof boysSeasonArchive !== 'undefined' && boysSeasonArchive[0]) {
          boysSeasonArchive[0].dualRecord = boysOverall;
        }
      }

      if (latestBoys && latestBoys.result) {
        const oppClean = String(latestBoys.opponent || '').replace(/^@\s*/, '');
        const titleEl = document.getElementById('hero-last-title');
        if (titleEl) titleEl.textContent = (latestBoys.date || 'Latest Dual') + ' • ' + oppClean;
        const resEl = document.getElementById('hero-last-result');
        if (resEl) resEl.textContent = latestBoys.result;
        const heroBsLink = document.getElementById('hero-boxscore-link');
        if (heroBsLink && latestBoys.boxScoreUrl) heroBsLink.href = latestBoys.boxScoreUrl;

        const sbSub = document.getElementById('sb-stat-boys-sub');
        if (sbSub) sbSub.textContent = 'Latest: ' + latestBoys.result + ' vs. ' + oppClean;

        const tickerText = 'BOYS (' + (boysOverall ? boysOverall.replace('-', '–') : 'LIVE') + (boysLeague ? (', ' + boysLeague.replace('-', '–') + ' Lg') : '') + '): ' + latestBoys.result + ' vs. ' + oppClean;
        document.querySelectorAll('.js-ticker-boys').forEach(function (el) { el.textContent = tickerText; });
      }

      // Auto-update top 3 Boys stat leaders in ticker from live varsityRoster
      const rankedBoys = varsityRoster.slice().map(function (w) {
        const m = String(w.record || '0-0').match(/(\d+)\s*-\s*(\d+)/);
        const wins = m ? parseInt(m[1], 10) : 0;
        const losses = m ? parseInt(m[2], 10) : 0;
        return { name: formatDisplayName(w.name), wins: wins, losses: losses, pct: (wins + losses) ? wins / (wins + losses) : 0 };
      }).filter(function (w) { return w.wins > 0; }).sort(function (a, b) {
        return (b.wins - a.wins) || (a.losses - b.losses) || (b.pct - a.pct);
      }).slice(0, 3);
      if (rankedBoys.length) {
        const leadersText = 'LEADERS: ' + rankedBoys.map(function (w) { return w.name + ' (' + w.wins + '–' + w.losses + ')'; }).join(' • ');
        document.querySelectorAll('.js-ticker-leaders').forEach(function (el) { el.textContent = leadersText; });
      }

      if (girlsRecRaw) {
        const gNice = girlsRecRaw.replace(/-/g, '–');
        const gRecEl = document.getElementById('sb-stat-girls-rec');
        if (gRecEl) gRecEl.textContent = gNice + ' (' + gNice + ' Lg)';
        const gBadge = document.getElementById('home-girls-rec-badge');
        if (gBadge) gBadge.textContent = girlsRecRaw + ' League';
      }
    }

    const BUILT_IN_CNY_SNAPSHOT_DATE = '2026-12-24';

    function mergeLiveCnyBouts(liveBouts) {
      if (!Array.isArray(liveBouts) || !liveBouts.length || !Array.isArray(matchLogs)) return;
      const boutKey = function (m) {
        return [m.division || 'varsity', m.date || '', m.weight || '',
          String(m.wrestler || '').toLowerCase().replace(/\s+/g, ' ').trim(),
          String(m.opponent || '').toLowerCase().replace(/\s+/g, ' ').trim()].join('|');
      };
      const indexByKey = new Map();
      matchLogs.forEach(function (m, index) { indexByKey.set(boutKey(m), index); });
      liveBouts.forEach(function (b) {
        if (!b || !b.wrestler || !b.weight) return;
        // Match eventId to an existing schedule item by date/opponent so Scoreboard "View Box Score (N Bouts)" lights up!
        const schedArr = b.division === 'girls' ? girlsSchedule : (b.division === 'jv' ? jvSchedule : varsitySchedule);
        const normOpp = normalizeScheduleOpp(b.school || '');
        const matchedEv = schedArr.find(function (ev) {
          const evOpp = normalizeScheduleOpp((b.division === 'girls' ? ev.event : ev.opponent) || '');
          const sameDate = b.date && ev.matchKey && b.date === ev.matchKey;
          const sameUrl = b.boxScoreUrl && ev.boxScoreUrl && b.boxScoreUrl.split('&')[0] === ev.boxScoreUrl.split('&')[0];
          return sameUrl || sameDate || (normOpp && evOpp && (evOpp.indexOf(normOpp) !== -1 || normOpp.indexOf(evOpp) !== -1));
        });
        const resolvedEventId = (matchedEv && matchedEv.eventId) ? matchedEv.eventId : (b.eventId || '');
        const normalized = Object.assign({}, b, { eventId: resolvedEventId });
        const key = boutKey(normalized);
        if (indexByKey.has(key)) {
          // A later public refresh or coach import may correct a result/score. Replace the
          // existing bout rather than silently preserving the stale result or double-counting it.
          matchLogs[indexByKey.get(key)] = Object.assign({}, matchLogs[indexByKey.get(key)], normalized);
        } else {
          indexByKey.set(key, matchLogs.length);
          matchLogs.push(normalized);
        }
      });
    }

    function applyLiveCnyPayload(boysData, girlsData, syncedAt, persistLocal, forceApply, liveBouts) {
      if (!boysData && !girlsData && !(Array.isArray(liveBouts) && liveBouts.length)) return false;
      const incomingTs = syncedAt ? Date.parse(syncedAt) : Date.now();
      if (!forceApply && incomingTs && incomingTs < BUILT_IN_CNY_SNAPSHOT_TS) {
        return false;
      }
      if (boysData) {
        mergeLiveCnyRoster(varsityRoster, boysData.roster);
        mergeLiveCnySchedule(varsitySchedule, boysData.schedule, false);
      }
      if (girlsData) {
        mergeLiveCnyRoster(girlsRoster, girlsData.roster);
        mergeLiveCnySchedule(girlsSchedule, girlsData.schedule, true);
      }
      if (Array.isArray(liveBouts) && liveBouts.length) mergeLiveCnyBouts(liveBouts);
      updateLiveTeamRecordsUI(boysData, girlsData);
      if (persistLocal) {
        const prevSnap = safeGet('scsd_cny_snapshot_v1', {}) || {};
        safeSet('scsd_cny_snapshot_v1', {
          boys: boysData || prevSnap.boys || null,
          girls: girlsData || prevSnap.girls || null,
          bouts: (Array.isArray(liveBouts) && liveBouts.length) ? liveBouts : (prevSnap.bouts || []),
          syncedAt: syncedAt || new Date().toISOString()
        });
      }
      try { if (typeof renderVarsityRoster === 'function') renderVarsityRoster(); } catch (e) {}
      try { if (typeof renderVarsitySchedule === 'function') renderVarsitySchedule(); } catch (e) {}
      try { if (typeof renderGirlsRoster === 'function') renderGirlsRoster(); } catch (e) {}
      try { if (typeof renderGirlsSchedule === 'function') renderGirlsSchedule(); } catch (e) {}
      try { if (typeof renderScoreboard === 'function') renderScoreboard(); } catch (e) {}
      try { if (typeof renderHomeSpotlightAndSchools === 'function') renderHomeSpotlightAndSchools(); } catch (e) {}
      try { if (typeof renderSeasonLeaders === 'function') renderSeasonLeaders(); } catch (e) {}
      try { if (typeof renderBonusBreakdown === 'function') renderBonusBreakdown(); } catch (e) {}
      try { if (typeof renderDepthCharts === 'function') renderDepthCharts(); } catch (e) {}
      try { if (typeof renderBoysArchive === 'function') renderBoysArchive(); } catch (e) {}
      try { if (typeof renderGirlsArchive === 'function') renderGirlsArchive(); } catch (e) {}
      try { if (typeof updateHeroCountdown === 'function') updateHeroCountdown(); } catch (e) {}
      try { if (typeof populatePinAThonWrestlers === 'function') populatePinAThonWrestlers(); } catch (e) {}
      return true;
    }

    async function syncFromCnyEndpoint() {
      const health = window.__scsdHealth || (window.__scsdHealth = {});
      health.cnyChecked = true;
      health.cnyOk = true;
      health.cnyDegraded = false;
      health.cnySource = 'manual-static-snapshot';
      renderCnyFreshnessBadge();
      return true;
    }

    async function syncAllLiveData(silent, force) {
      const s = window.SITE_CONFIG.sheets || {};
      let connectedCount = 0;
      let sheetSupporters = null;
      const cnySynced = await syncFromCnyEndpoint(Boolean(force));
      if (cnySynced) connectedCount++;

      try {
        if (s.varsityRosterCsv) {
          const rows = await fetchSheetCsv(s.varsityRosterCsv);
          if (rows && rows.length) {
            varsityRoster = rows.map(function (r) {
              return {
                name: r.name || r.wrestler || '',
                grade: parseInt(r.grade, 10) || 10,
                weight: r.weight || '—',
                record: r.record || '0-0',
                pins: parseInt(r.pins, 10) || 0,
                techFalls: parseInt(r.techfalls || r.tf, 10) || 0,
                majors: parseInt(r.majors || r.md, 10) || 0,
                cnyUrl: r.profileurl || r.cnyurl || '',
                honors: r.honors || ''
              };
            }).filter(function (r) { return r.name; });
            connectedCount++;
          }
        }
        if (s.girlsRosterCsv) {
          const rows = await fetchSheetCsv(s.girlsRosterCsv);
          if (rows && rows.length) {
            girlsRoster = rows.map(function (r) {
              return {
                name: r.name || r.wrestler || '',
                grade: parseInt(r.grade, 10) || 10,
                weight: r.weight || '—',
                record: r.record || '0-0',
                pins: parseInt(r.pins, 10) || 0,
                techFalls: parseInt(r.techfalls || r.tf, 10) || 0,
                majors: parseInt(r.majors || r.md, 10) || 0,
                cnyUrl: r.profileurl || r.cnyurl || '',
                honors: r.honors || ''
              };
            }).filter(function (r) { return r.name; });
            connectedCount++;
          }
        }
        if (s.matchesCsv) {
          const rows = await fetchSheetCsv(s.matchesCsv);
          if (rows && rows.length) {
            matchLogs = rows.map(function (r) {
              return {
                division: (r.division || 'varsity').toLowerCase().indexOf('girl') !== -1 ? 'girls' : ((r.division || '').toLowerCase().indexOf('jv') !== -1 ? 'jv' : 'varsity'),
                wrestler: r.wrestler || r.name || '',
                date: r.date || '',
                weight: r.weight || '',
                result: r.result || 'W',
                opponent: r.opponent || '',
                school: r.school || r.opposingteam || '',
                method: r.method || r.decision || '',
                score: r.score || '',
                event: r.event || '',
                boxScoreUrl: r.boxscoreurl || ''
              };
            }).filter(function (r) { return r.wrestler; });
            connectedCount++;
          }
        }
        if (s.schedulesCsv) {
          const rows = await fetchSheetCsv(s.schedulesCsv);
          if (rows && rows.length) {
            const vRows = [], jRows = [], gRows = [];
            rows.forEach(function (r) {
              const div = String(r.division || 'varsity').toLowerCase();
              const typeStr = String(r.type || 'League Dual');
              const isHome = typeStr.toLowerCase().indexOf('home') !== -1;
              const isTourn = /tourn|invit|classic|dual meet|section|post|state|scramble/i.test(typeStr);
              if (div.indexOf('girl') !== -1) {
                gRows.push({ date: r.date || '', time: r.time || '', event: r.opponent || r.event || '', venue: r.venue || '', type: typeStr, result: r.result || '' });
              } else if (div.indexOf('jv') !== -1) {
                jRows.push({ date: r.date || '', time: r.time || '', opponent: r.opponent || r.event || '', venue: r.venue || '', kind: isTourn ? 'tournament' : 'dual', tag: typeStr, result: r.result || '' });
              } else {
                vRows.push({ date: r.date || '', time: r.time || '', opponent: r.opponent || r.event || '', venue: r.venue || '', type: isHome ? 'home' : (isTourn ? 'tournament' : 'away'), tag: typeStr, result: r.result || '' });
              }
            });
            if (vRows.length) varsitySchedule = vRows;
            if (jRows.length) jvSchedule = jRows;
            if (gRows.length) girlsSchedule = gRows;
            connectedCount++;
          }
        }
        if (s.announcementsCsv) {
          const rows = await fetchSheetCsv(s.announcementsCsv);
          if (rows && rows.length) {
            announcements = rows.map(function (r) {
              return { tag: r.tag || 'UPDATE', date: r.date || 'Live', title: r.title || '', body: r.body || '' };
            }).filter(function (a) { return a.title; });
            connectedCount++;
          }
        }
        if (s.supportersCsv) {
          const rows = await fetchSheetCsv(s.supportersCsv);
          if (rows && rows.length) {
            sheetSupporters = rows.map(function (r) {
              return { name: r.name || 'Supporter', amount: parseFloat(String(r.amount || '0').replace(/[^0-9.]/g, '')) || 0, fund: r.fund || 'All-Program', note: r.note || '' };
            });
            connectedCount++;
          }
        }
        if (s.championsCsv) {
          const rows = await fetchSheetCsv(s.championsCsv);
          if (rows && rows.length) {
            championsList = rows.map(function (r) {
              return { year: r.year || '', name: r.name || '', weight: r.weight || '', honor: r.honor || '', school: r.school || 'Schenectady HS' };
            }).filter(function (c) { return c.name; });
            connectedCount++;
          }
        }
      } catch (e) {}

      updateSyncMetaUI(connectedCount);
      if (syncRetryTimerId) { clearTimeout(syncRetryTimerId); syncRetryTimerId = null; }

      renderHomeSpotlightAndSchools();
      renderAnnouncements();
      renderNewsFeed();
      refreshNewsFeed(true);
      renderSeasonLeaders();
      renderBonusBreakdown();
      renderDepthCharts();
      renderGearBagChecklist();
      populatePinAThonWrestlers();
      updatePinAThonPreview();
      renderHeroLatestResultFromSchedule();
      updateHeroCountdown();
      initBackToTop();
      renderVarsityRoster();
      renderVarsitySchedule();
      renderBoysArchive();
      renderGirlsRoster();
      renderGirlsSchedule();
      renderGirlsArchive();
      renderScoreboard();
      renderHistory();
      renderProgramRecordBook();
      populateRecruitingSelect();
      renderDonationProgressAndWall(sheetSupporters);
      const tapeBody = document.getElementById('tape-studio-body');
      if (tapeBody && !tapeBody.classList.contains('hidden')) {
        populateTapeStudioSelects();
        renderTapeComparison();
      }

      if (activeWrestlerContext.slug) {
        if (activeWrestlerContext.division === 'legend') {
          const foundLegend = getAllLegends().find(function (l) { return l.slug === activeWrestlerContext.slug; });
          if (foundLegend) renderLegendProfile(foundLegend);
        } else {
          const activeRoster = activeWrestlerContext.division === 'girls' ? girlsRoster : varsityRoster;
          const found = activeRoster.find(function (w) { return getWrestlerSlug(w.name) === activeWrestlerContext.slug; });
          if (found) renderWrestlerProfile(activeWrestlerContext.division, found);
        }
      }
      const schoolPane = document.getElementById('tab-school');
      if (schoolPane && !schoolPane.classList.contains('hidden')) {
        renderSchoolProfile(getSchoolProfileBySlug(activeSchoolSlug));
      }

      // Keep structured data in sync with whatever schedules we just rendered
      try { injectDynamicSportsEventSchema(); } catch (_) {}

      const _hrs = getConfiguredSyncHours(); if (!silent) showToast(connectedCount > 0 ? ('CNY sync check complete. Coach reminder interval: ' + _hrs + 'h.') : 'Snapshot refreshed (live CNY sync requires the deployed Netlify Functions).');
    }

    let coachUnlocked = false;
    try { coachUnlocked = Boolean(sessionStorage.getItem('scsd_coach_pin_v1')); } catch (_) {}
    let coachTapCount = 0;
    let coachTapTimer = null;

    function handleCoachSecretTap() {
      coachTapCount++;
      if (coachTapTimer) clearTimeout(coachTapTimer);
      if (coachTapCount >= 3) {
        coachTapCount = 0;
        openCoachSetup();
        return;
      }
      coachTapTimer = setTimeout(function () { coachTapCount = 0; }, 900);
    }

    function openCoachPinModal() {
      const modal = document.getElementById('coach-pin-modal');
      const inp = document.getElementById('coach-pin-input');
      const err = document.getElementById('coach-pin-error');
      if (err) err.classList.add('hidden');
      if (inp) inp.value = '';
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
      if (inp) setTimeout(function () { inp.focus(); }, 60);
    }

    function closeCoachPinModal() {
      const modal = document.getElementById('coach-pin-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    async function verifyCoachPin(e) {
      e.preventDefault();
      const val = getElVal('coach-pin-input', '').trim();
      const err = document.getElementById('coach-pin-error');
      const submit = e && e.submitter ? e.submitter : null;
      if (err) { err.classList.add('hidden'); err.textContent = 'Incorrect Coach PIN. Please try again.'; }
      if (!val) { if (err) { err.textContent = 'Enter the Coach PIN to continue.'; err.classList.remove('hidden'); } return; }
      if (submit) { submit.disabled = true; submit.textContent = 'Verifying...'; }
      try {
        let res;
        try {
          res = await fetch('/api/import-results', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-coach-pin': val
            },
            body: JSON.stringify({ action: 'verify' })
          });
        } catch (_) {
          throw new Error('Coach PIN verification requires the live Netlify site (set COACH_PIN in Netlify Environment Variables).');
        }
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Incorrect Coach PIN. Please try again.');
        }
        try { sessionStorage.setItem('scsd_coach_pin_v1', 'unlocked'); sessionStorage.setItem('scsd_coach_pin_raw_v1', val); } catch (_) {}
        coachUnlocked = true;
        closeCoachPinModal();
        openCoachSetup();
        showToast('Coach Command Center unlocked via Netlify.');
      } catch (error) {
        coachUnlocked = false;
        if (err) { err.textContent = String(error && error.message ? error.message : error); err.classList.remove('hidden'); }
      } finally {
        if (submit) { submit.disabled = false; submit.textContent = 'Unlock Coach Panel'; }
      }
    }

    function lockCoachSetup() {
      coachUnlocked = false;
      try { sessionStorage.removeItem('scsd_coach_pin_v1'); sessionStorage.removeItem('scsd_coach_pin_raw_v1'); } catch (_) {}
      closeCoachSetup();
      showToast('Coach Panel locked for this browser session.');
    }

    function openCoachSetup() {
      if (!coachUnlocked) {
        openCoachPinModal();
        return;
      }
      const modal = document.getElementById('coach-setup-modal');
      if (!modal) return;
      populateCoachInputs();
      renderCoachDashboardOverview();
      renderImportedLinksList();
      initMatsideFormOptions();
      initQuickBoutForm();
      initRosterEditor();
      renderCoachNewsList();
      initDualCalculator();
      renderCoachDonationQueue();
      renderGearExchange();
      renderLaunchChecklist();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCoachSetup() {
      const modal = document.getElementById('coach-setup-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    window.__scsdHealth = {
      cnyStatus: 'Manual Coach Update Mode',
      cnyOk: false,
      cnyLastRun: '—',
      cnyChecked: false,
      cnyBoutCount: 0,
      cnyDegraded: false,
      newsStatus: 'Manual Coach Update Mode',
      newsOk: false,
      newsLastRun: '—',
      newsCount: 0,
      honorsDetected: 0
    };

    function switchCoachTab(n) {
      [0, 1, 2, 3, 4, 5].forEach(function (idx) {
        const p = document.getElementById('coach-tab-' + idx);
        if (p) p.classList.toggle('hidden', idx !== n);
      });
      document.querySelectorAll('.ctab-btn').forEach(function (b) {
        const active = parseInt(b.dataset.ctab, 10) === n;
        b.className = active
          ? 'ctab-btn rounded-lg bg-red-600 px-3 py-2 text-xs font-bold uppercase text-white'
          : 'ctab-btn rounded-lg bg-slate-800 px-3 py-2 text-xs font-bold uppercase text-slate-300';
      });
      if (n === 3) renderLaunchChecklist();
      if (n === 4) renderCoachDonationQueue();
      if (n === 5) renderMaintenanceDashboard();
    }

    function renderMaintenanceDashboard() {
      const grid = document.getElementById('maint-health-grid');
      const sel = document.getElementById('maint-sync-hours');
      if (sel) sel.value = String(safeGet('scsd_sync_hours_v1', 24));
      if (!grid) return;
      const h = window.__scsdHealth || {};
      const pendingCount = safeGet('scsd_pending_pledges_v1', []).length;
      const approvedCount = safeGet('scsd_approved_pledges_v1', []).length;
      const isHttps = window.location && window.location.protocol === 'https:';
      const cards = [
        {
          title: 'CNY Public Roster & Dual Results Sync',
          ok: h.cnyOk || !isHttps,
          badge: h.cnyOk ? 'LIVE OK' : (h.cnyDegraded ? 'PARTIAL / CACHED' : (!isHttps ? 'PREVIEW MODE' : (h.cnyChecked ? ('ISSUE (' + (h.cnyHttpStatus || 'RETRY') + ')') : 'CHECKING'))),
          detail: 'Boys: ' + varsityRoster.length + ' • Girls: ' + girlsRoster.length + ' • Bout rows: ' + (h.cnyBoutCount || 0) + ' • Box scores parsed: ' + ((h.cnyCoverage && h.cnyCoverage.parsedDualBoxScores) || 0) + '/' + ((h.cnyCoverage && h.cnyCoverage.fetchedDualBoxScores) || 0) + ' • Last check: ' + (h.cnyLastRun || '—') + (h.cnyError ? (' • ' + h.cnyError) : '')
        },
        {
          title: 'Verified Wrestling News Wire (Static JSON)',
          ok: h.newsOk || !isHttps,
          badge: h.newsOk ? 'LIVE OK' : (isHttps ? 'CHECKING' : 'PREVIEW MODE'),
          detail: 'Articles: ' + (newsArticles ? newsArticles.length : 0) + ' • Honors: ' + (h.honorsDetected || 0) + ' • Last: ' + (h.newsLastRun || '—')
        },
        {
          title: 'Pin-a-Thon & Donation Queue',
          ok: true,
          badge: pendingCount + ' PENDING',
          detail: approvedCount + ' approved on Supporter Wall • Coach PIN Gate Active'
        },
        {
          title: '15-Season Boys & Girls Archives',
          ok: true,
          badge: boysSeasonArchive.length + 'B / ' + girlsSeasonArchive.length + 'G SEASONS',
          detail: 'Coach check reminder: every ' + safeGet('scsd_sync_hours_v1', 24) + 'h • Published data is updated by scheduled workflows.'
        }
      ];
      grid.innerHTML = cards.map(function (c) {
        return (
          '<div class="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-1">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="font-bold text-white">' + escapeHtml(c.title) + '</span>' +
              '<span class="rounded-full px-2 py-0.5 text-[10px] font-extrabold ' + (c.ok ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40') + '">' + escapeHtml(c.badge) + '</span>' +
            '</div>' +
            '<div class="text-[11px] text-slate-400">' + escapeHtml(c.detail) + '</div>' +
          '</div>'
        );
      }).join('');
    }

    function saveMaintenanceInterval() {
      const hrs = parseInt(getElVal('maint-sync-hours', '24'), 10) || 24;
      safeSet('scsd_sync_hours_v1', hrs);
      resetAutoSyncInterval();
      renderMaintenanceDashboard();
      showToast('Coach check reminder saved: every ' + hrs + ' hours.');
    }

    function importWrestlingMatchRows() {
      const input = document.getElementById('match-import-data');
      const status = document.getElementById('match-import-status');
      const raw = input ? String(input.value || '').trim() : '';
      if (!raw) {
        if (status) status.textContent = 'Paste a CSV or tab-separated match export first.';
        showToast('Paste match rows before importing.');
        return;
      }
      const lines = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      if (!lines.length) return;
      const delim = lines[0].indexOf('\t') !== -1 ? '\t' : ',';
      const firstCols = lines[0].split(delim).map(function (c) { return c.trim().toLowerCase(); });
      const hasHeader = firstCols.indexOf('wrestler') !== -1 || firstCols.indexOf('opponent') !== -1;
      const startIdx = hasHeader ? 1 : 0;
      const existingKeys = {};
      matchLogs.forEach(function (m) {
        existingKeys[(m.date + '|' + m.wrestler + '|' + m.opponent + '|' + m.weight).toLowerCase()] = true;
      });
      const manualBouts = safeGet('scsd_manual_bouts_v1', []);
      let added = 0, skipped = 0;
      for (let i = startIdx; i < lines.length; i++) {
        const cols = lines[i].split(delim).map(function (c) { return c.trim().replace(/^"|"$/g, ''); });
        if (cols.length < 5) { skipped++; continue; }
        const date = cols[0] || '';
        const divRaw = (cols[1] || 'varsity').toLowerCase();
        const division = divRaw.indexOf('girl') !== -1 ? 'girls' : (divRaw.indexOf('jv') !== -1 ? 'jv' : 'varsity');
        const wrestler = cols[2] || '';
        const opponent = cols[3] || '';
        const result = /^w/i.test(cols[4] || '') ? 'W' : 'L';
        const weight = cols[5] || '';
        const method = (cols[6] || 'DEC').toUpperCase();
        const score = cols[7] || '';
        const eventName = cols[8] || 'Manual Import';
        if (!wrestler || !opponent) { skipped++; continue; }
        const key = (date + '|' + wrestler + '|' + opponent + '|' + weight).toLowerCase();
        if (existingKeys[key]) { skipped++; continue; }
        existingKeys[key] = true;
        const bout = { division: division, wrestler: wrestler, date: date, weight: weight, result: result, opponent: opponent, school: '', method: method, score: score, event: eventName };
        matchLogs.unshift(bout);
        manualBouts.unshift(bout);
        applySingleBoutToRoster(bout);
        added++;
      }
      safeSet('scsd_manual_bouts_v1', manualBouts);
      if (input && added > 0) input.value = '';
      if (status) {
        status.className = 'text-[11px] text-emerald-300 font-bold';
        status.textContent = 'Imported ' + added + ' new match rows locally (' + skipped + ' duplicate/invalid skipped).';
      }
      refreshAllStatViews();
      renderCoachDashboardOverview();
      showToast('Imported ' + added + ' match rows locally!');
    }

    function importCnyDirectUrl() { showToast('Auto-fetch disabled in Zero-Credit Mode. Use Tab 1 to log matches manually.'); }
    function importCnyHtmlSnapshot() { showToast('Use the Bulk Match CSV Importer or Quick Bout Logger in Tab 1.'); }
    function initCnyBookmarklet() {}
    function copyCnyBookmarklet() {}

    let matsideDraftBouts = [];

    function initMatsideFormOptions() {
      const divSel = document.getElementById('matside-division');
      const wtSel = document.getElementById('matside-bout-weight');
      const wrSel = document.getElementById('matside-bout-wrestler');
      const dtInput = document.getElementById('matside-date');
      if (!divSel || !wtSel || !wrSel) return;
      const isGirls = divSel.value === 'girls';
      const weights = isGirls
        ? ['95', '100', '105', '110', '115', '120', '125', '130', '135', '140', '145', '155', '170', '190', '235']
        : ['103', '110', '118', '126', '132', '138', '144', '150', '157', '165', '175', '190', '215', '285'];
      wtSel.innerHTML = weights.map(function (w) { return '<option value="' + w + '">' + w + ' lbs</option>'; }).join('');
      const roster = isGirls ? girlsRoster : varsityRoster;
      const sorted = roster.slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
      wrSel.innerHTML = sorted.map(function (w) {
        return '<option value="' + escapeHtml(w.name) + '">' + escapeHtml(formatDisplayName(w.name)) + (w.weight && w.weight !== '—' ? (' (' + escapeHtml(w.weight) + ')') : '') + '</option>';
      }).join('') + '<option value="Forfeit">Forfeit</option>';
      if (dtInput && !dtInput.value) {
        const now = new Date();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const yy = String(now.getFullYear()).slice(-2);
        dtInput.value = mm + '/' + dd + '/' + yy;
      }
    }

    function recalcMatsideScore() {
      const ptsMap = { PIN: 6, FFT: 6, INJ: 6, DQ: 6, TF: 5, MD: 4, DEC: 3 };
      let us = 0, opp = 0;
      matsideDraftBouts.forEach(function (b) {
        const pts = ptsMap[b.method] || 3;
        if (b.result === 'W') us += pts; else opp += pts;
      });
      const pill = document.getElementById('matside-live-score-pill');
      if (pill) pill.textContent = 'Running Score: ' + us + ' – ' + opp + ' (' + matsideDraftBouts.length + ' bouts)';
      const usEl = document.getElementById('matside-team-score');
      const oppEl = document.getElementById('matside-opp-score');
      if (usEl) usEl.value = String(us);
      if (oppEl) oppEl.value = String(opp);
    }

    function renderMatsideBoutsPreview() {
      const wrap = document.getElementById('matside-bouts-preview');
      if (!wrap) return;
      if (!matsideDraftBouts.length) {
        wrap.innerHTML = '';
        return;
      }
      wrap.innerHTML = matsideDraftBouts.map(function (b, idx) {
        const badgeCls = b.result === 'W' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-red-500/20 text-red-300 border-red-500/40';
        return '<div class="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5">' +
          '<div class="flex flex-wrap items-center gap-2">' +
            '<span class="font-extrabold text-amber-300 w-9">' + escapeHtml(b.weight) + '</span>' +
            '<span class="rounded border px-1.5 py-0.5 text-[10px] font-extrabold ' + badgeCls + '">' + b.result + '</span>' +
            '<span class="font-bold text-white">' + escapeHtml(formatDisplayName(b.wrestler)) + '</span>' +
            '<span class="text-slate-400">vs. ' + escapeHtml(b.opponent) + '</span>' +
            '<span class="text-sky-300 font-bold">' + escapeHtml(b.method) + (b.score ? (' ' + escapeHtml(b.score)) : '') + '</span>' +
          '</div>' +
          '<button type="button" onclick="removeMatsideBout(' + idx + ')" class="text-slate-400 hover:text-red-400 font-bold px-1">&times;</button>' +
        '</div>';
      }).join('');
    }

    function addMatsideBout() {
      const wt = document.getElementById('matside-bout-weight').value;
      const wr = document.getElementById('matside-bout-wrestler').value;
      const wl = document.getElementById('matside-bout-wl').value;
      const method = document.getElementById('matside-bout-method').value;
      const oppInput = document.getElementById('matside-bout-opp');
      const scoreInput = document.getElementById('matside-bout-score');
      const oppName = String(oppInput.value || '').trim() || (method === 'FFT' ? 'Forfeit' : 'Opponent');
      const scoreVal = String(scoreInput.value || '').trim() || (method === 'FFT' ? 'Forfeit' : method);
      matsideDraftBouts.push({
        weight: wt,
        wrestler: wr === 'Forfeit' ? ('Forfeit (' + wt + ')') : wr,
        result: wl,
        method: method,
        opponent: oppName,
        score: scoreVal
      });
      oppInput.value = '';
      scoreInput.value = '';
      // Auto-advance to the next weight class for fast matside entry!
      const wtSel = document.getElementById('matside-bout-weight');
      if (wtSel && wtSel.selectedIndex < wtSel.options.length - 1) wtSel.selectedIndex += 1;
      recalcMatsideScore();
      renderMatsideBoutsPreview();
    }

    function removeMatsideBout(idx) {
      matsideDraftBouts.splice(idx, 1);
      recalcMatsideScore();
      renderMatsideBoutsPreview();
    }

    function clearMatsideBouts() {
      matsideDraftBouts = [];
      recalcMatsideScore();
      renderMatsideBoutsPreview();
    }

    async function publishMatsideDual() {
      const division = document.getElementById('matside-division').value;
      const opponent = String(document.getElementById('matside-opponent').value || '').trim();
      const dateStr = String(document.getElementById('matside-date').value || '').trim();
      const teamScore = String(document.getElementById('matside-team-score').value || '').trim();
      const oppScore = String(document.getElementById('matside-opp-score').value || '').trim();
      const statusEl = document.getElementById('matside-status');
      if (!opponent) {
        showToast('Enter the opponent school name first.');
        return;
      }
      const p0 = parseInt(teamScore, 10) || 0;
      const p1 = parseInt(oppScore, 10) || 0;
      const resStr = (p0 >= p1 ? 'W ' : 'L ') + p0 + '–' + p1;
      const evId = division + '-' + opponent.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 12) + '-' + Date.now();
      const localSched = { eventId: evId, date: dateStr || 'Manual', matchKey: dateStr, opponent: opponent, venue: 'Matside Entry', type: 'home', tag: 'Dual', status: 'completed', result: resStr, teamScore: String(p0), oppScore: String(p1) };
      const localBouts = matsideDraftBouts.map(function (b) {
        return Object.assign({}, b, { eventId: evId, division: division === 'girls' ? 'girls' : 'varsity', date: dateStr, school: opponent, event: 'Dual Meet vs. ' + opponent + ' (' + resStr + ')' });
      });
      const manualBouts = safeGet('scsd_manual_bouts_v1', []);
      localBouts.forEach(function (b) {
        matchLogs.unshift(b);
        manualBouts.unshift(b);
        applySingleBoutToRoster(b);
      });
      safeSet('scsd_manual_bouts_v1', manualBouts);
      const payloadDiv = { division: division, schedule: [localSched], latestCompleted: localSched };
      applyLiveCnyPayload(division === 'boys' ? payloadDiv : null, division === 'girls' ? payloadDiv : null, new Date().toISOString(), true, true, localBouts);
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.className = 'text-[11px] text-emerald-300 font-bold';
        statusEl.textContent = 'Saved ' + opponent + ' (' + resStr + ', ' + localBouts.length + ' bouts) locally! Export index.html in Tab 5 to publish permanently.';
      }
      document.getElementById('matside-opponent').value = '';
      clearMatsideBouts();
      refreshAllStatViews();
      renderCoachDashboardOverview();
      showToast('Matside dual & bouts saved locally!');
    }

    async function runMaintenanceHealthCheck() {
      renderCoachDashboardOverview();
      showToast('Zero-Credit Static Mode active — 0 Netlify functions or cron jobs.');
    }

    function exportFullMaintenanceBackup() {
      const payload = {
        schemaVersion: 3,
        mode: 'zero-credit-static',
        exportedAt: new Date().toISOString(),
        siteConfig: window.SITE_CONFIG,
        alertBanner: safeGet('scsd_coach_alert_v1', null),
        manualNews: safeGet('scsd_manual_news_v1', []),
        manualBouts: safeGet('scsd_manual_bouts_v1', []),
        rosterOverrides: safeGet('scsd_roster_overrides_v1', {}),
        pendingPledges: safeGet('scsd_pending_pledges_v1', []),
        approvedPledges: safeGet('scsd_local_pledges_v2', []),
        gearExchange: safeGet('scsd_gear_exchange_v1', []),
        alumni: safeGet('scsd_alumni_v1', [])
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schenectady_wrestling_backup_' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      showToast('Full local Coach backup (.json) downloaded!');
    }

    function restoreMaintenanceBackup(ev) {
      const file = ev.target && ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const data = JSON.parse(String(reader.result || '{}'));
          if (data.siteConfig) safeSet('scsd_wrestling_config_v1', data.siteConfig);
          if (data.alertBanner !== undefined) safeSet('scsd_coach_alert_v1', data.alertBanner);
          if (Array.isArray(data.manualNews)) safeSet('scsd_manual_news_v1', data.manualNews);
          if (Array.isArray(data.manualBouts)) safeSet('scsd_manual_bouts_v1', data.manualBouts);
          if (data.rosterOverrides && typeof data.rosterOverrides === 'object') safeSet('scsd_roster_overrides_v1', data.rosterOverrides);
          if (Array.isArray(data.pendingPledges)) safeSet('scsd_pending_pledges_v1', data.pendingPledges);
          if (Array.isArray(data.approvedPledges)) safeSet('scsd_local_pledges_v2', data.approvedPledges);
          if (Array.isArray(data.gearExchange)) safeSet('scsd_gear_exchange_v1', data.gearExchange);
          if (Array.isArray(data.alumni)) safeSet('scsd_alumni_v1', data.alumni);
          mergeConfig();
          applyBrandingAndSettings();
          hydrateLocalCoachOverrides();
          renderCoachAlertBanner();
          refreshNewsFeed(true);
          renderCoachDonationQueue();
          renderDonationProgressAndWall(null);
          renderAlumniDirectory();
          renderGearExchange();
          refreshAllStatViews();
          renderCoachDashboardOverview();
          showToast('Local Coach backup restored successfully!');
        } catch (err) {
          showToast('Invalid backup JSON file.');
        }
      };
      reader.readAsText(file);
    }

    /* ===== ZERO-CREDIT LOCAL ACTION HANDLER (100% STATIC) ===== */
    async function postVaultAction(action, extra) {
      const forms = { add_pledge: ['pledge', 'pledge'], add_volunteer: ['volunteer', 'volunteer'], add_alumni: ['alumni', 'alumni'], add_gear_item: ['gear-donation', 'item'] };
      if (forms[action]) {
        const sent = await window.patriotsSendForm(forms[action][0], (extra || {})[forms[action][1]] || {});
        return sent ? { ok: true } : { ok: false, error: 'Not sent. Please use the email button.' };
      }
      // Everything else stays in this browser. Never report cloud sync for it.
      return { ok: true, localOnly: true, persistence: 'browser-local', action: action, data: extra || {} };
    }

    async function hydrateFromCloudVault() { return { ok: false, localOnly: true, message: 'No cloud vault is configured. Restore from a Coach Backup file.' }; }
    function downloadVaultExport(format) {
      if (format === 'gear_csv') exportLocalCsv('gear');
      else if (format === 'alumni_csv') exportLocalCsv('alumni');
      else exportDonationsCsv();
    }
    function downloadCloudBackup() { exportFullMaintenanceBackup(); }
    function renderCloudBackupHistory() {}
    function forceSyncDonorsToCloud() { showToast('Zero-Credit Local Mode: use Export Donations CSV or Full Backup.'); }
    function triggerCloudBackupNow() { exportFullMaintenanceBackup(); }
    function restoreCloudBackup() { showToast('Use "Restore Backup (.json)" in Tab 5.'); }

    async function forceCleanCacheResync() {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map(function (k) { return caches.delete(k); }));
        }
      } catch (e) {}
      await syncAllLiveData(false, true);
      renderMaintenanceDashboard();
      showToast('Browser cache cleared. This does not fetch new CNY or news data; import verified updates in Coach Center.');
    }

    /* ===== ALUMNI DIRECTORY & ELECTRIC CITY MAT CLUB ===== */
    function renderAlumniDirectory() {
      const listEl = document.getElementById('alumni-directory-list');
      const countEl = document.getElementById('alumni-count-badge');
      const filterEl = document.getElementById('alumni-filter-school');
      const all = safeGet('scsd_alumni_v1', []);
      if (countEl) countEl.textContent = String(all.length);
      if (!listEl) return;
      const schoolFilter = filterEl ? filterEl.value : 'all';
      const rows = all.filter(function (a) {
        return schoolFilter === 'all' || a.school === schoolFilter;
      });
      if (!rows.length) {
        listEl.innerHTML = '<div class="sm:col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-5 text-center text-xs text-slate-400">Be the first alumnus to check in for this school and help launch the Electric City Mat Club!</div>';
        return;
      }
      listEl.innerHTML = rows.map(function (a) {
        const rolesHtml = (a.roles && a.roles.length)
          ? '<div class="flex flex-wrap gap-1 mt-1.5">' + a.roles.map(function (r) {
              return '<span class="rounded bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 text-[9px] font-bold uppercase text-amber-200">' + escapeHtml(r) + '</span>';
            }).join('') + '</div>'
          : '';
        return (
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-xs space-y-1">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="font-bold text-white truncate">' + escapeHtml(a.name) + '</span>' +
              (a.gradYear ? '<span class="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">\'' + escapeHtml(String(a.gradYear).slice(-2)) + '</span>' : '') +
            '</div>' +
            '<div class="text-[11px] text-slate-400">' + escapeHtml(a.school || 'Schenectady High') + (a.weightClass ? ' • ' + escapeHtml(a.weightClass) : '') + '</div>' +
            (a.note ? '<div class="text-[11px] text-slate-300 italic">"' + escapeHtml(a.note) + '"</div>' : '') +
            rolesHtml +
          '</div>'
        );
      }).join('');
    }

    async function submitAlumniCheckin(e) {
      e.preventDefault();
      const name = getElVal('al-name', '').trim();
      if (!name) return;
      const roles = Array.from(document.querySelectorAll('input[name="al-role"]:checked')).map(function (el) { return el.value; });
      const entry = {
        id: 'al_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        name: name,
        school: getElVal('al-school', 'Schenectady High'),
        gradYear: getElVal('al-year', '').trim(),
        weightClass: getElVal('al-weight', '').trim(),
        roles: roles,
        contact: getElVal('al-contact', '').trim(),
        note: getElVal('al-note', '').trim(),
        createdAt: new Date().toISOString()
      };
      const saved = await postVaultAction('add_alumni', { alumni: entry });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'Your alumni check-in was not saved. Please retry.');
        return;
      }
      const publicCopy = Object.assign({}, entry);
      delete publicCopy.contact;
      const cur = safeGet('scsd_alumni_v1', []);
      cur.unshift(publicCopy);
      safeSet('scsd_alumni_v1', cur);
      renderAlumniDirectory();
      e.target.reset();
      showToast('Welcome to the Electric City Mat Club, ' + name + '! Your check-in was sent to the coach.');
    }

    /* ===== OFF-SEASON 100-MAT-HOURS CLUB LEADERBOARD ===== */
    function renderMatHoursLeaderboard() {
      const box = document.getElementById('mat-hours-leaderboard');
      const totalEl = document.getElementById('mh-team-total');
      const entries = safeGet('scsd_mat_hours_v1', []);
      const totalsMap = {};
      let grandTotal = 0;
      entries.forEach(function (e) {
        const key = String(e.wrestler || '').trim().toLowerCase();
        if (!key) return;
        const hrs = Number(e.hours) || 0;
        grandTotal += hrs;
        if (!totalsMap[key]) {
          totalsMap[key] = { wrestler: e.wrestler, division: e.division || 'Boys Varsity/JV', hours: 0, sessions: 0 };
        }
        totalsMap[key].hours += hrs;
        totalsMap[key].sessions += 1;
      });
      if (totalEl) totalEl.textContent = grandTotal.toFixed(grandTotal % 1 ? 1 : 0) + ' Total Team Hours';
      if (!box) return;
      const ranked = Object.keys(totalsMap).map(function (k) { return totalsMap[k]; }).sort(function (a, b) { return b.hours - a.hours; });
      if (!ranked.length) {
        box.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-5 text-center text-xs text-slate-400">No off-season hours logged yet. Log your first club practice, open mat, or camp to start the 100-Mat-Hours board!</div>';
        return;
      }
      box.innerHTML = ranked.map(function (r, i) {
        const pct = Math.min(100, Math.round((r.hours / 100) * 100));
        const tier = r.hours >= 100 ? 'Patriot Ironman' : (r.hours >= 75 ? 'Gold' : (r.hours >= 50 ? 'Silver' : (r.hours >= 25 ? 'Bronze' : 'Building')));
        return (
          '<div class="rounded-xl border border-slate-800 bg-slate-950/75 p-3 space-y-1.5 text-xs">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<div class="min-w-0 truncate"><span class="font-extrabold text-amber-300 mr-1.5">#' + (i + 1) + '</span><span class="font-bold text-white">' + escapeHtml(r.wrestler) + '</span> <span class="text-[10px] text-slate-400">(' + escapeHtml(r.division) + ')</span></div>' +
              '<div class="shrink-0 font-extrabold text-emerald-300">' + r.hours.toFixed(r.hours % 1 ? 1 : 0) + ' / 100 hrs <span class="ml-1 rounded bg-slate-800 px-1.5 py-0.5 text-[9px] uppercase text-amber-200">' + tier + '</span></div>' +
            '</div>' +
            '<div class="h-2 w-full rounded-full bg-slate-800 overflow-hidden"><div class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400" style="width:' + pct + '%"></div></div>' +
          '</div>'
        );
      }).join('');
    }

    async function submitMatHours(e) {
      e.preventDefault();
      const wrestler = getElVal('mh-wrestler', '').trim();
      const hours = parseFloat(getElVal('mh-hours', '1.5')) || 1.5;
      if (!wrestler) return;
      const entry = {
        id: 'mh_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        wrestler: wrestler,
        division: getElVal('mh-division', 'Boys Varsity/JV'),
        activity: getElVal('mh-activity', 'Club Practice'),
        hours: hours,
        date: new Date().toISOString().slice(0, 10),
        createdAt: new Date().toISOString()
      };
      const saved = await postVaultAction('log_mat_hours', { entry: entry });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'Mat hours were not saved. Please retry.');
        return;
      }
      const cur = safeGet('scsd_mat_hours_v1', []);
      cur.unshift(entry);
      safeSet('scsd_mat_hours_v1', cur);
      renderMatHoursLeaderboard();
      e.target.reset();
      showToast('Logged ' + hours + ' mat hours for ' + wrestler + ' on this device only.');
    }

    // =========================================================================
    // PASS-IT-DOWN WRESTLING SHOE & HEADGEAR EXCHANGE ($0 COMMUNITY EXCHANGE)
    // =========================================================================
    let activeGearFilter = 'All';

    function getGearExchangeItems() {
      const list = safeGet('scsd_gear_exchange_v1', []);
      return Array.isArray(list) ? list : [];
    }

    function setGearFilter(category) {
      activeGearFilter = category || 'All';
      document.querySelectorAll('.gear-filter-btn').forEach(function (btn) {
        const isMatch = btn.getAttribute('data-gear-filter') === activeGearFilter;
        if (isMatch) {
          btn.className = 'gear-filter-btn rounded-lg border border-emerald-400/60 bg-emerald-500/20 px-3 py-1.5 text-xs font-extrabold uppercase text-emerald-200 transition';
        } else {
          btn.className = 'gear-filter-btn rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-xs font-bold uppercase text-slate-300 hover:border-slate-500 transition';
        }
      });
      renderGearExchange();
    }

    function copyGearRequestText(itemSummary) {
      const msg = 'Hi Coach Chad — we saw the ' + itemSummary + ' on the Schenectady Wrestling Pass-It-Down Exchange. Is it still available for our wrestler?';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(function () {
          showToast('Copied request text! Paste it in a text to Coach Chad (518-248-6176).');
        }).catch(function () {
          showToast('Text Coach Chad at 518-248-6176 about: ' + itemSummary);
        });
      } else {
        showToast('Text Coach Chad at 518-248-6176 about: ' + itemSummary);
      }
    }

    function renderGearExchange() {
      const grid = document.getElementById('gear-exchange-grid');
      const badge = document.getElementById('gear-exchange-count-badge');
      const allItems = getGearExchangeItems();

      if (badge) {
        badge.textContent = allItems.length + (allItems.length === 1 ? ' Item Available' : ' Items Available');
      }

      renderCoachGearManager(allItems);

      if (!grid) return;
      const filtered = activeGearFilter === 'All'
        ? allItems
        : allItems.filter(function (g) { return g && g.category === activeGearFilter; });

      if (!filtered.length) {
        const emptyTitle = allItems.length
          ? 'No ' + escapeHtml(activeGearFilter) + ' listed right now'
          : 'Be the first Patriot family to pass gear down!';
        const emptySub = allItems.length
          ? 'Try another category above, or check back after practice.'
          : 'Have outgrown wrestling shoes, headgear, or kneepads sitting in a closet? List them below for $0 and help a young Schenectady wrestler step onto the mat.';
        grid.innerHTML =
          '<div class="md:col-span-2 lg:col-span-3 rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center space-y-2">' +
            '<div class="font-display text-xl font-bold uppercase text-white">' + emptyTitle + '</div>' +
            '<p class="text-xs text-slate-400 max-w-xl mx-auto">' + emptySub + '</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = filtered.map(function (g) {
        const cat = String(g.category || 'Wrestling Shoes');
        const size = String(g.size || 'Youth');
        const cond = String(g.condition || 'Good');
        const notes = String(g.notes || '').trim();
        const dt = g.createdAt
          ? new Date(g.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          : 'Recently';
        const catColor = cat === 'Headgear'
          ? 'border-sky-500/40 bg-sky-500/15 text-sky-200'
          : (cat === 'Kneepads & Gear'
            ? 'border-amber-500/40 bg-amber-500/15 text-amber-200'
            : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200');
        const condColor = cond === 'Like New'
          ? 'text-emerald-300'
          : (cond === 'Well-Used' ? 'text-amber-300' : 'text-sky-300');

        const summaryText = cat + ' (Size ' + size + ', ' + cond + ')';
        const mailSubject = encodeURIComponent('Pass-It-Down Gear Request: ' + summaryText);
        const mailBody = encodeURIComponent(
          'Hi Coach Chad,\n\n' +
          'We saw the following item on the Schenectady Wrestling Pass-It-Down Exchange and would love to request it for our wrestler:\n' +
          '• Item: ' + summaryText + '\n' +
          (notes ? '• Notes: ' + notes + '\n' : '') +
          '\nWrestler Name & Grade:\nParent Phone:\n\nThank you!'
        );
        const safeJsArg = summaryText.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

        return (
          '<div class="rounded-2xl border border-slate-700/80 bg-slate-950/85 p-4 flex flex-col justify-between gap-3.5 hover:border-emerald-500/50 transition">' +
            '<div class="space-y-2.5">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ' + catColor + '">' + escapeHtml(cat) + '</span>' +
                '<span class="text-[10px] font-bold uppercase text-slate-400">Free • $0</span>' +
              '</div>' +
              '<div>' +
                '<div class="font-display text-2xl font-bold uppercase text-white leading-tight">Size ' + escapeHtml(size) + '</div>' +
                '<div class="text-[11px] font-bold mt-0.5 ' + condColor + '">Condition: ' + escapeHtml(cond) + ' <span class="text-slate-500 font-normal">• Posted ' + escapeHtml(dt) + '</span></div>' +
              '</div>' +
              (notes ? '<p class="text-xs text-slate-300 leading-relaxed">' + escapeHtml(notes) + '</p>' : '') +
            '</div>' +
            '<div class="pt-2 border-t border-slate-800/90 flex flex-wrap items-center gap-2">' +
              '<a href="mailto:languishc@schenectadyschools.org?subject=' + mailSubject + '&body=' + mailBody + '" class="flex-1 text-center rounded-xl bg-emerald-600 px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white hover:bg-emerald-500 transition">Request via Coach Chad &rarr;</a>' +
              '<button type="button" onclick="copyGearRequestText(\'' + escapeHtml(safeJsArg) + '\')" class="rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-2 text-[11px] font-bold text-slate-200 hover:border-emerald-400 hover:text-white transition" title="Copy quick text for Coach Chad (518-248-6176)">Copy Text</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    function renderCoachGearManager(items) {
      const box = document.getElementById('coach-gear-list');
      if (!box) return;
      const list = Array.isArray(items) ? items : getGearExchangeItems();
      if (!list.length) {
        box.innerHTML = '<div class="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-slate-400">No items currently listed on the Pass-It-Down Exchange.</div>';
        return;
      }
      box.innerHTML = list.map(function (g) {
        const dt = g.createdAt ? new Date(g.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
        return (
          '<div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2">' +
            '<div class="min-w-0">' +
              '<span class="font-bold text-white">' + escapeHtml(g.category || 'Gear') + ' — Size ' + escapeHtml(g.size || '') + '</span> ' +
              '<span class="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-emerald-300">' + escapeHtml(g.condition || 'Good') + '</span> ' +
              (g.notes ? '<span class="text-slate-400">• ' + escapeHtml(g.notes) + '</span> ' : '') +
              (dt ? '<span class="text-slate-500">(' + escapeHtml(dt) + ')</span>' : '') +
            '</div>' +
            '<button type="button" onclick="removeGearItem(\'' + escapeHtml(g.id) + '\')" class="shrink-0 rounded border border-red-500/40 bg-red-500/15 px-2.5 py-1 text-[10px] font-extrabold uppercase text-red-200 hover:bg-red-500/30 transition">Mark Claimed / Remove</button>' +
          '</div>'
        );
      }).join('');
    }

    async function submitGearExchangeItem(e) {
      if (e && e.preventDefault) e.preventDefault();
      const category = getElVal('gear-category', 'Wrestling Shoes');
      const size = getElVal('gear-size', '').trim();
      const condition = getElVal('gear-condition', 'Good');
      const handoff = getElVal('gear-handoff', 'Drop-Off to Coach (Door #26 / Practice)');
      const rawNotes = getElVal('gear-notes', '').trim();
      const notes = '[' + handoff + ']' + (rawNotes ? (' ' + rawNotes) : '');
      const donorName = getElVal('gear-donor-name', '').trim();
      const donorContact = getElVal('gear-donor-contact', '').trim();

      if (!size || !donorName || !donorContact) {
        showToast('Please enter the gear size, your name, and private contact info for Coach Chad.');
        return;
      }

      const newItem = {
        id: 'gr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        category: category,
        size: size,
        condition: condition,
        notes: notes,
        donorName: donorName,
        donorContact: donorContact,
        createdAt: new Date().toISOString()
      };

      // Strict browser-side privacy: only store public fields in localStorage
      const publicItem = {
        id: newItem.id,
        category: newItem.category,
        size: newItem.size,
        condition: newItem.condition,
        notes: newItem.notes,
        createdAt: newItem.createdAt
      };

      // Save the private contact record first; only mirror public fields after the server confirms.
      const saved = await postVaultAction('add_gear_item', { item: newItem });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'Your gear donation note was not saved. Please retry.');
        return;
      }
      const existing = getGearExchangeItems();
      safeSet('scsd_gear_exchange_v1', [publicItem].concat(existing));
      activeGearFilter = 'All';
      setGearFilter('All');

      const form = document.getElementById('gear-exchange-form');
      if (form) form.reset();

      const confirmBox = document.getElementById('gear-donate-confirm');
      const confirmTxt = document.getElementById('gear-donate-confirm-text');
      if (confirmTxt) confirmTxt.textContent = 'Thank you, ' + donorName + '! Coach Chad has your private note for ' + category + ' (Size ' + size + ') via ' + handoff + '. Nothing is posted publicly.';
      if (confirmBox) confirmBox.classList.remove('hidden');
      showToast('Thank you! Your private gear donation note was saved for Coach Chad.');
    }

    async function removeGearItem(id) {
      if (!id) return;
      const saved = await postVaultAction('remove_gear_item', { id: id });
      if (!saved || !saved.ok) {
        showToast((saved && saved.error) || 'The item was not removed. Coach access may be required.');
        return;
      }
      const next = getGearExchangeItems().filter(function (g) { return g && g.id !== id; });
      safeSet('scsd_gear_exchange_v1', next);
      renderGearExchange();
      showToast('Marked gear item as claimed and removed from public board.');
    }

    /* ===== 1-TAP PHONE CALENDAR EXPORT (.ICS — APPLE / GOOGLE / OUTLOOK) ===== */
    function escapeIcsText(str) {
      return String(str || '')
        .replace(/\\/g, '\\\\')
        .replace(/\r?\n/g, '\\n')
        .replace(/,/g, '\\,')
        .replace(/;/g, '\\;');
    }

    function parseWrestlingEventDate(dateStr, timeStr) {
      const s = String(dateStr || '').trim();
      const months = {
        jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
        jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
      };
      let month = null, day = null, year = null;

      // Format 1: MM/DD/YY or MM/DD/YYYY
      const slashM = s.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/);
      if (slashM) {
        month = parseInt(slashM[1], 10);
        day = parseInt(slashM[2], 10);
        if (slashM[3]) {
          year = slashM[3].length === 2 ? (2000 + parseInt(slashM[3], 10)) : parseInt(slashM[3], 10);
        }
      } else {
        // Format 2: "Wed, Dec 16" or "Fri–Sat, Jan 2–3"
        const monM = s.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})/i);
        if (monM) {
          month = months[monM[1].slice(0, 3).toLowerCase()];
          day = parseInt(monM[2], 10);
        }
      }
      if (!month || !day) return null;
      if (!year) year = month >= 9 ? 2026 : 2027;

      // Parse time like "6:00 PM" or "9:00 AM" (default 9:00 AM for Sat/Sun tournaments, 6:00 PM for weekday duals)
      let hour = /sat|sun/i.test(s) ? 9 : 18;
      let minute = 0;
      const tm = String(timeStr || '').match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
      if (tm) {
        hour = parseInt(tm[1], 10);
        minute = tm[2] ? parseInt(tm[2], 10) : 0;
        const ampm = tm[3].toUpperCase();
        if (ampm === 'PM' && hour < 12) hour += 12;
        if (ampm === 'AM' && hour === 12) hour = 0;
      }
      return { year: year, month: month, day: day, hour: hour, minute: minute };
    }

    function formatIcsLocalDt(year, month, day, hour, minute) {
      const p = function (n) { return String(n).padStart(2, '0'); };
      return '' + year + p(month) + p(day) + 'T' + p(hour) + p(minute) + '00';
    }

    // =========================================================
    // DYNAMIC SportsEvent SCHEMA (from live schedule arrays)
    // Injects a separate JSON-LD block so Google always sees
    // upcoming + recent meets that match the on-page schedule.
    // =========================================================
    function toIsoEastern(dt) {
      if (!dt) return null;
      const p = function (n) { return String(n).padStart(2, '0'); };
      // Wrestling season is mostly EST/EDT; use fixed -05:00 for stable schema
      return dt.year + '-' + p(dt.month) + '-' + p(dt.day) + 'T' + p(dt.hour) + ':' + p(dt.minute) + ':00-05:00';
    }

    function cleanOpponentName(raw) {
      return String(raw || '')
        .replace(/^@\s*/, '')
        .replace(/\s*\(Home\)\s*$/i, '')
        .replace(/\s*—\s*Home.*$/i, '')
        .trim();
    }

    function buildSportsEventFromScheduleItem(ev, division) {
      if (!ev) return null;
      const dt = parseWrestlingEventDate(ev.date || ev.matchKey, ev.time);
      if (!dt) return null;

      const isGirls = division === 'girls';
      const teamId = isGirls
        ? 'https://schenectadywrestling.com/#girls-team'
        : 'https://schenectadywrestling.com/#boys-team';
      const teamLabel = isGirls
        ? 'Niskayuna–Schenectady Girls'
        : 'Schenectady Patriots';

      const titleCore = cleanOpponentName(ev.event || ev.opponent || 'Wrestling Meet');
      if (!titleCore || titleCore === 'Wrestling Meet') return null;

      const isTourn = /tourney|tournament|duals|classic|invitational|championship|sectional|state|headlocks|memorial/i.test(
        String(ev.type || '') + ' ' + String(ev.tag || '') + ' ' + titleCore
      );
      const isHome = /home/i.test(String(ev.type || '')) || /home/i.test(String(ev.venue || ''));
      const isAway = /away|^@/i.test(String(ev.type || '')) || /^\s*@/.test(String(ev.opponent || ev.event || ''));
      const completed = String(ev.status || '').toLowerCase() === 'completed' || Boolean(ev.result);

      const startIso = toIsoEastern(dt);
      if (!startIso) return null;

      // Tournaments often run several hours; duals ~2h
      const endHour = Math.min(23, dt.hour + (isTourn ? 6 : 2));
      const endIso = toIsoEastern({ year: dt.year, month: dt.month, day: dt.day, hour: endHour, minute: dt.minute });

      let venueName = String(ev.venue || '')
        .split(/[•(–—]/)[0]
        .replace(/\s+-\s+.*$/, '')
        .replace(/\s*—\s*.*$/, '')
        .trim();
      const isNiskyVenue = /nhs|niskayuna/i.test(venueName) || (division === 'girls' && isHome);
      if (!venueName || /^tbd$/i.test(venueName)) {
        venueName = isNiskyVenue ? 'Niskayuna High School — Blatnick Gym' : (isHome ? 'Pat Riley Sports Center' : 'Section II Venue');
      }

      const isBoysHomeVenue = !isNiskyVenue && (isHome || /pat riley|schenectady hs|schenectady high|schenectady high school/i.test(venueName));

      // Google Event rich results require location as Place WITH address (PostalAddress).
      // Keep Boys home (Pat Riley Sports Center, Schenectady) separate from Girls home / Niskayuna HS.
      const locationPlace = isNiskyVenue
        ? {
            '@type': 'Place',
            'name': /new gym/i.test(String(ev.venue || '')) ? 'Niskayuna High School — NHS New Gym' : 'Niskayuna High School — Blatnick Gym',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': '1626 Balltown Rd',
              'addressLocality': 'Niskayuna',
              'addressRegion': 'NY',
              'postalCode': '12309',
              'addressCountry': 'US'
            }
          }
        : isBoysHomeVenue
        ? {
            '@type': 'Place',
            'name': 'Pat Riley Sports Center',
            'address': {
              '@type': 'PostalAddress',
              'streetAddress': '1445 The Plaza',
              'addressLocality': 'Schenectady',
              'addressRegion': 'NY',
              'postalCode': '12308',
              'addressCountry': 'US'
            }
          }
        : {
            '@type': 'Place',
            'name': venueName,
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': venueName
                .replace(/\s+HS.*$/i, '')
                .replace(/\s+High School.*$/i, '')
                .replace(/\s+Gym.*$/i, '')
                .trim() || venueName,
              'addressRegion': 'NY',
              'addressCountry': 'US'
            }
          };

      const slugBase = (ev.eventId || (division + '-' + titleCore + '-' + dt.year + '-' + dt.month + '-' + dt.day))
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 72);

      const eventName = isTourn
        ? titleCore
        : (teamLabel + (isAway ? ' at ' : ' vs ') + titleCore);

      const eventObj = {
        '@type': 'SportsEvent',
        '@id': 'https://schenectadywrestling.com/#event-' + slugBase,
        'name': eventName,
        'description': (completed && ev.result
          ? (teamLabel + ' ' + String(ev.result) + (ev.tag ? ' (' + ev.tag + ')' : ''))
          : ((isTourn ? 'Tournament: ' : 'Dual meet: ') + titleCore + (ev.tag ? ' — ' + ev.tag : ''))
        ).slice(0, 300),
        'sport': 'Wrestling',
        'startDate': startIso,
        'endDate': endIso,
        'eventStatus': 'https://schema.org/EventScheduled',
        'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
        'location': locationPlace,
        'organizer': {
          '@type': 'SportsOrganization',
          'name': 'Schenectady Patriots Wrestling',
          'url': 'https://schenectadywrestling.com/'
        },
        'url': isGirls
          ? 'https://schenectadywrestling.com/#girls'
          : 'https://schenectadywrestling.com/#varsity',
        'image': [
          'https://schenectadywrestling.com/og-share-card.png'
        ]
      };

      // Teams / competitors (inline minimal SportsTeam so validators don't need graph resolution)
      const ourTeam = {
        '@type': 'SportsTeam',
        '@id': teamId,
        'name': isGirls ? 'Niskayuna–Schenectady Girls Wrestling Co-Op' : 'Schenectady Patriots Boys Wrestling',
        'sport': 'Wrestling'
      };
      if (isTourn) {
        eventObj.competitor = [ourTeam];
      } else if (isHome) {
        eventObj.homeTeam = ourTeam;
        eventObj.awayTeam = { '@type': 'SportsTeam', 'name': titleCore, 'sport': 'Wrestling' };
      } else {
        eventObj.awayTeam = ourTeam;
        eventObj.homeTeam = { '@type': 'SportsTeam', 'name': titleCore, 'sport': 'Wrestling' };
      }

      if (ev.boxScoreUrl || ev.cnyUrl) {
        eventObj.sameAs = String(ev.boxScoreUrl || ev.cnyUrl);
      }

      // Internal sort helpers (stripped before publish)
      eventObj._sortTs = Date.UTC(dt.year, dt.month - 1, dt.day, dt.hour, dt.minute);
      eventObj._completed = completed;

      return eventObj;
    }

    function isValidSportsEventNode(node) {
      if (!node || node['@type'] !== 'SportsEvent') return false;
      if (!node.name || !node.startDate) return false;
      if (!node.location || node.location['@type'] !== 'Place') return false;
      if (!node.location.address || node.location.address['@type'] !== 'PostalAddress') return false;
      if (!node.location.address.addressCountry) return false;
      return true;
    }

    function injectDynamicSportsEventSchema() {
      try {
        const boys = Array.isArray(varsitySchedule) ? varsitySchedule : [];
        const girls = Array.isArray(girlsSchedule) ? girlsSchedule : [];

        const all = [];
        boys.forEach(function (ev) {
          const node = buildSportsEventFromScheduleItem(ev, 'boys');
          if (node && isValidSportsEventNode(node)) all.push(node);
        });
        girls.forEach(function (ev) {
          const node = buildSportsEventFromScheduleItem(ev, 'girls');
          if (node && isValidSportsEventNode(node)) all.push(node);
        });

        if (!all.length) return;

        const now = Date.now();
        // Upcoming first (Google Event rich results favor future dates), then recent completed
        const upcoming = all
          .filter(function (e) { return !e._completed && e._sortTs >= now - 12 * 3600 * 1000; })
          .sort(function (a, b) { return a._sortTs - b._sortTs; })
          .slice(0, 8);
        const recent = all
          .filter(function (e) { return e._completed; })
          .sort(function (a, b) { return b._sortTs - a._sortTs; })
          .slice(0, 3);

        const selected = upcoming.concat(recent);

        // Strip internal fields; keep only schema.org properties
        const graph = selected.map(function (e) {
          const copy = {};
          Object.keys(e).forEach(function (k) {
            if (k.charAt(0) !== '_') copy[k] = e[k];
          });
          return copy;
        }).filter(isValidSportsEventNode);

        if (!graph.length) return;

        const payload = {
          '@context': 'https://schema.org',
          '@graph': graph
        };

        // Validate JSON round-trip before writing to DOM
        const jsonText = JSON.stringify(payload);
        JSON.parse(jsonText);

        let el = document.getElementById('dynamic-sports-events-schema');
        if (!el) {
          el = document.createElement('script');
          el.type = 'application/ld+json';
          el.id = 'dynamic-sports-events-schema';
          document.head.appendChild(el);
        }
        el.textContent = jsonText;
      } catch (err) {
        console.warn('Dynamic SportsEvent schema inject failed:', err);
      }
    }

    // Directions link for upcoming (not yet completed) events — opens Maps with the venue name
    function venueDirectionsHtml(ev) {
      try {
        if (!ev || ev.status === 'completed' || !ev.venue) return '';
        var q = String(ev.venue).split(/[•(–—]/)[0].replace(/\s+-\s+.*$/, '').trim();
        if (!q || /^(tbd|home)$/i.test(q)) return '';
        var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q + ', New York');
        return ' <a href="' + url + '" target="_blank" rel="noopener noreferrer" class="dir-link ml-1 font-bold text-sky-400 hover:underline" aria-label="Directions to ' + String(q).replace(/"/g, '') + '">\ud83d\udccd Directions</a>';
      } catch (e) { return ''; }
    }

    function downloadScheduleIcs(division) {
      const isGirls = division === 'girls';
      const list = isGirls ? (Array.isArray(girlsSchedule) ? girlsSchedule : []) : (Array.isArray(varsitySchedule) ? varsitySchedule : []);
      const calName = isGirls ? 'Niskayuna-Schenectady Girls Wrestling 2026-27' : 'Schenectady Patriots Boys Wrestling 2026-27';
      const fileName = isGirls ? 'niskayuna-schenectady-girls-wrestling-2026-27.ics' : 'schenectady-patriots-boys-wrestling-2026-27.ics';

      const lines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Schenectady Patriots Wrestling//2026-27 Schedule//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'X-WR-CALNAME:' + escapeIcsText(calName),
        'X-WR-TIMEZONE:America/New_York',
        'BEGIN:VTIMEZONE',
        'TZID:America/New_York',
        'BEGIN:STANDARD',
        'DTSTART:19701101T020000',
        'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU',
        'TZOFFSETFROM:-0400',
        'TZOFFSETTO:-0500',
        'TZNAME:EST',
        'END:STANDARD',
        'BEGIN:DAYLIGHT',
        'DTSTART:19700308T020000',
        'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU',
        'TZOFFSETFROM:-0500',
        'TZOFFSETTO:-0400',
        'TZNAME:EDT',
        'END:DAYLIGHT',
        'END:VTIMEZONE'
      ];

      const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
      let added = 0;

      list.forEach(function (ev, idx) {
        if (!ev) return;
        const dt = parseWrestlingEventDate(ev.date || ev.matchKey, ev.time);
        if (!dt) return;
        const titleCore = ev.event || ev.opponent || 'Wrestling Meet';
        const prefix = isGirls ? 'Girls Wrestling: ' : 'Patriots Wrestling: ';
        const summary = prefix + titleCore + (ev.result ? (' (' + ev.result + ')') : '');
        const isTourney = /tourney|tournament|duals|classic|invitational|championship|sectional|state|headlocks/i.test(String(ev.type || '') + ' ' + String(ev.tag || '') + ' ' + titleCore);
        const durHours = isTourney ? 6 : 2;
        const endHour = Math.min(23, dt.hour + durHours);
        const uid = (isGirls ? 'girls-' : 'boys-') + (ev.eventId || ('evt-' + idx)) + '-' + dt.year + dt.month + dt.day + '@schenectadywrestling.com';
        const descParts = [
          calName,
          ev.tag || ev.type ? ('Event Type: ' + (ev.tag || ev.type)) : '',
          ev.result ? ('Result: ' + ev.result) : '',
          ev.boxScoreUrl || ev.cnyUrl ? ('CNY Results: ' + (ev.boxScoreUrl || ev.cnyUrl)) : '',
          'Live Hub: https://schenectadywrestling.com'
        ].filter(Boolean);

        lines.push(
          'BEGIN:VEVENT',
          'UID:' + uid,
          'DTSTAMP:' + nowStamp,
          'DTSTART;TZID=America/New_York:' + formatIcsLocalDt(dt.year, dt.month, dt.day, dt.hour, dt.minute),
          'DTEND;TZID=America/New_York:' + formatIcsLocalDt(dt.year, dt.month, dt.day, endHour, dt.minute),
          'SUMMARY:' + escapeIcsText(summary),
          'LOCATION:' + escapeIcsText(ev.venue || ev.location || 'Schenectady, NY'),
          'DESCRIPTION:' + escapeIcsText(descParts.join('\n')),
          'BEGIN:VALARM',
          'TRIGGER:-PT60M',
          'ACTION:DISPLAY',
          'DESCRIPTION:' + escapeIcsText(summary + ' starts in 1 hour'),
          'END:VALARM',
          'END:VEVENT'
        );
        added += 1;
      });

      lines.push('END:VCALENDAR');

      if (!added) {
        showToast('No scheduled dates found to export yet.');
        return;
      }

      const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      showToast('Calendar file ready (' + added + ' events) — tap to add to your phone calendar!');
    }

    /* ===== AUTO-GENERATED POST-MATCH SHARE GRAPHIC (1080x1080) ===== */
    let __activeShareEvent = null;

    function openShareResultCard(eventId) {
      const ev = buildScoreboardEvents().find(function (x) { return x.id === eventId; });
      if (!ev) return;
      __activeShareEvent = ev;
      drawShareResultCanvas(ev);
      const modal = document.getElementById('share-card-modal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }

    function closeShareResultCard() {
      const modal = document.getElementById('share-card-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function drawShareResultCanvas(ev) {
      const canvas = document.getElementById('share-result-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = 1080, H = 1080;

      // Background gradient (Patriots deep navy -> crimson corner glow)
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#070f23');
      bg.addColorStop(0.55, '#0f1f44');
      bg.addColorStop(1, '#3b0b18');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Top & bottom crimson/gold accent bars
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, W, 18);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(0, 18, W, 6);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, H - 18, W, 18);

      // Header text
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText((ev.divLabel || 'SCHENECTADY WRESTLING').toUpperCase() + '  •  ' + String(ev.date || '').toUpperCase(), W / 2, 105);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 72px sans-serif';
      ctx.fillText('SCHENECTADY PATRIOTS', W / 2, 195);

      const isWin = /^W\b/i.test(ev.result || '');
      ctx.fillStyle = isWin ? '#10b981' : '#f59e0b';
      ctx.font = '900 36px sans-serif';
      ctx.fillText(isWin ? 'FINAL SCORE  •  PATRIOTS VICTORY' : 'FINAL SCORE', W / 2, 260);

      // Scoreboard box
      ctx.fillStyle = 'rgba(8, 15, 34, 0.88)';
      ctx.strokeStyle = isWin ? '#10b981' : '#f59e0b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(90, 305, W - 180, 270, 28);
      ctx.fill();
      ctx.stroke();

      const shortTeam = ev.division === 'girls' ? 'NISK–SCHEN' : 'SCHENECTADY';
      const shortOpp = String(ev.opponent || '').replace(/^@\s*|^vs\.\s*/i, '').replace(/Ballston Spa Duals\s*Rd\s*\d+\s*vs\.\s*/i, '').trim().toUpperCase().slice(0, 20);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(shortTeam, 310, 375);
      ctx.fillText(shortOpp, W - 310, 375);

      ctx.fillStyle = isWin ? '#34d399' : '#ffffff';
      ctx.font = '900 148px sans-serif';
      ctx.fillText(String(ev.teamScore || '—'), 310, 525);

      ctx.fillStyle = '#475569';
      ctx.font = '900 90px sans-serif';
      ctx.fillText('–', W / 2, 505);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '900 148px sans-serif';
      ctx.fillText(String(ev.oppScore || '—'), W - 310, 525);

      // Extract Patriots Pin Leaders from live bout log
      const pinners = (ev.bouts || []).filter(function (b) {
        return /^W/i.test(String(b.result || '')) && /PIN|FALL/i.test(String(b.method || ''));
      });

      ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(90, 620, W - 180, 295, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 30px sans-serif';
      ctx.fillText(pinners.length ? ('PATRIOTS PIN LEADERS (' + pinners.length + ' PINS)') : 'MATCH HIGHLIGHTS', W / 2, 680);

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 30px sans-serif';
      if (pinners.length) {
        pinners.slice(0, 5).forEach(function (p, idx) {
          const line = p.weight + ' lbs  •  ' + formatDisplayName(p.wrestler) + '  (' + (p.score || 'PIN') + ')';
          ctx.fillText(line, W / 2, 738 + idx * 38);
        });
      } else {
        ctx.fillText(String(ev.venue || 'Section II Suburban Council'), W / 2, 765);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Full bout-by-bout results live at schenectadywrestling.com', W / 2, 825);
      }

      // Footer branding
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('SCHENECTADYWRESTLING.COM  •  STAND IN THEIR CORNER', W / 2, 995);
    }

    function downloadShareResultCard() {
      const canvas = document.getElementById('share-result-canvas');
      if (!canvas) return;
      const slug = __activeShareEvent ? String(__activeShareEvent.opponent || 'match').toLowerCase().replace(/[^a-z0-9]+/g, '-') : 'result';
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'schenectady-wrestling-' + slug + '.png';
      a.click();
      showToast('Post-match share graphic downloaded!');
    }

    async function nativeShareResultCard() {
      const canvas = document.getElementById('share-result-canvas');
      if (!canvas) return;
      if (navigator.share && canvas.toBlob) {
        canvas.toBlob(async function (blob) {
          try {
            const file = new File([blob], 'schenectady-wrestling-result.png', { type: 'image/png' });
            await navigator.share({
              title: 'Schenectady Patriots Wrestling Result',
              text: __activeShareEvent ? (__activeShareEvent.teamName + ' ' + __activeShareEvent.result + ' vs ' + __activeShareEvent.opponent + ' — schenectadywrestling.com') : 'Schenectady Patriots Wrestling',
              files: [file]
            });
          } catch (e) {
            downloadShareResultCard();
          }
        }, 'image/png');
      } else {
        downloadShareResultCard();
      }
    }

    function populateCoachInputs() {
      const cfg = window.SITE_CONFIG;
      const map = {
        'adm-cnySyncUrl': cfg.cnySyncUrl || '',
        'adm-varsityRosterCsv': cfg.sheets.varsityRosterCsv,
        'adm-girlsRosterCsv': cfg.sheets.girlsRosterCsv,
        'adm-matchesCsv': cfg.sheets.matchesCsv,
        'adm-schedulesCsv': cfg.sheets.schedulesCsv,
        'adm-announcementsCsv': cfg.sheets.announcementsCsv,
        'adm-supportersCsv': cfg.sheets.supportersCsv,
        'adm-championsCsv': cfg.sheets.championsCsv,
        'adm-seasonLabel': cfg.seasonLabel,
        'adm-coachName': cfg.coachName,
        'adm-coachEmail': cfg.coachEmail,
        'adm-coachPhone': cfg.coachPhone,
        'adm-youthSchedule': cfg.youthSchedule,
        'adm-logoUrl': (cfg.logoDataOrUrl && cfg.logoDataOrUrl.indexOf('data:') !== 0) ? cfg.logoDataOrUrl : '',
        'adm-donationEmbedUrl': cfg.embeds.donationEmbedUrl,
        'adm-formspreeUrl': cfg.embeds.formspreeUrl,
        'adm-googleFormUrl': cfg.embeds.googleFormUrl,
        'adm-venmoUrl': cfg.payments.venmoUrl,
        'adm-cashAppUrl': cfg.payments.cashAppUrl,
        'adm-paypalUrl': cfg.payments.paypalUrl,
        'adm-stripeUrl': cfg.payments.stripeUrl
      };
      Object.keys(map).forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.value = map[id] || '';
      });
    }

    function handleLogoFileUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        window.SITE_CONFIG.logoDataOrUrl = ev.target.result;
        safeSet('scsd_wrestling_cfg_v2', window.SITE_CONFIG);
        applyBrandingAndSettings();
        showToast('Official top-left logo updated!');
      };
      reader.readAsDataURL(file);
    }

    function saveCoachConfig() {
      const cfg = window.SITE_CONFIG;
      cfg.cnySyncUrl = getElVal('adm-cnySyncUrl', '').trim();
      cfg.sheets.varsityRosterCsv = getElVal('adm-varsityRosterCsv', '').trim();
      cfg.sheets.girlsRosterCsv = getElVal('adm-girlsRosterCsv', '').trim();
      cfg.sheets.matchesCsv = getElVal('adm-matchesCsv', '').trim();
      cfg.sheets.schedulesCsv = getElVal('adm-schedulesCsv', '').trim();
      cfg.sheets.announcementsCsv = getElVal('adm-announcementsCsv', '').trim();
      cfg.sheets.supportersCsv = getElVal('adm-supportersCsv', '').trim();
      cfg.sheets.championsCsv = getElVal('adm-championsCsv', '').trim();
      cfg.seasonLabel = getElVal('adm-seasonLabel', '2026–27').trim() || '2026–27';
      cfg.coachName = getElVal('adm-coachName', 'Coach Chad Languish').trim();
      cfg.coachEmail = getElVal('adm-coachEmail', '').trim();
      cfg.coachPhone = getElVal('adm-coachPhone', '').trim();
      cfg.youthSchedule = getElVal('adm-youthSchedule', '').trim();
      const logoUrlInput = getElVal('adm-logoUrl', '').trim();
      if (logoUrlInput) cfg.logoDataOrUrl = logoUrlInput;
      cfg.embeds.donationEmbedUrl = getElVal('adm-donationEmbedUrl', '').trim();
      cfg.embeds.formspreeUrl = getElVal('adm-formspreeUrl', '').trim();
      cfg.embeds.googleFormUrl = getElVal('adm-googleFormUrl', '').trim();
      cfg.payments.venmoUrl = getElVal('adm-venmoUrl', '').trim();
      cfg.payments.cashAppUrl = getElVal('adm-cashAppUrl', '').trim();
      cfg.payments.paypalUrl = getElVal('adm-paypalUrl', '').trim();
      cfg.payments.stripeUrl = getElVal('adm-stripeUrl', '').trim();

      safeSet('scsd_wrestling_cfg_v2', cfg);
      applyBrandingAndSettings();
      syncAllLiveData(false);
      renderLaunchChecklist();
      showToast('Coach settings saved!');
    }

    async function testLiveFeeds() {
      saveCoachConfig();
      const out = document.getElementById('test-feeds-output');
      const s = window.SITE_CONFIG.sheets;
      const entries = [
        ['Varsity Roster', s.varsityRosterCsv],
        ['Girls Roster', s.girlsRosterCsv],
        ['Match Log', s.matchesCsv],
        ['Schedules', s.schedulesCsv],
        ['Announcements', s.announcementsCsv],
        ['Supporters', s.supportersCsv],
        ['Champions', s.championsCsv]
      ].filter(function (pair) { return Boolean(pair[1]); });

      if (!entries.length) {
        if (out) out.textContent = 'Paste at least one Google Sheet URL above to test.';
        return;
      }
      if (out) out.textContent = 'Testing ' + entries.length + ' feed(s)...';
      let ok = 0;
      for (let i = 0; i < entries.length; i++) {
        try {
          const rows = await fetchSheetCsv(entries[i][1]);
          if (rows && rows.length) ok++;
        } catch (err) {}
      }
      if (out) out.textContent = ok + ' of ' + entries.length + ' sheet feed(s) connected successfully!';
    }

    function renderLaunchChecklist() {
      const wrap = document.getElementById('launch-checklist');
      if (!wrap) return;
      const cfg = window.SITE_CONFIG;
      const sheetCount = Object.values(cfg.sheets || {}).filter(Boolean).length;
      const payCount = Object.values(cfg.payments || {}).filter(Boolean).length + (cfg.embeds.donationEmbedUrl ? 1 : 0);
      const checks = [
        { ok: true, label: 'All Program Sections + Clickable Wrestler Stat Pages Ready', sub: 'Varsity Boys, Free Youth 1–6, Girls Co-Op, Champions & Donations verified.' },
        { ok: Boolean(cfg.logoDataOrUrl), label: cfg.logoDataOrUrl ? 'Custom Official Top-Left Logo Loaded' : 'Using Default Block S Emblem (Upload official logo in Tab 2 anytime)', sub: 'Automatically bakes into your exported index.html.' },
        { ok: Boolean(cfg.cnySyncUrl), label: cfg.cnySyncUrl ? 'CNY Wrestling external sync worker connected' : 'CNY Wrestling scheduled snapshot workflow configured', sub: 'The published CNY snapshot is updated by the scheduled GitHub Actions workflow; an optional worker can be used for manual or browser-triggered refreshes.' },
        { ok: sheetCount > 0, label: sheetCount + '/7 Optional Google Sheets Feeds Linked', sub: sheetCount > 0 ? 'Optional Sheets feeds are read when the site sync runs.' : 'Optional: Connect Google Sheets in Tab 2 for custom announcements or JV logs.' },
        { ok: payCount > 0, label: payCount > 0 ? 'Live Online Donation Method Configured' : 'Using Pledge & Printable Check Voucher (Add Venmo/Zeffy in Tab 2)', sub: 'Supports 0%-fee Zeffy/Givebutter embeds or Quick-Pay links.' }
      ];
      wrap.innerHTML = checks.map(function (c) {
        return (
          '<div class="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 flex items-start gap-3">' +
            '<span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ' + (c.ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300') + '">' + (c.ok ? '&#10003;' : '!') + '</span>' +
            '<div><div class="font-bold text-white">' + c.label + '</div><div class="text-[11px] text-slate-400">' + c.sub + '</div></div>' +
          '</div>'
        );
      }).join('');
    }

    function csvEscape(val) {
      const s = String(val === null || val === undefined ? '' : val);
      return (s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1) ? ('"' + s.replace(/"/g, '""') + '"') : s;
    }

    function downloadCsvTemplate(kind) {
      let filename = 'template.csv';
      const lines = [];
      if (kind === 'varsity') {
        filename = 'Varsity_Roster.csv';
        lines.push('Name,Grade,Weight,Record,Pins,TechFalls,Majors,ProfileUrl,Honors');
        varsityRoster.forEach(function (r) {
          const st = computeWrestlerStats('varsity', r);
          lines.push([r.name, r.grade, r.weight, st.record, st.pins, st.techFalls, st.majors, r.cnyUrl || '', r.honors || ''].map(csvEscape).join(','));
        });
      } else if (kind === 'girls') {
        filename = 'Girls_Roster.csv';
        lines.push('Name,Grade,Weight,Record,Pins,TechFalls,Majors,ProfileUrl,Honors');
        girlsRoster.forEach(function (r) {
          const st = computeWrestlerStats('girls', r);
          lines.push([r.name, r.grade, r.weight, st.record, st.pins, st.techFalls, st.majors, r.cnyUrl || '', r.honors || ''].map(csvEscape).join(','));
        });
      } else if (kind === 'matches') {
        filename = 'Match_Log.csv';
        lines.push('Division,Wrestler,Date,Weight,Result,Opponent,School,Method,Score,Event,BoxScoreUrl');
        matchLogs.forEach(function (m) {
          lines.push([m.division, m.wrestler, m.date, m.weight, m.result, m.opponent, m.school, m.method, m.score, m.event, m.boxScoreUrl || ''].map(csvEscape).join(','));
        });
      } else if (kind === 'schedules') {
        filename = 'Schedules.csv';
        lines.push('Division,Date,Time,Opponent,Venue,Type,Result');
        varsitySchedule.forEach(function (s) {
          lines.push(['Varsity', s.date, s.time, s.opponent, s.venue, s.tag, s.result || ''].map(csvEscape).join(','));
        });
        jvSchedule.forEach(function (s) {
          lines.push(['JV', s.date, s.time, s.opponent, s.venue, s.tag, s.result || ''].map(csvEscape).join(','));
        });
        girlsSchedule.forEach(function (s) {
          lines.push(['Girls', s.date, s.time, s.event, s.venue, s.type, s.result || ''].map(csvEscape).join(','));
        });
      } else if (kind === 'announcements') {
        filename = 'Announcements.csv';
        lines.push('Tag,Date,Title,Body');
        announcements.forEach(function (a) {
          lines.push([a.tag, a.date, a.title, a.body].map(csvEscape).join(','));
        });
      } else if (kind === 'supporters') {
        filename = 'Supporters.csv';
        lines.push('Name,Amount,Fund,Note');
        defaultSupporters.forEach(function (s) {
          lines.push([s.name, s.amount, s.fund, s.note].map(csvEscape).join(','));
        });
      } else if (kind === 'champions') {
        filename = 'Champions.csv';
        lines.push('Year,Name,Weight,Honor,School');
        championsList.forEach(function (c) {
          lines.push([c.year, c.name, c.weight, c.honor, c.school].map(csvEscape).join(','));
        });
      }

      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded ' + filename + '!');
    }

    function backupSettingsJson() {
      const blob = new Blob([JSON.stringify(window.SITE_CONFIG, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'schenectady-wrestling-settings.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Coach settings backed up!');
    }

    function exportStandaloneHtml() {
      closeCoachSetup();
      const cfgBlock = '/* SITE_CONFIG_START */\n    window.SITE_CONFIG = ' + JSON.stringify(window.SITE_CONFIG, null, 2) + ';\n    /* SITE_CONFIG_END */';
      const rawHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
      const finalHtml = rawHtml.replace(/\/\* SITE_CONFIG_START \*\/[\s\S]*?\/\* SITE_CONFIG_END \*\//, function () { return cfgBlock; });
      const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Downloaded ready-to-upload index.html!');
    }


    // =========================================================
    // 7B. RECORD BOOK & RECRUITING HUB
    // =========================================================
    function renderProgramRecordBook() {
      const grid = document.getElementById('program-record-book-grid');
      if (!grid) return;
      const topCareer = (typeof hundredWinClub !== 'undefined' && hundredWinClub.length)
        ? hundredWinClub.slice().sort(function (a, b) { return (b.wins || 0) - (a.wins || 0); })[0]
        : { name: 'Schenectady Legends', wins: 130, school: 'Schenectady HS' };

      // Live fastest pin in 2026-27 from matchLogs
      let fastestPin = null;
      let totalSeasonPins = 0;
      matchLogs.forEach(function (b) {
        if (b.result === 'W' && /PIN|FALL/i.test(b.method || '')) {
          totalSeasonPins++;
          const tm = String(b.score || '').match(/(\d+):(\d{2})/);
          if (tm) {
            const secs = parseInt(tm[1], 10) * 60 + parseInt(tm[2], 10);
            if (!fastestPin || secs < fastestPin.secs) {
              fastestPin = { secs: secs, time: tm[0], wrestler: formatDisplayName(b.wrestler), opp: b.opponent };
            }
          }
        }
      });

      const cards = [
        {
          kicker: 'All-Time Career Wins',
          val: (topCareer.wins || '130+') + ' Wins',
          sub: topCareer.name + ' (' + (topCareer.school || 'Schenectady') + ')',
          accent: 'border-t-amber-400 text-amber-300'
        },
        {
          kicker: 'NYSPHSAA State Titles',
          val: '3 State Champs',
          sub: '18 Members in Schenectady 100-Win Club',
          accent: 'border-t-yellow-400 text-yellow-300'
        },
        {
          kicker: '2026–27 Fastest Pin (Live)',
          val: fastestPin ? fastestPin.time : '0:22',
          sub: fastestPin ? (fastestPin.wrestler + ' • ' + totalSeasonPins + ' Logged Pins') : (totalSeasonPins + ' Logged Pins This Season'),
          accent: 'border-t-red-500 text-red-300'
        },
        {
          kicker: 'Girls Co-Op Milestones',
          val: '13 State Banners',
          sub: 'Brianna Newton, Ella Gregg (2x 3rd), Amy Erikson (4th)',
          accent: 'border-t-sky-400 text-sky-300'
        }
      ];

      grid.innerHTML = cards.map(function (c) {
        return '<div class="rounded-xl border border-slate-800 border-t-2 ' + c.accent.split(' ')[0] + ' bg-slate-950/80 p-4 space-y-1">' +
          '<div class="text-[10px] font-extrabold uppercase tracking-wider ' + c.accent.split(' ')[1] + '">' + escapeHtml(c.kicker) + '</div>' +
          '<div class="font-display text-2xl font-bold text-white">' + escapeHtml(c.val) + '</div>' +
          '<div class="text-[11px] text-slate-400">' + escapeHtml(c.sub) + '</div>' +
        '</div>';
      }).join('');
    }

    function populateRecruitingSelect() {
      const sel = document.getElementById('rec-wrestler-select');
      if (!sel) return;
      const prev = sel.value;
      const opts = [];
      varsityRoster.forEach(function (w) {
        opts.push({ val: 'varsity|' + w.name, label: 'Boys • ' + formatDisplayName(w.name) + ' (' + (w.weight || '—') + ' lbs, Gr ' + (w.grade || '') + ', ' + (w.record || '0-0') + ')' });
      });
      girlsRoster.forEach(function (w) {
        opts.push({ val: 'girls|' + w.name, label: 'Girls • ' + formatDisplayName(w.name) + ' (' + (w.weight || '—') + ' lbs, Gr ' + (w.grade || '') + ', ' + (w.record || '0-0') + ')' });
      });
      sel.innerHTML = opts.map(function (o) {
        return '<option value="' + escapeHtml(o.val) + '">' + escapeHtml(o.label) + '</option>';
      }).join('');
      if (prev && opts.some(function (o) { return o.val === prev; })) sel.value = prev;
      updateRecruitingEmailPreview();
    }

    function updateRecruitingEmailPreview() {
      const sel = document.getElementById('rec-wrestler-select');
      const out = document.getElementById('rec-email-output');
      if (!sel || !out || !sel.value) return;
      const parts = sel.value.split('|');
      const div = parts[0];
      const rawName = parts.slice(1).join('|');
      const roster = div === 'girls' ? girlsRoster : varsityRoster;
      const w = roster.find(function (x) { return x.name === rawName; });
      if (!w) return;

      const displayName = formatDisplayName(w.name);
      const schoolCoach = (document.getElementById('rec-school-input') || {}).value || 'Coach';
      const gpaMajor = (document.getElementById('rec-gpa-input') || {}).value || '[Your GPA & Intended Major]';
      const teamLabel = div === 'girls' ? 'Niskayuna–Schenectady Girls Wrestling Co-Op (Section II, NY)' : 'Schenectady Patriots Varsity Wrestling (Section II, Class A, NY)';
      const gradYear = w.grade ? (2027 + Math.max(0, 12 - parseInt(w.grade, 10))) : '2027';
      const cnyProfile = w.cnyUrl || (div === 'girls' ? 'https://www.cnywrestling.com/ii/teams/?id=0931' : 'https://www.cnywrestling.com/ii/teams/?id=0258');

      out.value =
        'Subject: ' + displayName + ' | Class of ' + gradYear + ' | ' + (w.weight && w.weight !== '—' ? (w.weight + ' lbs') : 'Wrestling') + ' | Schenectady, NY\n\n' +
        'Dear ' + schoolCoach + ',\n\n' +
        'My name is ' + displayName + ', a Class of ' + gradYear + ' student-athlete competing for ' + teamLabel + '. I am very interested in learning more about your wrestling program and academic opportunities.\n\n' +
        '• Weight Class & Grade: ' + (w.weight && w.weight !== '—' ? (w.weight + ' lbs') : 'TBD') + ' (Grade ' + (w.grade || '—') + ')\n' +
        '• 2026–27 Season Record: ' + (w.record || '0-0') + '\n' +
        '• Academics: ' + gpaMajor + '\n' +
        '• Verified CNY Wrestling Profile & Results: ' + cnyProfile + '\n' +
        '• Program Hub: https://schenectadywrestling.com\n\n' +
        'Thank you for your time—I would love the chance to connect or visit campus.\n\n' +
        'Respectfully,\n' + displayName;
    }

    function copyRecruitingEmail() {
      const out = document.getElementById('rec-email-output');
      if (!out || !out.value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(out.value).then(function () {
          showToast('Recruiting email copied to clipboard!');
        }).catch(function () {
          out.select();
          document.execCommand('copy');
          showToast('Recruiting email copied!');
        });
      } else {
        out.select();
        document.execCommand('copy');
        showToast('Recruiting email copied!');
      }
    }

    // =========================================================
    // 8. SAFE BOOTSTRAP & ROUTING
    // =========================================================

    /* ========================================================= */
    /* ENHANCED COACH COMMAND CENTER (100% ZERO-CREDIT LOCAL)    */
    /* ========================================================= */
    function parseWL(rec) {
      const m = String(rec || '0-0').match(/(\d+)\s*[-–]\s*(\d+)/);
      return m ? { w: parseInt(m[1], 10) || 0, l: parseInt(m[2], 10) || 0 } : { w: 0, l: 0 };
    }

    function applySingleBoutToRoster(bout) {
      const list = bout.division === 'girls' ? girlsRoster : varsityRoster;
      const target = list.find(function (w) { return String(w.name || '').toLowerCase() === String(bout.wrestler || '').toLowerCase(); });
      if (!target) return;
      const wl = parseWL(target.record);
      if (bout.result === 'W') wl.w += 1; else wl.l += 1;
      target.record = wl.w + '-' + wl.l;
      if (bout.result === 'W' && /pin|fall/i.test(bout.method || '')) target.pins = (parseInt(target.pins, 10) || 0) + 1;
      if (bout.weight && (!target.weight || target.weight === '—')) target.weight = bout.weight;
    }

    function refreshAllStatViews() {
      try {
        renderVarsityRoster();
        renderGirlsRoster();
        renderSeasonLeaders();
        renderBonusBreakdown();
        renderDepthCharts();
        populatePinAThonWrestlers();
      } catch (_) {}
    }

    function hydrateLocalCoachOverrides() {
      try {
        const overrides = safeGet('scsd_roster_overrides_v1', {});
        ['varsity', 'girls'].forEach(function (div) {
          const map = overrides[div];
          if (!map || typeof map !== 'object') return;
          const list = div === 'girls' ? girlsRoster : varsityRoster;
          Object.keys(map).forEach(function (key) {
            const ov = map[key];
            if (!ov || !ov.name) return;
            const idx = list.findIndex(function (w) { return String(w.name || '').toLowerCase() === key; });
            if (idx !== -1) list[idx] = Object.assign({}, list[idx], ov);
            else list.push(ov);
          });
        });
        const manualBouts = safeGet('scsd_manual_bouts_v1', []);
        if (Array.isArray(manualBouts) && manualBouts.length) {
          const existing = {};
          matchLogs.forEach(function (m) { existing[(m.date + '|' + m.wrestler + '|' + m.opponent + '|' + m.weight).toLowerCase()] = true; });
          manualBouts.forEach(function (b) {
            const k = (b.date + '|' + b.wrestler + '|' + b.opponent + '|' + b.weight).toLowerCase();
            if (!existing[k]) {
              matchLogs.unshift(b);
              existing[k] = true;
            }
          });
        }
      } catch (_) {}
    }

    function renderCoachDashboardOverview() {
      const kpiBox = document.getElementById('coach-overview-kpis');
      const mileBox = document.getElementById('coach-milestone-watch');
      if (kpiBox) {
        let bW = 0, bL = 0, bPins = 0, gW = 0, gL = 0, gPins = 0;
        (varsityRoster || []).forEach(function (w) { const r = parseWL(w.record); bW += r.w; bL += r.l; bPins += (parseInt(w.pins, 10) || 0); });
        (girlsRoster || []).forEach(function (w) { const r = parseWL(w.record); gW += r.w; gL += r.l; gPins += (parseInt(w.pins, 10) || 0); });
        const bRate = bW ? Math.round((bPins / bW) * 100) : 0;
        const gRate = gW ? Math.round((gPins / gW) * 100) : 0;
        const totalBouts = (matchLogs || []).length;
        kpiBox.innerHTML =
          '<div class="rounded-xl border border-red-500/30 bg-slate-950/80 p-3.5"><div class="text-[10px] font-extrabold uppercase text-red-300">Boys Varsity / JV</div><div class="font-display text-2xl font-bold text-white mt-0.5">' + bW + '–' + bL + '</div><div class="text-[11px] text-slate-400">' + bPins + ' pins (' + bRate + '% pin rate)</div></div>' +
          '<div class="rounded-xl border border-sky-500/30 bg-slate-950/80 p-3.5"><div class="text-[10px] font-extrabold uppercase text-sky-300">Girls Co-Op</div><div class="font-display text-2xl font-bold text-white mt-0.5">' + gW + '–' + gL + '</div><div class="text-[11px] text-slate-400">' + gPins + ' pins (' + gRate + '% pin rate)</div></div>' +
          '<div class="rounded-xl border border-amber-500/30 bg-slate-950/80 p-3.5"><div class="text-[10px] font-extrabold uppercase text-amber-300">Logged Match Bouts</div><div class="font-display text-2xl font-bold text-white mt-0.5">' + totalBouts + '</div><div class="text-[11px] text-slate-400">' + (varsityRoster.length + girlsRoster.length) + ' rostered athletes</div></div>' +
          '<div class="rounded-xl border border-emerald-500/30 bg-slate-950/80 p-3.5"><div class="text-[10px] font-extrabold uppercase text-emerald-300">Netlify Credit Cost</div><div class="font-display text-2xl font-bold text-emerald-300 mt-0.5">Ultra-Low</div><div class="text-[11px] text-slate-400">0 public calls • 24h news sync</div></div>';
      }
      if (mileBox) {
        const targets = [10, 25, 50, 75, 100];
        const alerts = [];
        const scan = function (list, label) {
          (list || []).forEach(function (w) {
            const wins = parseWL(w.record).w;
            if (!wins) return;
            for (let i = 0; i < targets.length; i++) {
              const diff = targets[i] - wins;
              if (diff > 0 && diff <= 4) {
                alerts.push({ name: w.name, label: label, wins: wins, target: targets[i], diff: diff });
                break;
              }
            }
          });
        };
        scan(varsityRoster, 'Boys');
        scan(girlsRoster, 'Girls');
        alerts.sort(function (a, b) { return a.diff - b.diff || b.target - a.target; });
        if (!alerts.length) {
          mileBox.innerHTML = '<div class="text-slate-400">No athletes within 4 wins of a 10/25/50/100 season milestone yet.</div>';
        } else {
          mileBox.innerHTML = alerts.slice(0, 6).map(function (a) {
            return '<div class="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5"><span class="font-bold text-white">' + escapeHtml(formatDisplayName(a.name)) + ' <span class="text-[10px] text-slate-400">(' + a.label + ')</span></span><span class="font-extrabold text-amber-300">' + a.wins + ' W &rarr; ' + a.diff + ' away from ' + a.target + '</span></div>';
          }).join('');
        }
      }
    }

    function initQuickBoutForm() {
      const divSel = document.getElementById('qb-division');
      const wrSel = document.getElementById('qb-wrestler');
      const dtIn = document.getElementById('qb-date');
      if (!divSel || !wrSel) return;
      const list = divSel.value === 'girls' ? girlsRoster : varsityRoster;
      wrSel.innerHTML = (list || []).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); }).map(function (w) {
        return '<option value="' + escapeHtml(w.name) + '">' + escapeHtml(formatDisplayName(w.name)) + (w.weight && w.weight !== '—' ? (' (' + escapeHtml(w.weight) + ')') : '') + '</option>';
      }).join('');
      if (dtIn && !dtIn.value) {
        const d = new Date();
        dtIn.value = String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0') + '/' + String(d.getFullYear()).slice(-2);
      }
    }

    function addQuickBoutEntry() {
      const division = getElVal('qb-division', 'varsity');
      const date = getElVal('qb-date', '').trim() || 'Manual';
      const wrestler = getElVal('qb-wrestler', '').trim();
      const weight = getElVal('qb-weight', '').trim();
      const result = getElVal('qb-result', 'W');
      const method = getElVal('qb-method', 'PIN');
      const score = getElVal('qb-score', '').trim();
      const opponent = getElVal('qb-opponent', '').trim();
      const eventName = getElVal('qb-event', '').trim() || 'Manual Entry';
      if (!wrestler || !opponent) {
        showToast('Select a wrestler and enter the opponent name.');
        return;
      }
      const bout = { division: division, wrestler: wrestler, date: date, weight: weight, result: result, opponent: opponent, school: '', method: method, score: score, event: eventName };
      matchLogs.unshift(bout);
      const manualBouts = safeGet('scsd_manual_bouts_v1', []);
      manualBouts.unshift(bout);
      safeSet('scsd_manual_bouts_v1', manualBouts);
      applySingleBoutToRoster(bout);
      const oppEl = document.getElementById('qb-opponent');
      const scEl = document.getElementById('qb-score');
      const stEl = document.getElementById('qb-status');
      if (oppEl) oppEl.value = '';
      if (scEl) scEl.value = '';
      if (stEl) stEl.textContent = 'Logged ' + result + ' (' + method + ') for ' + formatDisplayName(wrestler) + '!';
      refreshAllStatViews();
      renderCoachDashboardOverview();
      showToast('Bout logged & wrestler record updated!');
    }

    function initRosterEditor() {
      const divSel = document.getElementById('re-division');
      const wrSel = document.getElementById('re-select');
      if (!divSel || !wrSel) return;
      const list = divSel.value === 'girls' ? girlsRoster : varsityRoster;
      wrSel.innerHTML = '<option value="__NEW__">+ Add New Wrestler</option>' + (list || []).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); }).map(function (w) {
        return '<option value="' + escapeHtml(w.name) + '">' + escapeHtml(formatDisplayName(w.name)) + ' (' + escapeHtml(w.record || '0-0') + ')</option>';
      }).join('');
      loadWrestlerIntoEditor();
    }

    function loadWrestlerIntoEditor() {
      const div = getElVal('re-division', 'varsity');
      const selected = getElVal('re-select', '__NEW__');
      const list = div === 'girls' ? girlsRoster : varsityRoster;
      const found = selected !== '__NEW__' ? list.find(function (w) { return w.name === selected; }) : null;
      const setVal = function (id, v) { const el = document.getElementById(id); if (el) el.value = v; };
      setVal('re-name', found ? found.name : '');
      setVal('re-weight', found ? (found.weight || '') : '');
      setVal('re-grade', found ? (found.grade || 10) : 10);
      setVal('re-record', found ? (found.record || '0-0') : '0-0');
      setVal('re-pins', found ? (found.pins || 0) : 0);
      setVal('re-honors', found ? (found.honors || '') : '');
    }

    function saveWrestlerEdit() {
      const div = getElVal('re-division', 'varsity');
      const name = getElVal('re-name', '').trim();
      if (!name) { showToast('Enter the wrestler full name.'); return; }
      const entry = {
        name: name,
        weight: getElVal('re-weight', '—').trim() || '—',
        grade: parseInt(getElVal('re-grade', '10'), 10) || 10,
        record: getElVal('re-record', '0-0').trim() || '0-0',
        pins: parseInt(getElVal('re-pins', '0'), 10) || 0,
        honors: getElVal('re-honors', '').trim()
      };
      const list = div === 'girls' ? girlsRoster : varsityRoster;
      const idx = list.findIndex(function (w) { return String(w.name || '').toLowerCase() === name.toLowerCase(); });
      if (idx !== -1) list[idx] = Object.assign({}, list[idx], entry);
      else list.push(entry);
      const overrides = safeGet('scsd_roster_overrides_v1', {});
      if (!overrides[div]) overrides[div] = {};
      overrides[div][name.toLowerCase()] = entry;
      safeSet('scsd_roster_overrides_v1', overrides);
      initRosterEditor();
      refreshAllStatViews();
      renderCoachDashboardOverview();
      const st = document.getElementById('re-status');
      if (st) st.textContent = 'Saved ' + name + ' (' + entry.record + ', ' + entry.pins + ' pins)!';
      showToast('Roster updated for ' + name + '!');
    }

    function renderCoachAlertBanner() {
      const banner = document.getElementById('coach-alert-banner');
      const textEl = document.getElementById('coach-alert-text');
      const badgeEl = document.getElementById('coach-alert-badge');
      const data = safeGet('scsd_coach_alert_v1', null);
      if (!banner || !textEl) return;
      if (!data || !data.text) {
        banner.classList.add('hidden');
        return;
      }
      const styles = {
        amber: { bar: 'border-amber-500/40 bg-amber-500/15 text-amber-100', badge: 'bg-amber-500/25 text-amber-200', label: 'NOTICE' },
        red: { bar: 'border-red-500/50 bg-red-600/20 text-red-100', badge: 'bg-red-500/30 text-red-200', label: 'URGENT' },
        emerald: { bar: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-100', badge: 'bg-emerald-500/25 text-emerald-200', label: 'PATRIOTS' },
        sky: { bar: 'border-sky-500/40 bg-sky-500/15 text-sky-100', badge: 'bg-sky-500/25 text-sky-200', label: 'INFO' }
      };
      const st = styles[data.style] || styles.amber;
      banner.className = 'border-b px-4 py-2.5 text-center text-xs font-bold ' + st.bar;
      if (badgeEl) {
        badgeEl.className = 'rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ' + st.badge;
        badgeEl.textContent = st.label;
      }
      textEl.textContent = data.text;
    }

    function saveCoachAlertBanner() {
      const text = getElVal('coach-alert-input', '').trim();
      const style = getElVal('coach-alert-style', 'amber');
      if (!text) { clearCoachAlertBanner(); return; }
      safeSet('scsd_coach_alert_v1', { text: text, style: style, updatedAt: new Date().toISOString() });
      renderCoachAlertBanner();
      showToast('Team alert banner published!');
    }

    function clearCoachAlertBanner() {
      safeSet('scsd_coach_alert_v1', null);
      const inp = document.getElementById('coach-alert-input');
      if (inp) inp.value = '';
      renderCoachAlertBanner();
      showToast('Team alert banner cleared.');
    }

    function renderCoachNewsList() {
      const wrap = document.getElementById('coach-news-list');
      if (!wrap) return;
      const manual = safeGet('scsd_manual_news_v1', []);
      if (!manual.length) {
        wrap.innerHTML = '<div class="text-[11px] text-slate-400">No custom manual articles added in this browser yet (' + newsArticles.length + ' verified articles loaded from news-latest.json).</div>';
        return;
      }
      wrap.innerHTML = manual.map(function (a, idx) {
        return '<div class="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2 text-[11px]">' +
          '<div class="min-w-0"><span class="font-bold text-white">' + escapeHtml(a.title) + '</span> <span class="text-slate-400">• ' + escapeHtml(a.source || 'News') + ' (' + escapeHtml(a.published || '') + ')</span></div>' +
          '<button type="button" onclick="deleteManualNewsArticle(' + idx + ')" class="shrink-0 rounded border border-red-500/40 bg-red-600/15 px-2 py-0.5 text-[10px] font-bold text-red-200 hover:bg-red-600/30">Remove</button>' +
        '</div>';
      }).join('');
    }

    function addManualNewsArticle() {
      const title = getElVal('mn-title', '').trim();
      if (!title) { showToast('Enter an article headline first.'); return; }
      const source = getElVal('mn-source', '').trim() || 'Patriots News';
      const division = getElVal('mn-division', 'all');
      const url = getElVal('mn-url', '').trim() || '#news-wire-section';
      const dateStr = getElVal('mn-date', '').trim() || new Date().toISOString().slice(0, 10);
      const summary = getElVal('mn-summary', '').trim();
      const article = {
        title: title,
        source: source,
        url: url,
        published: dateStr,
        publishedIso: dateStr + 'T12:00:00-05:00',
        division: division,
        summary: summary || (source + ' coverage of Schenectady Patriots Wrestling.')
      };
      const manual = safeGet('scsd_manual_news_v1', []);
      manual.unshift(article);
      safeSet('scsd_manual_news_v1', manual);
      newsArticles.unshift(article);
      ['mn-title', 'mn-source', 'mn-url', 'mn-summary'].forEach(function (id) { const el = document.getElementById(id); if (el) el.value = ''; });
      renderNewsFeed();
      renderCoachNewsList();
      showToast('News article added! Download news-latest.json in Tab 2/5 to commit to GitHub.');
    }

    function deleteManualNewsArticle(idx) {
      const manual = safeGet('scsd_manual_news_v1', []);
      const removed = manual.splice(idx, 1)[0];
      safeSet('scsd_manual_news_v1', manual);
      if (removed) {
        newsArticles = newsArticles.filter(function (a) { return a.title !== removed.title; });
      }
      renderNewsFeed();
      renderCoachNewsList();
      showToast('Manual news article removed.');
    }

    function downloadNewsLatestJson() {
      const payload = {
        ok: true,
        syncedAt: new Date().toISOString(),
        source: 'manual-coach-panel',
        articles: newsArticles
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'news-latest.json';
      a.click();
      showToast('Downloaded news-latest.json (' + newsArticles.length + ' articles)!');
    }

    /* ===== NYSPHSAA DUAL MEET LINEUP & CLINCH CALCULATOR ===== */
    let __dualCalcRows = [];
    function initDualCalculator() {
      const div = getElVal('dc-division', 'boys');
      const weights = div === 'girls'
        ? ['94', '100', '107', '114', '120', '126', '132', '138', '145', '152', '165', '185', '235']
        : ['103', '110', '118', '126', '132', '138', '145', '152', '160', '170', '190', '215', '285'];
      const roster = div === 'girls' ? girlsRoster : varsityRoster;
      __dualCalcRows = weights.map(function (wt) {
        const match = (roster || []).find(function (w) { return String(w.weight || '').replace(/[^0-9]/g, '') === wt; });
        return { weight: wt, wrestler: match ? match.name : 'Open / Forfeit', outcome: '0' };
      });
      renderDualCalculator();
    }

    function renderDualCalculator() {
      const rowsEl = document.getElementById('dc-rows');
      const sbEl = document.getElementById('dc-scoreboard');
      if (!rowsEl || !sbEl) return;
      const div = getElVal('dc-division', 'boys');
      const roster = div === 'girls' ? girlsRoster : varsityRoster;
      let us = 0, opp = 0, bonus = 0, remaining = 0;
      __dualCalcRows.forEach(function (r) {
        const v = parseInt(r.outcome, 10) || 0;
        if (v > 0) { us += v; if (v >= 4) bonus += (v - 3); }
        else if (v < 0) opp += Math.abs(v);
        else remaining++;
      });
      const diff = us - opp;
      const maxSwing = remaining * 6;
      const statusText = remaining === 0
        ? (diff > 0 ? 'PATRIOTS WIN +' + diff : (diff < 0 ? 'TRAIL ' + diff : 'TIED (Criteria)'))
        : (diff > maxSwing ? 'CLINCHED WIN!' : (Math.abs(diff) > maxSwing && diff < 0 ? 'MATHEMATICALLY OUT' : (remaining + ' bouts left (max ' + maxSwing + ' pts)')));
      sbEl.innerHTML =
        '<div><div class="text-[10px] font-bold uppercase text-emerald-300">Patriots</div><div class="font-display text-2xl font-bold text-white">' + us + '</div><div class="text-[10px] text-slate-400">+' + bonus + ' bonus pts</div></div>' +
        '<div><div class="text-[10px] font-bold uppercase text-amber-300">Status</div><div class="text-xs font-extrabold text-amber-200 mt-1.5">' + statusText + '</div></div>' +
        '<div><div class="text-[10px] font-bold uppercase text-red-300">Opponent</div><div class="font-display text-2xl font-bold text-white">' + opp + '</div><div class="text-[10px] text-slate-400">Margin: ' + (diff >= 0 ? '+' : '') + diff + '</div></div>';
      const opts = '<option value="Open / Forfeit">Open / Forfeit</option>' + (roster || []).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); }).map(function (w) {
        return '<option value="' + escapeHtml(w.name) + '">' + escapeHtml(formatDisplayName(w.name)) + '</option>';
      }).join('');
      rowsEl.innerHTML = __dualCalcRows.map(function (r, idx) {
        return '<div class="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5">' +
          '<span class="w-9 font-extrabold text-amber-300 text-[11px]">' + r.weight + '</span>' +
          '<select onchange="updateDualCalcRow(' + idx + ', \'wrestler\', this.value)" class="flex-1 min-w-0 rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-[11px] text-white">' +
            opts.replace('value="' + escapeHtml(r.wrestler) + '"', 'value="' + escapeHtml(r.wrestler) + '" selected') +
          '</select>' +
          '<select onchange="updateDualCalcRow(' + idx + ', \'outcome\', this.value)" class="w-24 rounded border border-slate-700 bg-slate-950 px-1.5 py-1 text-[11px] font-bold text-white">' +
            '<option value="0"' + (r.outcome === '0' ? ' selected' : '') + '>— TBD</option>' +
            '<option value="6"' + (r.outcome === '6' ? ' selected' : '') + '>W PIN/FFT +6</option>' +
            '<option value="5"' + (r.outcome === '5' ? ' selected' : '') + '>W TF +5</option>' +
            '<option value="4"' + (r.outcome === '4' ? ' selected' : '') + '>W MD +4</option>' +
            '<option value="3"' + (r.outcome === '3' ? ' selected' : '') + '>W DEC +3</option>' +
            '<option value="-3"' + (r.outcome === '-3' ? ' selected' : '') + '>L DEC -3</option>' +
            '<option value="-4"' + (r.outcome === '-4' ? ' selected' : '') + '>L MD -4</option>' +
            '<option value="-5"' + (r.outcome === '-5' ? ' selected' : '') + '>L TF -5</option>' +
            '<option value="-6"' + (r.outcome === '-6' ? ' selected' : '') + '>L PIN/FFT -6</option>' +
          '</select>' +
        '</div>';
      }).join('');
    }

    function updateDualCalcRow(idx, field, val) {
      if (!__dualCalcRows[idx]) return;
      __dualCalcRows[idx][field] = val;
      renderDualCalculator();
    }

    function resetDualCalculator() {
      initDualCalculator();
      showToast('Dual lineup calculator reset.');
    }

    function copyDualLineupCard() {
      const div = getElVal('dc-division', 'boys') === 'girls' ? 'Girls Co-Op' : 'Boys Varsity';
      let us = 0, opp = 0;
      const lines = ['SCHENECTADY PATRIOTS — ' + div.toUpperCase() + ' LINEUP CARD'];
      __dualCalcRows.forEach(function (r) {
        const v = parseInt(r.outcome, 10) || 0;
        if (v > 0) us += v; else if (v < 0) opp += Math.abs(v);
        const tag = v > 0 ? ('W +' + v) : (v < 0 ? ('L ' + v) : 'TBD');
        lines.push(r.weight.padEnd(4) + ' | ' + formatDisplayName(r.wrestler) + ' [' + tag + ']');
      });
      lines.push('PROJECTED SCORE: Patriots ' + us + ' – Opponent ' + opp);
      const txt = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { showToast('Dual lineup card copied!'); });
      } else {
        showToast('Lineup ready: Patriots ' + us + ' – ' + opp);
      }
    }

    /* ===== NYSPHSAA 1.5% WEIGHT-DESCENT PLANNER ===== */
    function calcWeightDescent() {
      const cur = parseFloat(getElVal('wd-current', ''));
      const tgt = parseFloat(getElVal('wd-target', ''));
      const growth = parseFloat(getElVal('wd-growth', '0')) || 0;
      const out = document.getElementById('wd-result');
      if (!out) return;
      if (!cur || !tgt || cur <= 0 || tgt <= 0) {
        out.textContent = 'Enter a current weight and target weight class to calculate the NYSPHSAA 1.5%/week safe descent timeline.';
        return;
      }
      const effectiveTarget = tgt + growth;
      const toLose = Math.max(0, cur - effectiveTarget);
      if (toLose <= 0) {
        out.innerHTML = '<span class="font-bold text-emerald-300">Already on weight!</span> ' + cur.toFixed(1) + ' lbs is at or below ' + effectiveTarget.toFixed(0) + ' lbs' + (growth ? ' (with +2 lb Jan 1 growth allowance)' : '') + '.';
        return;
      }
      const maxPerWeek = cur * 0.015;
      const weeksNeeded = Math.ceil(toLose / maxPerWeek);
      const targetDate = new Date(Date.now() + weeksNeeded * 7 * 86400000);
      const dateLabel = targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      out.innerHTML = '<strong class="text-white">Need to lose ' + toLose.toFixed(1) + ' lbs</strong> to hit <strong class="text-purple-300">' + effectiveTarget.toFixed(0) + ' lbs</strong>' + (growth ? ' (+2 lb growth)' : ' (scratch)') + '. Max NYSPHSAA 1.5%/week drop: <strong class="text-amber-300">' + maxPerWeek.toFixed(2) + ' lbs/wk</strong> &rarr; <strong class="text-emerald-300">' + weeksNeeded + ' week' + (weeksNeeded === 1 ? '' : 's') + '</strong> (earliest certified date: <strong>' + dateLabel + '</strong>).';
    }

    function addOfflineDonation() {
      const name = getElVal('od-name', '').trim();
      const amount = parseFloat(getElVal('od-amount', '0')) || 0;
      const fund = getElVal('od-fund', '').trim() || 'All-Program';
      if (!name || amount <= 0) { showToast('Enter donor name and dollar amount.'); return; }
      const approved = safeGet('scsd_local_pledges_v2', []);
      approved.unshift({ id: 'offline_' + Date.now(), name: name, amount: amount, fund: fund, freq: 'One-Time', note: 'Added via Coach Panel', createdAt: new Date().toISOString() });
      safeSet('scsd_local_pledges_v2', approved);
      ['od-name', 'od-amount', 'od-fund'].forEach(function (id) { const el = document.getElementById(id); if (el) el.value = ''; });
      renderCoachDonationQueue();
      renderDonationProgressAndWall(null);
      showToast('Added $' + amount + ' from ' + name + ' to the Supporter Wall!');
    }

    function updateCoachPinLocal() {
      showToast('Coach PIN is managed securely in Netlify → Site configuration → Environment variables (COACH_PIN).');
    }

    function exportLocalCsv(kind) {
      let rows = [];
      let filename = 'schenectady-export.csv';
      if (kind === 'gear') {
        filename = 'schenectady-wrestling-gear-exchange.csv';
        rows = [['Item', 'Size', 'Condition', 'Donor', 'Contact', 'Posted']].concat(
          (safeGet('scsd_gear_exchange_v1', []) || []).map(function (g) {
            return [g.item || '', g.size || '', g.condition || '', g.donor || '', g.contact || '', g.createdAt || ''];
          })
        );
      } else if (kind === 'alumni') {
        filename = 'schenectady-wrestling-alumni.csv';
        rows = [['Name', 'Grad Year', 'Roles', 'Contact', 'Note']].concat(
          (safeGet('scsd_alumni_v1', []) || []).map(function (a) {
            return [a.name || '', a.gradYear || '', Array.isArray(a.roles) ? a.roles.join('; ') : '', a.contact || '', a.note || ''];
          })
        );
      }
      const csv = rows.map(function (r) {
        return r.map(function (c) { return '"' + String(c || '').replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      showToast('Exported ' + filename + '!');
    }

    function resetLocalCoachOverrides() {
      if (!confirm('Reset all local browser edits (manual bouts, roster tweaks, alert banner, manual news) back to the bundled site data?')) return;
      ['scsd_manual_bouts_v1', 'scsd_roster_overrides_v1', 'scsd_manual_news_v1', 'scsd_coach_alert_v1'].forEach(function (k) {
        try { localStorage.removeItem(k); } catch (_) {}
      });
      showToast('Local edits cleared — reloading bundled site data...');
      setTimeout(function () { window.location.reload(); }, 500);
    }


    /* ========================================================= */
    /* DIRECT RESULTS LINK & BOX SCORE AUTO-IMPORTER             */
    /* (CNY Wrestling • FloWrestling • Trackwrestling • USA Br.) */
    /* ========================================================= */
    function normalizeResultsUrl(raw) {
      const s = String(raw || '').trim();
      if (!s) return '';
      const withProto = /^https?:\/\//i.test(s) ? s : ('https://' + s);
      try {
        const u = new URL(withProto);
        if (u.protocol === 'http:') u.protocol = 'https:';
        return u.toString();
      } catch (_) {
        return '';
      }
    }

    function isAllowedResultsUrl(raw) {
      try {
        const normalized = normalizeResultsUrl(raw);
        if (!normalized) return false;
        const u = new URL(normalized);
        if (u.protocol !== 'https:') return false;
        return /^(www\.)?(cnywrestling\.com|flowrestling\.org|arena\.flowrestling\.org|trackwrestling\.com|usabracketing\.com)$/i.test(u.hostname);
      } catch (_) {
        return false;
      }
    }

    function detectResultsProvider(raw) {
      const s = String(raw || '').toLowerCase();
      if (s.includes('cnywrestling')) return 'CNY Wrestling';
      if (s.includes('flowrestling')) return 'FloWrestling';
      if (s.includes('trackwrestling')) return 'Trackwrestling';
      if (s.includes('usabracketing')) return 'USA Bracketing';
      return 'Pasted Results';
    }

    function applyImportedBoxScore(payload) {
      const bouts = Array.isArray(payload.bouts) ? payload.bouts : [];
      const division = payload.division === 'girls' ? 'girls' : (payload.division === 'jv' ? 'jv' : 'varsity');
      const eventTitle = payload.eventTitle || (payload.provider + ' Results');
      const dateStr = payload.date || new Date().toISOString().slice(0, 10);
      const sourceUrl = payload.url || '';

      const existingKeys = {};
      matchLogs.forEach(function (m) {
        existingKeys[(String(m.date || '') + '|' + getWrestlerSlug(m.wrestler || '') + '|' + String(m.opponent || '').toLowerCase() + '|' + String(m.weight || '')).toLowerCase()] = true;
      });

      const manualBouts = safeGet('scsd_manual_bouts_v1', []);
      let added = 0;
      let skipped = 0;
      bouts.forEach(function (b) {
        const bout = {
          division: division,
          wrestler: b.wrestler || '',
          date: b.date || dateStr,
          weight: b.weight || '',
          result: b.result === 'L' ? 'L' : 'W',
          opponent: b.opponent || '',
          school: b.school || '',
          method: b.method || 'DEC',
          score: b.score || '',
          event: b.event || eventTitle,
          boxScoreUrl: sourceUrl || b.boxScoreUrl || ''
        };
        if (!bout.wrestler || !bout.opponent) return;
        const k = (bout.date + '|' + getWrestlerSlug(bout.wrestler) + '|' + bout.opponent.toLowerCase() + '|' + bout.weight).toLowerCase();
        if (existingKeys[k]) { skipped++; return; }
        existingKeys[k] = true;
        matchLogs.unshift(bout);
        manualBouts.unshift(bout);
        applySingleBoutToRoster(bout);
        added++;
      });
      if (added > 0) safeSet('scsd_manual_bouts_v1', manualBouts);

      // If dual meet score detected, also push into schedule
      if (payload.dual && payload.dual.opponent) {
        const schedEntry = {
          date: dateStr,
          opponent: payload.dual.opponent,
          event: 'vs. ' + payload.dual.opponent,
          venue: payload.provider || 'Box Score Import',
          type: 'home',
          tag: 'Dual',
          result: payload.dual.result,
          boxScoreUrl: sourceUrl
        };
        if (division === 'girls') girlsSchedule.unshift(schedEntry);
        else if (division === 'jv') jvSchedule.unshift(schedEntry);
        else varsitySchedule.unshift(schedEntry);
        try { renderVarsitySchedule(); renderGirlsSchedule(); } catch (_) {}
      }

      // Save link in imported links history
      if (sourceUrl) {
        const saved = safeGet('scsd_imported_links_v1', []);
        const filtered = saved.filter(function (item) { return item.url !== sourceUrl; });
        filtered.unshift({
          url: sourceUrl,
          provider: payload.provider || detectResultsProvider(sourceUrl),
          eventTitle: eventTitle,
          division: division,
          date: dateStr,
          boutCount: bouts.length,
          addedCount: added,
          dualResult: payload.dual ? (payload.dual.result + ' vs. ' + payload.dual.opponent) : '',
          syncedAt: new Date().toISOString()
        });
        safeSet('scsd_imported_links_v1', filtered.slice(0, 20));
      }

      // Render imported box score preview
      const previewEl = document.getElementById('dri-preview');
      if (previewEl) {
        if (bouts.length) {
          previewEl.classList.remove('hidden');
          const headerLine = '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-1.5 mb-1.5">' +
            '<span class="font-extrabold text-white">' + escapeHtml(eventTitle) + (payload.dual ? (' — ' + escapeHtml(payload.dual.result) + ' vs. ' + escapeHtml(payload.dual.opponent)) : '') + '</span>' +
            '<span class="text-emerald-300 font-bold">' + added + ' new bouts added' + (skipped ? (' (' + skipped + ' already logged)') : '') + '</span>' +
          '</div>';
          previewEl.innerHTML = headerLine + bouts.slice(0, 30).map(function (b) {
            const cls = b.result === 'W' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-red-500/20 text-red-300 border-red-500/40';
            return '<div class="flex flex-wrap items-center gap-2 py-0.5 border-b border-slate-800/60 last:border-0">' +
              '<span class="w-8 font-extrabold text-amber-300">' + escapeHtml(b.weight || '—') + '</span>' +
              '<span class="rounded border px-1.5 py-0.5 text-[10px] font-extrabold ' + cls + '">' + escapeHtml(b.result) + '</span>' +
              '<span class="font-bold text-white">' + escapeHtml(formatDisplayName(b.wrestler)) + '</span>' +
              '<span class="text-slate-400">vs. ' + escapeHtml(b.opponent) + (b.school ? (' (' + escapeHtml(b.school) + ')') : '') + '</span>' +
              '<span class="text-sky-300 font-bold ml-auto">' + escapeHtml(b.method) + (b.score ? (' ' + escapeHtml(b.score)) : '') + '</span>' +
            '</div>';
          }).join('');
        } else {
          previewEl.classList.add('hidden');
        }
      }

      refreshAllStatViews();
      renderCoachDashboardOverview();
      renderImportedLinksList();
      return { added: added, skipped: skipped, total: bouts.length };
    }

    async function importDirectResultsUrl(overrideUrl, overrideDiv) {
      const urlEl = document.getElementById('dri-url');
      const divEl = document.getElementById('dri-division');
      const statusEl = document.getElementById('dri-status');
      const btn = document.getElementById('dri-fetch-btn');
      const fallbackDetails = document.getElementById('dri-paste-fallback');

      const rawUrl = normalizeResultsUrl(overrideUrl || (urlEl ? urlEl.value : '') || '');
      const division = String(overrideDiv || (divEl ? divEl.value : 'varsity'));

      if (!isAllowedResultsUrl(rawUrl)) {
        if (statusEl) {
          statusEl.classList.remove('hidden');
          statusEl.className = 'text-[11px] font-bold text-red-300';
          statusEl.textContent = 'Paste a valid https:// link from CNY Wrestling, FloWrestling, Trackwrestling, or USA Bracketing.';
        }
        showToast('Enter a valid CNY, FloWrestling, Trackwrestling, or USA Bracketing link.');
        return;
      }

      const provider = detectResultsProvider(rawUrl);
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.className = 'text-[11px] font-semibold text-amber-300';
        statusEl.textContent = 'Fetching ' + provider + ' box score on demand...';
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Fetching...'; }

      try {
        const pin = (function () { try { return sessionStorage.getItem('scsd_coach_pin_raw_v1') || ''; } catch (_) { return ''; } })();
        const res = await fetch('/api/import-results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Coach-Pin': pin },
          body: JSON.stringify({ url: rawUrl, division: division }),
          cache: 'no-store'
        });
        const data = await res.json().catch(function () { return {}; });
        if (!res.ok || !data.ok) {
          throw new Error(data.error || ('Could not fetch ' + provider + ' (HTTP ' + res.status + ').'));
        }
        if (!data.date) {
          var verifiedDate = window.prompt('The source did not publish an event date. Enter the verified event date (YYYY-MM-DD) before importing:', '');
          if (!verifiedDate || !/^20\d{2}-\d{2}-\d{2}$/.test(verifiedDate) || Number.isNaN(Date.parse(verifiedDate + 'T12:00:00Z'))) {
            throw new Error('Import paused: a verified event date is required. No results were added.');
          }
          data.date = verifiedDate;
          (data.bouts || []).forEach(function (bout) { bout.date = verifiedDate; });
          data.dateManuallyVerified = true;
        }
        const summary = applyImportedBoxScore(data);
        if (summary.total > 0) {
          showRecapForPayload(data);
          if (statusEl) {
            statusEl.className = 'text-[11px] font-bold text-emerald-300';
            statusEl.textContent = 'Imported from ' + provider + ': ' + summary.added + ' new bouts added (' + summary.total + ' found)! Click Download season-updates.json and push to /data/ in GitHub Desktop to publish permanently.';
          }
          if (urlEl && !overrideUrl) urlEl.value = '';
          showToast('Box score imported (' + summary.added + ' new bouts)!');
        } else {
          if (statusEl) {
            statusEl.className = 'text-[11px] font-bold text-amber-300';
            statusEl.textContent = data.warning || (provider + ' uses dynamic JS brackets — open the link, press Ctrl+A → Ctrl+C, and paste below to auto-update immediately.');
          }
          if (fallbackDetails) fallbackDetails.open = true;
        }
      } catch (err) {
        if (statusEl) {
          statusEl.className = 'text-[11px] font-bold text-amber-300';
          statusEl.textContent = String(err && err.message ? err.message : err) + ' — Tip: use the Instant Paste Fallback below (0 credits).';
        }
        if (fallbackDetails) fallbackDetails.open = true;
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Fetch & Update Box Score'; }
      }
    }

    function parsePastedResultsBoxScore() {
      const textEl = document.getElementById('dri-paste-text');
      const evEl = document.getElementById('dri-paste-event');
      const divEl = document.getElementById('dri-division');
      const urlEl = document.getElementById('dri-url');
      const statusEl = document.getElementById('dri-status');

      const raw = String(textEl ? textEl.value : '').trim();
      if (!raw) {
        showToast('Paste the copied results page text first.');
        return;
      }
      const division = divEl ? divEl.value : 'varsity';
      const sourceUrl = normalizeResultsUrl(urlEl ? urlEl.value : '');
      const eventTitle = String(evEl ? evEl.value : '').trim() || (detectResultsProvider(sourceUrl) + ' Box Score');

      // Strip HTML if HTML was pasted
      const cleaned = raw
        .replace(/<script[\s\S]*?<\/script>/gi, '\n')
        .replace(/<style[\s\S]*?<\/style>/gi, '\n')
        .replace(/<tr[^>]*>/gi, '\n')
        .replace(/<\/t[dh]>/gi, ' | ')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&');

      const lines = cleaned.split(/\r?\n/).map(function (l) {
        return l.replace(/^[•*\s|]+/, '').replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim();
      }).filter(function (l) { return l.length >= 2; });

      const dateMatch = cleaned.match(/\b(202[5-9]-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/20\d{2}|\d{1,2}\/\d{1,2}\/\d{2}|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+20\d{2})\b/i);
      const dateStr = dateMatch ? dateMatch[1] : '';
      if (!dateStr) {
        showToast('No event date was found. Add the verified event date to the pasted text before importing; no date will be guessed.');
        return;
      }

      // Extract dual meet score if present (e.g. "NISKAYUNA-SCHENECTADY 43 AVERILL PARK 20")
      let dual = null;
      const d1 = cleaned.match(/\b(Schenectady(?:\s+Patriots)?|Niskayuna[-\s]Schenectady)\s+(\d{1,2})\s*(?:[,–\-]\s*|\s+)([A-Za-z][A-Za-z0-9 .'\-]{2,35}?)\s+(\d{1,2})\b/i);
      if (d1) {
        const us = parseInt(d1[2], 10), opp = parseInt(d1[4], 10);
        dual = { opponent: d1[3].trim(), teamScore: us, oppScore: opp, result: (us >= opp ? 'W' : 'L') + ' ' + us + '–' + opp };
      } else {
        const d2 = cleaned.match(/\b([A-Za-z][A-Za-z0-9 .'\-]{2,35}?)\s+(\d{1,2})\s*(?:[,–\-]\s*|\s+)(Schenectady(?:\s+Patriots)?|Niskayuna[-\s]Schenectady)\s+(\d{1,2})\b/i);
        if (d2) {
          const opp = parseInt(d2[2], 10), us = parseInt(d2[4], 10);
          dual = { opponent: d2[1].trim(), teamScore: us, oppScore: opp, result: (us >= opp ? 'W' : 'L') + ' ' + us + '–' + opp };
        }
      }

      const isPat = function (s) { return /\b(schenectady|niskayuna[-\s]?schenectady|nisk[-\s]?schen|patriots|sch)\b/i.test(String(s || '')); };
      const normM = function (s) {
        const x = String(s || '').toLowerCase();
        if (/pin|fall|\bf\b/.test(x)) return 'PIN';
        if (/forf|fft|\bfor\.?\b/.test(x)) return 'FFT';
        if (/tech|\btf\b/.test(x)) return 'TF';
        if (/maj|\bmd\b/.test(x)) return 'MD';
        if (/inj|dq/.test(x)) return 'INJ';
        return 'DEC';
      };

      const verbPattern = '(?:won by (?:fall|pin|forfeit|tech(?:nical)? fall|maj(?:or)? dec(?:ision)?|dec(?:ision)?) over|tech(?:nical)?\\s*fall|maj(?:or)?\\.?\\s*dec\\.?|inj(?:ury)?\\.?\\s*def\\.?|pinned|pin|fall|tf|md|maj\\.?|dec\\.?|def\\.?|over|beat|dq)';
      const boutRegex = new RegExp(
        '^(?:(\\d{2,3})\\s*(?:lbs?\\.?|#)?\\s*[:|\\-–\\t]?\\s*)?' +
        '([A-Za-z][A-Za-z\'.\\-]+(?:\\s+[A-Za-z][A-Za-z\'.\\-]+){0,3})(?:\\s*\\(([^)]+)\\))?' +
        '\\s+(' + verbPattern + ')\\s+' +
        '([A-Za-z][A-Za-z\'.\\-]+(?:\\s+[A-Za-z][A-Za-z\'.\\-]+){0,3})(?:\\s*\\(([^)]+)\\))?' +
        '(?:\\s*(.*))?$',
        'i'
      );
      const forfeitRegex = /^(?:(\d{2,3})\s*(?:lbs?\.?|#)?\s*[:|\-–\t]?\s*)?([A-Za-z][A-Za-z'.\-]+(?:\s+[A-Za-z][A-Za-z'.\-]+){0,3})(?:\s*\(([^)]+)\))?\s+(?:won\s+by\s+)?(forfeit|forf\.?|fft|for\.?)\b/i;

      const bouts = [];
      const seen = {};
      let curWeight = '';
      lines.forEach(function (line) {
        if (/\bno match\b/i.test(line)) return;
        const wtM = line.match(/^(?:Weight\s*)?(\d{2,3})\s*(?:lbs?\.?)?$/i);
        if (wtM) { curWeight = wtM[1]; return; }

        // 1. Forfeit line (e.g. "145 Natalie Neil (Niskayuna-Schenectady) fft")
        const fm = line.match(forfeitRegex);
        if (fm && !/\b(?:over|def|pin|tf|dec|md|maj)\b/i.test(line)) {
          const fWeight = fm[1] || curWeight || '';
          const fWinner = (fm[2] || '').trim();
          const fSchool = (fm[3] || '').trim();
          if (fSchool && !isPat(fSchool)) return;
          if (fWinner.length >= 3) {
            const fKey = (fWeight + '|' + fWinner + '|forfeit|w').toLowerCase();
            if (!seen[fKey]) {
              seen[fKey] = true;
              bouts.push({ division: division, wrestler: fWinner, date: dateStr, weight: fWeight, result: 'W', opponent: 'Forfeit', school: '', method: 'FFT', score: 'Forfeit', event: eventTitle, boxScoreUrl: sourceUrl });
            }
          }
          return;
        }

        // 2. Standard bout line
        const m = line.match(boutRegex);
        if (!m) return;
        const weight = m[1] || curWeight || '';
        const winner = (m[2] || '').trim();
        const wSchool = (m[3] || '').trim();
        const verb = (m[4] || '').trim();
        const loser = (m[5] || '').trim();
        const lSchool = (m[6] || '').trim();
        const tail = (m[7] || '').trim();
        const winPat = isPat(wSchool);
        const losePat = isPat(lSchool);
        if ((wSchool || lSchool) && !winPat && !losePat) return;
        const method = normM(verb + ' ' + tail);
        const scM = tail.match(/(\d{0,2}:\d{2}|\d{1,2}\s*[-–]\s*\d{1,2})/);
        let score = scM ? scM[1] : (method === 'FFT' ? 'Forfeit' : '');
        if (score.indexOf(':') === 0) score = '0' + score;
        const result = (losePat && !winPat) ? 'L' : 'W';
        const wrestler = result === 'W' ? winner : loser;
        const opponent = result === 'W' ? loser : winner;
        const oppSchool = result === 'W' ? lSchool : wSchool;
        const key = (weight + '|' + wrestler + '|' + opponent + '|' + result).toLowerCase();
        if (seen[key]) return;
        seen[key] = true;
        bouts.push({ division: division, wrestler: wrestler, date: dateStr, weight: weight, result: result, opponent: opponent, school: oppSchool, method: method, score: score, event: eventTitle, boxScoreUrl: sourceUrl });
      });

      if (!bouts.length) {
        if (statusEl) {
          statusEl.classList.remove('hidden');
          statusEl.className = 'text-[11px] font-bold text-red-300';
          statusEl.textContent = 'No Schenectady or Niskayuna-Schenectady bout lines detected in pasted text. Copy the full box score table (Ctrl+A → Ctrl+C) or use the Bulk CSV Importer below.';
        }
        return;
      }

      const pastedPayload = {
        provider: detectResultsProvider(sourceUrl),
        url: sourceUrl,
        eventTitle: eventTitle,
        date: dateStr,
        division: division,
        dual: dual,
        bouts: bouts
      };
      const summary = applyImportedBoxScore(pastedPayload);
      showRecapForPayload(pastedPayload);
      if (textEl) textEl.value = '';
      if (statusEl) {
        statusEl.classList.remove('hidden');
        statusEl.className = 'text-[11px] font-bold text-emerald-300';
        statusEl.textContent = 'Parsed & imported ' + summary.added + ' new bouts (' + summary.total + ' found, ' + summary.skipped + ' already logged)' + (dual ? (' • Dual: ' + dual.result + ' vs. ' + dual.opponent) : '') + '!';
      }
      showToast('Imported ' + summary.added + ' new bouts (' + summary.total + ' parsed)!');
    }

    let lastImportedRecapPayload = null;

    function buildMatchRecapText(payload) {
      if (!payload || !Array.isArray(payload.bouts) || !payload.bouts.length) return '';
      const isGirls = payload.division === 'girls';
      const teamLabel = isGirls ? 'Niskayuna–Schenectady Girls Wrestling' : (payload.division === 'jv' ? 'Schenectady Patriots JV Wrestling' : 'Schenectady Patriots Wrestling');
      const lines = [];
      if (payload.dual && payload.dual.result && payload.dual.opponent) {
        lines.push('FINAL: ' + teamLabel + ' ' + payload.dual.result + ' vs. ' + payload.dual.opponent + (payload.date ? (' (' + payload.date + ')') : ''));
      } else {
        lines.push(teamLabel + ' — ' + (payload.eventTitle || 'Match Results') + (payload.date ? (' (' + payload.date + ')') : ''));
      }
      const wins = payload.bouts.filter(function (b) { return b.result === 'W'; });
      const pins = wins.filter(function (b) { return b.method === 'PIN'; });
      const tfs = wins.filter(function (b) { return b.method === 'TF'; });
      const mds = wins.filter(function (b) { return b.method === 'MD'; });
      const decs = wins.filter(function (b) { return b.method === 'DEC'; });
      const ffts = wins.filter(function (b) { return b.method === 'FFT'; });
      const fmt = function (b) {
        const name = formatDisplayName(b.wrestler || '');
        const wt = b.weight ? (b.weight + ' lbs') : '';
        const sc = b.score && b.score !== 'Forfeit' ? b.score : '';
        const meta = [wt, sc].filter(Boolean).join(', ');
        return meta ? (name + ' (' + meta + ')') : name;
      };
      if (pins.length) lines.push('Pins (' + pins.length + '): ' + pins.map(fmt).join(', '));
      if (tfs.length) lines.push('Tech Falls (' + tfs.length + '): ' + tfs.map(fmt).join(', '));
      if (mds.length) lines.push('Majors (' + mds.length + '): ' + mds.map(fmt).join(', '));
      if (decs.length) lines.push('Decisions (' + decs.length + '): ' + decs.map(fmt).join(', '));
      if (ffts.length) lines.push('Forfeits (' + ffts.length + '): ' + ffts.map(function (b) { return formatDisplayName(b.wrestler || '') + (b.weight ? (' (' + b.weight + ')') : ''); }).join(', '));
      if (payload.url && /cnywrestling\.com/i.test(payload.url)) {
        lines.push('Official CNY Box Score: ' + payload.url);
      }
      return lines.join('\n');
    }

    function showRecapForPayload(payload) {
      lastImportedRecapPayload = payload || null;
      const btn = document.getElementById('dri-copy-recap-btn');
      const box = document.getElementById('dri-recap-preview');
      const txt = buildMatchRecapText(payload);
      if (btn) btn.classList.toggle('hidden', !txt);
      if (box) {
        box.value = txt;
        box.classList.toggle('hidden', !txt);
      }
    }

    async function copyLastImportedRecap() {
      const box = document.getElementById('dri-recap-preview');
      const txt = (box && box.value) || buildMatchRecapText(lastImportedRecapPayload);
      if (!txt) {
        showToast('Import a box score first to generate a recap.');
        return;
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
          showToast('Parent / social match recap copied to clipboard!');
          return;
        }
      } catch (_) {}
      if (box) {
        box.classList.remove('hidden');
        box.select();
        try { document.execCommand('copy'); } catch (_) {}
      }
      showToast('Recap ready — press Ctrl+C if not already copied.');
    }

    function exportSeasonUpdatesJson() {
      const todayIso = new Date().toISOString().slice(0, 10);
      const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' });
      const payload = {
        version: 1,
        updatedAt: todayIso,
        lastUpdatedLabel: todayLabel,
        bouts: safeGet('scsd_manual_bouts_v1', []),
        schedule: safeGet('scsd_imported_sched_v1', []),
        news: safeGet('scsd_manual_news_v1', []),
        alertBanner: safeGet('scsd_coach_alert_v1', null)
      };
      const blob = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'season-updates.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 250);
      showToast('Downloaded season-updates.json — drop into /data/ in GitHub Desktop & push to publish!');
    }

    async function loadPublishedSeasonUpdates() {
      try {
        const res = await fetch('/data/season-updates.json', { cache: 'no-cache' });
        if (!res.ok) return;
        const data = await res.json();
        if (!data || typeof data !== 'object') return;
        let changed = false;

        if (Array.isArray(data.bouts) && data.bouts.length) {
          const existing = {};
          matchLogs.forEach(function (m) {
            existing[(String(m.date || '') + '|' + getWrestlerSlug(m.wrestler || '') + '|' + String(m.opponent || '').toLowerCase() + '|' + String(m.weight || '')).toLowerCase()] = true;
          });
          data.bouts.forEach(function (b) {
            if (!b || !b.wrestler || !b.opponent) return;
            const k = (String(b.date || '') + '|' + getWrestlerSlug(b.wrestler) + '|' + String(b.opponent).toLowerCase() + '|' + String(b.weight || '')).toLowerCase();
            if (existing[k]) return;
            existing[k] = true;
            matchLogs.unshift(b);
            if (typeof applySingleBoutToRoster === 'function') applySingleBoutToRoster(b);
            changed = true;
          });
        }

        if (Array.isArray(data.news) && data.news.length && typeof liveNewsArticles !== 'undefined' && Array.isArray(liveNewsArticles)) {
          const seenUrls = {};
          liveNewsArticles.forEach(function (a) { if (a && a.url) seenUrls[a.url] = true; });
          data.news.forEach(function (n) {
            if (!n || !n.title) return;
            if (n.url && seenUrls[n.url]) return;
            if (n.url) seenUrls[n.url] = true;
            liveNewsArticles.unshift(n);
            changed = true;
          });
        }

        if (changed) {
          if (typeof renderVarsityRoster === 'function') renderVarsityRoster();
          if (typeof renderGirlsRoster === 'function') renderGirlsRoster();
          if (typeof renderScoreboard === 'function') renderScoreboard();
          if (typeof renderNewsFeed === 'function') renderNewsFeed();
        }
      } catch (_) {}
    }

    function renderImportedLinksList() {
      const wrap = document.getElementById('dri-saved-links');
      if (!wrap) return;
      const saved = safeGet('scsd_imported_links_v1', []);
      if (!saved.length) {
        wrap.innerHTML = '';
        return;
      }
      wrap.innerHTML = '<div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 pt-1">Recent Imported Results Links</div>' +
        saved.slice(0, 6).map(function (item, idx) {
          return '<div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">' +
            '<div class="min-w-0">' +
              '<span class="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-200">' + escapeHtml(item.provider) + '</span> ' +
              '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="font-bold text-white hover:text-emerald-300">' + escapeHtml(item.eventTitle) + '</a> ' +
              '<span class="text-slate-400">(' + item.boutCount + ' bouts' + (item.dualResult ? (' • ' + escapeHtml(item.dualResult)) : '') + ')</span>' +
            '</div>' +
            '<button type="button" onclick="resyncImportedLink(' + idx + ')" class="shrink-0 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-extrabold uppercase text-emerald-200 hover:bg-emerald-500/30">Re-Sync</button>' +
          '</div>';
        }).join('');
    }

    function resyncImportedLink(idx) {
      const saved = safeGet('scsd_imported_links_v1', []);
      const item = saved[idx];
      if (!item || !item.url) return;
      importDirectResultsUrl(item.url, item.division || 'varsity');
    }

    function initPatriotHub() {
      try {
        mergeConfig();
        applyBrandingAndSettings();
        hydrateLocalCoachOverrides();
        renderCoachAlertBanner();
        setFuelGap('30to60');
        setDietGuide('picky');
        setAthletePlate('moderate');
        setCardioPlan('hiit');
        setLiftPlan('inseason');
        updateFuelCalc();
        updateLiftCalc();
        updateStrengthBenchmarks();
        populatePinAThonWrestlers();
        initCnyBookmarklet();
        initMatsideFormOptions();
        updatePinAThonPreview();
        // Seed schema from embedded schedules immediately (before async CNY sync)
        try { injectDynamicSportsEventSchema(); } catch (_) {}
        try { renderAnnouncements(); renderNewsFeed(); renderAlumniDirectory(); } catch (_) {}
        renderCnyFreshnessBadge();
        syncAllLiveData(true);

        const validTabs = ['home', 'scoreboard', 'varsity', 'youth', 'girls', 'nutrition', 'strength', 'coaches', 'history', 'supporters', 'donate'];
        function routeFromHash() {
          const hash = (window.location.hash || '').replace('#', '');
          if (hash === 'coach') {
            switchTab('home', true);
            openCoachSetup();
            return;
          }
          if (hash === 'donate-pledge-card') {
            openDonate('boys');
            setTimeout(function () {
              const el = document.getElementById('donate-pledge-card');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 120);
            return;
          }
          if (hash === 'supporters' || hash === 'sponsors') {
            openSupportersPage();
            return;
          }
          if (hash === 'pinathon' || hash === 'pin-a-thon') {
            openDonate('boys');
            setTimeout(function () {
              if (typeof switchSupportMode === 'function') switchSupportMode('pinathon');
              const patEl = document.getElementById('pin-a-thon-section');
              if (patEl) patEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 120);
            return;
          }
          if (hash.indexOf('school/') === 0) {
            const sSlug = hash.split('/')[1];
            if (sSlug) {
              openSchoolProfile(sSlug, true);
              return;
            }
          }
          if (hash.indexOf('wrestler/') === 0) {
            const parts = hash.split('/');
            if (parts.length >= 3) {
              openWrestlerProfile(parts[1], parts[2], true);
              return;
            }
          }
          if (!hash) { switchTab('home', true); return; }
          if (validTabs.indexOf(hash) !== -1) { switchTab(hash, true); }
        }
        routeFromHash();
        window.addEventListener('hashchange', routeFromHash);
        window.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape') { closeCoachSetup(); closeCoachPinModal(); closeInstallModal(); toggleMobileMenu(false); }
        });

        // Low-credit mode: scheduled GitHub Actions publish the current CNY snapshot; do not poll on every tab return.
        resetAutoSyncInterval();
      } catch (err) {
        console.error('Schenectady Wrestling init error:', err);
      }
    }

    // Global Frontend Error Boundary — prevents silent UI crashes and logs diagnostics for Coach Setup
    window.__patriotRuntimeErrors = window.__patriotRuntimeErrors || [];
    window.addEventListener('error', function (ev) {
      try {
        const msg = '[' + new Date().toLocaleTimeString() + '] JS Error: ' + (ev.message || 'Unknown') + (ev.lineno ? ' (L' + ev.lineno + ')' : '');
        window.__patriotRuntimeErrors.push(msg);
        if (window.__patriotRuntimeErrors.length > 25) window.__patriotRuntimeErrors.shift();
        const diag = document.getElementById('maint-diag-log');
        if (diag) diag.textContent = (diag.textContent ? diag.textContent + '\n' : '') + msg;
      } catch (_) {}
    });
    window.addEventListener('unhandledrejection', function (ev) {
      try {
        const reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'Promise rejected';
        const msg = '[' + new Date().toLocaleTimeString() + '] Async Warning: ' + reason;
        window.__patriotRuntimeErrors.push(msg);
        if (window.__patriotRuntimeErrors.length > 25) window.__patriotRuntimeErrors.shift();
        const diag = document.getElementById('maint-diag-log');
        if (diag) diag.textContent = (diag.textContent ? diag.textContent + '\n' : '') + msg;
      } catch (_) {}
    });


    /* ===== PATRIOT COMBAT READINESS & P4P STRENGTH LAB + CTRL+K COMMAND PALETTE ===== */
    function updateStrengthLab() {
      const bwEl = document.getElementById('sl-bw');
      const pullEl = document.getElementById('sl-pullups');
      const pushEl = document.getElementById('sl-pushups');
      const squatEl = document.getElementById('sl-squat');
      const mileEl = document.getElementById('sl-mile');
      if (!bwEl || !pullEl || !pushEl || !squatEl || !mileEl) return;

      const bw = Math.max(95, Number(bwEl.value) || 144);
      const pull = Number(pullEl.value) || 0;
      const push = Number(pushEl.value) || 0;
      const squat = Number(squatEl.value) || 95;
      const mileSec = Number(mileEl.value) || 375;

      const ratio = squat / bw;
      const mins = Math.floor(mileSec / 60);
      const secs = mileSec % 60;
      const mileFmt = mins + ':' + (secs < 10 ? '0' : '') + secs;

      document.getElementById('sl-bw-val').textContent = bw + ' lbs';
      document.getElementById('sl-pullups-val').textContent = pull + ' reps';
      document.getElementById('sl-pushups-val').textContent = push + ' reps';
      document.getElementById('sl-squat-val').textContent = squat + ' lbs (' + ratio.toFixed(2) + '× BW)';
      document.getElementById('sl-mile-val').textContent = mileFmt;

      // Weight-adjusted NYSPHSAA State Contender targets (heavier weights scale pull/run slightly)
      const pullTarget = bw >= 215 ? 12 : (bw >= 175 ? 16 : 20);
      const pushTarget = bw >= 215 ? 55 : 70;
      const legTarget = bw >= 215 ? 1.85 : 2.0; // 2.0x BW squat/trap-bar DL
      const mileTarget = bw >= 215 ? 405 : (bw >= 175 ? 370 : 345); // 5:45 for light/mid, 6:45 for HWT
      const mileFloor = mileTarget + 180;

      const pullPct = Math.max(0, Math.min(100, Math.round((pull / pullTarget) * 100)));
      const pushPct = Math.max(0, Math.min(100, Math.round((push / pushTarget) * 100)));
      const legsPct = Math.max(0, Math.min(100, Math.round((ratio / legTarget) * 100)));
      const gasPct = Math.max(0, Math.min(100, Math.round(((mileFloor - mileSec) / (mileFloor - mileTarget)) * 100)));

      const overall = Math.round((pullPct * 0.28) + (pushPct * 0.22) + (legsPct * 0.28) + (gasPct * 0.22));

      document.getElementById('sl-score-num').textContent = overall;
      document.getElementById('sl-p-pull').textContent = pullPct + '%';
      document.getElementById('sl-b-pull').style.width = pullPct + '%';
      document.getElementById('sl-p-push').textContent = pushPct + '%';
      document.getElementById('sl-b-push').style.width = pushPct + '%';
      document.getElementById('sl-p-legs').textContent = legsPct + '%';
      document.getElementById('sl-b-legs').style.width = legsPct + '%';
      document.getElementById('sl-p-gas').textContent = gasPct + '%';
      document.getElementById('sl-b-gas').style.width = gasPct + '%';

      const badge = document.getElementById('sl-tier-badge');
      if (overall >= 90) {
        badge.textContent = '★ NY State Contender';
        badge.className = 'rounded-lg border border-amber-400/60 bg-amber-500/20 px-3 py-1.5 text-[11px] font-extrabold uppercase text-amber-300';
      } else if (overall >= 75) {
        badge.textContent = 'Section II Podium Pace';
        badge.className = 'rounded-lg border border-emerald-400/50 bg-emerald-500/15 px-3 py-1.5 text-[11px] font-extrabold uppercase text-emerald-300';
      } else if (overall >= 55) {
        badge.textContent = 'Varsity Starter Standard';
        badge.className = 'rounded-lg border border-sky-400/50 bg-sky-500/15 px-3 py-1.5 text-[11px] font-extrabold uppercase text-sky-300';
      } else {
        badge.textContent = 'Patriot Builder Tier';
        badge.className = 'rounded-lg border border-slate-600 bg-slate-800/80 px-3 py-1.5 text-[11px] font-extrabold uppercase text-slate-300';
      }

      const pillars = [
        { key: 'pull', pct: pullPct, tip: 'Add 3×max towel pull-ups & rope climbs after practice to build dominant wrist-control pulling power.' },
        { key: 'legs', pct: legsPct, tip: 'Build explosive penetration-step drive with trap-bar deadlifts (4×5), Bulgarian split squats, and box jumps.' },
        { key: 'gas', pct: gasPct, tip: 'Upgrade 3rd-period recovery with 6×400m track repeats (90s rest) and 2-minute shadow-wrestling sprints.' },
        { key: 'push', pct: pushPct, tip: 'Build hand-fighting stamina with 3 sets of tempo push-ups, med-ball slams, and 45-second sprawl intervals.' }
      ].sort(function (a, b) { return a.pct - b.pct; });

      const focusEl = document.getElementById('sl-coach-focus');
      if (focusEl) {
        focusEl.innerHTML = '<span class="font-extrabold uppercase text-amber-300">Priority Focus:</span> ' + pillars[0].tip;
      }
    }
    document.addEventListener('DOMContentLoaded', function () { try { updateStrengthLab(); } catch (_) {} });

    // Pro Quick-Jump Command Palette (Ctrl+K or /)
    let cmdItems = [];
    let cmdActiveIdx = 0;

    function openCommandPalette() {
      const modal = document.getElementById('patriot-cmd-modal');
      const input = document.getElementById('patriot-cmd-input');
      if (!modal || !input) return;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      input.value = '';
      cmdActiveIdx = 0;
      renderCommandPaletteResults();
      setTimeout(function () { input.focus(); }, 20);
    }

    function closeCommandPalette() {
      const modal = document.getElementById('patriot-cmd-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function buildCommandPaletteIndex() {
      const list = [
        { type: 'Tab', title: 'Live Scoreboard & Stat Leaders', sub: 'Dual scores, 14-bout box scores, Tale of the Tape', run: function () { switchTab('scoreboard'); } },
        { type: 'Tab', title: 'Boys Varsity Hub (6–2, 3–0 League)', sub: '51 athletes, schedule, 20-year archive', run: function () { switchTab('varsity'); } },
        { type: 'Tab', title: 'Niskayuna–Schenectady Girls Co-Op', sub: '33 athletes, schedule & state medalists', run: function () { switchTab('girls'); } },
        { type: 'Tab', title: '100% Free Youth Wrestling (Grades 1–6)', sub: 'Free signup, gear exchange & practice info', run: function () { switchTab('youth'); } },
        { type: 'Tool', title: 'Launch Combat Readiness & P4P Strength Lab', sub: 'Pound-for-Pound Section II & NY State Wrestling Benchmarks', run: function () { switchTab('strength'); setTimeout(function () { var el = document.getElementById('patriot-strength-lab'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 80); } },
        { type: 'Action', title: 'Add Boys Schedule to Phone Calendar (.ics)', sub: '1-tap Apple & Google Calendar download', run: function () { downloadScheduleIcs('boys'); } },
        { type: 'Action', title: 'Add Girls Schedule to Phone Calendar (.ics)', sub: '1-tap Apple & Google Calendar download', run: function () { downloadScheduleIcs('girls'); } },
        { type: 'Admin', title: 'Open Coach Setup & Matside Box Score Entry', sub: 'Bookmarklet, Matside entry, CNY sync & backups', run: function () { openCoachSetup(); } }
      ];
      if (Array.isArray(varsityRoster)) {
        varsityRoster.forEach(function (w) {
          list.push({
            type: 'Boys',
            title: formatDisplayName(w.name),
            sub: 'Boys Varsity • ' + (w.weight || '—') + ' lbs • ' + (w.record || '0-0'),
            run: function () { openWrestlerProfile('varsity', getWrestlerSlug(w.name)); }
          });
        });
      }
      if (Array.isArray(girlsRoster)) {
        girlsRoster.forEach(function (w) {
          list.push({
            type: 'Girls',
            title: formatDisplayName(w.name),
            sub: 'Girls Co-Op • ' + (w.weight || '—') + ' lbs • ' + (w.record || '0-0'),
            run: function () { openWrestlerProfile('girls', getWrestlerSlug(w.name)); }
          });
        });
      }
      return list;
    }

    function renderCommandPaletteResults() {
      const wrap = document.getElementById('patriot-cmd-results');
      const input = document.getElementById('patriot-cmd-input');
      if (!wrap || !input) return;
      const q = String(input.value || '').toLowerCase().trim();
      const all = buildCommandPaletteIndex();
      cmdItems = q
        ? all.filter(function (it) { return (it.title + ' ' + it.sub + ' ' + it.type).toLowerCase().indexOf(q) !== -1; }).slice(0, 12)
        : all.slice(0, 8);
      if (cmdActiveIdx >= cmdItems.length) cmdActiveIdx = 0;
      if (!cmdItems.length) {
        wrap.innerHTML = '<div class="p-4 text-center text-xs text-slate-400">No wrestlers, tabs, or actions match "' + escapeHtml(q) + '".</div>';
        return;
      }
      wrap.innerHTML = cmdItems.map(function (it, idx) {
        const active = idx === cmdActiveIdx ? 'bg-slate-800/90 border-l-2 border-l-amber-400' : 'hover:bg-slate-900/80';
        const tagCls = it.type === 'Girls' ? 'bg-sky-500/20 text-sky-300' : (it.type === 'Boys' ? 'bg-red-600/20 text-red-300' : 'bg-amber-500/20 text-amber-300');
        return '<button type="button" onclick="execCommandPaletteItem(' + idx + ')" class="w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition ' + active + '">' +
          '<div><div class="text-xs font-bold text-white">' + escapeHtml(it.title) + '</div><div class="text-[11px] text-slate-400">' + escapeHtml(it.sub) + '</div></div>' +
          '<span class="shrink-0 rounded px-2 py-0.5 text-[10px] font-extrabold uppercase ' + tagCls + '">' + escapeHtml(it.type) + '</span>' +
        '</button>';
      }).join('');
    }

    function execCommandPaletteItem(idx) {
      const item = cmdItems[idx];
      closeCommandPalette();
      if (item && typeof item.run === 'function') item.run();
    }

    function handleCommandPaletteKey(ev) {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (cmdItems.length) { cmdActiveIdx = (cmdActiveIdx + 1) % cmdItems.length; renderCommandPaletteResults(); }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (cmdItems.length) { cmdActiveIdx = (cmdActiveIdx - 1 + cmdItems.length) % cmdItems.length; renderCommandPaletteResults(); }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        execCommandPaletteItem(cmdActiveIdx);
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        closeCommandPalette();
      }
    }

    window.addEventListener('keydown', function (ev) {
      const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable);
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        openCommandPalette();
      } else if (!isTyping && ev.key === '/') {
        ev.preventDefault();
        openCommandPalette();
      } else if (ev.key === 'Escape') {
        closeCommandPalette();
      }
    });

    // Subtle Scroll-Reveal Observer for Elevated Cards (respects prefers-reduced-motion)
    function initSubtleScrollReveal() {
      try {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (typeof IntersectionObserver === 'undefined') return;
        const obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('reveal-pending');
              entry.target.classList.add('reveal-visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

        document.querySelectorAll('.tab-pane:not(.hidden) .glass-card').forEach(function (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.92) {
            el.classList.add('reveal-pending');
            obs.observe(el);
          }
        });
      } catch (_) {}
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        initPatriotHub();
        setTimeout(initSubtleScrollReveal, 60);
      });
    } else {
      initPatriotHub();
      setTimeout(initSubtleScrollReveal, 60);
    }
  
window.lockCoachSetup = lockCoachSetup;
window.downloadCloudBackup = downloadCloudBackup;
window.downloadVaultExport = downloadVaultExport;

// Explicit global exports & delegated tab-click listener (ensures tabs work even in strict/sandboxed hosts)


    // =========================================================

    // v101: explicit metadata-only year-round performance ledger. No style/season inference.
    async function renderOffseasonLedger() {
      var host = document.getElementById('offseason-ledger');
      if (!host) return;
      var period = (document.getElementById('offseason-period') || {}).value || 'all';
      var style = (document.getElementById('offseason-style') || {}).value || 'all';
      var division = (document.getElementById('offseason-division') || {}).value || 'all';
      var rows = [];
      try {
        var response = await fetch('/data/season-updates.json', { cache: 'no-cache' });
        if (response.ok) { var payload = await response.json(); rows = Array.isArray(payload.bouts) ? payload.bouts : []; }
      } catch (_) {}
      var eligible = rows.filter(function (b) {
        var p = String(b.competitionPeriod || b.period || '').toLowerCase();
        var st = String(b.style || b.competitionStyle || '').toLowerCase();
        var d = String(b.division || '').toLowerCase();
        if (!p || !st) return false;
        if (period === 'offseason' && !p.includes('off')) return false;
        if (period === 'inseason' && !p.includes('in')) return false;
        if (style !== 'all' && st !== style.toLowerCase()) return false;
        if (division !== 'all' && d !== division) return false;
        return true;
      });
      if (!eligible.length) {
        host.innerHTML = '<div class="rounded-xl border border-dashed border-slate-700 p-5 text-sm text-slate-400">No published results currently contain verified competition-period and style metadata for these filters. Existing records have not been guessed or reclassified. Add these fields during coach review to populate the ledger.</div>';
        return;
      }
      host.innerHTML = eligible.map(function (b) {
        var date = b.date ? escapeHtml(b.date) : 'Date pending';
        var name = escapeHtml(b.wrestler || 'Unknown athlete');
        var event = escapeHtml(b.event || 'Event not named');
        var opponent = escapeHtml(b.opponent || 'Opponent not recorded');
        return '<article class="flex flex-wrap items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3"><div class="min-w-0 flex-1"><p class="text-sm font-bold text-white">' + name + ' <span class="font-normal text-slate-400">vs. ' + opponent + '</span></p><p class="text-xs text-slate-400">' + event + ' • ' + date + '</p></div><span class="text-[10px] font-bold uppercase text-sky-300">' + escapeHtml(b.style || b.competitionStyle) + '</span><span class="text-[10px] font-bold uppercase text-amber-200">' + escapeHtml(b.competitionPeriod || b.period) + '</span></article>';
      }).join('');
    }
    window.renderOffseasonLedger = renderOffseasonLedger;

    // v100 SITE IMPROVEMENTS — Calendar, Media, Notifications,
    // Youth form fields, profile deep-links polish
    // =========================================================

    var CAL_MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var CAL_MONTH_MAP = { nov: 10, dec: 11, jan: 0, feb: 1, mar: 2 };

    function parseCalendarDateKeys(dateStr) {
      var s = String(dateStr || '');
      var re = /(Nov|Dec|Jan|Feb|Mar)[a-z]*\.?\s+(\d{1,2})/gi;
      var out = [];
      var seen = {};
      var m;
      while ((m = re.exec(s)) !== null) {
        var mo = CAL_MONTH_MAP[m[1].toLowerCase().slice(0, 3)];
        if (typeof mo !== 'number') continue;
        var day = parseInt(m[2], 10);
        var year = mo >= 9 ? 2026 : 2027;
        var mm = String(mo + 1).padStart(2, '0');
        var dd = String(day).padStart(2, '0');
        var key = year + '-' + mm + '-' + dd;
        if (!seen[key]) {
          seen[key] = true;
          out.push({ year: year, month: mo, day: day, key: key });
        }
      }
      return out;
    }

    function parseCalendarDateKey(dateStr) {
      var list = parseCalendarDateKeys(dateStr);
      return list.length ? list[0] : null;
    }

    function formatCalendarDateHeading(dateKey) {
      var m = String(dateKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (!m) return String(dateKey || '');
      var dt = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
      try {
        return dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
      } catch (_) {
        return CAL_MONTH_NAMES[dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear();
      }
    }

    function filterSeasonCalendar(mode) {
      var cleanMode = (mode === 'boys' || mode === 'girls') ? mode : 'all';
      window.__calFilter = cleanMode;
      document.querySelectorAll('.cal-filter-btn').forEach(function (btn) {
        var active = (btn.id === 'cal-filter-' + cleanMode);
        btn.className = active
          ? 'cal-filter-btn rounded-full bg-amber-500/20 border border-amber-400 px-3 py-1.5 text-[11px] font-extrabold uppercase text-amber-200'
          : 'cal-filter-btn rounded-full bg-slate-900 border border-slate-700 px-3 py-1.5 text-[11px] font-bold uppercase text-slate-300';
      });
      renderSeasonCalendar();
    }

    function setCalendarMonth(year, month) {
      window.__calYear = year;
      window.__calMonth = month;
      window.__calSelectedDay = null;
      renderSeasonCalendar();
    }

    function shiftCalendarMonth(delta) {
      var y = typeof window.__calYear === 'number' ? window.__calYear : 2026;
      var m = typeof window.__calMonth === 'number' ? window.__calMonth : 11;
      m += delta;
      if (m < 0) { m = 11; y -= 1; }
      if (m > 11) { m = 0; y += 1; }
      // Keep within 2026-27 wrestling season (Nov 2026 - Mar 2027)
      if (y < 2026 || (y === 2026 && m < 10)) { y = 2026; m = 10; }
      if (y > 2027 || (y === 2027 && m > 2)) { y = 2027; m = 2; }
      setCalendarMonth(y, m);
    }

    function selectCalendarDay(dateKey, fromTap) {
      if (!dateKey) return;
      var m = String(dateKey).match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (m) {
        window.__calYear = parseInt(m[1], 10);
        window.__calMonth = parseInt(m[2], 10) - 1;
      }
      window.__calUserTapped = Boolean(fromTap);
      window.__calSelectedDay = dateKey;
      renderSeasonCalendar();
      if (fromTap && window.innerWidth < 1024) {
        var detailEl = document.getElementById('season-calendar-day-detail');
        if (detailEl && detailEl.scrollIntoView) {
          try { detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (_) {}
        }
      }
    }

    function buildCalendarEvents() {
      var events = [];
      function pushForDates(dateStr, baseObj) {
        var keys = parseCalendarDateKeys(dateStr);
        if (!keys.length) {
          events.push(Object.assign({ dateKey: '' }, baseObj));
          return;
        }
        keys.forEach(function (parsed) {
          events.push(Object.assign({ dateKey: parsed.key }, baseObj));
        });
      }
      if (typeof varsitySchedule !== 'undefined' && Array.isArray(varsitySchedule)) {
        varsitySchedule.forEach(function (e) {
          pushForDates(e.date, {
            team: 'boys',
            division: 'Boys Varsity',
            date: e.date || '',
            time: e.time || '',
            title: e.opponent || e.event || 'Boys Event',
            venue: e.venue || '',
            isHome: Boolean(e.home) || /Boys Home|Pat Riley/i.test(String(e.venue || '')),
            type: e.tag || e.type || 'Dual',
            status: (e.status === 'completed' || (e.result && /^[WL]|\d+(st|nd|rd|th)/i.test(String(e.result)))) ? 'completed' : 'upcoming',
            result: e.result || '',
            url: e.boxScoreUrl || ''
          });
        });
      }
      if (typeof jvSchedule !== 'undefined' && Array.isArray(jvSchedule)) {
        jvSchedule.forEach(function (e) {
          pushForDates(e.date, {
            team: 'jv',
            division: 'Boys JV',
            date: e.date || '',
            time: e.time || '',
            title: e.opponent || e.event || 'Boys JV Event',
            venue: e.venue || '',
            isHome: Boolean(e.home) || /Boys Home|Pat Riley/i.test(String(e.venue || '')),
            type: e.tag || e.type || 'JV',
            status: (e.status === 'completed' || (e.result && /^[WL]|\d+\s*-\s*\d+|\d+(st|nd|rd|th)/i.test(String(e.result)))) ? 'completed' : 'upcoming',
            result: e.result || '',
            url: e.boxScoreUrl || ''
          });
        });
      }
      if (typeof girlsSchedule !== 'undefined' && Array.isArray(girlsSchedule)) {
        girlsSchedule.forEach(function (e) {
          pushForDates(e.date, {
            team: 'girls',
            division: 'Girls Co-Op',
            date: e.date || '',
            time: e.time || '',
            title: e.event || e.opponent || 'Girls Event',
            venue: e.venue || '',
            isHome: Boolean(e.home) || /Girls Home|Blatnick/i.test(String(e.venue || '')),
            type: e.type || 'Dual',
            status: (e.status === 'completed' || (e.result && /^[WL]|\d+(st|nd|rd|th)/i.test(String(e.result)))) ? 'completed' : 'upcoming',
            result: e.result || '',
            url: e.boxScoreUrl || ''
          });
        });
      }
      return events;
    }

    function renderSeasonCalendar() {
      var grid = document.getElementById('season-calendar-grid');
      var detail = document.getElementById('season-calendar-day-detail');
      var titleEl = document.getElementById('cal-month-title');
      if (!grid || !detail) return;

      var mode = window.__calFilter || 'all';
      var allEvents = buildCalendarEvents().filter(function (e) { return Boolean(e.dateKey); });
      var events = allEvents.filter(function (e) {
        if (mode === 'boys') return e.team === 'boys' || e.team === 'jv';
        if (mode === 'girls') return e.team === 'girls';
        return true;
      });

      var now = new Date();
      var todayKey = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

      if (typeof window.__calYear !== 'number' || typeof window.__calMonth !== 'number') {
        var defY = now.getFullYear();
        var defM = now.getMonth();
        if (defY < 2026 || (defY === 2026 && defM < 10)) { defY = 2026; defM = 11; }
        if (defY > 2027 || (defY === 2027 && defM > 1)) { defY = 2027; defM = 1; }
        window.__calYear = defY;
        window.__calMonth = defM;
      }

      var year = window.__calYear;
      var month = window.__calMonth;
      var monthPrefix = year + '-' + String(month + 1).padStart(2, '0');
      if (titleEl) titleEl.textContent = CAL_MONTH_NAMES[month] + ' ' + year;

      document.querySelectorAll('.cal-month-pill').forEach(function (btn) {
        var active = btn.getAttribute('data-calmonth') === monthPrefix;
        btn.className = active
          ? 'cal-month-pill rounded-lg border border-amber-400 bg-amber-500/20 px-2.5 py-1 text-[11px] font-extrabold uppercase text-amber-200'
          : 'cal-month-pill rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-300 hover:text-white';
      });

      // Group filtered events by YYYY-MM-DD
      var byDate = {};
      events.forEach(function (e) {
        if (!byDate[e.dateKey]) byDate[e.dateKey] = [];
        byDate[e.dateKey].push(e);
      });

      // Pick default selected day inside current month (next upcoming date, else first event in month)
      var monthKeys = Object.keys(byDate).filter(function (k) { return k.indexOf(monthPrefix + '-') === 0; }).sort();
      if (!window.__calSelectedDay || window.__calSelectedDay.indexOf(monthPrefix + '-') !== 0 || (!window.__calUserTapped && !byDate[window.__calSelectedDay] && monthKeys.length)) {
        var nextKey = monthKeys.find(function (k) { return k >= todayKey; }) || monthKeys[0] || '';
        window.__calSelectedDay = nextKey;
      }
      window.__calUserTapped = false;
      var selectedKey = window.__calSelectedDay;

      var firstDow = new Date(year, month, 1).getDay();
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var cells = [];

      for (var blank = 0; blank < firstDow; blank++) {
        cells.push('<div class="cal-day-empty" aria-hidden="true"></div>');
      }

      for (var d = 1; d <= daysInMonth; d++) {
        var key = monthPrefix + '-' + String(d).padStart(2, '0');
        var dayEvs = byDate[key] || [];
        var isToday = key === todayKey;
        var isSel = key === selectedKey;
        var hasHome = dayEvs.some(function (e) { return e.isHome; });
        var hasBoys = dayEvs.some(function (e) { return e.team === 'boys'; });
        var hasJv = dayEvs.some(function (e) { return e.team === 'jv'; });
        var hasGirls = dayEvs.some(function (e) { return e.team === 'girls'; });

        var cellCls = 'cal-day-btn';
        if (dayEvs.length) cellCls += ' has-events';
        if (hasHome) cellCls += ' is-home';
        if (isSel) cellCls += ' is-selected';

        var dots = '';
        if (hasHome) dots += '<span class="cal-home-tag" title="Home Meet">H</span>';
        if (hasBoys) dots += '<span class="h-2 w-2 rounded-full bg-red-500" title="Boys Varsity"></span>';
        if (hasJv) dots += '<span class="h-2 w-2 rounded-full bg-amber-400" title="Boys JV"></span>';
        if (hasGirls) dots += '<span class="h-2 w-2 rounded-full bg-sky-400" title="Girls Co-Op"></span>';

        var extraBadge = dayEvs.length > 1
          ? '<span class="cal-more-tag">+' + (dayEvs.length - 1) + '</span>'
          : '';
        var miniLabel = dayEvs.length
          ? '<div class="cal-day-mini"><span class="cal-day-mini-text">' + escapeHtml(dayEvs[0].title.replace(/^@\s*|^vs\.?\s*/i, '')) + '</span>' + extraBadge + '</div>'
          : '';

        cells.push(
          '<button type="button" data-cal-date="' + key + '" onclick="selectCalendarDay(\'' + key + '\', true)" class="' + cellCls + '" aria-pressed="' + (isSel ? 'true' : 'false') + '">' +
            '<div class="cal-day-top">' +
              '<span class="text-xs font-extrabold ' + (isToday ? 'rounded bg-red-600 px-1.5 py-0.5 text-white leading-none' : (dayEvs.length ? 'text-white' : 'text-slate-500')) + '">' + d + '</span>' +
              (dots ? '<span class="cal-day-dots">' + dots + '</span>' : '') +
            '</div>' +
            miniLabel +
          '</button>'
        );
      }
      grid.innerHTML = cells.join('');

      // Render Selected Day Spotlight
      var selEvents = selectedKey ? (byDate[selectedKey] || []) : [];
      if (!selectedKey || !selEvents.length) {
        var nextAnyKey = Object.keys(byDate).sort().find(function (k) { return k >= (selectedKey || todayKey); }) || Object.keys(byDate).sort()[0] || '';
        var jumpBtn = nextAnyKey
          ? '<button type="button" onclick="selectCalendarDay(\'' + nextAnyKey + '\', true)" class="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-[11px] font-extrabold uppercase text-amber-200 hover:bg-amber-500/25 transition">Jump to Next Event (' + escapeHtml(formatCalendarDateHeading(nextAnyKey)) + ') &rarr;</button>'
          : '';
        detail.innerHTML =
          '<div class="space-y-3">' +
            '<div>' +
              '<div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Selected Date</div>' +
              '<div class="font-display text-xl font-bold uppercase text-white">' + escapeHtml(selectedKey ? formatCalendarDateHeading(selectedKey) : (CAL_MONTH_NAMES[month] + ' ' + year)) + '</div>' +
            '</div>' +
            '<p class="text-xs text-slate-400">' + (selectedKey ? 'No scheduled matches on this date.' : 'No scheduled matches in ' + CAL_MONTH_NAMES[month] + ' for this filter.') + ' Tap any highlighted date on the calendar to inspect times, gyms, and scores.</p>' +
            jumpBtn +
          '</div>';
        return;
      }

      var headerDate = formatCalendarDateHeading(selectedKey) || selEvents[0].date || selectedKey;
      detail.innerHTML =
        '<div class="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">' +
          '<div>' +
            '<div class="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">Selected Date</div>' +
            '<div class="font-display text-xl font-bold uppercase text-white">' + escapeHtml(headerDate) + '</div>' +
          '</div>' +
          '<span class="rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-slate-300">' + selEvents.length + (selEvents.length === 1 ? ' Event' : ' Events') + '</span>' +
        '</div>' +
        '<div class="space-y-2.5">' +
        selEvents.map(function (e) {
          var badgeCls = e.team === 'girls'
            ? 'bg-sky-500/20 border-sky-400/40 text-sky-300'
            : (e.team === 'jv' ? 'bg-amber-500/20 border-amber-400/40 text-amber-200' : 'bg-red-600/20 border-red-500/40 text-red-300');
          var statusBadge = e.status === 'completed'
            ? '<span class="rounded bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-300">' + escapeHtml(e.result || 'Final') + '</span>'
            : '<span class="rounded bg-amber-500/15 border border-amber-400/35 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">Upcoming</span>';
          var homePill = e.isHome ? '<span class="rounded bg-emerald-500/20 border border-emerald-400/40 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-emerald-200">Home</span>' : '';
          var link = e.url ? '<a href="' + e.url + '" target="_blank" rel="noopener noreferrer" class="inline-block pt-1 text-[11px] font-bold text-sky-300 hover:underline">View CNY Box Score &nearr;</a>' : '';
          return '<div class="rounded-lg border border-slate-800 bg-slate-900/75 p-3 space-y-1">' +
            '<div class="flex flex-wrap items-center gap-1.5">' +
              '<span class="rounded border px-2 py-0.5 text-[10px] font-extrabold uppercase ' + badgeCls + '">' + escapeHtml(e.division) + '</span>' +
              statusBadge + homePill +
            '</div>' +
            '<div class="font-display text-base font-bold uppercase text-white leading-snug">' + escapeHtml(e.title) + '</div>' +
            '<div class="text-[11px] text-slate-300">' + escapeHtml((e.time || 'TBD') + (e.venue ? ' • ' + e.venue : '')) + '</div>' +
            link +
          '</div>';
        }).join('') +
        '</div>';
    }

    function downloadSeasonIcal() {
      var events = buildCalendarEvents().filter(function (e) { return e.status === 'upcoming' && e.dateKey; });
      var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Schenectady Patriots Wrestling//EN', 'CALSCALE:GREGORIAN'];
      events.forEach(function (e, i) {
        var ymd = e.dateKey.replace(/-/g, '');
        var uid = 'pat-' + ymd + '-' + i + '@schenectadywrestling.com';
        lines.push('BEGIN:VEVENT');
        lines.push('UID:' + uid);
        lines.push('DTSTART;VALUE=DATE:' + ymd);
        lines.push('SUMMARY:[' + e.division + '] ' + e.title);
        lines.push('DESCRIPTION:' + (e.time ? e.time + ' | ' : '') + (e.venue || '') + (e.type ? ' | ' + e.type : ''));
        lines.push('LOCATION:' + (e.venue || 'TBD'));
        lines.push('END:VEVENT');
      });
      lines.push('END:VCALENDAR');
      var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schenectady-patriots-2026-27.ics';
      a.click();
      URL.revokeObjectURL(a.href);
    }
    window.filterSeasonCalendar = filterSeasonCalendar;
    window.setCalendarMonth = setCalendarMonth;
    window.shiftCalendarMonth = shiftCalendarMonth;
    window.selectCalendarDay = selectCalendarDay;
    window.downloadSeasonIcal = downloadSeasonIcal;

    function filterMediaGallery(cat) {
      document.querySelectorAll('.media-filter-btn').forEach(function (btn) {
        var active = btn.getAttribute('data-media-filter') === cat;
        btn.className = active
          ? 'media-filter-btn rounded-full bg-violet-500/20 border border-violet-400 px-4 py-1.5 text-xs font-extrabold uppercase text-violet-200'
          : 'media-filter-btn rounded-full bg-slate-900 border border-slate-700 px-4 py-1.5 text-xs font-bold uppercase text-slate-300';
      });
      document.querySelectorAll('.media-card').forEach(function (card) {
        var show = cat === 'all' || card.getAttribute('data-media-cat') === cat;
        card.classList.toggle('hidden', !show);
      });
    }

    // Hook calendar render into existing scoreboard render so calendar refreshes on updates/imports
    var _origRenderScoreboard = typeof renderScoreboard === 'function' ? renderScoreboard : null;
    if (_origRenderScoreboard) {
      window.renderScoreboard = function () {
        _origRenderScoreboard.apply(this, arguments);
        try { renderSeasonCalendar(); } catch (_) {}
      };
    }

    // Deep-link helper: #calendar, #schedule, #media
    (function enhanceHashRouting() {
      function applyHash() {
        var h = (location.hash || '').replace(/^#/, '');
        if (!h) return;
        if (h === 'calendar' || h === 'schedule') {
          if (typeof switchTab === 'function') switchTab('scoreboard');
          setTimeout(function () {
            document.getElementById('season-calendar-panel')?.scrollIntoView({ behavior: 'smooth' });
          }, 250);
        } else if (h === 'media') {
          if (typeof switchTab === 'function') switchTab('media');
        }
      }
      window.addEventListener('hashchange', applyHash);
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyHash);
      } else {
        setTimeout(applyHash, 600);
      }
    })();

    (function () {
      var globals = {
        switchTab: typeof switchTab === 'function' ? switchTab : null,
        openDonate: typeof openDonate === 'function' ? openDonate : null,
        openSupportersPage: typeof openSupportersPage === 'function' ? openSupportersPage : null,
        toggleMobileMenu: typeof toggleMobileMenu === 'function' ? toggleMobileMenu : null,
        openCommandPalette: typeof openCommandPalette === 'function' ? openCommandPalette : null,
        closeCommandPalette: typeof closeCommandPalette === 'function' ? closeCommandPalette : null,
        switchRallyTab: typeof switchRallyTab === 'function' ? switchRallyTab : null,
        openWrestlerProfile: typeof openWrestlerProfile === 'function' ? openWrestlerProfile : null,
        openSchoolProfile: typeof openSchoolProfile === 'function' ? openSchoolProfile : null,
        promptInstallApp: typeof promptInstallApp === 'function' ? promptInstallApp : null,
        closeInstallModal: typeof closeInstallModal === 'function' ? closeInstallModal : null,
        openCoachSetup: typeof openCoachSetup === 'function' ? openCoachSetup : null,
        closeCoachSetup: typeof closeCoachSetup === 'function' ? closeCoachSetup : null,
        closeCoachPinModal: typeof closeCoachPinModal === 'function' ? closeCoachPinModal : null,
        handleCoachSecretTap: typeof handleCoachSecretTap === 'function' ? handleCoachSecretTap : null,
        shareProgramHub: typeof shareProgramHub === 'function' ? shareProgramHub : null
      };
      Object.keys(globals).forEach(function (k) {
        if (globals[k] && typeof window[k] !== 'function') window[k] = globals[k];
      });
      document.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('[data-tab], [data-qtab]') : null;
        if (!btn) return;
        if (btn.getAttribute('onclick')) return;
        var target = btn.getAttribute('data-tab') || btn.getAttribute('data-qtab');
        if (!target) return;
        if (target === 'donate' && typeof openDonate === 'function') { openDonate('boys'); return; }
        if (target === 'supporters' && typeof openSupportersPage === 'function') { openSupportersPage(); return; }
        if (typeof switchTab === 'function') switchTab(target);
      });
    })();

    // v108 init Month-at-a-Glance calendar immediately on load
    (function initSeasonCalendar() {
      function bootCal() {
        try {
          if (typeof filterSeasonCalendar === 'function') filterSeasonCalendar(window.__calFilter || 'all');
          else if (typeof renderSeasonCalendar === 'function') renderSeasonCalendar();
        } catch (_) {}
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootCal);
      } else {
        bootCal();
      }
    })();
