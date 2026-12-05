// ==========================================
// CONFIGURAÇÕES PRINCIPAIS — SAMUKA VARIEDADES
// ==========================================
const SUPABASE_URL = "https://zsphytpvqbowyqvisjzx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_tFR5sNN1aFgHNiVV7z6Vrw_a45uts6m";
const CHAVE_PIX_LOJA = "92995074051";

const CHAVE_PRIMEIRA_VEZ_AUTH = "samuka_auth_ja_visitou";
const CHAVE_CARRINHO = "samuka_carrinho_v1";
const CHAVE_ACAO_APOS_AUTH = "samuka_acao_apos_auth";

const PRODUTOS_COM_ILUSTRACAO_NOVA = new Set(["19", "28", "29", "78", "120", "137", "142", "149", "152"]);

const TIPOS_ILUSTRACAO_POR_ID = Object.freeze({
  "19": "toothbrush",
  "28": "reindeer",
  "29": "ornament",
  "78": "lights",
  "120": "earrings",
  "137": "star",
  "142": "card",
  "149": "earphones",
  "152": "rubik"
});

const DESENHOS_PRODUTO = Object.freeze({
  perfume: `<rect x="38" y="34" width="44" height="66" rx="9" fill="{light}"/><rect x="47" y="22" width="26" height="14" rx="3" fill="{accent}"/><rect x="49" y="12" width="22" height="10" rx="2" fill="{primary}"/><path d="M47 58h26M47 68h26" stroke="{primary}"/><path d="M92 42l8-8M96 54h12" stroke="{accent}"/>`,
  lotion: `<path d="M43 32h34v10l7 8v49H36V50l7-8z" fill="{light}"/><path d="M54 32V20h24v7h16v6H78" fill="{accent}"/><path d="M46 64h38M48 75h34" stroke="{primary}"/><circle cx="65" cy="55" r="5" fill="{primary}"/>`,
  makeup: `<rect x="22" y="38" width="70" height="54" rx="10" fill="{light}"/><path d="M22 52h70" stroke="{primary}"/><circle cx="39" cy="70" r="7" fill="{accent}"/><circle cx="58" cy="70" r="7" fill="{primary}"/><circle cx="76" cy="70" r="7" fill="{accent}"/><path d="M100 28l10 5-27 56-10-5z" fill="{primary}"/><path d="M99 24l12 6-4 8-12-6z" fill="{accent}"/>`,
  soap: `<path d="M38 43h48v54H38z" rx="8" fill="{light}"/><path d="M49 43v-9h27v9M62 34v-9h22M82 25h13" stroke="{primary}"/><circle cx="62" cy="65" r="10" fill="{accent}"/><path d="M49 84h27" stroke="{primary}"/>`,
  ornament: `<path d="M60 26v14" stroke="{primary}"/><path d="M54 28h12" stroke="{accent}"/><circle cx="60" cy="66" r="29" fill="{light}"/><path d="M45 51c10-8 22-8 31 0M38 69c13 8 31 8 44 0" stroke="{primary}"/><circle cx="51" cy="64" r="3" fill="{accent}"/><circle cx="68" cy="78" r="3" fill="{accent}"/>`,
  reindeer: `<path d="M37 46l-9-17 19 9M82 46l9-17-19 9" fill="{accent}"/><circle cx="60" cy="64" r="28" fill="{light}"/><path d="M44 58h2M74 58h2" stroke="{primary}" stroke-width="7"/><ellipse cx="60" cy="72" rx="7" ry="5" fill="{accent}"/><path d="M48 82q12 10 24 0" stroke="{primary}"/>`,
  lights: `<path d="M12 43q18-17 36 0t36 0t24 0" stroke="{primary}"/><path d="M20 43v15M48 43v15M76 43v15M102 43v15" stroke="{accent}"/><circle cx="20" cy="64" r="8" fill="{light}"/><circle cx="48" cy="64" r="8" fill="{accent}"/><circle cx="76" cy="64" r="8" fill="{light}"/><circle cx="102" cy="64" r="8" fill="{primary}"/>`,
  star: `<path d="M60 15l13 28 31 4-23 21 6 31-27-15-27 15 6-31-23-21 31-4z" fill="{light}"/><path d="M60 30v52M39 52l42 19M81 52L39 71" stroke="{accent}"/>`,
  earrings: `<path d="M36 28c0-12 18-12 18 0v12M66 28c0-12 18-12 18 0v12" stroke="{accent}"/><path d="M45 40v10l-9 12 9 15 9-15-9-12M75 40v10l-9 12 9 15 9-15-9-12" fill="{light}"/><circle cx="45" cy="62" r="3" fill="{primary}"/><circle cx="75" cy="62" r="3" fill="{primary}"/>`,
  card: `<path d="M22 38h66v50H22z" fill="{light}"/><path d="M34 28h66v50H34z" fill="#ffffff"/><path d="M45 43h43M45 55h32M45 67h38" stroke="{primary}"/><path d="M22 38h66" stroke="{accent}"/>`,
  rubik: `<path d="M25 35l36-18 37 18v48L61 103 25 83z" fill="{light}"/><path d="M61 17v86M25 35l36 19 37-19M43 26v48l36 20M79 26v48L43 94M25 59l36 19 37-19" stroke="{primary}"/><path d="M61 36l18-10v18L61 54zM43 45l18 10v19L43 64zM79 45l19-10v19L79 64z" fill="{accent}"/>`,
  toothbrush: `<path d="M38 25h14v22l8 9v43H46V56l-8-9z" fill="{light}"/><path d="M38 25h14M42 19v-8M48 19v-8M54 19v-8" stroke="{primary}"/><path d="M67 36h12v18l7 8v37H74V62l-7-8z" fill="{accent}"/><path d="M67 36h12M70 30v-7M76 30v-7M82 30v-7" stroke="{primary}"/>`,
  earphones: `<path d="M25 64V49a35 35 0 0 1 70 0v15" stroke="{primary}"/><rect x="19" y="60" width="19" height="29" rx="8" fill="{light}"/><rect x="82" y="60" width="19" height="29" rx="8" fill="{accent}"/><path d="M60 83v11q0 10 11 10h8" stroke="{primary}"/><circle cx="82" cy="104" r="5" fill="{accent}"/>`,
  keychain: `<circle cx="48" cy="34" r="18" stroke="{primary}"/><path d="M48 52v13M48 65l15 7-5 18-17-5 2-17z" fill="{light}"/><circle cx="48" cy="76" r="4" fill="{accent}"/><path d="M72 40l13 13-13 13-13-13z" fill="{accent}"/>`,
  mouse: `<path d="M60 16c-21 0-34 16-34 39v19c0 20 13 32 34 32s34-12 34-32V55c0-23-13-39-34-39z" fill="{light}"/><path d="M60 17v36M43 43h34" stroke="{primary}"/><rect x="56" y="27" width="8" height="13" rx="4" fill="{accent}"/>`,
  phone: `<rect x="40" y="13" width="42" height="74" rx="8" fill="{light}"/><rect x="46" y="21" width="30" height="52" rx="3" fill="#ffffff"/><circle cx="61" cy="80" r="3" fill="{primary}"/><path d="M30 98h60M42 98l8-13M78 98l-8-13" stroke="{accent}"/>`,
  tvMount: `<rect x="22" y="17" width="76" height="48" rx="4" fill="{light}"/><path d="M60 65v17M42 82h36M60 82l-20 19M60 82l20 19M40 101h40" stroke="{primary}"/><circle cx="32" cy="27" r="3" fill="{accent}"/><circle cx="88" cy="27" r="3" fill="{accent}"/>`,
  cable: `<path d="M35 23v30c0 13 12 19 25 19s25 6 25 19v10" stroke="{primary}"/><rect x="27" y="14" width="16" height="12" rx="2" fill="{light}"/><path d="M31 14V8M39 14V8M77 101h16M80 95v12" stroke="{accent}"/>`,
  charger: `<rect x="35" y="35" width="50" height="48" rx="9" fill="{light}"/><path d="M48 35V20M72 35V20M60 83v12q0 10 12 10" stroke="{primary}"/><path d="M54 51l-7 12h10l-4 12 14-17H57l5-7z" fill="{accent}"/>`,
  fan: `<circle cx="60" cy="52" r="9" fill="{primary}"/><path d="M60 43c-17-31 16-35 16-17s-7 15-16 17M68 52c34-12 38 20 20 23s-18-8-20-23M55 60c-2 36-34 25-26 8s17-11 26-8M60 61l-7 31M42 96h36" fill="{light}" stroke="{primary}"/>`,
  thermos: `<path d="M40 29h40v15l8 10v43H32V54l8-10z" fill="{light}"/><path d="M46 29v-9h28v9M40 58h40M47 72h26" stroke="{primary}"/><path d="M54 16h12" stroke="{accent}"/>`,
  dispenser: `<path d="M30 25h60v70H30z" fill="{light}"/><path d="M43 25V16h34v9M90 67h13v9H90M103 71v11" stroke="{primary}"/><path d="M44 48h32" stroke="{accent}"/><path d="M103 86q-8 10 0 14 8-4 0-14z" fill="{accent}"/>`,
  clothesline: `<path d="M15 35q35 22 90 0" stroke="{primary}"/><path d="M33 42v25M60 48v25M86 42v25" stroke="{accent}"/><path d="M25 66h17v27H25zM51 72h18v21H51zM77 66h18v27H77z" fill="{light}"/><path d="M25 66h17M51 72h18M77 66h18" stroke="{primary}"/>`,
  bag: `<path d="M25 43h70l-7 53H32z" fill="{light}"/><path d="M42 45V31a18 18 0 0 1 36 0v14" stroke="{primary}"/><path d="M43 63h34" stroke="{accent}"/>`,
  socks: `<path d="M31 20h24v43l15 7v24H35q-12-6-4-17l10-12V20zM67 20h24v43l15 7v24H71q-12-6-4-17l10-12V20z" fill="{light}"/><path d="M31 34h24M67 34h24" stroke="{accent}"/>`,
  comb: `<path d="M25 43h72v22H25z" fill="{light}"/><path d="M31 65v25M41 65v25M51 65v25M61 65v25M71 65v25M81 65v25M91 65v25" stroke="{primary}"/>`,
  brush: `<path d="M47 51h27v48H47z" rx="9" fill="{light}"/><path d="M43 51h35V39H43z" fill="{accent}"/><path d="M47 39V24M56 39V20M65 39V20M74 39V24" stroke="{primary}"/>`,
  hairclip: `<path d="M25 58q35-40 70 0-35 42-70 0z" fill="{light}"/><path d="M25 58h70M60 33v50M37 46l46 24M83 46L37 70" stroke="{primary}"/><circle cx="60" cy="58" r="7" fill="{accent}"/>`,
  clock: `<circle cx="60" cy="59" r="42" fill="{light}"/><circle cx="60" cy="59" r="34" stroke="{primary}"/><path d="M60 34v26l19 11M60 17v6M102 59h-6" stroke="{accent}"/>`,
  pen: `<path d="M43 93l8-25 34-48 18 13-34 48-21 12z" fill="{light}"/><path d="M51 68l18 13M85 20l18 13M43 93l8-25 18 13z" fill="{accent}"/><path d="M89 25l-34 48" stroke="{primary}"/>`,
  notebook: `<rect x="30" y="16" width="64" height="88" rx="6" fill="{light}"/><path d="M43 16v88M52 39h30M52 53h30M52 67h30M52 81h25" stroke="{primary}"/><path d="M28 31h9M28 47h9M28 63h9M28 79h9" stroke="{accent}"/>`,
  tools: `<path d="M27 29a22 22 0 0 0 29 28l31 31-13 13-31-31a22 22 0 0 0-28-29l14 14-10 10-14-14a22 22 0 0 0 22-22z" fill="{light}"/><path d="M71 28l26 26M82 17l-26 26" stroke="{accent}"/>`,
  glue: `<path d="M48 20h27v16l10 11v51H38V47l10-11z" fill="{light}"/><path d="M48 20h27M54 20v-8h15v8M40 61h53" stroke="{primary}"/><path d="M52 76h22" stroke="{accent}"/>`,
  battery: `<rect x="34" y="29" width="53" height="69" rx="8" fill="{light}"/><path d="M49 29v-9h23v9M61 43v24M49 55h24" stroke="{primary}"/><path d="M56 76l-7 10h10l-4 9 14-14H59l4-5z" fill="{accent}"/>`,
  plug: `<rect x="37" y="40" width="48" height="42" rx="8" fill="{light}"/><path d="M49 40V24M73 40V24M61 82v20q0 9 10 9h8" stroke="{primary}"/><circle cx="52" cy="59" r="3" fill="{accent}"/><circle cx="70" cy="59" r="3" fill="{accent}"/>`,
  toycar: `<path d="M21 68l10-25h48l19 25v22H21z" fill="{light}"/><path d="M37 43l9-17h28l11 17" fill="{accent}"/><circle cx="39" cy="89" r="10" fill="#ffffff"/><circle cx="80" cy="89" r="10" fill="#ffffff"/><circle cx="39" cy="89" r="4" fill="{primary}"/><circle cx="80" cy="89" r="4" fill="{primary}"/>`,
  motorcycle: `<circle cx="34" cy="80" r="18" stroke="{primary}"/><circle cx="88" cy="80" r="18" stroke="{primary}"/><path d="M34 80l19-31 20 31H34l19-19 18 19 14-30h12" fill="{light}"/><path d="M49 49h17M80 50l10-12" stroke="{accent}"/>`,
  truck: `<path d="M16 40h55v43H16z" fill="{light}"/><path d="M71 53h22l14 17v13H71z" fill="{accent}"/><circle cx="37" cy="87" r="10" fill="#ffffff"/><circle cx="84" cy="87" r="10" fill="#ffffff"/><circle cx="37" cy="87" r="4" fill="{primary}"/><circle cx="84" cy="87" r="4" fill="{primary}"/>`,
  helicopter: `<path d="M22 46h57q17 0 17 15t-17 15H45l-20 10" fill="{light}"/><path d="M56 44V28M32 28h48M45 76l-9 18M89 50l15-14M104 36v40" stroke="{primary}"/><circle cx="60" cy="61" r="8" fill="{accent}"/>`,
  maze: `<rect x="21" y="21" width="78" height="78" rx="8" fill="{light}"/><path d="M36 21v19h20V31h24v21H64v17h22v15H49V67H36v32M99 39H85M21 52h21M64 99V84" stroke="{primary}"/><circle cx="83" cy="39" r="5" fill="{accent}"/>`,
  blocks: `<path d="M22 57l27-16 27 16-27 16z" fill="{light}"/><path d="M22 57v30l27 16V73z" fill="{accent}"/><path d="M76 57v30l-27 16V73z" fill="{primary}"/><path d="M61 29l20-12 20 12-20 12z" fill="{accent}"/><path d="M61 29v21l20 12V41zM101 29v21L81 62V41z" fill="{light}"/>`,
  puzzle: `<path d="M25 26h28v13q12-9 14 3t-14 4v18H25z" fill="{light}"/><path d="M67 26h28v18q-12-8-13 4t13 4v18H67V53q-10 8-14-2t14-4z" fill="{accent}"/><path d="M25 64h28v13q12-9 14 3t-14 4v18H25z" fill="{accent}"/><path d="M67 64h28v18q-12-8-13 4t13 4v12H67V91q-10 8-14-2t14-4z" fill="{light}"/>`,
  mermaid: `<circle cx="60" cy="27" r="12" fill="{accent}"/><path d="M49 42h22l8 28-11 13 20 15-28 8-14-17 12-20z" fill="{light}"/><path d="M48 54h25M49 42l-12-9M71 42l12-9" stroke="{primary}"/><path d="M66 82l-20 9 16 15 27-9z" fill="{accent}"/>`,
  doctor: `<path d="M34 27v25a19 19 0 0 0 38 0V27M34 27h-8M72 27h8" stroke="{primary}"/><circle cx="53" cy="72" r="9" fill="{light}"/><path d="M53 81v9q0 12 13 12h12" stroke="{primary}"/><circle cx="82" cy="102" r="7" fill="{accent}"/><path d="M43 27v-8M63 27v-8" stroke="{accent}"/>`,
  cleaning: `<path d="M27 63h53l-6 34H33z" fill="{light}"/><path d="M39 63l13-25M53 63l13-25M67 63l13-25" stroke="{accent}"/><path d="M82 36h13v53M77 36h22M88 89l-9 12M88 89l10 12" stroke="{primary}"/><circle cx="40" cy="101" r="6" fill="{primary}"/><circle cx="69" cy="101" r="6" fill="{primary}"/>`,
  bow: `<path d="M60 59C27 20 15 42 23 62c9 20 28 11 37-3M60 59c33-39 45-17 37 3-9 20-28 11-37-3z" fill="{light}"/><circle cx="60" cy="59" r="9" fill="{accent}"/><path d="M55 67l-9 29 14-12 14 12-9-29" fill="{primary}"/>`,
  gift: `<rect x="24" y="43" width="72" height="55" rx="4" fill="{light}"/><path d="M20 43h80v14H20zM58 43v55" fill="{accent}"/><path d="M60 43c-28 0-31-25-15-22 8 1 14 12 15 22M60 43c28 0 31-25 15-22-8 1-14 12-15 22" fill="{light}"/>`,
  tinsel: `<path d="M22 36q38 34 76 0M22 54q38 34 76 0M22 72q38 34 76 0" stroke="{primary}"/><path d="M30 33l-4-12M45 44l-2-14M60 48V33M75 44l3-14M90 33l6-12" stroke="{accent}"/><circle cx="34" cy="80" r="5" fill="{light}"/><circle cx="87" cy="82" r="5" fill="{accent}"/>`,
  ball: `<circle cx="60" cy="59" r="39" fill="{light}"/><path d="M21 59h78M60 20q-27 39 0 78M60 20q27 39 0 78" stroke="{primary}"/><path d="M34 32q26 16 52 0M34 86q26-16 52 0" stroke="{accent}"/>`,
  cardholder: `<path d="M25 40l35-17 35 17v49L60 105 25 89z" fill="{light}"/><path d="M25 40l35 18 35-18M60 58v47M39 33l35 18" stroke="{primary}"/><rect x="43" y="62" width="34" height="22" rx="3" fill="#ffffff"/><path d="M49 69h22M49 76h15" stroke="{accent}"/>`,
  wreath: `<circle cx="60" cy="58" r="37" fill="none" stroke="{primary}" stroke-width="14"/><path d="M42 25l9 15M64 20l-1 18M82 31L70 43M95 51l-17 3M85 79l-15-9M54 96l2-18M28 80l15-11" stroke="{accent}" stroke-width="7"/><path d="M60 84c-17 14-7 24 0 15 7 9 17-1 0-15z" fill="{accent}"/>`,
  flower: `<g fill="{light}"><circle cx="60" cy="31" r="15"/><circle cx="82" cy="45" r="15"/><circle cx="74" cy="71" r="15"/><circle cx="46" cy="71" r="15"/><circle cx="38" cy="45" r="15"/></g><circle cx="60" cy="52" r="16" fill="{accent}"/><path d="M60 68v37M60 87l-19-9M60 93l19-9" stroke="{primary}"/>`,
  drum: `<ellipse cx="60" cy="35" rx="34" ry="13" fill="{light}"/><path d="M26 35v47q34 24 68 0V35" fill="{accent}"/><ellipse cx="60" cy="82" rx="34" ry="13" fill="{light}"/><path d="M26 35q34 22 68 0M44 46v28M76 46v28" stroke="{primary}"/><path d="M20 22l20 18M100 22L80 40" stroke="{primary}"/>`,
  handfan: `<path d="M60 67L25 25q35-25 70 0z" fill="{light}"/><path d="M60 67L25 25M60 67V15M60 67l35-42M60 67l-20-52M60 67l20-52" stroke="{primary}"/><path d="M60 67v39" stroke="{accent}" stroke-width="8"/><circle cx="60" cy="67" r="6" fill="{accent}"/>`,
  duck: `<ellipse cx="56" cy="69" rx="35" ry="25" fill="{light}"/><circle cx="77" cy="43" r="19" fill="{accent}"/><path d="M94 42l18 8-18 7" fill="{primary}"/><circle cx="82" cy="39" r="3" fill="#263449"/><path d="M42 91v11M68 91v11" stroke="{primary}"/>`,
  mat: `<rect x="21" y="26" width="38" height="34" rx="7" fill="{light}"/><rect x="61" y="26" width="38" height="34" rx="7" fill="{accent}"/><rect x="21" y="62" width="38" height="34" rx="7" fill="{accent}"/><rect x="61" y="62" width="38" height="34" rx="7" fill="{light}"/><path d="M33 26v-7M47 26v-7M73 26v-7M87 26v-7M33 96v7M47 96v7M73 96v7M87 96v7" stroke="{primary}"/>`,
  santa: `<circle cx="60" cy="39" r="24" fill="{light}"/><path d="M37 33q23-34 46 0v9H37z" fill="{accent}"/><circle cx="60" cy="17" r="7" fill="#ffffff"/><path d="M40 48q20 13 40 0M46 57q14 15 28 0" stroke="{primary}"/><circle cx="51" cy="42" r="3" fill="#263449"/><circle cx="69" cy="42" r="3" fill="#263449"/><path d="M30 79h60v24H30z" fill="{light}"/><path d="M30 79h60v8H30z" fill="{accent}"/>`,
  capybara: `<circle cx="44" cy="31" r="11" fill="{accent}"/><circle cx="78" cy="31" r="11" fill="{accent}"/><path d="M31 49q0-24 30-24t30 24v28q0 23-30 23T31 77z" fill="{light}"/><circle cx="49" cy="57" r="3" fill="#263449"/><circle cx="73" cy="57" r="3" fill="#263449"/><ellipse cx="61" cy="72" rx="15" ry="10" fill="{accent}"/><circle cx="56" cy="70" r="2" fill="#263449"/><circle cx="66" cy="70" r="2" fill="#263449"/><circle cx="61" cy="31" r="38" fill="none" stroke="{primary}" stroke-dasharray="4 7"/>`,
  thermomug: `<path d="M33 29h55v67H33z" fill="{light}"/><path d="M37 20h47v10H37zM88 43h14v34H88" stroke="{primary}"/><path d="M33 48h55M49 57h22" stroke="{accent}"/><path d="M49 12q-8-8 0-14M65 12q-8-8 0-14" stroke="{primary}"/>`,
  monster: `<path d="M29 91l4-50 17 10 12-23 13 23 19-10 4 50q-33 20-69 0z" fill="{light}"/><circle cx="49" cy="64" r="9" fill="#ffffff"/><circle cx="75" cy="64" r="9" fill="#ffffff"/><circle cx="50" cy="65" r="3" fill="#263449"/><circle cx="74" cy="65" r="3" fill="#263449"/><path d="M47 82q14 10 29 0" stroke="{primary}"/>`,
  squishy: `<path d="M27 67q-5-25 20-30 10-25 31-8 28 0 25 29 18 24-7 38-23 20-44 4-28 4-25-20z" fill="{light}"/><circle cx="49" cy="62" r="4" fill="{primary}"/><circle cx="76" cy="62" r="4" fill="{primary}"/><path d="M51 79q11 8 23 0" stroke="{accent}"/><path d="M48 18q-8-13-15-2M76 17q8-13 15-2" stroke="{accent}"/>`,
  wrapping: `<path d="M22 39l70-19 14 53-70 19z" fill="{light}"/><path d="M33 51l14-4M45 75l5-19M66 70l12-18M79 41l12 12" stroke="{accent}" stroke-width="7"/><path d="M31 92l-4 12M96 21l8-11" stroke="{primary}"/>`,
  nailfile: `<path d="M26 83l53-58q11-12 22-2t-2 22L46 103z" fill="{light}"/><path d="M39 79l38-41M48 87l38-41M57 94l39-41" stroke="{primary}"/><path d="M84 23l13 12" stroke="{accent}"/>`,
  tweezers: `<path d="M35 21l25 45M85 21L60 66M60 66l-8 39M60 66l8 39" stroke="{primary}" stroke-width="7"/><path d="M35 21l-6-10M85 21l6-10" stroke="{accent}"/><circle cx="60" cy="66" r="6" fill="{light}"/>`,
  lanyard: `<path d="M35 18v30a25 25 0 0 0 50 0V18" stroke="{primary}" stroke-width="8"/><path d="M50 70h40v33H50z" fill="{light}"/><circle cx="70" cy="81" r="8" fill="{accent}"/><path d="M70 73v16M62 81h16M64 75l12 12M76 75L64 87" stroke="{primary}"/>`,
  backpack: `<path d="M35 38q0-24 25-24t25 24v59H35z" fill="{light}"/><path d="M42 38q0-17 18-17t18 17M35 48H24v35h11M85 48h11v35H85" stroke="{primary}"/><rect x="45" y="61" width="30" height="24" rx="6" fill="{accent}"/><path d="M52 61v-7h16v7" stroke="{primary}"/>`,
  scrunchie: `<path d="M60 21q16-10 27 5 18 0 17 20 12 15-1 29 1 19-17 22-12 15-28 5-18 6-25-10-19-2-17-20-10-15 4-28-2-18 16-21 11-16 24-2z" fill="{light}"/><circle cx="60" cy="59" r="18" fill="#ffffff"/><path d="M41 39l13 8M75 38l-8 12M83 64l-16 1M71 80l-11-8M47 76l4-13M38 59l11-8" stroke="{accent}"/>`,
  tiara: `<path d="M22 83q7-57 38-57t38 57" fill="none" stroke="{primary}" stroke-width="8"/><path d="M60 20l8 13-8 11-8-11z" fill="{accent}"/><circle cx="38" cy="49" r="5" fill="{light}"/><circle cx="82" cy="49" r="5" fill="{light}"/><path d="M31 73h58" stroke="{accent}"/>`
});

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==========================================
// ELEMENTOS DO DOM
// ==========================================
const listaProdutos = document.getElementById("listaProdutos");
const campoBusca = document.getElementById("busca");
const filtroCategoria = document.getElementById("filtroCategoria");
const btnVoltar = document.getElementById("btnVoltar");
const btnInicio = document.getElementById("btnInicio");

