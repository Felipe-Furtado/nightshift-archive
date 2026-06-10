// NIGHT SHIFT AT THE ARCHIVE — content corpus
// WNCB Channel 9, Hartwell, Ohio. Shut down March 1997.
// The truth: On the night of October 30, 1995, master control operator
// Edie Carver drove to the transmitter site because she had found an
// unlogged 3 A.M. broadcast hidden on tape WNCB-1029-B. Station manager
// Walt Brennan followed her and pushed her from the tower catwalk.
// Chief engineer Gil Mott falsified the maintenance log so the death
// would read as an accident. The unlogged broadcasts laundered airtime
// money into Brennan's shell company, WB Consulting.

const DATA = {

  meta: {
    station: "WNCB CHANNEL 9 — HARTWELL, OHIO",
    system: "ARCHIVUM/OS v2.4 — MIDWEST MEDIA PRESERVATION CO-OP",
    tapeCount: 412
  },

  // ---------------------------------------------------------------
  // TAPES — searchable by keyword (Her Story style).
  // `keys` are lowercase match terms. `locked` tapes need escalation.
  // ---------------------------------------------------------------
  tapes: [
    {
      id: "WNCB-1027-A",
      label: "NEWS 9 AT ELEVEN — OCT 27 1995",
      keys: ["news", "edie", "carver", "tower", "transmitter", "halloween", "sandy", "okafor", "weather", "maintenance"],
      body: `[NEWS 9 AT ELEVEN — AIR CHECK — 10/27/95]

SANDY OKAFOR: ...and the county fair board says the haunted hayride will go ahead despite the rain. Finally tonight — if your picture's been fuzzy this week, here's why. Engineering crews are doing maintenance up at the Channel 9 transmitter tower out on Route 9. Our own Edie Carver shot this from the base of the tower this afternoon.

[FIELD AUDIO]

EDIE CARVER (off camera): How high up does the catwalk go, Gil?

GIL MOTT: Hundred and ten feet to the first platform. Don't worry, that railing's solid — I torqued every bolt on it myself last week. I'd sleep on that catwalk.

EDIE CARVER (laughing): I'll take your word for it.

SANDY OKAFOR: Maintenance wraps up this weekend. For all of us at News 9 — goodnight, Hartwell.

[END OF AIR CHECK]`
    },
    {
      id: "WNCB-1028-S",
      label: "STAFF MTG (PARTIAL) — OCT 28 1995",
      keys: ["meeting", "walt", "brennan", "log", "logs", "discrepancy", "discrepancies", "edie", "carver", "overnight", "dead air", "three", "3 am"],
      body: `[CONFERENCE ROOM — SOMEONE LEFT A DECK RECORDING — 10/28/95]

WALT BRENNAN: ...which is why fourth quarter looks how it looks. Anything else? No? Great—

EDIE CARVER: One thing. The overnight broadcast logs. There's a gap most nights, three to four A.M. Log says dead air for maintenance, but I pulled the transmitter power readings and we're at full power. We're putting SOMETHING out. I'd like to know what I'm operating.

WALT BRENNAN: It's test pattern and engineering feeds, Edie. It's logged the way corporate wants it logged.

EDIE CARVER: Then why isn't it on the master log? I sign that log. My name is on—

WALT BRENNAN: Your name is on a paycheck this station can barely cover. Leave the discrepancies to management. Meeting's over.

[CHAIRS. DOOR. TAPE HISS.]

GIL MOTT (quiet, close to mic): Edie. Drop it. Please.

[END OF RECORDING]`
    },
    {
      id: "WNCB-1029-A",
      label: "M*A*S*H RERUN BLOCK — OCT 29 1995 (REEL A)",
      keys: ["rerun", "mash", "m*a*s*h", "syndication", "reel"],
      body: `[SYNDICATED RERUN BLOCK — REEL A — 10/29/95]

Standard syndication content. Two episodes, commercial breaks intact: Hartwell Ford, Vlasic, the Carpet Barn on Route 20.

Nothing unusual on this reel.

[ARCHIVIST NOTE: shelf pairs this with REEL B. Reel B was filed out of sequence — found on the bottom shelf behind the weather archives.]`
    },
    {
      id: "WNCB-1029-B",
      label: "M*A*S*H RERUN BLOCK — OCT 29 1995 (REEL B)",
      keys: ["rerun", "mash", "m*a*s*h", "reel", "clearwater", "wellness", "3 am", "three", "unlogged", "infomercial", "b reel", "account"],
      body: `[LABELED: SYNDICATED RERUN BLOCK — REEL B — 10/29/95]
[CONTENT DOES NOT MATCH LABEL]

[TIMECODE 03:00:00 — NO STATION ID — NO SLATE]

ANNOUNCER (slow, flat, wrong cadence): Good morning. You are watching the Clearwater Wellness Hour. Clearwater understands that you are tired. Clearwater understands that you have been tired for a long time.

[STILL IMAGE: a lake. The water does not move for eleven minutes.]

ANNOUNCER: To order, remit payment to the account number shown on your screen. Do not call the station. The station is not aware of this broadcast. [PAUSE] To order, remit payment to the account number shown on your screen.

[THE ACCOUNT NUMBER ONSCREEN IS A HARTWELL SAVINGS & TRUST ACCOUNT, #00-441-7]

[TIMECODE 03:58:51 — SIGNAL CUTS TO TEST PATTERN]

[END OF REEL]`
    },
    {
      id: "WNCB-1030-E",
      label: "UNLABELED CASSETTE (EDIE'S DESK)",
      keys: ["edie", "carver", "memo", "desk", "b reel", "insurance", "if anything happens", "unlogged", "walt", "brennan"],
      body: `[AUDIO CASSETTE — RECOVERED FROM E. CARVER'S DESK DRAWER — UNDATED, LIKELY 10/30/95]

EDIE CARVER: Okay. It's — it's about midnight, October thirtieth. This is Edie Carver and this tape is my insurance.

The three A.M. block isn't dead air. I found where it goes — it's being dubbed onto the syndication shelf, hidden as reruns. Look at the B reels. The money on screen goes somewhere, and I think I know whose account it is, because I've seen that number before, on an invoice Frances flagged.

I told Walt I'd take it to the FCC if he didn't come clean to the owners. He asked me to meet him and "look at the equipment" at the transmitter site tonight, after sign-off, said he'd explain everything. Gil says the site's safe, the railing's solid, so fine. I'm taking the B reel with me. Copy stays here.

If anything happens to me: look at the three A.M. block. Look at the B reels.

[CLICK]`
    },
    {
      id: "WNCB-1031-N",
      label: "NEWS 9 SPECIAL REPORT — OCT 31 1995",
      keys: ["news", "edie", "carver", "death", "accident", "fell", "catwalk", "railing", "sheriff", "tower", "transmitter", "mourns"],
      body: `[NEWS 9 SPECIAL REPORT — 10/31/95]

SANDY OKAFOR (visibly shaken): A terrible morning here at Channel 9. Our colleague and friend, master control operator Edith "Edie" Carver, was found dead early this morning at the station's transmitter site on Route 9. The Crown County Sheriff says Edie fell from the tower catwalk, where a section of safety railing had been removed for repairs.

Station manager Walt Brennan released a statement calling Edie, quote, "the most dedicated employee this station ever had," and asking why she was at the site alone at night, against station policy.

Chief engineer Gilbert Mott declined to comment.

Edie Carver was thirty-four years old. She ran the overnight board for nine years. She signed every log.

[SANDY PAUSES — SEVEN SECONDS OF SILENCE — THIS AIRED]

For News 9... goodnight, Hartwell.`
    },
    {
      id: "WNCB-1030-P",
      label: "HALLOWEEN PROMO SESSION — OCT 30 1995",
      keys: ["halloween", "promo", "sandy", "okafor", "ray", "dietz", "parking", "studio"],
      body: `[PROMO RECORDING SESSION — STUDIO B — AFTERNOON 10/30/95]

SANDY OKAFOR: "Stay tuned for News 9's FRIGHT NIGHT—" no, hang on, my eyeline's off. Ray, can you kill that work light?

RAY DIETZ: Not my department, Miss Okafor. I'm security, not a grip. [LAUGHTER] I'll get it.

SANDY OKAFOR: Thanks, hon. Hey, you working the gate tonight?

RAY DIETZ: Midnight to eight, same as ever. Me and a thermos against the forces of darkness.

SANDY OKAFOR: Write down who comes and goes, Ray. Halloween eve. The ghouls come out.

RAY DIETZ: Miss Okafor, I write down EVERYTHING. That's the one part of this job I'm good at.

[SESSION CONTINUES — NOTHING FURTHER OF NOTE]`
    },
    {
      id: "WNCB-1101-R",
      label: "RAW FIELD TAPE — SHERIFF PRESSER — NOV 1 1995",
      keys: ["sheriff", "presser", "ruled", "accident", "railing", "catwalk", "investigation", "wrench", "repair"],
      body: `[RAW FIELD TAPE — CROWN COUNTY SHERIFF'S DEPT — 11/1/95]

SHERIFF DAWES: ...preliminary finding is accidental death. The victim accessed the catwalk at night, unaware a railing section was out for repair. The engineering log shows the railing was removed October twenty-eighth.

REPORTER (off): Sheriff, who removed it?

SHERIFF DAWES: Station's chief engineer signed the log. Routine repair.

[CAMERA KEEPS ROLLING AFTER PRESSER — CREW PACKING UP]

CAMERAMAN (low): Didn't we shoot up there Friday? The twenty-seventh? Railing was fine. Guy said he'd sleep on it.

REPORTER (low): Log says what the log says. Drop it, we got a deadline.

[END OF TAPE]`
    },
    {
      id: "WNCB-1030-G",
      label: "GATE CAMERA AUDIO — NIGHT OF OCT 30 1995",
      keys: ["gate", "security", "camera", "night", "walt", "brennan", "car", "lincoln", "ray", "dietz"],
      locked: 2,
      lockedLabel: "[REEL DAMAGED — MAGNETIC RESTORATION IN PROGRESS — CHECK BACK LATER]",
      body: `[GATE CAMERA — AUDIO TRACK ONLY — VIDEO UNRECOVERABLE — 10/30/95]

[01:12 A.M.] [VEHICLE. GATE LIFTS.]
RAY DIETZ: Evening, Miss Carver. Late one?
EDIE CARVER: Equipment check at the site. Won't be long, Ray.

[01:41 A.M.] [SECOND VEHICLE. ENGINE IDLES. GATE LIFTS WITHOUT STOPPING AT THE BOOTH.]
RAY DIETZ (to himself): ...and that's Mr. Brennan's Lincoln. Doesn't wave. Never waves.

[03:55 A.M.] [VEHICLE EXITS. SPEED.]
RAY DIETZ (to himself): Forty in a ten, Mr. Brennan. Hell of a hurry.

[06:14 A.M.] [DISTANT SIRENS ON RECORDING]

[END OF RECOVERED AUDIO]`
    },
    {
      id: "WNCB-0000-X",
      label: "TAPE WITHOUT A SHELF CODE",
      keys: ["signalmaster", "static", "x", "unknown", "watch", "watching"],
      locked: 3,
      lockedLabel: "[NO SHELF CODE — TAPE REFUSES INDEXING — CHECK BACK LATER]",
      body: `[NO SLATE. NO DATE. THE TIMECODE RUNS BACKWARDS.]

[A TEST PATTERN, BUT THE COLORS ARE IN THE WRONG ORDER.]

VOICE (synthesized, or very tired): You are watching the overnight block. The overnight block is watching back. She signed every log. Someone should sign hers.

Finish the case file, archivists. The transmitter never really shut down.

[TIMECODE REACHES 00:00:00 AND THE TAPE IS BLANK FROM HERE]`
    }
  ],

  // ---------------------------------------------------------------
  // DOCUMENTS — split by role. OPERATOR = station ops paperwork.
  // AUDITOR = personnel, financial, legal.
  // ---------------------------------------------------------------
  docs: {
    operator: [
      {
        id: "DOC-WO",
        title: "WORK ORDER — MIDWEST MEDIA PRESERVATION CO-OP",
        body: `WORK ORDER #2026-0610
CLIENT: Crown County Historical Society
SITE: WNCB Channel 9 tape archive (remote terminal access)
SHIFT: Overnight. Two (2) archivists assigned: OPERATOR + AUDITOR.

SCOPE: Digitize and index surviving tapes and station records prior to
building demolition. Flag anything of historical interest.

NOTE FROM THE SOCIETY: "There are stories about this station. Locals
won't go near the transmitter site on Route 9. We are paying you to
index tapes, not to chase stories. That said — if you find anything
about the Carver girl, the family would finally like to know.
Try searching the deck for HALLOWEEN, or for CARVER."`
      },
      {
        id: "DOC-BLOG",
        title: "MASTER BROADCAST LOG — WEEK OF OCT 23–30, 1995",
        body: `MASTER BROADCAST LOG (EXCERPT)
Operator of record, overnights: E. CARVER

OCT 29 — 02:00 sign-off / test pattern
OCT 29 — 03:00–04:00  "DEAD AIR — ENGINEERING MAINTENANCE" (entry initialed W.B., not E.C.)
OCT 29 — TRANSMITTER POWER READING, 03:00–04:00: 100% — FULL POWER
OCT 30 — 03:00–04:00  "DEAD AIR — ENGINEERING MAINTENANCE" (entry initialed W.B.)
OCT 30 — TRANSMITTER POWER READING: 100% — FULL POWER

MARGIN NOTE (E. Carver's handwriting):
"Dead air at full power?? We are broadcasting SOMETHING.
Where do the dubs go? Check the syndication shelf — B reels."`
      },
      {
        id: "DOC-MLOG",
        title: "ENGINEERING MAINTENANCE LOG — OCT 1995",
        body: `ENGINEERING MAINTENANCE LOG — TRANSMITTER SITE, ROUTE 9
Chief Engineer: G. MOTT

OCT 14 — Catwalk railing inspection. All sections torqued + passed. G.M.
OCT 27 — News crew on site for tower story. Site nominal. G.M.
OCT 28 — Catwalk railing section C REMOVED FOR REPAIR. Hazard
         flagged. G.M.

[ARCHIVIST NOTE: the OCT 28 entry is in different ink, crammed between
lines, and the page was re-stapled. Every other page is stapled once.
This page has five staple holes.]`
      },
      {
        id: "DOC-MEMO",
        title: "STATION MEMO — W. BRENNAN — OCT 18 1995",
        body: `FROM THE DESK OF WALT BRENNAN — STATION MANAGER

TO: All staff
RE: Tape library

Effective immediately, NO ONE reorganizes, audits, or "tidies" the
syndication shelf. The rerun reels are filed the way distribution
requires. This means you, master control. Operators run the board;
management runs the library.

Anyone with concerns about logging practices brings them to ME,
in person, off the record. Not to the owners. Not to Frances.
We are a family here. Families keep their books closed.

— W.B.`
      }
    ],
    auditor: [
      {
        id: "DOC-PERS",
        title: "PERSONNEL SUMMARIES + STATED WHEREABOUTS (SHERIFF INTAKE)",
        body: `CROWN COUNTY SHERIFF — INTAKE INTERVIEWS, 10/31/95 (SUMMARY)

WALT BRENNAN, 51 — Station Manager, 11 yrs. States he was AT HOME
  ASLEEP from midnight. No corroboration. Cooperative, talkative.
EDITH CARVER, 34 (DECEASED) — Master control, 9 yrs. Spotless record.
GILBERT MOTT, 58 — Chief Engineer, 22 yrs. States he was home. Asked
  twice whether the railing log "looked right to us." Nervous.
SANDRA OKAFOR, 38 — Anchor. On air until 11:35 PM, then Lannigan's
  Bar with crew until 2 AM. Corroborated by nine people.
RAY DIETZ, 61 — Night security. On post at gate booth midnight–8 AM.
  Offered his gate notebook to the deputy. DEPUTY DECLINED TO TAKE IT
  ("accident, not needed").
FRANCES HOLT, 29 — Bookkeeper, owner's daughter. Home. States she had
  flagged "invoice irregularities" to Brennan in September.`
      },
      {
        id: "DOC-LEDGER",
        title: "ACCOUNTS LEDGER (FLAGGED PAGES) — F. HOLT",
        body: `WNCB ACCOUNTS — PAGES FLAGGED BY F. HOLT, SEPT–OCT 1995

RECEIVABLE: "CLEARWATER WELLNESS LTD." — airtime, overnight block.
  Paid monthly, CASH EQUIVALENT, to Hartwell Savings & Trust #00-441-7.
  PROBLEM (F.H.): account #00-441-7 is NOT a station account.

PAYABLE: "WB CONSULTING" — 'signal consulting services,' $4,200/mo.
  PROBLEM (F.H.): WB Consulting registered to a P.O. box. The
  registration signature matches W. Brennan's. Same account: #00-441-7.

F.H. MARGIN NOTE: "Walt says corporate approved both. Corporate has
never heard of either. Telling Dad after the holidays."

[ARCHIVIST NOTE: she never did. Station sold March '97.]`
      },
      {
        id: "DOC-INC",
        title: "SHERIFF'S INCIDENT REPORT #95-1187 (CLOSED)",
        body: `CROWN COUNTY SHERIFF — INCIDENT #95-1187 — CLOSED: ACCIDENTAL

DECEDENT: Carver, Edith M., found 06:40 10/31/95 at base of tower,
transmitter site, Route 9. Fall of approx. 110 ft from catwalk.

FINDINGS: Catwalk railing section C absent (per engineering log,
removed 10/28 for repair). No witnesses. Decedent on site alone,
contrary to station policy, reason unknown.

EVIDENCE COLLECTED: None retained. Personal effects returned to
family. NOTE: family states decedent's shoulder bag was recovered
EMPTY. Family insists she "never went anywhere without her tapes."
No tapes found at scene.

DET. NOTE (handwritten): "Mgr Brennan called twice asking when we'd
close the file. Pushy. But no physical indicators of foul play and
the log explains the railing. Closing."`
      },
      {
        id: "DOC-MAIL",
        title: "RECOVERED INTERNAL MAIL — OCT 1995",
        body: `RECOVERED FROM STATION MAIL SPIKE + DESK DRAWERS

(1) 10/29 — E. CARVER to G. MOTT (note, handwritten):
"Gil — you told the camera the railing was SOLID on the 27th. Now the
log says it came out on the 28th? Which is it? What did Walt ask you
to do? You're better than him. — E."

(2) UNSENT DRAFT, G. MOTT's desk (handwritten, crossed out):
"Edie — I have two years to my pension. He didn't say why he needed
the log to read that way, and I didn't ask, and that's the truth.
Please stop asking me. Please."
[ENTIRE NOTE CROSSED OUT. NEVER DELIVERED.]

(3) 10/30 — W. BRENNAN to E. CARVER (typed, initialed):
"Edie — you win. Meet me at the site after sign-off tonight and I'll
walk you through the overnight arrangement myself. Bring what you
found. Just us — this stays off the record until you hear me out. W.B."`
      }
    ]
  },

  // ---------------------------------------------------------------
  // CASE FILE — fill-in-the-blank deduction (Golden Idol style).
  // Each statement has blanks; each blank has the correct token id.
  // Feedback is per-statement: "N of M correct."
  // ---------------------------------------------------------------
  caseFile: {
    intro: "CROWN COUNTY HISTORICAL SOCIETY — COLD CASE ADDENDUM. Complete every statement. The Society will accept nothing less than the truth.",
    statements: [
      {
        id: "s1",
        text: "After midnight on October 31, 1995, {0} drove to {1} to meet {2}.",
        blanks: ["edie", "site", "walt"]
      },
      {
        id: "s2",
        text: "She went because she had discovered {0} hidden on tape {1}, and threatened to expose it.",
        blanks: ["unlogged", "reelb"]
      },
      {
        id: "s3",
        text: "The overnight broadcasts existed to move money: airtime cash flowed through account #00-441-7 into {0}, a shell company belonging to {1}.",
        blanks: ["wbconsulting", "walt"]
      },
      {
        id: "s4",
        text: "On the catwalk, {0} killed her — she was {1}.",
        blanks: ["walt", "pushed"]
      },
      {
        id: "s5",
        text: "It passed for an accident because {0} falsified {1} to say the railing was already gone.",
        blanks: ["gil", "mlog"]
      },
      {
        id: "s6",
        text: "The proof she carried that night was never found, but her copy survived: the recording on {0}, recovered from {1}.",
        blanks: ["cassette", "desk"]
      }
    ],
    // word bank: correct answers + decoys, shuffled at render
    tokens: [
      { id: "edie", label: "Edie Carver" },
      { id: "walt", label: "Walt Brennan" },
      { id: "gil", label: "Gil Mott" },
      { id: "sandy", label: "Sandy Okafor" },
      { id: "ray", label: "Ray Dietz" },
      { id: "frances", label: "Frances Holt" },
      { id: "site", label: "the transmitter site" },
      { id: "studio", label: "Studio B" },
      { id: "gate", label: "the gate booth" },
      { id: "unlogged", label: "an unlogged 3 A.M. broadcast" },
      { id: "affair", label: "evidence of an affair" },
      { id: "theft", label: "stolen equipment" },
      { id: "reelb", label: "WNCB-1029-B" },
      { id: "reela", label: "WNCB-1029-A" },
      { id: "promo", label: "WNCB-1030-P" },
      { id: "wbconsulting", label: "WB Consulting" },
      { id: "clearwater", label: "Clearwater Wellness Ltd." },
      { id: "historical", label: "the Historical Society" },
      { id: "pushed", label: "pushed from the catwalk" },
      { id: "electrocuted", label: "electrocuted at the panel" },
      { id: "struck", label: "struck with a wrench" },
      { id: "mlog", label: "the maintenance log" },
      { id: "blog", label: "the broadcast log" },
      { id: "ledger", label: "the accounts ledger" },
      { id: "cassette", label: "the unlabeled cassette" },
      { id: "gatecam", label: "the gate camera reel" },
      { id: "desk", label: "Edie's desk drawer" },
      { id: "bag", label: "her shoulder bag" }
    ]
  },

  // ---------------------------------------------------------------
  // SIGNALMASTER intrusions, by escalation level
  // ---------------------------------------------------------------
  signalmaster: {
    1: "UNREGISTERED USER 'SIGNALMASTER' HAS CONNECTED TO THIS TERMINAL.\n\n> you two work well together. she worked alone.\n> ask the tapes about the RAILING.",
    2: "SIGNALMASTER:\n\n> the deck has finished restoring a damaged reel.\n> search the deck for GATE. ray wrote down everything.\n> management runs the library. operators run the truth.",
    3: "SIGNALMASTER:\n\n> one tape left. it has no shelf code. search for X.\n> finish the case file. sign her log.\n> the transmitter never really shut down."
  },

  ending: {
    confirm: "THE SOCIETY HAS REVIEWED YOUR ADDENDUM.\n\nEvery statement verified against the record. Case #95-1187 is reopened as a homicide. Thirty-one years late, the log is finally signed correctly.",
    final: `[SIGNAL ACQUIRED — SOURCE: ROUTE 9 — THIS SHOULD NOT BE POSSIBLE]

A test pattern. Then a master control room, on grainy black and white.
A woman sits at the board. She turns the operator's chair toward
the camera. You cannot make out her face, but she is not tired anymore.

She picks up the pen. She signs the log.

EDIE CARVER ran the overnight board for nine years. She signed every
log but the last one. Tonight the record is complete.

The screen holds on the empty chair for a long time.
Then, in the corner, in white block letters:

  THANK YOU, ARCHIVISTS.
  TRANSMISSION ENDS.

[WNCB CHANNEL 9 — OFF AIR — FOREVER, PROBABLY]

★ NIGHT SHIFT AT THE ARCHIVE ★
You solved it together. That was the point.`
  }
};