// Carrinho
const btnAbrirCarrinho = document.getElementById("btnAbrirCarrinho");
const btnFecharCarrinho = document.getElementById("btnFecharCarrinho");
const carrinhoOverlay = document.getElementById("carrinhoOverlay");
const badgeCarrinho = document.getElementById("badgeCarrinho");
const carrinhoItens = document.getElementById("carrinhoItens");
const carrinhoTotal = document.getElementById("carrinhoTotal");
const btnFinalizarCarrinho = document.getElementById("btnFinalizarCarrinho");
const btnLimparCarrinho = document.getElementById("btnLimparCarrinho");

// Meus Pedidos
const btnAbrirMeusPedidos = document.getElementById("btnAbrirMeusPedidos");
const modalMeusPedidos = document.getElementById("modalMeusPedidos");
const btnFecharMeusPedidos = document.getElementById("btnFecharMeusPedidos");
const listaMeusPedidos = document.getElementById("listaMeusPedidos");
const formBuscarPedidoPorId = document.getElementById("formBuscarPedidoPorId");
const inputBuscaPedidoId = document.getElementById("inputBuscaPedidoId");
const btnLimparBuscaPedidoId = document.getElementById("btnLimparBuscaPedidoId");

// Checkout estilo Mercado Livre + Pagamento na Hora
const modalCheckoutML = document.getElementById("modalCheckoutML");
const btnFecharCheckoutML = document.getElementById("btnFecharCheckoutML");
const formCheckoutML = document.getElementById("formCheckoutML");
const mlResumoItens = document.getElementById("mlResumoItens");
const mlTipoEntrega = document.getElementById("mlTipoEntrega");
const mlPrevisaoEntregaTexto = document.getElementById("mlPrevisaoEntregaTexto");
const mlEnderecoGrupo = document.getElementById("mlEnderecoGrupo");
const mlEndereco = document.getElementById("mlEndereco");
const mlEnderecoBairro = document.getElementById("mlEnderecoBairro");
const mlEnderecoReferencia = document.getElementById("mlEnderecoReferencia");

const mlPixGrupo = document.getElementById("mlPixGrupo");
const mlChavePixTexto = document.getElementById("mlChavePixTexto");
const mlPixValorTexto = document.getElementById("mlPixValorTexto");
const btnCopiarPix = document.getElementById("btnCopiarPix");
const mlConfirmouPix = document.getElementById("mlConfirmouPix");

const mlNomeCliente = document.getElementById("mlNomeCliente");
const mlObservacao = document.getElementById("mlObservacao");
const mlQtdItens = document.getElementById("mlQtdItens");
const mlTotalValor = document.getElementById("mlTotalValor");
const mlMensagemPedido = document.getElementById("mlMensagemPedido");
const btnConfirmarPedido = document.getElementById("btnConfirmarPedido");

// Autenticação
const areaAuth = document.getElementById("areaAuth");
const modalAuth = document.getElementById("modalAuth");
const btnFecharAuth = document.getElementById("btnFecharAuth");
const tabLogin = document.getElementById("tabLogin");
const tabRegistro = document.getElementById("tabRegistro");
const authTitulo = document.getElementById("authTitulo");
const authDescricao = document.getElementById("authDescricao");
const campoNomeGrupo = document.getElementById("campoNomeGrupo");
const formAuth = document.getElementById("formAuth");
const authNome = document.getElementById("authNome");
const authEmail = document.getElementById("authEmail");
const authSenha = document.getElementById("authSenha");
const btnEsqueciSenha = document.getElementById("btnEsqueciSenha");
const btnReenviarConfirmacao = document.getElementById("btnReenviarConfirmacao");
const authMensagem = document.getElementById("authMensagem");
const btnSubmitAuth = document.getElementById("btnSubmitAuth");

// Nova Senha
const modalNovaSenha = document.getElementById("modalNovaSenha");
const btnFecharNovaSenha = document.getElementById("btnFecharNovaSenha");
const formNovaSenha = document.getElementById("formNovaSenha");
const novaSenhaInput = document.getElementById("novaSenha");
const confirmarNovaSenhaInput = document.getElementById("confirmarNovaSenha");
const novaSenhaMensagem = document.getElementById("novaSenhaMensagem");
const btnSalvarNovaSenha = document.getElementById("btnSalvarNovaSenha");

// ==========================================
// ESTADO DA APLICAÇÃO
// ==========================================
let produtosCache = [];
let carrinho = carregarCarrinhoSalvo();
let usuarioAtual = null;
let modoRegistro = false;
let acaoAposAuthPendente = null;

if (mlChavePixTexto) {
  mlChavePixTexto.textContent = CHAVE_PIX_LOJA;
}

// ==========================================
// UTILITÁRIOS
// ==========================================
function escaparHtml(texto) {
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizarTermo(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function identificarTipoIlustracao(produto) {
  const tipoPorId = TIPOS_ILUSTRACAO_POR_ID[String(produto?.id)];
  if (tipoPorId) return tipoPorId;

  const nome = normalizarTermo(produto?.nome);
  if (/porta escova|escova.*dente/.test(nome)) return "toothbrush";
  if (/rena|reindeer/.test(nome)) return "reindeer";
  if (/estrela/.test(nome)) return "star";
  if (/brinco/.test(nome)) return "earrings";
  if (/porta.?cartao/.test(nome)) return "card";
  if (/cubo magico|rubik/.test(nome)) return "rubik";
  if (/kit papai noel/.test(nome)) return "santa";
  if (/pisca|luz.*natal|iluminacao led|led kapbo/.test(nome)) return "lights";
  if (/guirlanda/.test(nome)) return "wreath";
  if (/festao/.test(nome)) return "tinsel";
  if (/enfeite.*flor|girassol/.test(nome)) return "flower";
  if (/enfeite.*tambor/.test(nome)) return "drum";
  if (/enfeite.*natal|bolas natal|natalinas|kit papai noel/.test(nome)) return "ornament";
  if (/la[cç]o/.test(nome)) return "bow";
  if (/cordao.*identificacao/.test(nome)) return "lanyard";
  if (/capybara|capivara/.test(nome)) return "capybara";
  if (/chaveiro|stitch/.test(nome)) return "keychain";
  if (/varal/.test(nome)) return "clothesline";
  if (/meia/.test(nome)) return "socks";
  if (/mochila/.test(nome)) return "backpack";
  if (/sacola|saquinho/.test(nome)) return "bag";
  if (/tapete eva/.test(nome)) return "mat";
  if (/arco e flecha|pato sonoro/.test(nome)) return "duck";
  if (/copo termico/.test(nome)) return "thermomug";
  if (/suqueira/.test(nome)) return "dispenser";
  if (/garrafa|termica|copo termico/.test(nome)) return "thermos";
  if (/leque/.test(nome)) return "handfan";
  if (/ventilador/.test(nome)) return "fan";
  if (/relogio/.test(nome)) return "clock";
  if (/pente/.test(nome)) return "comb";
  if (/escova de cabelo/.test(nome)) return "brush";
  if (/tiara/.test(nome)) return "tiara";
  if (/xuxa/.test(nome)) return "scrunchie";
  if (/piranha|presilha/.test(nome)) return "hairclip";
  if (/fone|headphone/.test(nome)) return "earphones";
  if (/cabo|dados.*iphone/.test(nome)) return "cable";
  if (/carregador|fonte carregador/.test(nome)) return "charger";
  if (/pilha|bateria/.test(nome)) return "battery";
  if (/benjamim/.test(nome)) return "plug";
  if (/mouse/.test(nome)) return "mouse";
  if (/suporte.*tv|suporte fixo parede/.test(nome)) return "tvMount";
  if (/suporte.*celular|suporte veicular/.test(nome)) return "phone";
  if (/perfume|colonia|deo parfum|body splash|kaiak|natura|eudora|velvet|luna/.test(nome)) return "perfume";
  if (/maquiagem|base liquida|batom/.test(nome)) return "makeup";
  if (/sabonete|gel de limpeza/.test(nome)) return "soap";
  if (/creme|locao|lo[cç][aã]o/.test(nome)) return "lotion";
  if (/papel de presente/.test(nome)) return "wrapping";
  if (/caneta|lapis/.test(nome)) return "pen";
  if (/caderno/.test(nome)) return "notebook";
  if (/cola instantanea/.test(nome)) return "glue";
  if (/serra de unha/.test(nome)) return "nailfile";
  if (/pinca|pin[cç]a/.test(nome)) return "tweezers";
  if (/parafuso|ferramenta/.test(nome)) return "tools";
  if (/brinquedo aramado/.test(nome)) return "maze";
  if (/jogos educativos|tapete eva|letras e numeros|blocos|montando meus/.test(nome)) return "blocks";
  if (/sereia|princesa/.test(nome)) return "mermaid";
  if (/medica|medico|estetoscopio/.test(nome)) return "doctor";
  if (/kit infantil de limpeza/.test(nome)) return "cleaning";
  if (/helicoptero/.test(nome)) return "helicopter";
  if (/moto/.test(nome)) return "motorcycle";
  if (/caminhao|construcao/.test(nome)) return "truck";
  if (/carrinho|carrinho|carro/.test(nome)) return "toycar";
  if (/squishy/.test(nome)) return "squishy";
  if (/monstrinho/.test(nome)) return "monster";
  if (/kit.*(jogo|brinquedo)|brinquedo/.test(nome)) return "puzzle";

  const categoria = normalizarTermo(produto?.categoria);
  if (/perfumaria|cosmeticos|perfumes/.test(categoria)) return "lotion";
  if (/eletronicos/.test(categoria)) return "charger";
  if (/ferramentas/.test(categoria)) return "tools";
  if (/papelaria/.test(categoria)) return "notebook";
  if (/brinquedos|brinquedo/.test(categoria)) return "blocks";
  if (/decoracao|acessorio/.test(categoria)) return "ornament";
  return "bag";
}

function ilustracaoProduto(produto) {
  const categoria = normalizarTermo(produto?.categoria);
  const paletas = {
    acessorios: ["#e8d5f2", "#8153a5", "#c78ad9"],
    brinquedos: ["#fff0c2", "#d27a27", "#f0b547"],
    decoracao: ["#e0f2e8", "#277459", "#d85a53"],
    eletronicos: ["#dceefa", "#3476a8", "#54a6bd"],
    ferramentas: ["#fbe5d2", "#a85828", "#e79a45"],
    papelaria: ["#e9e3fa", "#6754a6", "#a18ad8"],
    "perfumaria e cosmeticos": ["#f7e1eb", "#a34470", "#d87da1"],
    utilidades: ["#dff2ef", "#267a75", "#52aaa0"]
  };
  const [light, primary, accent] = paletas[categoria] || ["#e7eefb", "#456b9b", "#86a9d8"];
  const tipo = identificarTipoIlustracao(produto);
  const desenho = DESENHOS_PRODUTO[tipo] || DESENHOS_PRODUTO.bag;
  const label = String(produto?.nome || "Produto").replace(/\s+/g, " ").slice(0, 34);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 210">
      <rect width="320" height="210" rx="18" fill="${light}"/>
      <circle cx="160" cy="82" r="67" fill="#ffffff" opacity=".72"/>
      <g transform="translate(100 15)" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        ${desenho.replaceAll("{light}", light).replaceAll("{primary}", primary).replaceAll("{accent}", accent)}
      </g>
      <rect x="22" y="160" width="276" height="32" rx="16" fill="#ffffff" opacity=".9"/>
      <text x="160" y="181" text-anchor="middle" fill="#263449" font-family="Arial,sans-serif" font-size="12" font-weight="600">${escaparHtml(label)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function produtoUsaIlustracao(produto) {
  return PRODUTOS_COM_ILUSTRACAO_NOVA.has(String(produto?.id)) ||
    !String(produto?.imagem_url || "").trim();
}

function obterImagemProduto(produto) {
  if (produtoUsaIlustracao(produto)) return ilustracaoProduto(produto);
  return String(produto.imagem_url).trim();
}

function formatarPreco(valor) {
  return (Number(valor) || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function obterStatusEstoque(qtd) {
  const estoque = Number(qtd) || 0;
  if (estoque <= 0) {
    return { classe: "esgotado", texto: "Esgotado", disponivel: false, max: 0 };
  }
  if (estoque <= 3) {
    return { classe: "baixo-estoque", texto: `Últimas ${estoque} un.`, disponivel: true, max: estoque };
  }
  return { classe: "em-estoque", texto: `Em estoque (${estoque})`, disponivel: true, max: estoque };
}

function calcularPrevisaoEntrega(tipoEntrega) {
  if (String(tipoEntrega || "").startsWith("Entrega")) {
    return "Entrega estimada em até 2 dias úteis após a confirmação do pagamento.";
  }
  return "Retirada disponível após a confirmação do pagamento.";
}

// ==========================================
// CARRINHO DE COMPRAS
// ==========================================
function carregarCarrinhoSalvo() {
  try {
    const bruto = localStorage.getItem(CHAVE_CARRINHO);
    const parsed = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
  } catch {
    // Falha silenciosa caso o navegador bloqueie armazenamento local
  }
}

function obterEstoqueProdutoPorId(id) {
  const prod = produtosCache.find((p) => String(p.id) === String(id));
  return prod ? Number(prod.quantidade) || 0 : 999;
}

function adicionarAoCarrinho(idProduto) {
  const prod = produtosCache.find((p) => String(p.id) === String(idProduto));
  if (!prod) return;

  const estoqueMax = Number(prod.quantidade) || 0;
  if (estoqueMax <= 0) return;

  const existente = carrinho.find((item) => String(item.id) === String(prod.id));
  if (existente) {
    if (existente.qtd >= estoqueMax) return;
    existente.qtd += 1;
    existente.preco = Number(prod.preco) || 0;
    existente.nome = prod.nome || "Produto";
    existente.imagem_url = prod.imagem_url || "";
  } else {
    carrinho.push({
      id: prod.id,
      nome: prod.nome || "Produto",
      preco: Number(prod.preco) || 0,
      imagem_url: prod.imagem_url || "",
      qtd: 1
    });
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function alterarQtdCarrinho(idProduto, delta) {
  const idx = carrinho.findIndex((item) => String(item.id) === String(idProduto));
  if (idx === -1) return;

  const item = carrinho[idx];
  const estoqueMax = obterEstoqueProdutoPorId(idProduto);
  const novaQtd = item.qtd + delta;

  if (novaQtd <= 0) {
    carrinho.splice(idx, 1);
  } else if (novaQtd > estoqueMax && estoqueMax > 0) {
    item.qtd = estoqueMax;
  } else {
    item.qtd = novaQtd;
  }

  salvarCarrinho();
  renderizarCarrinho();
}

function removerDoCarrinho(idProduto) {
  carrinho = carrinho.filter((item) => String(item.id) !== String(idProduto));
  salvarCarrinho();
  renderizarCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  salvarCarrinho();
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const totalUnidades = carrinho.reduce((acc, item) => acc + (Number(item.qtd) || 0), 0);
  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  if (badgeCarrinho) {
    badgeCarrinho.textContent = String(totalUnidades);
    badgeCarrinho.classList.toggle("vazio", totalUnidades === 0);
  }

  if (carrinhoTotal) {
    carrinhoTotal.textContent = formatarPreco(totalValor);
  }

  if (btnFinalizarCarrinho) {
    btnFinalizarCarrinho.disabled = carrinho.length === 0;
  }

  if (!carrinhoItens) return;

  if (carrinho.length === 0) {
    carrinhoItens.innerHTML = `<p class="carrinho-vazio">Seu carrinho está vazio.</p>`;
    return;
  }

  carrinhoItens.innerHTML = carrinho
    .map((item) => {
      const img = escaparHtml(obterImagemProduto(item) || "https://via.placeholder.com/120x120?text=Sem+Foto");
      const nomeSeguro = escaparHtml(item.nome);
      const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);

      return `
        <div class="item-carrinho" data-id="${escaparHtml(item.id)}">
          <img class="${produtoUsaIlustracao(item) ? "imagem-ilustrada" : ""}" src="${img}" alt="${nomeSeguro}" loading="lazy">
          <div class="item-carrinho-info">
            <div class="item-carrinho-nome">${nomeSeguro}</div>
            <div class="item-carrinho-preco">${formatarPreco(subtotal)}</div>
            <div class="item-carrinho-controles">
              <button type="button" class="btn-qtd btn-menos" data-id="${escaparHtml(item.id)}" aria-label="Diminuir quantidade">−</button>
              <span class="qtd-valor">${Number(item.qtd) || 1}</span>
              <button type="button" class="btn-qtd btn-mais" data-id="${escaparHtml(item.id)}" aria-label="Aumentar quantidade">+</button>
              <button type="button" class="btn-remover-item" data-id="${escaparHtml(item.id)}">Remover</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function abrirCarrinho() {
  renderizarCarrinho();
  carrinhoOverlay?.classList.add("aberto");
}

function fecharCarrinho() {
  carrinhoOverlay?.classList.remove("aberto");
}

// ==========================================
// CHECKOUT ESTILO MERCADO LIVRE + PAGAR NA HORA
// ==========================================
function atualizarCamposCheckoutML() {
  const tipo = mlTipoEntrega?.value || "Retirada na loja (Manaus - AM)";
  const ehEntrega = tipo.startsWith("Entrega");

  if (mlEnderecoGrupo) mlEnderecoGrupo.style.display = ehEntrega ? "grid" : "none";
  if (mlEndereco) mlEndereco.required = Boolean(ehEntrega);
  if (mlEnderecoBairro) mlEnderecoBairro.required = Boolean(ehEntrega);
  if (mlPrevisaoEntregaTexto) {
    mlPrevisaoEntregaTexto.textContent = calcularPrevisaoEntrega(tipo);
  }
  if (mlPixValorTexto) mlPixValorTexto.textContent = mlTotalValor?.textContent || formatarPreco(0);
}

function abrirCheckoutEstiloMercadoLivre() {
  if (carrinho.length === 0) return;

  if (!usuarioAtual) {
    fecharCarrinho();
    definirAcaoAposAuth("checkout");
    abrirModalAuth(true);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre ou crie sua conta. Depois, você continuará seu pedido.";
    }
    return;
  }

  fecharCarrinho();

  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#475569";
    mlMensagemPedido.textContent = "";
  }
  if (btnConfirmarPedido) btnConfirmarPedido.disabled = false;

  const totalUnidades = carrinho.reduce((acc, item) => acc + (Number(item.qtd) || 0), 0);
  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  if (mlResumoItens) {
    mlResumoItens.innerHTML = carrinho
      .map((item) => {
        const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);
        return `
          <div class="ml-item-linha">
            <span>${Number(item.qtd) || 1}x ${escaparHtml(item.nome)}</span>
            <strong>${formatarPreco(subtotal)}</strong>
          </div>
        `;
      })
      .join("");
  }

  if (mlQtdItens) mlQtdItens.textContent = `${totalUnidades} un.`;
  if (mlTotalValor) mlTotalValor.textContent = formatarPreco(totalValor);

  if (mlNomeCliente && !mlNomeCliente.value.trim()) {
    mlNomeCliente.value = usuarioAtual?.user_metadata?.nome || "";
  }

  atualizarCamposCheckoutML();
  modalCheckoutML?.classList.add("aberto");
}

function fecharCheckoutEstiloMercadoLivre() {
  modalCheckoutML?.classList.remove("aberto");
  if (mlMensagemPedido) mlMensagemPedido.textContent = "";
}

// ==========================================
// MEUS PEDIDOS (ACOMPANHAMENTO DO CLIENTE)
// ==========================================
function renderizarListaMeusPedidos(pedidos, mensagemVazio) {
  if (!listaMeusPedidos) return;

  if (!pedidos || pedidos.length === 0) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px; padding: 16px;">${escaparHtml(mensagemVazio)}</p>`;
    return;
  }

  listaMeusPedidos.innerHTML = pedidos
    .map((p) => {
      const itens = Array.isArray(p.itens) ? p.itens : [];
      const itensResumo = itens
        .map((i) => `${Number(i.qtd) || 1}x ${escaparHtml(i.nome)}`)
        .join(", ");
      const dataCompra = (p.criado_em || p.created_at)
        ? new Date(p.criado_em || p.created_at).toLocaleDateString("pt-BR")
        : "";
      const previsaoTexto = escaparHtml(
        p.previsao_entrega || calcularPrevisaoEntrega(p.tipo_entrega || "")
      );
      const statusNormalizado = String(p.status || "aguardando_pagamento").toLowerCase();
      const statusCancelado = ["cancelado", "cancelada"].includes(statusNormalizado);
      const etapaAtual = statusCancelado
        ? -1
        : statusNormalizado === "entregue" || statusNormalizado === "concluído"
          ? 3
          : statusNormalizado === "em entrega"
            ? 2
            : statusNormalizado === "separando" || statusNormalizado === "em preparo" || statusNormalizado === "pago"
              ? 1
              : 0;
      const rotulos = {
        aguardando_pagamento: "Aguardando confirmação do Pix",
        pendente: "Aguardando confirmação do Pix",
        pago: "Pagamento confirmado",
        separando: "Pedido em separação",
        "em preparo": "Pedido em separação",
        entregue: "Pedido entregue",
        "concluído": "Pedido concluído",
        cancelado: "Pedido cancelado",
        "cancelada": "Pedido cancelado"
      };
      const statusLabel = escaparHtml(rotulos[statusNormalizado] || p.status || "Aguardando pagamento");
      const etapas = ["Pagamento", "Preparação", "Em entrega", "Entregue"];
      const progresso = statusCancelado
        ? ""
        : `<ol class="pedido-progresso" aria-label="Etapas do pedido">
            ${etapas.map((etapa, indice) => `
              <li class="${indice < etapaAtual ? "concluida" : indice === etapaAtual ? "ativa" : ""}">
                <span>${indice + 1}</span><small>${etapa}</small>
              </li>
            `).join("")}
          </ol>`;
      const endereco = p.endereco
        ? `<p class="pedido-endereco"><strong>Entrega:</strong> ${escaparHtml(p.endereco)}</p>`
        : "";

      return `
        <article class="pedido-card">
          <div class="pedido-card-topo">
            <div>
              <span class="pedido-legenda">PEDIDO #${escaparHtml(p.id)}</span>
              <strong>${escaparHtml(dataCompra)}</strong>
            </div>
            <span class="pedido-status ${statusCancelado ? "cancelado" : ""}">${statusLabel}</span>
          </div>
          ${progresso}
          <p class="pedido-previsao">${previsaoTexto}</p>
          ${endereco}
          <div class="pedido-itens">${itensResumo || "Itens do pedido"}</div>
          <div class="pedido-card-total">
            <span>Total do pedido</span>
            <strong>${formatarPreco(p.total)}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

async function abrirMeusPedidos() {
  if (inputBuscaPedidoId) inputBuscaPedidoId.value = "";
  if (btnLimparBuscaPedidoId) btnLimparBuscaPedidoId.style.display = "none";
  if (!listaMeusPedidos) return;

  if (!usuarioAtual) {
    definirAcaoAposAuth("pedidos");
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta para consultar seus pedidos.";
    }
    return;
  }

  modalMeusPedidos?.classList.add("aberto");
  listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px;">Carregando seus pedidos...</p>`;

  const { data, error } = await supabaseClient
    .from("pedidos")
    .select("*")
    .eq("user_id", usuarioAtual.id)
    .order("created_at", { ascending: false });

  if (error) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #b91c1c; font-size: 13px;">Não foi possível carregar seus pedidos.</p>`;
    return;
  }

  renderizarListaMeusPedidos(data || [], "Nenhum pedido encontrado.");
}

async function buscarPedidoPorNumero(numeroDigitado) {
  if (!listaMeusPedidos) return;
  if (!usuarioAtual) {
    fecharMeusPedidos();
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta para consultar seus pedidos.";
    }
    return;
  }

  const limpo = String(numeroDigitado || "").replace(/\D/g, "");

  if (!limpo) {
    abrirMeusPedidos();
    return;
  }

  if (btnLimparBuscaPedidoId) btnLimparBuscaPedidoId.style.display = "inline-block";
  listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #64748b; font-size: 13px;">Buscando pedido #${escaparHtml(limpo)}...</p>`;

  const { data, error } = await supabaseClient
    .from("pedidos")
    .select("*")
    .eq("user_id", usuarioAtual.id)
    .eq("id", Number(limpo))
    .limit(1);

  if (error) {
    listaMeusPedidos.innerHTML = `<p style="text-align: center; color: #b91c1c; font-size: 13px;">Erro ao buscar pedido.</p>`;
    return;
  }

  const encontrados = data || [];
  renderizarListaMeusPedidos(
    encontrados,
    `Nenhum pedido encontrado com o número #${limpo}.`
  );
}

formBuscarPedidoPorId?.addEventListener("submit", (e) => {
  e.preventDefault();
  buscarPedidoPorNumero(inputBuscaPedidoId?.value);
});

btnLimparBuscaPedidoId?.addEventListener("click", () => {
  abrirMeusPedidos();
});

function fecharMeusPedidos() {
  modalMeusPedidos?.classList.remove("aberto");
}

// ==========================================
// VITRINE DE PRODUTOS
// ==========================================
function popularCategorias(produtos) {
  if (!filtroCategoria) return;
  const atual = filtroCategoria.value;
  const categorias = [
    ...new Set(produtos.map((p) => (p.categoria || "").trim()).filter(Boolean))
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));

  filtroCategoria.innerHTML = `<option value="">Categorias</option>`;
  for (const cat of categorias) {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    filtroCategoria.appendChild(opt);
  }
  if (categorias.includes(atual)) {
    filtroCategoria.value = atual;
  }
}

function renderizarProdutos() {
  const termo = (campoBusca?.value || "").trim().toLowerCase();
  const categoria = (filtroCategoria?.value || "").trim().toLowerCase();

  const filtrados = produtosCache.filter((p) => {
    const nome = (p.nome || "").toLowerCase();
    const cat = (p.categoria || "").toLowerCase();
    const okBusca = !termo || nome.includes(termo) || cat.includes(termo);
    const okCat = !categoria || cat === categoria;
    return okBusca && okCat;
  });

  if (!listaProdutos) return;

  if (filtrados.length === 0) {
    listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 24px;">Nenhum produto encontrado.</p>`;
    return;
  }

  listaProdutos.innerHTML = filtrados
    .map((p) => {
      const status = obterStatusEstoque(p.quantidade);
      const usaIlustracao = produtoUsaIlustracao(p);
      const img = escaparHtml(obterImagemProduto(p) || "https://via.placeholder.com/300x200?text=Sem+Imagem");
      const nomeSeguro = escaparHtml(p.nome || "Produto sem nome");
      const catSegura = escaparHtml(p.categoria || "Geral");
      const idSeguro = escaparHtml(p.id);

      const acoes = status.disponivel
        ? `
          <div class="acoes-card">
            <button type="button" class="btn-carrinho-add" data-id="${idSeguro}">Adicionar ao carrinho</button>
          </div>
        `
        : `
          <div class="acoes-card">
            <span class="btn-desativado">Indisponível</span>
          </div>
        `;

      return `
        <article class="card">
          <div>
            <img class="${usaIlustracao ? "imagem-ilustrada" : ""}" src="${img}" alt="${nomeSeguro}" loading="lazy">
            <div class="categoria">${catSegura}</div>
            <div class="nome">${nomeSeguro}</div>
          </div>
          <div>
            <div class="preco">${formatarPreco(p.preco)}</div>
            <span class="estoque ${status.classe}">${escaparHtml(status.texto)}</span>
            ${acoes}
          </div>
        </article>
      `;
    })
    .join("");
}

async function carregarProdutos() {
  if (!listaProdutos) return;
  listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 24px;">Carregando produtos...</p>`;

  const { data, error } = await supabaseClient
    .from("produtos")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    listaProdutos.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #b91c1c; padding: 24px;">Erro ao carregar produtos. Tente atualizar a página.</p>`;
    return;
  }

  produtosCache = data || [];
  popularCategorias(produtosCache);
  renderizarProdutos();
  renderizarCarrinho();
}

// ==========================================
// AUTENTICAÇÃO (LOGIN / REGISTRO / SENHA)
// ==========================================
function ehPrimeiraVezNoSite() {
  try {
    return !localStorage.getItem(CHAVE_PRIMEIRA_VEZ_AUTH);
  } catch {
    return false;
  }
}

function marcarQueJaVisitou() {
  try {
    localStorage.setItem(CHAVE_PRIMEIRA_VEZ_AUTH, "1");
  } catch {
    // Falha silenciosa
  }
}

function alternarModoAuth(registrar) {
  modoRegistro = registrar;
  if (authMensagem) authMensagem.textContent = "";

  if (registrar) {
    tabRegistro?.classList.add("ativa");
    tabLogin?.classList.remove("ativa");
    if (campoNomeGrupo) campoNomeGrupo.style.display = "flex";
    if (authNome) authNome.required = true;
    if (btnEsqueciSenha) btnEsqueciSenha.style.display = "none";
    if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "none";
    if (btnSubmitAuth) btnSubmitAuth.textContent = "Criar Conta";
  } else {
    tabLogin?.classList.add("ativa");
    tabRegistro?.classList.remove("ativa");
    if (campoNomeGrupo) campoNomeGrupo.style.display = "none";
    if (authNome) authNome.required = false;
    if (btnEsqueciSenha) btnEsqueciSenha.style.display = "inline-block";
    if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "none";
    if (btnSubmitAuth) btnSubmitAuth.textContent = "Entrar";
  }
}

function definirAcaoAposAuth(acao) {
  acaoAposAuthPendente = acao;
  try {
    sessionStorage.setItem(CHAVE_ACAO_APOS_AUTH, acao);
  } catch {
    acaoAposAuthPendente = acao;
  }
}

function limparAcaoAposAuth() {
  acaoAposAuthPendente = null;
  try {
    sessionStorage.removeItem(CHAVE_ACAO_APOS_AUTH);
  } catch {
    acaoAposAuthPendente = null;
  }
}

function obterAcaoAposAuth() {
  try {
    return sessionStorage.getItem(CHAVE_ACAO_APOS_AUTH) || acaoAposAuthPendente;
  } catch {
    return acaoAposAuthPendente;
  }
}

function retomarAcaoAposAuth(user) {
  if (!user) return;

  const acao = obterAcaoAposAuth();
  if (!acao) return;
  limparAcaoAposAuth();

  setTimeout(() => {
    fecharModalAuth();
    if (acao === "checkout") abrirCheckoutEstiloMercadoLivre();
    if (acao === "pedidos") abrirMeusPedidos();
  }, 0);
}

function abrirModalAuth(forcarRegistro = false) {
  const iniciarNoRegistro = forcarRegistro || ehPrimeiraVezNoSite();
  const acao = obterAcaoAposAuth();
  if (authTitulo) {
    authTitulo.textContent = acao === "checkout"
      ? "Entre para continuar sua compra"
      : acao === "pedidos"
        ? "Acesse seus pedidos"
        : "Bem-vindo à Samuka Variedades";
  }
  if (authDescricao) {
    authDescricao.textContent = acao === "checkout"
      ? "Entre na sua conta ou crie uma para seguir para a entrega e o pagamento."
      : acao === "pedidos"
        ? "Entre na sua conta para acompanhar suas compras."
        : "Acesse sua conta ou crie seu cadastro para comprar com facilidade.";
  }
  marcarQueJaVisitou();
  alternarModoAuth(iniciarNoRegistro);
  modalAuth?.classList.add("aberto");
}

function fecharModalAuth() {
  modalAuth?.classList.remove("aberto");
  if (authMensagem) authMensagem.textContent = "";
}

function abrirModalNovaSenha() {
  fecharModalAuth();
  if (novaSenhaMensagem) novaSenhaMensagem.textContent = "";
  formNovaSenha?.reset();
  modalNovaSenha?.classList.add("aberto");
}

function fecharModalNovaSenha() {
  modalNovaSenha?.classList.remove("aberto");
  if (novaSenhaMensagem) novaSenhaMensagem.textContent = "";
}

function atualizarHeaderUsuario(user) {
  usuarioAtual = user;
  if (!areaAuth) return;

  if (user) {
    marcarQueJaVisitou();
    const nomeExibicao = user.user_metadata?.nome || user.email?.split("@")[0] || "Cliente";
    const nomeSeguro = escaparHtml(nomeExibicao);
    const inicial = escaparHtml(nomeExibicao.trim().charAt(0).toLocaleUpperCase("pt-BR") || "C");
    const emailSeguro = escaparHtml(user.email || "");
    areaAuth.innerHTML = `
      <div class="perfil-topo" title="${emailSeguro}">
        <span class="avatar-topo" aria-hidden="true">${inicial}</span>
        <span class="perfil-dados">
          <strong class="usuario-topo">${nomeSeguro}</strong>
          <small>Minha conta</small>
        </span>
      </div>
      <button type="button" id="btnSairAuth" class="btn-sair-topo" aria-label="Sair da conta">Sair</button>
    `;
    document.getElementById("btnSairAuth")?.addEventListener("click", async () => {
      const { error } = await supabaseClient.auth.signOut();
      if (error) console.error("Erro ao sair da conta:", error);
    });
  } else {
    areaAuth.innerHTML = `
      <button type="button"
              id="btnAbrirAuth"
              class="btn-entrar-topo"
              aria-label="Conta: Registrar ou Entrar"
              title="Registrar ou Entrar">
        Entrar
      </button>
    `;
    document.getElementById("btnAbrirAuth")?.addEventListener("click", () => {
      abrirModalAuth(false);
    });
  }
}

// ==========================================
// EVENTOS
// ==========================================
btnVoltar?.addEventListener("click", () => {
  window.history.back();
});

btnInicio?.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

btnAbrirCarrinho?.addEventListener("click", abrirCarrinho);
btnFecharCarrinho?.addEventListener("click", fecharCarrinho);
carrinhoOverlay?.addEventListener("click", (e) => {
  if (e.target === carrinhoOverlay) fecharCarrinho();
});
btnLimparCarrinho?.addEventListener("click", limparCarrinho);
btnFinalizarCarrinho?.addEventListener("click", abrirCheckoutEstiloMercadoLivre);

btnAbrirMeusPedidos?.addEventListener("click", abrirMeusPedidos);
btnFecharMeusPedidos?.addEventListener("click", fecharMeusPedidos);
modalMeusPedidos?.addEventListener("click", (e) => {
  if (e.target === modalMeusPedidos) fecharMeusPedidos();
});

listaProdutos?.addEventListener("click", (e) => {
  const btnAdd = e.target.closest(".btn-carrinho-add");
  if (btnAdd) {
    adicionarAoCarrinho(btnAdd.dataset.id);
    abrirCarrinho();
  }
});

carrinhoItens?.addEventListener("click", (e) => {
  const btnMais = e.target.closest(".btn-mais");
  if (btnMais) return alterarQtdCarrinho(btnMais.dataset.id, 1);

  const btnMenos = e.target.closest(".btn-menos");
  if (btnMenos) return alterarQtdCarrinho(btnMenos.dataset.id, -1);

  const btnRemover = e.target.closest(".btn-remover-item");
  if (btnRemover) return removerDoCarrinho(btnRemover.dataset.id);
});

mlTipoEntrega?.addEventListener("change", atualizarCamposCheckoutML);
btnFecharCheckoutML?.addEventListener("click", fecharCheckoutEstiloMercadoLivre);
modalCheckoutML?.addEventListener("click", (e) => {
  if (e.target === modalCheckoutML) fecharCheckoutEstiloMercadoLivre();
});

btnCopiarPix?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CHAVE_PIX_LOJA);
    btnCopiarPix.textContent = "Copiado!";
    setTimeout(() => {
      btnCopiarPix.textContent = "Copiar Pix";
    }, 1500);
  } catch {
    btnCopiarPix.textContent = CHAVE_PIX_LOJA;
  }
});

formCheckoutML?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (carrinho.length === 0) return;
  if (!usuarioAtual) {
    fecharCheckoutEstiloMercadoLivre();
    abrirModalAuth(false);
    if (authMensagem) {
      authMensagem.style.color = "#475569";
      authMensagem.textContent = "Entre na sua conta ou crie uma para finalizar o pedido.";
    }
    return;
  }

  if (!mlConfirmouPix?.checked) {
    if (mlMensagemPedido) {
      mlMensagemPedido.style.color = "#b91c1c";
      mlMensagemPedido.textContent = "Faça o Pix para a chave acima e confirme para enviar o pedido.";
    }
    return;
  }

  if (btnConfirmarPedido) btnConfirmarPedido.disabled = true;
  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#475569";
    mlMensagemPedido.textContent = "Registrando seu pedido...";
  }

  const totalValor = carrinho.reduce(
    (acc, item) => acc + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );

  const tipoEntregaEscolhida = mlTipoEntrega?.value || "Retirada na loja (Manaus - AM)";
  const previsaoEntrega = calcularPrevisaoEntrega(tipoEntregaEscolhida);
  const enderecoCompleto = tipoEntregaEscolhida.startsWith("Entrega")
    ? [
        mlEndereco?.value.trim(),
        mlEnderecoBairro?.value.trim(),
        mlEnderecoReferencia?.value.trim()
          ? `Referência: ${mlEnderecoReferencia.value.trim()}`
          : ""
      ].filter(Boolean).join(" - ")
    : null;

  const novoPedido = {
    user_id: usuarioAtual.id,
    cliente_nome: mlNomeCliente?.value.trim() || usuarioAtual?.user_metadata?.nome || "Não informado",
    cliente_email: usuarioAtual?.email || null,
    tipo_entrega: tipoEntregaEscolhida,
    endereco: enderecoCompleto,
    forma_pagamento: "Pix",
    pago_na_hora: false,
    detalhe_pagamento: `Pix enviado pelo cliente; aguardando confirmação da loja (chave ${CHAVE_PIX_LOJA})`,
    previsao_entrega: previsaoEntrega,
    troco: null,
    observacao: mlObservacao?.value.trim() || null,
    itens: carrinho.map((item) => ({
      id: item.id,
      nome: item.nome,
      preco: Number(item.preco) || 0,
      qtd: Number(item.qtd) || 0
    })),
    total: Number(totalValor.toFixed(2)),
    status: "aguardando_pagamento"
  };

  const { data, error } = await supabaseClient
    .from("pedidos")
    .insert([novoPedido])
    .select("id")
    .single();

  if (error) {
    console.error("Erro ao salvar pedido:", error);
    if (btnConfirmarPedido) btnConfirmarPedido.disabled = false;
    if (mlMensagemPedido) {
      mlMensagemPedido.style.color = "#b91c1c";
      mlMensagemPedido.textContent = "Não foi possível registrar o pedido. Tente novamente.";
    }
    return;
  }

  if (mlMensagemPedido) {
    mlMensagemPedido.style.color = "#15803d";
    mlMensagemPedido.textContent = `Pedido #${data?.id || ""} recebido. A loja confirmará o pagamento. ${previsaoEntrega}`;
  }

  limparCarrinho();
  formCheckoutML.reset();
  if (mlConfirmouPix) mlConfirmouPix.checked = false;
  if (mlTipoEntrega) mlTipoEntrega.value = "Entrega local (Manaus - AM)";
  atualizarCamposCheckoutML();

  setTimeout(() => {
    fecharCheckoutEstiloMercadoLivre();
    abrirMeusPedidos();
  }, 1400);
});

tabLogin?.addEventListener("click", () => alternarModoAuth(false));
tabRegistro?.addEventListener("click", () => alternarModoAuth(true));
btnFecharAuth?.addEventListener("click", () => {
  limparAcaoAposAuth();
  fecharModalAuth();
});
modalAuth?.addEventListener("click", (e) => {
  if (e.target === modalAuth) {
    limparAcaoAposAuth();
    fecharModalAuth();
  }
});

btnEsqueciSenha?.addEventListener("click", async () => {
  if (!authEmail || !authMensagem || !btnEsqueciSenha) return;

  const email = authEmail.value.trim();
  if (!email) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = "Digite seu e-mail acima e clique em 'Esqueceu sua senha?'.";
    authEmail.focus();
    return;
  }

  authMensagem.style.color = "#475569";
  authMensagem.textContent = "Enviando link de recuperação...";
  btnEsqueciSenha.disabled = true;

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname
  });

  btnEsqueciSenha.disabled = false;

  if (error) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = error.message || "Erro ao enviar e-mail de recuperação.";
    return;
  }

  authMensagem.style.color = "#15803d";
  authMensagem.textContent = "Link enviado! Verifique sua caixa de entrada e spam.";
});

btnReenviarConfirmacao?.addEventListener("click", async () => {
  if (!authEmail || !authMensagem || !btnReenviarConfirmacao) return;

  const email = authEmail.value.trim();
  if (!email) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = "Digite seu e-mail acima antes de reenviar a confirmação.";
    authEmail.focus();
    return;
  }

  authMensagem.style.color = "#475569";
  authMensagem.textContent = "Reenviando confirmação...";
  btnReenviarConfirmacao.disabled = true;

  const { error } = await supabaseClient.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: window.location.origin + window.location.pathname
    }
  });

  btnReenviarConfirmacao.disabled = false;

  if (error) {
    authMensagem.style.color = "#b91c1c";
    authMensagem.textContent = error.message || "Não foi possível reenviar o e-mail.";
    return;
  }

  authMensagem.style.color = "#15803d";
  authMensagem.textContent = "E-mail reenviado! Confira a caixa de entrada e o spam.";
});

formAuth?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!authEmail || !authSenha || !authMensagem || !btnSubmitAuth) return;

  const email = authEmail.value.trim();
  const password = authSenha.value;

  authMensagem.style.color = "#475569";
  authMensagem.textContent = modoRegistro ? "Criando conta..." : "Entrando...";
  btnSubmitAuth.disabled = true;

  if (modoRegistro) {
    const nome = authNome?.value.trim() || "";
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { nome },
        emailRedirectTo: window.location.origin + window.location.pathname
      }
    });

    btnSubmitAuth.disabled = false;

    if (error) {
      authMensagem.style.color = "#b91c1c";
      authMensagem.textContent = error.message || "Não foi possível criar a conta.";
      return;
    }

    authMensagem.style.color = "#15803d";
    if (data.session) {
      authMensagem.textContent = "Conta criada e login realizado!";
      formAuth.reset();
      setTimeout(fecharModalAuth, 700);
    } else {
      authMensagem.textContent = "Conta criada! Confira seu e-mail para confirmar.";
      if (btnReenviarConfirmacao) btnReenviarConfirmacao.style.display = "inline-block";
    }
  } else {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    btnSubmitAuth.disabled = false;

    if (error) {
      authMensagem.style.color = "#b91c1c";
      authMensagem.textContent = "E-mail ou senha incorretos.";
      return;
    }

    formAuth.reset();
    fecharModalAuth();
  }
});

btnFecharNovaSenha?.addEventListener("click", fecharModalNovaSenha);
modalNovaSenha?.addEventListener("click", (e) => {
  if (e.target === modalNovaSenha) fecharModalNovaSenha();
});

formNovaSenha?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!novaSenhaInput || !confirmarNovaSenhaInput || !novaSenhaMensagem || !btnSalvarNovaSenha) return;

  const senha1 = novaSenhaInput.value;
  const senha2 = confirmarNovaSenhaInput.value;

  if (senha1 !== senha2) {
    novaSenhaMensagem.style.color = "#b91c1c";
    novaSenhaMensagem.textContent = "As senhas não coincidem.";
    return;
  }

  novaSenhaMensagem.style.color = "#475569";
  novaSenhaMensagem.textContent = "Atualizando senha...";
  btnSalvarNovaSenha.disabled = true;

  const { error } = await supabaseClient.auth.updateUser({
    password: senha1
  });

  btnSalvarNovaSenha.disabled = false;

  if (error) {
    novaSenhaMensagem.style.color = "#b91c1c";
    novaSenhaMensagem.textContent = error.message || "Não foi possível atualizar a senha.";
    return;
  }

  novaSenhaMensagem.style.color = "#15803d";
  novaSenhaMensagem.textContent = "Senha alterada com sucesso!";
  formNovaSenha.reset();
  setTimeout(fecharModalNovaSenha, 900);
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================
supabaseClient.auth.onAuthStateChange((event, session) => {
  atualizarHeaderUsuario(session?.user || null);
  if (event === "PASSWORD_RECOVERY") {
    abrirModalNovaSenha();
    return;
  }
  retomarAcaoAposAuth(session?.user || null);
});

supabaseClient.auth.getSession().then(({ data }) => {
  const user = data?.session?.user || null;
  atualizarHeaderUsuario(user);
  retomarAcaoAposAuth(user);
});

campoBusca?.addEventListener("input", renderizarProdutos);
filtroCategoria?.addEventListener("change", renderizarProdutos);

renderizarCarrinho();
carregarProdutos();