export type NameGender = 'qualquer' | 'masculino' | 'feminino' | 'neutro';

export type NameSpeciesFilter =
  | 'todas'
  | 'generico'
  | 'aasimar'
  | 'anao'
  | 'draconato'
  | 'elfo'
  | 'gnomo'
  | 'golias'
  | 'humano'
  | 'orc'
  | 'halfling'
  | 'tiferino'
  | 'efa-metamorfo'
  | 'efa-kalashtar'
  | 'efa-khoravar'
  | 'efa-transmorfo'
  | 'efa-forjado-belico'
  | 'vgtm-firbolg'
  | 'vgtm-kenku'
  | 'vgtm-povo-lagarto'
  | 'vgtm-tabaxi'
  | 'vgtm-tritao'
  | 'vgtm-bugbear'
  | 'vgtm-goblin'
  | 'vgtm-hobgoblin'
  | 'vgtm-kobold'
  | 'mtof-gith'
  | 'dndu-corvian'
  | 'dndu-crystalkin'
  | 'dndu-deepling'
  | 'dndu-fairy'
  | 'dndu-genasi';

export type NameTheme =
  | 'qualquer'
  | 'heroi'
  | 'vilao'
  | 'engracado'
  | 'romantico'
  | 'sombrio'
  | 'nobre';

export type NameTitleMode = 'nunca' | 'as_vezes' | 'sempre';

export interface NameGeneratorOptions {
  gender: NameGender;
  species: NameSpeciesFilter;
  theme: NameTheme;
  titleMode: NameTitleMode;
  includeSurname?: boolean;
}

interface SpeciesNamePool {
  label: string;
  masculino: string[];
  feminino: string[];
  neutro: string[];
  sobrenomes: string[];
}

interface TitlePair {
  m: string;
  f: string;
  n: string;
}

interface ThemePool {
  label: string;
  nomes?: {
    masculino: string[];
    feminino: string[];
    neutro: string[];
  };
  sobrenomes?: string[];
  prefixos: TitlePair[];
  sufixos: TitlePair[];
}

export const NAME_GENDER_OPTIONS: { id: NameGender; label: string }[] = [
  { id: 'qualquer', label: 'Qualquer' },
  { id: 'masculino', label: 'Masc.' },
  { id: 'feminino', label: 'Fem.' },
  { id: 'neutro', label: 'Neutro' },
];

export const NAME_SPECIES_OPTIONS: { id: NameSpeciesFilter; label: string }[] = [
  { id: 'todas', label: 'Qualquer espécie' },
  { id: 'generico', label: 'Genérico / Fantasia' },
  { id: 'aasimar', label: 'Aasimar' },
  { id: 'anao', label: 'Anão' },
  { id: 'draconato', label: 'Draconato' },
  { id: 'elfo', label: 'Elfo' },
  { id: 'gnomo', label: 'Gnomo' },
  { id: 'golias', label: 'Golias' },
  { id: 'humano', label: 'Humano' },
  { id: 'orc', label: 'Orc' },
  { id: 'halfling', label: 'Pequenino' },
  { id: 'tiferino', label: 'Tiferino' },
  { id: 'efa-metamorfo', label: 'Metamorfo (EFA)' },
  { id: 'efa-kalashtar', label: 'Kalashtar (EFA)' },
  { id: 'efa-khoravar', label: 'Khoravar (EFA)' },
  { id: 'efa-transmorfo', label: 'Transmorfo (EFA)' },
  { id: 'efa-forjado-belico', label: 'Forjado Bélico (EFA)' },
  { id: 'vgtm-firbolg', label: 'Firbolg (VGtM)' },
  { id: 'vgtm-kenku', label: 'Kenku (VGtM)' },
  { id: 'vgtm-povo-lagarto', label: 'Povo-Lagarto (VGtM)' },
  { id: 'vgtm-tabaxi', label: 'Tabaxi (VGtM)' },
  { id: 'vgtm-tritao', label: 'Tritão (VGtM)' },
  { id: 'vgtm-bugbear', label: 'Bugbear (VGtM)' },
  { id: 'vgtm-goblin', label: 'Goblin (VGtM)' },
  { id: 'vgtm-hobgoblin', label: 'Hobgoblin (VGtM)' },
  { id: 'vgtm-kobold', label: 'Kobold (VGtM)' },
  { id: 'mtof-gith', label: 'Gith (MToF)' },
  { id: 'dndu-corvian', label: 'Corviano (D&DU)' },
  { id: 'dndu-crystalkin', label: 'Cristalino (D&DU)' },
  { id: 'dndu-deepling', label: 'Abissal (D&DU)' },
  { id: 'dndu-fairy', label: 'Fada (D&DU)' },
  { id: 'dndu-genasi', label: 'Genasi (D&DU)' },
];

export const NAME_THEME_OPTIONS: { id: NameTheme; label: string }[] = [
  { id: 'qualquer', label: 'Qualquer tom' },
  { id: 'heroi', label: 'Herói' },
  { id: 'vilao', label: 'Vilão' },
  { id: 'engracado', label: 'Engraçado' },
  { id: 'romantico', label: 'Romântico' },
  { id: 'sombrio', label: 'Sombrio' },
  { id: 'nobre', label: 'Nobre' },
];

export const NAME_TITLE_OPTIONS: { id: NameTitleMode; label: string }[] = [
  { id: 'nunca', label: 'Sem título' },
  { id: 'as_vezes', label: 'Às vezes' },
  { id: 'sempre', label: 'Com título' },
];

/**
 * Imenso acervo de nomes de alta fantasia por espécie D&D 2024 + banco genérico.
 * Evita nomes cotidianos reais em favor de sonoridade épica e identidade racial marcante.
 */
export const SPECIES_NAME_POOLS: Record<Exclude<NameSpeciesFilter, 'todas'>, SpeciesNamePool> = {
  generico: {
    label: 'Genérico',
    masculino: [
      'Afrian', 'Arkin', 'Aldric', 'Alaric', 'Arden', 'Avelar', 'Baelor', 'Balthazar',
      'Bramor', 'Caelum', 'Calder', 'Corvin', 'Daelor', 'Darian', 'Dorian', 'Draven',
      'Edric', 'Eryx', 'Evander', 'Faelan', 'Garrick', 'Gideon', 'Hadrian', 'Haldor',
      'Kaelor', 'Kalen', 'Kargan', 'Korvin', 'Lander', 'Leander', 'Lorcan', 'Lucian',
      'Malrik', 'Marek', 'Orik', 'Oswin', 'Roderick', 'Soren', 'Tarek', 'Thalric',
      'Theron', 'Torin', 'Tristan', 'Ulric', 'Vaelen', 'Valen', 'Varek', 'Vorn',
      'Xandar', 'Zarek',
    ],
    feminino: [
      'Aelin', 'Alara', 'Amara', 'Ariadne', 'Astrid', 'Aurelia', 'Brielle', 'Calista',
      'Cassia', 'Celenia', 'Cordelia', 'Dahlia', 'Elaria', 'Elora', 'Elowen', 'Fiora',
      'Freya', 'Gwendolyn', 'Iliana', 'Isadora', 'Isolde', 'Kaelia', 'Kira', 'Lirael',
      'Lyra', 'Maeve', 'Melisandra', 'Mireya', 'Morgana', 'Naera', 'Nerys', 'Nyxia',
      'Ophelia', 'Ravena', 'Rhoswyn', 'Rosalind', 'Selene', 'Seraphina', 'Syra', 'Thalia',
      'Vaelis', 'Valeria', 'Vespera', 'Vivienne', 'Yara', 'Zorya',
    ],
    neutro: [
      'Aeron', 'Aeth', 'Arden', 'Briar', 'Cael', 'Cinder', 'Cipher', 'Daryn',
      'Echo', 'Ember', 'Eryx', 'Fable', 'Kestrel', 'Lark', 'Linden', 'Lumen',
      'Nyx', 'Onyx', 'Orion', 'Quill', 'Riven', 'Rowan', 'Rune', 'Sable',
      'Sage', 'Soren', 'Talen', 'Tarin', 'Vael', 'Vesper', 'Wren', 'Zephyr',
    ],
    sobrenomes: [
      'Geist', 'Gorus', 'Ashford', 'Blackspire', 'Blackwood', 'Brasa-Fria', 'Caminhante',
      'Coração-de-Ferro', 'Corvo-Branco', 'da Névoa', 'Dorn', 'Drakmoor', 'Espada-Alta',
      'Estrela-do-Norte', 'Ferro-Negro', 'Folha-de-Prata', 'Grimm', 'Guarda-Céu', 'Ironveil',
      'Krag', 'Lobo-Cinza', 'Lume-de-Ouro', 'Montenegro', 'Morrow', 'Noite-Eterna',
      'Pedraverde', 'Pena-Negra', 'Quebra-Escudo', 'Ravencroft', 'Rocha-Alta', 'Silvaris',
      'Solward', 'Sombra-Longa', 'Tempestade', 'Thorne', 'Valemont', 'Vance', 'Vane',
      'Vento-Forte', 'Vespera', 'Voss', 'Voz-de-Trovão', 'Winterfell', 'Zéfiro',
    ],
  },
  aasimar: {
    label: 'Aasimar',
    masculino: [
      'Abiel', 'Azael', 'Caelum', 'Cassiel', 'Daelor', 'Eliam', 'Erelion', 'Haelion',
      'Ithuriel', 'Jophiel', 'Lumenor', 'Maelor', 'Oriel', 'Raziel', 'Samael', 'Seraphiel',
      'Solarius', 'Taelen', 'Urael', 'Valerion', 'Zaelor', 'Zadkiel', 'Auriel', 'Caelor',
      'Sariel', 'Virelion',
    ],
    feminino: [
      'Amariel', 'Aurelia', 'Caelia', 'Celestia', 'Eloria', 'Elysia', 'Haelia', 'Iarael',
      'Lumina', 'Lyralei', 'Nuriael', 'Ophiel', 'Raziela', 'Seraia', 'Seraphina', 'Solana',
      'Solaris', 'Thaliel', 'Uriela', 'Valeska', 'Vesperia', 'Zariel', 'Zoraia', 'Alvoria',
    ],
    neutro: [
      'Aether', 'Alba', 'Aster', 'Aurora', 'Cael', 'Ciel', 'Clarim', 'Elys',
      'Halos', 'Lux', 'Meridian', 'Ori', 'Radiance', 'Serafim', 'Solstice', 'Vaelis',
      'Zenith', 'Lume',
    ],
    sobrenomes: [
      'Alva-Asa', 'Aurora-Dourada', 'Brilho-Calmo', 'Caelborn', 'Chama-Sagrada', 'Coroa-de-Luz',
      'da Alvorada', 'Dawnspire', 'do Firmamento', 'Estrela-Guia', 'Fulgor', 'Guardião-Celeste',
      'Luz-Eterna', 'Manto-Alvo', 'Pena-Solar', 'Raio-de-Prata', 'Sol-Nascente', 'Solarius',
      'Voz-Angelical', 'Zênite',
    ],
  },
  anao: {
    label: 'Anão',
    masculino: [
      'Adrik', 'Alberich', 'Baern', 'Barendd', 'Brottor', 'Bruenor', 'Dain', 'Darrak',
      'Delg', 'Dorin', 'Eberk', 'Einkil', 'Fargrim', 'Flint', 'Gardain', 'Gimli',
      'Harbek', 'Kildrak', 'Morgran', 'Orsik', 'Oskar', 'Rangrim', 'Rurik', 'Taklinn',
      'Thoradin', 'Thorin', 'Tordek', 'Traubon', 'Travok', 'Ulfgar', 'Veit', 'Vondal',
    ],
    feminino: [
      'Artin', 'Audhild', 'Bardryn', 'Dagnal', 'Diesa', 'Eldeth', 'Falkrunn', 'Finellen',
      'Gunnloda', 'Gurdis', 'Helja', 'Hlin', 'Kathra', 'Kristryd', 'Ilde', 'Liftrasa',
      'Mardred', 'Riswynn', 'Sannl', 'Torbera', 'Torgga', 'Vistra', 'Brilda', 'Thordis',
    ],
    neutro: [
      'Beryl', 'Bram', 'Cairn', 'Chumbo', 'Cobre', 'Dorn', 'Durin', 'Forja',
      'Granito', 'Krag', 'Malho', 'Mica', 'Ônix', 'Pyrite', 'Quartzo', 'Runa',
      'Torr', 'Vein',
    ],
    sobrenomes: [
      'Barba-de-Fogo', 'Barba-de-Ferro', 'Bigorna-Forte', 'Bota-de-Pedra', 'Braço-de-Bronze',
      'Coração-de-Granito', 'Durak', 'Escudo-de-Carvalho', 'Forjador', 'Fundidor',
      'Fúria-da-Rocha', 'Grumforge', 'Ironhelm', 'Machado-de-Ouro', 'Martelo-de-Prata',
      'Mão-de-Aço', 'Mina-Funda', 'Montanha-Cinza', 'Pedra-Alta', 'Pico-Gelado',
      'Punho-de-Ferro', 'Quebra-Pedra', 'Runaforte', 'Stonebrow', 'Torrão-Duro',
    ],
  },
  draconato: {
    label: 'Draconato',
    masculino: [
      'Arjhan', 'Balasar', 'Bharash', 'Donaar', 'Ghesh', 'Heskan', 'Kriv', 'Medrash',
      'Mehen', 'Nadarr', 'Pandjed', 'Patrin', 'Rhogar', 'Shamash', 'Shedinn', 'Tarhun',
      'Torinn', 'Vaelgor', 'Vrak', 'Zorath', 'Drakar', 'Kaelgor', 'Syrak', 'Tharox',
    ],
    feminino: [
      'Akra', 'Biri', 'Daar', 'Farideh', 'Harann', 'Havilar', 'Jheri', 'Kava',
      'Korinn', 'Mishann', 'Nala', 'Perra', 'Raiann', 'Sora', 'Surina', 'Thava',
      'Uadjit', 'Vezera', 'Zara', 'Zyntha', 'Kalessin', 'Rhazira', 'Syraxis', 'Vyra',
    ],
    neutro: [
      'Arkan', 'Brassa', 'Cinder', 'Drakon', 'Ember', 'Ignis', 'Kaelith', 'Korr',
      'Pyros', 'Rhox', 'Sarn', 'Scyl', 'Tarkh', 'Vexir', 'Vyrm', 'Zeph', 'Ashar', 'Syth',
    ],
    sobrenomes: [
      'Clethtinthiallor', 'Daardendrian', 'Delmirev', 'Drachedandion', 'Escama-de-Ouro',
      'Fenkenkabradon', 'Garra-Rubra', 'Kepeshkmolik', 'Kerrhylon', 'Kimbatuul',
      'Linxakasendalor', 'Myastan', 'Nemmonis', 'Norixius', 'Ophinshtalajiir',
      'Prexijandilin', 'Shestendeliath', 'Sopro-de-Brasa', 'Turnuroth',
      'Verthisathurgiesh', 'Yarjerit', 'Cinza-de-Fogo',
    ],
  },
  elfo: {
    label: 'Elfo',
    masculino: [
      'Adran', 'Aelar', 'Aramil', 'Arannis', 'Aust', 'Beiro', 'Berrian', 'Carric',
      'Enialis', 'Erdan', 'Erevan', 'Galinndan', 'Hadarai', 'Heian', 'Himo', 'Immeral',
      'Ivellios', 'Laucian', 'Mindartis', 'Paelias', 'Peren', 'Quarion', 'Riardon',
      'Rolen', 'Soveliss', 'Thamior', 'Tharivol', 'Theren', 'Varis', 'Caladrel', 'Sylvar',
    ],
    feminino: [
      'Adrie', 'Althaea', 'Anastrianna', 'Andraste', 'Antinua', 'Bethrynna', 'Birel',
      'Caelynn', 'Drusilia', 'Enna', 'Felosial', 'Ielenia', 'Jelenneth', 'Keyleth',
      'Leshanna', 'Lia', 'Meriele', 'Mialee', 'Naivara', 'Quelenna', 'Quillathe',
      'Sariel', 'Shanairra', 'Shava', 'Silaqui', 'Theirastra', 'Thia', 'Vadania',
      'Valanthe', 'Xanaphia', 'Elanor', 'Luthien',
    ],
    neutro: [
      'Aelen', 'Aeryn', 'Ail', 'Caelis', 'Elar', 'Fael', 'Ilyas', 'Lir',
      'Lórien', 'Nym', 'Quin', 'Rael', 'Sael', 'Selen', 'Syl', 'Thael',
      'Vaelen', 'Yllin', 'Calen',
    ],
    sobrenomes: [
      'Amakiir', 'Amastacia', 'Brisa-Prateada', 'Canto-da-Floresta', 'Estrela-da-Manhã',
      'Flor-de-Outono', 'Folha-de-Ouro', 'Galanodel', 'Holimion', 'Ilphelkiir',
      'Liadon', 'Lume-de-Luar', 'Meliamne', 'Naïlo', 'Passo-de-Sombra', 'Raiz-Antiga',
      'Siannodel', 'Sussurro-Verde', 'Vento-Estelar', 'Xiloscient', 'Sylvaer', 'Aelwyn',
    ],
  },
  gnomo: {
    label: 'Gnomo',
    masculino: [
      'Alston', 'Alvyn', 'Boddynock', 'Brocc', 'Burgell', 'Dimble', 'Eldon', 'Erky',
      'Fonkin', 'Frug', 'Gerbo', 'Gimble', 'Glim', 'Jebeddo', 'Kellen', 'Namfoodle',
      'Orryn', 'Roondar', 'Seebo', 'Sindri', 'Warryn', 'Wrenn', 'Zook', 'Bimble', 'Fizzwick',
    ],
    feminino: [
      'Bimpnottin', 'Breena', 'Caramip', 'Carlin', 'Donella', 'Duvamil', 'Ellyjobell',
      'Ellywick', 'Lilli', 'Loopmottin', 'Lorilla', 'Mardnab', 'Nissa', 'Nyx', 'Oda',
      'Orla', 'Roywyn', 'Shamil', 'Tana', 'Waywocket', 'Zanna', 'Pippa', 'Tinkla', 'Wizzle',
    ],
    neutro: [
      'Bibble', 'Bink', 'Clink', 'Cog', 'Fizz', 'Gidget', 'Jink', 'Lumen',
      'Moppet', 'Nib', 'Pip', 'Quill', 'Spark', 'Tink', 'Wick', 'Zig', 'Sprig', 'Tick',
    ],
    sobrenomes: [
      'Beren', 'Botão-de-Cobre', 'Chispa-Rápida', 'Coroa-de-Engrenagem', 'Daergel',
      'Folkor', 'Garrick', 'Gearspun', 'Gira-Roda', 'Mola-Fina', 'Murnig', 'Nackle',
      'Ningel', 'Olho-de-Lupa', 'Pena-de-Tinta', 'Raulnor', 'Scheppen', 'Sino-de-Latão',
      'Tique-Taque', 'Timbers', 'Turen', 'Zombeteiro',
    ],
  },
  golias: {
    label: 'Golias',
    masculino: [
      'Aukan', 'Eglath', 'Gae-Al', 'Gauthak', 'Ilikan', 'Keothi', 'Kuori', 'Lo-Kag',
      'Manneo', 'Maveith', 'Nalla', 'Orilo', 'Paavu', 'Pethani', 'Thalai', 'Thotham',
      'Uthal', 'Vaunea', 'Vimak', 'Vokar', 'Kragan', 'Mornak', 'Torgath',
    ],
    feminino: [
      'Beatha', 'Gathakanathi', 'Haelia', 'Kalai', 'Kori', 'Letha', 'Mavea', 'Nallia',
      'Orea', 'Paavia', 'Soraia', 'Thalia', 'Uthara', 'Vaunara', 'Vimia', 'Zora',
      'Kaelga', 'Mornia', 'Tala', 'Ygritte', 'Braka', 'Volda',
    ],
    neutro: [
      'Auk', 'Bruma', 'Cume', 'Geada', 'Gran', 'Kag', 'Kor', 'Lume',
      'Morn', 'Neve', 'Pico', 'Rocha', 'Thal', 'Trovão', 'Uth', 'Vento', 'Skal',
    ],
    sobrenomes: [
      'Agarra-Nuvem', 'Alto-Pico', 'Amansa-Ursa', 'Anda-no-Gelo', 'Bate-Rocha',
      'Caça-Avalanche', 'Coração-de-Pedra', 'Esmaga-Escudo', 'Fende-Cume', 'Guarda-Passo',
      'Lança-Trovão', 'Olho-de-Águia', 'Passo-de-Trovão', 'Quebra-Gelo',
      'Raio-de-Montanha', 'Sangue-de-Geada', 'Sem-Medo', 'Voz-de-Pedra', 'Skarn', 'Valkor',
    ],
  },
  humano: {
    label: 'Humano',
    masculino: [
      'Afrian', 'Arkin', 'Alder', 'Baelen', 'Brennan', 'Caelor', 'Corvus', 'Darek',
      'Dorian', 'Eamon', 'Eryx', 'Faelor', 'Gareth', 'Gideon', 'Halvard', 'Jareth',
      'Kaelen', 'Kalen', 'Kargan', 'Lander', 'Lorcan', 'Marek', 'Orik', 'Orin',
      'Roderic', 'Rowan', 'Soren', 'Tarek', 'Thalor', 'Thane', 'Torin', 'Ulric',
      'Vaelen', 'Varek', 'Varian', 'Vorin', 'Warden', 'Zane',
    ],
    feminino: [
      'Aelin', 'Alara', 'Alys', 'Ardena', 'Ashlyn', 'Brenna', 'Briar', 'Caelia',
      'Carys', 'Dahlia', 'Eira', 'Elara', 'Elowen', 'Fiora', 'Freya', 'Isla',
      'Kaelia', 'Kira', 'Lyra', 'Lyssa', 'Maeve', 'Maren', 'Mira', 'Morwen',
      'Naera', 'Nerys', 'Nyra', 'Rhea', 'Rhian', 'Rowena', 'Selene', 'Seren',
      'Syla', 'Tamsin', 'Thalia', 'Vaelis', 'Vespera', 'Ysolde',
    ],
    neutro: [
      'Aeron', 'Arden', 'Ashen', 'Briar', 'Cael', 'Cinder', 'Corin', 'Daryn',
      'Echo', 'Ember', 'Fable', 'Kestrel', 'Lark', 'Linden', 'Onyx', 'Quill',
      'Riven', 'Rowan', 'Rune', 'Sable', 'Sage', 'Talen', 'Vael', 'Vesper', 'Wren',
    ],
    sobrenomes: [
      'Geist', 'Gorus', 'Aldgate', 'Ashford', 'Blackthorn', 'Blackwood', 'Brand',
      'Caldwell', 'Corvus', 'Crowe', 'Dorn', 'Drakmoor', 'Falken', 'Frost',
      'Graves', 'Greycloak', 'Halden', 'Hawthorne', 'Ironwood', 'Korr', 'Marrow',
      'Morvaine', 'Nightwell', 'Northwind', 'Oakhart', 'Ravencourt', 'Redgrave',
      'Silverbrook', 'Stallard', 'Sterling', 'Stormhold', 'Strickland', 'Thorne',
      'Valemont', 'Valen', 'Vance', 'Vane', 'Voss', 'Warden', 'Westfall', 'Wolfe',
    ],
  },
  orc: {
    label: 'Orc',
    masculino: [
      'Dench', 'Drog', 'Feng', 'Gell', 'Goruk', 'Grom', 'Henk', 'Holg',
      'Imsh', 'Keth', 'Kragor', 'Krusk', 'Mhurren', 'Mog', 'Ront', 'Shump',
      'Thokk', 'Uzgash', 'Varg', 'Zug', 'Grash', 'Khorg', 'Morgath', 'Skarn',
    ],
    feminino: [
      'Baggi', 'Emen', 'Engong', 'Grisha', 'Kansif', 'Korga', 'Morga', 'Myev',
      'Neega', 'Ovak', 'Ownka', 'Shautha', 'Sutha', 'Ursa', 'Vola', 'Volen',
      'Yevelda', 'Zora', 'Dura', 'Kragha', 'Rukha', 'Vorgra',
    ],
    neutro: [
      'Ash', 'Brug', 'Dorn', 'Gar', 'Gorg', 'Gru', 'Hark', 'Krag',
      'Mog', 'Nok', 'Ruk', 'Skar', 'Thag', 'Urg', 'Vrak', 'Grax', 'Krok',
    ],
    sobrenomes: [
      'Cicatriz-Funda', 'Colmado-de-Aço', 'Crânio-Rendido', 'Dente-de-Lobo', 'Derruba-Muro',
      'Espírito-Feroz', 'Grito-de-Guerra', 'Lança-Quebrada', 'Machado-Roxo', 'Mão-Vermelha',
      'Olho-de-Fogo', 'Passo-Pesado', 'Pele-de-Ferro', 'Presa-Branca', 'Punho-de-Pedra',
      'Quebra-Ossos', 'Sangue-Quente', 'Sem-Correntes', 'Trovão-Verde', 'Garra-Negra',
    ],
  },
  halfling: {
    label: 'Pequenino',
    masculino: [
      'Alton', 'Ander', 'Bram', 'Cade', 'Corrin', 'Eldon', 'Errich', 'Finnan',
      'Garret', 'Lindal', 'Lyle', 'Merric', 'Milo', 'Osborn', 'Perrin', 'Pippin',
      'Reed', 'Roscoe', 'Samwise', 'Wellby', 'Bungo', 'Odo', 'Fosco',
    ],
    feminino: [
      'Andry', 'Bree', 'Callie', 'Cora', 'Euphemia', 'Flora', 'Jillian', 'Kithri',
      'Lavinia', 'Lidda', 'Merla', 'Milly', 'Nedda', 'Paela', 'Portia', 'Rosie',
      'Seraphina', 'Shaena', 'Trym', 'Vani', 'Verna', 'Primula', 'Tansy',
    ],
    neutro: [
      'Bean', 'Bram', 'Clover', 'Fin', 'Jem', 'Kit', 'Lark', 'Merry',
      'Pip', 'Poppy', 'Reed', 'Sage', 'Sunny', 'Wren', 'Bramble', 'Hazel', 'Thistle',
    ],
    sobrenomes: [
      'Bolseiro', 'Boa-Pinta', 'Bota-Rápida', 'Cacho-de-Ouro', 'Colina-Verde',
      'Copo-Cheio', 'Dedo-Leve', 'Faca-de-Manteiga', 'Folha-Mansa', 'Garrafa-Boa',
      'Jardim-Alto', 'Lago-Manso', 'Mão-Leve', 'Pão-Quente', 'Pé-de-Coelho',
      'Pé-Felpudo', 'Ponte-Alta', 'Prado-Bom', 'Riso-Fácil', 'Sombra-de-Chá', 'Vela-de-Mel',
    ],
  },
  tiferino: {
    label: 'Tiferino',
    masculino: [
      'Akmenos', 'Amnon', 'Azazel', 'Barakas', 'Damakos', 'Dante', 'Ekemon', 'Iados',
      'Kairon', 'Leucis', 'Lucien', 'Malphas', 'Melech', 'Mordai', 'Morthos', 'Pelaios',
      'Skamos', 'Therai', 'Vex', 'Zarek', 'Xylar', 'Nyxon', 'Vaelor',
    ],
    feminino: [
      'Akta', 'Anakis', 'Bryseis', 'Carmilla', 'Criella', 'Damaia', 'Ea', 'Kallista',
      'Lerissa', 'Lilith', 'Makaria', 'Nemeia', 'Nyxia', 'Orianna', 'Phelaia', 'Ravena',
      'Rieta', 'Sable', 'Vespera', 'Zara', 'Belladona', 'Xylia',
    ],
    neutro: [
      'Arte', 'Bruma', 'Carmesim', 'Cinza', 'Crença', 'Desespero', 'Eco', 'Glória',
      'Ideal', 'Ironia', 'Lamento', 'Medo', 'Música', 'Pena', 'Promessa', 'Sombra',
      'Temeridade', 'Tormento', 'Obsidiana',
    ],
    sobrenomes: [
      'Asa-de-Cinza', 'Brasa-Sombria', 'Chifre-Quebrado', 'Chama-Pálida', 'Coroa-de-Espinhos',
      'da Encruzilhada', 'do Eclipse', 'Dente-de-Ônix', 'Fio-de-Prata', 'Fogo-Frio',
      'Meia-Noite', 'Olho-de-Brasa', 'Pacto-Antigo', 'Pétala-Negra', 'Rastro-de-Fumaça',
      'Rubi-Sombrio', 'Sangue-de-Estrela', 'Sussurro-Rubro', 'Véu-de-Obsidiana', 'Vaelthorne',
    ],
  },
  'efa-metamorfo': {
    label: 'Metamorfo',
    masculino: [
      'Aum', 'Bin', 'Dox', 'Fen', 'Gad', 'Hask', 'Jin', 'Kix', 'Lom', 'Mav',
      'Nyx', 'Osk', 'Pex', 'Quil', 'Rax', 'Sim', 'Taz', 'Ulm', 'Vex', 'Yor',
    ],
    feminino: [
      'Aya', 'Bria', 'Cea', 'Dina', 'Emi', 'Fae', 'Gis', 'Hala', 'Ira', 'Jex',
      'Kira', 'Lia', 'Mira', 'Nora', 'Ona', 'Pia', 'Rina', 'Sela', 'Tia', 'Vea',
    ],
    neutro: [
      'Alba', 'Bico', 'Cera', 'Dama', 'Eco', 'Face', 'Giro', 'Iris', 'Juno', 'Kova',
      'Lume', 'Mimo', 'Nexo', 'Orbe', 'Pele', 'Riso', 'Seda', 'Tom', 'Véu', 'Zelo',
    ],
    sobrenomes: [
      'Camaleão', 'Cem-Rostos', 'Espelho-Vazio', 'Falso-Nome', 'Fio-Mutável',
      'Lâmina-de-Seda', 'Máscara-Pálida', 'Mil-Vozes', 'Névoa-de-Prata', 'Passo-Fugaz',
      'Pena-Gris', 'Rosto-Liso', 'Sombra-Clara', 'Tinta-Branca', 'Troca-Pele',
      'Véu-de-Cinza', 'Voz-Emprestada',
    ],
  },
  'efa-kalashtar': {
    label: 'Kalashtar',
    masculino: [
      'Adar', 'Ashar', 'Corad', 'Dalash', 'Elnar', 'Gharad', 'Halkad', 'Ishat', 'Kalar', 'Kosh',
      'Lanar', 'Malad', 'Narat', 'Orad', 'Sarat', 'Tash', 'Tolar', 'Vakar', 'Varad', 'Zalar',
    ],
    feminino: [
      'Asha', 'Dala', 'Haka', 'Ilana', 'Jasha', 'Kala', 'Kasha', 'Lana', 'Mala', 'Nari',
      'Orin', 'Rasha', 'Sari', 'Shala', 'Tala', 'Tari', 'Usha', 'Vani', 'Yara', 'Zari',
    ],
    neutro: [
      'Adarath', 'Ashan', 'Dalor', 'Elan', 'Harath', 'Ishar', 'Kaleth', 'Koren', 'Laneth', 'Malor',
      'Nareth', 'Oreth', 'Saren', 'Shaleth', 'Taleth', 'Tarath', 'Vaketh', 'Varen', 'Yareth', 'Zareth',
    ],
    sobrenomes: [
      'do Elo-Claro', 'Sonho-Sereno', 'Mente-Alta', 'Luz-de-Adar', 'Voz-Calma',
      'Espelho-Quori', 'Guardião-da-Alva', 'Chama-Quietude', 'Sopro-da-Mente', 'Trilha-Onírica',
      'Véu-do-Sonho', 'Eco-de-Cristal', 'Alma-Gêmea', 'Olho-Sereno', 'Brilho-Silente',
      'Ponte-de-Éter',
    ],
  },
  'efa-khoravar': {
    label: 'Khoravar',
    masculino: [
      'Aelar', 'Caelan', 'Dorian', 'Elian', 'Faelen', 'Galan', 'Kael', 'Lorian', 'Maelor', 'Nolan',
      'Oren', 'Rael', 'Soren', 'Taren', 'Theron', 'Valen', 'Varian', 'Xander', 'Yorik', 'Zeren',
    ],
    feminino: [
      'Alina', 'Aurelia', 'Caelia', 'Elara', 'Fiora', 'Ilyana', 'Kaela', 'Liora', 'Lyra', 'Maia',
      'Nadia', 'Oriana', 'Sera', 'Shae', 'Sienna', 'Talia', 'Thea', 'Valeria', 'Vesper', 'Zara',
    ],
    neutro: [
      'Aeren', 'Cael', 'Elen', 'Faren', 'Jorim', 'Kiran', 'Liren', 'Maren', 'Neren', 'Olin',
      'Riven', 'Sael', 'Siren', 'Talis', 'Tarin', 'Vael', 'Veren', 'Wren', 'Zael', 'Zin',
    ],
    sobrenomes: [
      "d'Lyrandar", "d'Medani", 'Alvorecer', 'Brisa-de-Mar', 'Céu-Aberto',
      'da Ponte-Viva', 'Elo-de-Prata', 'Folha-de-Ouro', 'Gota-de-Chuva', 'Horizonte-Claro',
      'Maré-Mansa', 'Nuvem-Alta', 'Ponte-das-Estrelas', 'Raio-Suave', 'Vento-Firme',
      'Voz-de-Cristal',
    ],
  },
  'efa-transmorfo': {
    label: 'Transmorfo',
    masculino: [
      'Bram', 'Cane', 'Dorn', 'Fang', 'Garr', 'Hark', 'Jagg', 'Korg', 'Lupo', 'Malk',
      'Nash', 'Orsk', 'Rask', 'Sable', 'Talon', 'Thorn', 'Torv', 'Ulf', 'Varg', 'Wulf',
    ],
    feminino: [
      'Asha', 'Bria', 'Dusk', 'Fera', 'Gale', 'Haze', 'Jana', 'Kira', 'Luna', 'Mara',
      'Nyx', 'Opal', 'Raina', 'Sera', 'Shira', 'Tala', 'Ursa', 'Vega', 'Vix', 'Wren',
    ],
    neutro: [
      'Ash', 'Bane', 'Briar', 'Claw', 'Dart', 'Flint', 'Grit', 'Hawk', 'Lynx', 'Moss',
      'Pike', 'Reed', 'Ridge', 'Rush', 'Slate', 'Spike', 'Storm', 'Swift', 'Twig', 'Wild',
    ],
    sobrenomes: [
      'Casca-Fria', 'Coração-de-Lobo', 'Dente-Firme', 'Garra-Rápida', 'Língua-de-Bruma',
      'Lua-Cheia', 'Olho-de-Águia', 'Passo-de-Lince', 'Pele-de-Urso', 'Pelo-Cinza',
      'Presa-Longa', 'Rastro-Selvagem', 'Sangue-de-Fera', 'Sombra-da-Mata', 'Vento-do-Norte',
      'Uivo-Distante',
    ],
  },
  'efa-forjado-belico': {
    label: 'Forjado Bélico',
    masculino: [
      'Aço', 'Bastião', 'Baluarte', 'Brado', 'Cão-de-Guarda', 'Cravo', 'Dardo', 'Escudo', 'Ferro', 'Forja',
      'Ginete', 'Golpe', 'Lança', 'Malho', 'Muro', 'Pilar', 'Prumo', 'Sentinela', 'Torre', 'Vigia',
    ],
    feminino: [
      'Agulha', 'Âncora', 'Bigorna', 'Chapa', 'Centelha', 'Cota', 'Efigie', 'Égide', 'Faca', 'Fenda',
      'Gema', 'Lâmina', 'Linha', 'Marca', 'Mira', 'Placa', 'Roda', 'Sonda', 'Trama', 'Viga',
    ],
    neutro: [
      'Arco', 'Bronz', 'Cabo', 'Cinzel', 'Cobre', 'Eco', 'Eixo', 'Elmo', 'Fio', 'Foco',
      'Gume', 'Haste', 'Lume', 'Malha', 'Nexo', 'Orbe', 'Parafuso', 'Rebite', 'Selo', 'Terno',
    ],
    sobrenomes: [
      'Aliança-de-Aço', 'Braço-de-Ferro', 'Casca-de-Carvalho', 'Chama-de-Forja', 'Cinza-de-Guerra',
      'da Última-Linha', 'de Bronce', 'de Ferro-Negro', 'Escudo-Vigilante', 'Fio-de-Prata',
      'Lança-Firme', 'Mão-de-Pedra', 'Núcleo-Firme', 'Passo-de-Ferro', 'Placa-Antiga',
      'Voz-de-Latão',
    ],
  },
  'vgtm-firbolg': {
    label: 'Firbolg',
    masculino: [
      'Aeron', 'Bramar', 'Cador', 'Dainor', 'Ealdor', 'Faelar', 'Garran', 'Haldor', 'Ivarn', 'Kaelorn',
      'Lornan', 'Maelor', 'Neran', 'Orinor', 'Peldar', 'Raelen', 'Soran', 'Tarnor', 'Ulfar', 'Vaelorn',
    ],
    feminino: [
      'Aelwen', 'Briara', 'Caela', 'Dahlia', 'Eirwen', 'Fiora', 'Gwenn', 'Haelia', 'Ilyra', 'Kaelin',
      'Liora', 'Mirel', 'Nerina', 'Orla', 'Phaedra', 'Rhian', 'Seren', 'Thalia', 'Vaelis', 'Ysolde',
    ],
    neutro: [
      'Alden', 'Bramble', 'Cedar', 'Druin', 'Elden', 'Fennel', 'Grove', 'Hazel', 'Juniper', 'Linden',
      'Moss', 'Oak', 'Rowan', 'Sage', 'Sorrel', 'Thorn', 'Willow', 'Yarrow',
    ],
    sobrenomes: [
      'Casca-de-Carvalho', 'Coração-de-Musgo', 'da Clareira', 'da Raiz-Antiga', 'Folha-de-Prata',
      'Guardião-da-Mata', 'Lume-do-Bosque', 'Névoa-Verde', 'Olho-de-Coruja', 'Passo-de-Cervo',
      'Ramo-Firme', 'Raiz-Profunda', 'Seiva-Clara', 'Sombra-de-Pinho', 'Vento-do-Vale', 'Voz-das-Árvores',
    ],
  },
  'vgtm-kenku': {
    label: 'Kenku',
    masculino: [
      'Bico-Rápido', 'Brocado', 'Chispa', 'Corvo', 'Estalo', 'Ferrugem', 'Fio-de-Prata', 'Grasno', 'Gritar', 'Lágrima',
      'Machado', 'Naco', 'Pena-Negra', 'Pingo', 'Prego', 'Ralador', 'Risco', 'Sineta', 'Talo', 'Vento-Seco',
    ],
    feminino: [
      'Asa-Leve', 'Brisa', 'Campainha', 'Cinza', 'Corda', 'Ecoa', 'Faísca', 'Flauta', 'Garoa', 'Lixa',
      'Maré', 'Mola', 'Nuvem', 'Palha', 'Pena-Branca', 'Pluma', 'Rima', 'Sopro', 'Tinta', 'Voz-Fina',
    ],
    neutro: [
      'Apito', 'Badalo', 'Bate-Asa', 'Buzina', 'Caco', 'Click', 'Cravo', 'Eco', 'Estilhaço', 'Fole',
      'Gota', 'Jato', 'Lacre', 'Pingo', 'Raspão', 'Ruído', 'Silvo', 'Zunido',
    ],
    sobrenomes: [
      'Bico-Afiado', 'Canto-Rouco', 'Chave-Quebrada', 'Copiador', 'da Calha', 'do Telhado',
      'Eco-de-Bronze', 'Língua-de-Prata', 'Mão-Leve', 'Olho-de-Vidro', 'Passo-Mudo',
      'Pena-Sombria', 'Pó-de-Tinta', 'Riso-de-Corvo', 'Sombra-Rápida', 'Vela-Apagada',
    ],
  },
  'vgtm-povo-lagarto': {
    label: 'Povo-Lagarto',
    masculino: [
      'Achuak', 'Aryte', 'Baeshra', 'Darastrix', 'Garurt', 'Irhtos', 'Jhank', 'Kepesk', 'Kethend', 'Korth',
      'Kosj', 'Kothar', 'Litrix', 'Mirik', 'Othokent', 'Sauriv', 'Throden', 'Thurkear', 'Usk', 'Vargach',
    ],
    feminino: [
      'Achuak', 'Draxia', 'Escama', 'Irhta', 'Kala', 'Kepra', 'Ketha', 'Lira', 'Mirka', 'Nethra',
      'Othra', 'Sauria', 'Sira', 'Throka', 'Uska', 'Valigna', 'Vara', 'Verthica', 'Vutha', 'Vytha',
    ],
    neutro: [
      'Agulha', 'Água-Fria', 'Broto', 'Casco', 'Dente', 'Garra', 'Lama', 'Lança', 'Limo', 'Nuvem',
      'Olho-Liso', 'Pedra', 'Presa', 'Raiz', 'Risco', 'Sangue-Frio', 'Sol-Seco', 'Vulto',
    ],
    sobrenomes: [
      'Água-Funda', 'Cauda-de-Ferro', 'Crania-Dura', 'Dente-Branco', 'Escama-Verde', 'Fome-Longa',
      'Garra-Negra', 'Lama-Densa', 'Mandíbula-Firme', 'Olho-de-Âmbar', 'Passo-Silente',
      'Pele-de-Musgo', 'Presa-Seca', 'Raio-de-Pântano', 'Rio-Escuro', 'Sol-de-Barro',
    ],
  },
  'vgtm-tabaxi': {
    label: 'Tabaxi',
    masculino: [
      'Bico-de-Jade', 'Caminho-Longo', 'Céu-de-Chuva', 'Coração-de-Vento', 'Dente-de-Cobre', 'Eco-da-Mata', 'Estrela-Alta', 'Fio-de-Ouro', 'Garrão', 'Lago-Calmo',
      'Lume-da-Noite', 'Nuvem-Alta', 'Olho-de-Seda', 'Passo-de-Fumaça', 'Pico-Frio', 'Rio-Rápido', 'Sombra-Leve', 'Sol-Dourado', 'Tigre-Cinza', 'Vento-Sul',
    ],
    feminino: [
      'Alba-de-Prata', 'Brisa-de-Mel', 'Chama-Suave', 'Chuva-Fina', 'Coroa-de-Flores', 'Duna-Clara', 'Estrela-Mansa', 'Flor-de-Brasa', 'Folha-Dourada', 'Gema-Verde',
      'Lua-Pálida', 'Maré-Doce', 'Névoa-Quente', 'Onda-Leve', 'Pata-Mansa', 'Pérola-Cinza', 'Pluma-de-Sol', 'Rosa-de-Seda', 'Sombra-Fria', 'Voz-de-Sino',
    ],
    neutro: [
      'Âmbar-Claro', 'Brilho-Fugaz', 'Cinza-do-Céu', 'Corda-de-Ouro', 'Eco-Distante', 'Fio-de-Prata', 'Gota-de-Orvalho', 'Horizonte', 'Iris-Verde', 'Luz-de-Vela',
      'Manta-de-Vento', 'Nó-de-Seda', 'Orvalho', 'Passo-Curto', 'Poeira-Estelar', 'Raio-Suave', 'Trovão-Longe', 'Vento-Livre',
    ],
    sobrenomes: [
      'da Montanha-Alta', 'do Rio-Largo', 'Caça-Nuvem', 'Colecionador', 'Dorme-ao-Sol', 'Escala-Pinho',
      'Fala-com-Vento', 'Garra-Mansa', 'Guarda-Segredo', 'Olho-Curioso', 'Passo-de-Veludo',
      'Pula-Telhado', 'Rastro-de-Ouro', 'Ri-no-Escuro', 'Segue-Estrela', 'Vê-no-Escuro',
    ],
  },
  'vgtm-tritao': {
    label: 'Tritão',
    masculino: [
      'Corus', 'Delnis', 'Jhimas', 'Keros', 'Molos', 'Nalos', 'Vodos', 'Zunis', 'Ahlors', 'Benthos',
      'Caelos', 'Doryn', 'Eryos', 'Galyx', 'Hyros', 'Marnos', 'Nereus', 'Pelag', 'Thalor', 'Veyros',
    ],
    feminino: [
      'Aryn', 'Belthyn', 'Doryn', 'Edryn', 'Feloren', 'Halyn', 'Iryn', 'Kalyn', 'Loryn', 'Melyn',
      'Nelyn', 'Oryn', 'Pelyn', 'Selyn', 'Shalyn', 'Telyn', 'Vlaryn', 'Yelyn', 'Zelyn', 'Nereia',
    ],
    neutro: [
      'Ahlis', 'Benthin', 'Coral', 'Delfin', 'Elyr', 'Falin', 'Galin', 'Halis', 'Koralis', 'Maris',
      'Nalis', 'Oris', 'Peloris', 'Salin', 'Talin', 'Thalis', 'Velys', 'Zalis',
    ],
    sobrenomes: [
      'Ahlorsath', 'Benthosath', 'Corallath', 'Dalmorath', 'Maruvaxath', 'Nereusath',
      'Pelagath', 'Pumanath', 'Salinath', 'Thalassath', 'Ulanath', 'Vuuvaxath',
      'do Recife-Negro', 'da Fossa-Clara', 'Corrente-Fria', 'Guardião-da-Maré',
    ],
  },
  'vgtm-bugbear': {
    label: 'Bugbear',
    masculino: [
      'Brog', 'Crag', 'Durg', 'Gnar', 'Grak', 'Grog', 'Hrug', 'Karg', 'Krag', 'Krug',
      'Morg', 'Norg', 'Ruk', 'Skar', 'Slog', 'Thok', 'Torg', 'Ulg', 'Vrag', 'Zog',
    ],
    feminino: [
      'Baga', 'Brogra', 'Dura', 'Gnaa', 'Graka', 'Hruka', 'Karga', 'Kraga', 'Morga', 'Naga',
      'Raka', 'Skara', 'Sloga', 'Thoka', 'Torga', 'Uga', 'Vaga', 'Vraga', 'Zaga', 'Zora',
    ],
    neutro: [
      'Bag', 'Bork', 'Chomp', 'Druk', 'Gank', 'Glum', 'Grit', 'Grub', 'Hulk', 'Klomp',
      'Lurk', 'Muck', 'Pelt', 'Runt', 'Snag', 'Stomp', 'Thud', 'Tusk',
    ],
    sobrenomes: [
      'Braço-Longo', 'Cabeça-de-Pedra', 'Dente-Sujo', 'Esmaga-Osso', 'Fome-Eterna', 'Garra-Peluda',
      'Mão-de-Ferro', 'Olho-Vermelho', 'Passo-Pesado', 'Pelo-de-Cinza', 'Quebra-Escudo',
      'Riso-Rouco', 'Sombra-Bruta', 'Toca-de-Lama', 'Uivo-Baixo', 'Vulto-da-Caverna',
    ],
  },
  'vgtm-goblin': {
    label: 'Goblin',
    masculino: [
      'Bik', 'Drik', 'Fik', 'Gik', 'Gnak', 'Kik', 'Knik', 'Mik', 'Nik', 'Pik',
      'Rik', 'Sik', 'Skik', 'Snik', 'Tik', 'Vik', 'Wrik', 'Yik', 'Zik', 'Znak',
    ],
    feminino: [
      'Bika', 'Drika', 'Fika', 'Gika', 'Gnaa', 'Kika', 'Mika', 'Nika', 'Pika', 'Rika',
      'Sika', 'Skika', 'Snika', 'Tika', 'Vika', 'Wrika', 'Yika', 'Zika', 'Znaa', 'Pip',
    ],
    neutro: [
      'Bip', 'Blit', 'Chik', 'Drip', 'Fizz', 'Glit', 'Jip', 'Klip', 'Nib', 'Pip',
      'Quip', 'Rip', 'Skrit', 'Snip', 'Tick', 'Twig', 'Zip', 'Zit',
    ],
    sobrenomes: [
      'Bate-Lata', 'Bico-Torto', 'Bolso-Roto', 'Cata-Sucata', 'Dente-de-Lixo', 'Estoura-Pote',
      'Foge-Rápido', 'Garra-Suja', 'Mão-Rápida', 'Nariz-Fino', 'Olho-de-Fogo',
      'Pula-Cerca', 'Rato-de-Mina', 'Riso-Agudo', 'Sombra-Curta', 'Tropeça-Pedra',
    ],
  },
  'vgtm-hobgoblin': {
    label: 'Hobgoblin',
    masculino: [
      'Arvok', 'Bralk', 'Darnak', 'Drak', 'Garuk', 'Harak', 'Kardok', 'Khorak', 'Kragok', 'Maruk',
      'Narkok', 'Orduk', 'Ragnar', 'Sarkok', 'Tarkok', 'Thrak', 'Urdok', 'Varkok', 'Vrak', 'Zarkok',
    ],
    feminino: [
      'Arva', 'Brala', 'Darna', 'Draka', 'Garuka', 'Haraka', 'Karda', 'Khora', 'Kraga', 'Maruka',
      'Narka', 'Orduka', 'Ragna', 'Sarka', 'Tarka', 'Thraka', 'Urduka', 'Varka', 'Vraka', 'Zarka',
    ],
    neutro: [
      'Arval', 'Bral', 'Darn', 'Drax', 'Gar', 'Har', 'Kard', 'Khor', 'Krag', 'Mar',
      'Nark', 'Ord', 'Sark', 'Tark', 'Thrax', 'Urd', 'Vark', 'Zark',
    ],
    sobrenomes: [
      'Bandeira-Vermelha', 'Braço-de-Aço', 'Cinturão-de-Ferro', 'Elmo-Negro', 'Escudo-Firme',
      'Espada-Reta', 'Falange-de-Aço', 'Fiel-ao-Pacto', 'Forja-de-Guerra', 'Lança-de-Ferro',
      'Linha-de-Frente', 'Mão-de-Ordem', 'Marca-da-Legião', 'Olho-de-Ferro', 'Passo-de-Marcha', 'Punho-Firme',
    ],
  },
  'vgtm-kobold': {
    label: 'Kobold',
    masculino: [
      'Arix', 'Deekin', 'Grix', 'Kip', 'Meepo', 'Nix', 'Orix', 'Pox', 'Quix', 'Rik',
      'Rix', 'Skrix', 'Snix', 'Tik', 'Trix', 'Vix', 'Wrix', 'Yip', 'Zix', 'Zok',
    ],
    feminino: [
      'Aria', 'Deeka', 'Gria', 'Kipa', 'Meepa', 'Nixa', 'Oria', 'Poxa', 'Quia', 'Rika',
      'Rixa', 'Skria', 'Snia', 'Tika', 'Tria', 'Vixa', 'Wria', 'Yipa', 'Zixa', 'Zoka',
    ],
    neutro: [
      'Bip', 'Chip', 'Clak', 'Dink', 'Fink', 'Gink', 'Klink', 'Nik', 'Pip', 'Plink',
      'Skink', 'Snik', 'Tink', 'Yip', 'Zink', 'Zip', 'Zok', 'Zot',
    ],
    sobrenomes: [
      'Armadilha-Fina', 'Brilho-de-Ouro', 'Cava-Túnel', 'Cinza-de-Dragão', 'Dente-Pequeno',
      'Escama-Rubra', 'Faísca-de-Vela', 'Fio-de-Cobre', 'Garra-Leve', 'Lanterna-Baixa',
      'Olho-de-Rubi', 'Pó-de-Pedra', 'Presa-de-Prata', 'Rastro-de-Cinza', 'Sombra-de-Cova', 'Vigia-da-Mina',
    ],
  },
  'mtof-gith': {
    label: 'Gith',
    masculino: [
      'Dak', 'Gith', 'Kaar', 'Karr', 'Kez', 'Mek', 'Naar', 'Osk', 'Reth', 'Sar',
      'Thar', 'Tzun', 'Usk', 'Vaak', 'Vael', 'Vok', 'Xaar', 'Yor', 'Zaar', 'Zerth',
    ],
    feminino: [
      'Adra', 'Bara', 'Cera', 'Daka', 'Githa', 'Kara', 'Keza', 'Meka', 'Nara', 'Oska',
      'Retha', 'Sara', 'Thara', 'Vaka', 'Vala', 'Voka', 'Xara', 'Yora', 'Zara', 'Zertha',
    ],
    neutro: [
      'Adar', 'Astral', 'Daketh', 'Githal', 'Karith', 'Kezith', 'Limbo', 'Mekal', 'Narith', 'Oskal',
      'Rethal', 'Sarith', 'Tharal', 'Vakal', 'Valeth', 'Vokal', 'Xarith', 'Zarith',
    ],
    sobrenomes: [
      'de Tu’narath', 'da Lâmina-Prata', 'do Plano-Astral', 'do Limbo', 'Mente-de-Aço',
      'Alma-Livre', 'Caça-Ilitide', 'Caminho-de-Zerthimon', 'Eco-do-Vazio', 'Estrela-Pálida',
      'Fio-Psiônico', 'Gume-Astral', 'Luz-de-Vlaakith', 'Orbe-Mental', 'Passo-Planar', 'Voz-Silente',
    ],
  },
  'dndu-corvian': {
    label: 'Corviano',
    masculino: [
      'Aeraka', 'Aial', 'Anzu', 'Ayuk', 'Corax', 'Cren', 'Dral', 'Gawen', 'Hask', 'Krak',
      'Kren', 'Morn', 'Nox', 'Orrak', 'Prax', 'Quor', 'Ravik', 'Sorn', 'Vrak', 'Zorn',
    ],
    feminino: [
      'Aera', 'Aila', 'Anza', 'Ayra', 'Cora', 'Crena', 'Drala', 'Gara', 'Kala', 'Krena',
      'Mora', 'Nyxa', 'Orra', 'Prena', 'Quora', 'Ravena', 'Sora', 'Veya', 'Vraka', 'Zora',
    ],
    neutro: [
      'Asa-Gris', 'Bico-Seco', 'Cinza', 'Corvo', 'Eco', 'Fenda', 'Grasno', 'Lume-Frio', 'Névoa',
      'Olho-Vivo', 'Pena', 'Risco', 'Sombra', 'Talo', 'Vento-Alto', 'Vértice', 'Zunido',
    ],
    sobrenomes: [
      'Asa-de-Cinza', 'Bico-de-Ônix', 'Coração-Frio', 'da Torre-Alta', 'do Vento-Negro',
      'Guardião-de-Segredos', 'Memória-Longa', 'Olho-Aberto', 'Pena-de-Obsidiana', 'Pena-Gris',
      'Rastro-de-Corvo', 'Sombra-Seca', 'Tinta-Negra', 'Vigilante', 'Voo-Quebrado', 'Voz-Rouca',
    ],
  },
  'dndu-crystalkin': {
    label: 'Cristalino',
    masculino: [
      'Ametis', 'Beril', 'Cian', 'Draco', 'Estilha', 'Facet', 'Granit', 'Helio', 'Jade', 'Kuartz',
      'Lapis', 'Malac', 'Nefrit', 'Onix', 'Opalo', 'Pirox', 'Rubis', 'Safir', 'Topaz', 'Zirco',
    ],
    feminino: [
      'Agata', 'Alba', 'Ametra', 'Berila', 'Celesta', 'Ciana', 'Esmera', 'Faceta', 'Helia', 'Iridia',
      'Jada', 'Lapisa', 'Nefra', 'Opalina', 'Perla', 'Prisma', 'Rubra', 'Safira', 'Topaza', 'Vitra',
    ],
    neutro: [
      'Âmbar', 'Brilho', 'Cristal', 'Drusa', 'Espelho', 'Estilhaço', 'Faceta', 'Geodo', 'Gema',
      'Lume', 'Núcleo', 'Orbe', 'Prisma', 'Quartzo', 'Reflexo', 'Seixo', 'Sílica', 'Vidro',
    ],
    sobrenomes: [
      'Alma-de-Vidro', 'Canto-Astral', 'Coração-Claro', 'da Cristal-Mãe', 'de Luz-Pura', 'de Quartzo',
      'Eco-de-Cristal', 'Estilhaço-Rubro', 'Faceta-Alta', 'Lume-Eterno', 'Mente-Clara',
      'Núcleo-de-Safira', 'Orbe-Puro', 'Ponta-de-Rubi', 'Reflexo-Branco', 'Voz-de-Prisma',
    ],
  },
  'dndu-deepling': {
    label: 'Abissal',
    masculino: [
      'Abol', 'Benth', 'Corak', 'Dagon', 'Ghol', 'Ilith', 'Jorun', 'Kral', 'Marek', 'Naut',
      'Oktav', 'Pelag', 'Quol', 'Ralok', 'Sklath', 'Thal', 'Ulmor', 'Vorg', 'Xol', 'Zol',
    ],
    feminino: [
      'Abla', 'Benta', 'Cora', 'Daga', 'Ghola', 'Ilia', 'Jora', 'Krala', 'Mara', 'Nauta',
      'Okta', 'Pela', 'Quola', 'Rala', 'Sklata', 'Thala', 'Ulma', 'Vorga', 'Xola', 'Zola',
    ],
    neutro: [
      'Abismo', 'Bruma', 'Concha', 'Coral', 'Fossa', 'Gota', 'Limo', 'Maré', 'Náufrago',
      'Onda', 'Polvo', 'Profundo', 'Sal', 'Sombra-Azul', 'Tinta', 'Vaga', 'Ventre',
    ],
    sobrenomes: [
      'Braço-Múltiplo', 'Corrente-Funda', 'da Fossa-Negra', 'do Recife', 'Eco-do-Mar',
      'Fala-em-Tinta', 'Mente-Vasta', 'Névoa-Salgada', 'Olho-da-Profundeza', 'Passo-de-Limo',
      'Pele-Mutável', 'Sombra-do-Fundo', 'Tinta-Escura', 'Vento-Abissal', 'Vigia-da-Maré', 'Voz-de-Água',
    ],
  },
  'dndu-fairy': {
    label: 'Fada',
    masculino: [
      'Alcor', 'Bramble', 'Briar', 'Clover', 'Dandel', 'Fennel', 'Flick', 'Glim', 'Hawk', 'Jinx',
      'Lark', 'Midge', 'Pippin', 'Puck', 'Quill', 'Reed', 'Robin', 'Snap', 'Thistle', 'Twig',
    ],
    feminino: [
      'Aurelia', 'Blossom', 'Bree', 'Celandine', 'Daisy', 'Dew', 'Fae', 'Fern', 'Flora', 'Iris',
      'Lily', 'Mabel', 'Nectar', 'Petal', 'Pix', 'Poppy', 'Posy', 'Tilly', 'Willow', 'Wren',
    ],
    neutro: [
      'Acorn', 'Berry', 'Spark', 'Breeze', 'Buzz', 'Chime', 'Dusk', 'Flutter', 'Glow',
      'Honey', 'Mist', 'Moss', 'Nutmeg', 'Pollen', 'Shimmer', 'Sprig', 'Wisp', 'Zest',
    ],
    sobrenomes: [
      'Asa-de-Orvalho', 'Brilho-de-Pólen', 'Canto-do-Prado', 'da Clareira', 'da Flor-Azul',
      'Dança-no-Ar', 'Folha-de-Mel', 'Gota-de-Luz', 'Lua-de-Seda', 'Ninho-de-Musgo',
      'Pétala-Fina', 'Pó-de-Estrela', 'Riso-Leve', 'Sopro-Doce', 'Vento-Fino', 'Voa-Baixo',
    ],
  },
  'dndu-genasi': {
    label: 'Genasi',
    masculino: [
      'Aethel', 'Brasa', 'Calim', 'Ciclone', 'Corisco', 'Cratera', 'Fulgor', 'Gelo', 'Ignis', 'Kael',
      'Magma', 'Memnon', 'Nebul', 'Onda', 'Pólo', 'Raio', 'Siroco', 'Tempest', 'Vórtice', 'Zéfiro',
    ],
    feminino: [
      'Alva', 'Aurélia', 'Brisa', 'Chama', 'Cinza', 'Cristal', 'Escama', 'Faísca', 'Garoa', 'Geada',
      'Lagoa', 'Lava', 'Luma', 'Maré', 'Névoa', 'Nuvem', 'Onda', 'Solara', 'Trovão', 'Vaga',
    ],
    neutro: [
      'Água', 'Âmbar', 'Ar', 'Brasa', 'Chuva', 'Cinza', 'Eco', 'Éter', 'Fogo',
      'Fumo', 'Gelo', 'Lodo', 'Nuvem', 'Pedra', 'Raio', 'Sal', 'Tempestade', 'Vento',
    ],
    sobrenomes: [
      'da Brasa-Viva', 'da Cinza-Fria', 'da Maré-Alta', 'da Tempestade', 'do Cristal-Puro', 'do Fulgor',
      'do Gelo-Eterno', 'do Lodo-Antigo', 'do Trovão', 'do Vendaval', 'Fio-de-Raio',
      'Mão-de-Fogo', 'Olho-de-Gelo', 'Passo-de-Nuvem', 'Sangue-Elemental', 'Voz-de-Vento',
    ],
  },
};

/**
 * Pools temáticos (nomes extras de fantasia, sobrenomes e títulos/epítetos com concordância de gênero).
 */
export const THEME_POOLS: Record<Exclude<NameTheme, 'qualquer'>, ThemePool> = {
  heroi: {
    label: 'Herói',
    nomes: {
      masculino: ['Valerius', 'Galahad', 'Aurelian', 'Triumph', 'Leônidas', 'Sigurd', 'Arthurus', 'Solaire', 'Alaric', 'Arkin'],
      feminino: ['Athena', 'Valquíria', 'Aurora', 'Alvorada', 'Esperança', 'Brilhante', 'Solaria', 'Aurelia'],
      neutro: ['Alvor', 'Baluarte', 'Centelha', 'Égide', 'Faro', 'Justiça', 'Solstice', 'Valor'],
    },
    sobrenomes: ['Coragem', 'Escudo-do-Povo', 'Estrela-da-Alvorada', 'Lâmina-Justa', 'Luz-Invicta', 'Quebra-Correntes', 'Sem-Temor', 'Alvorada'],
    prefixos: [
      { m: 'Sir', f: 'Dama', n: 'Guardião' },
      { m: 'Paladino', f: 'Paladina', n: 'Campeã(o)' },
      { m: 'Capitão', f: 'Capitã', n: 'Comandante' },
      { m: 'Protetor', f: 'Protetora', n: 'Defensor' },
      { m: 'Herói', f: 'Heroína', n: 'Lenda' },
    ],
    sufixos: [
      { m: 'o Bravo', f: 'a Brava', n: 'de Coração Valente' },
      { m: 'Lâmina da Aurora', f: 'Lâmina da Aurora', n: 'Lâmina da Aurora' },
      { m: 'o Inquebrável', f: 'a Inquebrável', n: 'Inquebrável' },
      { m: 'Traz-Esperança', f: 'Traz-Esperança', n: 'Traz-Esperança' },
      { m: 'o Justo', f: 'a Justa', n: 'do Juramento Justo' },
      { m: 'Escudo do Reino', f: 'Escudo do Reino', n: 'Escudo do Reino' },
      { m: 'Mata-Dragões', f: 'Mata-Dragões', n: 'Mata-Dragões' },
    ],
  },
  vilao: {
    label: 'Vilão',
    nomes: {
      masculino: ['Malakor', 'Vordak', 'Morgath', 'Xalazar', 'Draven', 'Severus', 'Kaelthor', 'Necron', 'Varkas'],
      feminino: ['Malefica', 'Bellatrix', 'Vespera', 'Morwenna', 'Carmilla', 'Jezebel', 'Nyxara', 'Sanguina'],
      neutro: ['Abyss', 'Flagelo', 'Malícia', 'Peste', 'Rancor', 'Ruína', 'Sombra', 'Veneno'],
    },
    sobrenomes: ['Coração-de-Cinza', 'Corta-Gargantas', 'Devorador', 'Dono-da-Noite', 'Esmaga-Almas', 'Lâmina-Podre', 'Traição', 'Morgoth'],
    prefixos: [
      { m: 'Lorde', f: 'Lady', n: 'Soberano' },
      { m: 'Tirano', f: 'Tirana', n: 'Algoz' },
      { m: 'Açougueiro', f: 'Açougueira', n: 'Ceifador' },
      { m: 'General', f: 'General', n: 'Senhor' },
      { m: 'Mestre', f: 'Mestra', n: 'Arquiteto' },
    ],
    sufixos: [
      { m: 'o Cruel', f: 'a Cruel', n: 'Cruel' },
      { m: 'Quebra-Juramentos', f: 'Quebra-Juramentos', n: 'Quebra-Juramentos' },
      { m: 'o Traidor', f: 'a Traidora', n: 'das Mil Traições' },
      { m: 'Sede-de-Sangue', f: 'Sede-de-Sangue', n: 'Sede-de-Sangue' },
      { m: 'o Sem-Piedade', f: 'a Sem-Piedade', n: 'Sem-Piedade' },
      { m: 'do Abismo', f: 'do Abismo', n: 'do Abismo' },
      { m: 'Chama-Maldita', f: 'Chama-Maldita', n: 'Chama-Maldita' },
    ],
  },
  engracado: {
    label: 'Engraçado',
    nomes: {
      masculino: ['Bimbal', 'Bolinho', 'Trololó', 'Pluft', 'Grub', 'Bisteca', 'Caneca', 'Chamusco', 'Fubá', 'Jubileu', 'Pãozinho', 'Pipoca', 'Quindim', 'Catraca'],
      feminino: ['Ameixa', 'Biscoita', 'Cebolinha', 'Farofa', 'Jujuba', 'Lasanha', 'Mandioca', 'Paçoca', 'Pamonha', 'Sardinha', 'Tangerina', 'Zuzu'],
      neutro: ['Azeitona', 'Baguete', 'Cuscuz', 'Dengoso', 'Esponja', 'Goiaba', 'Miojo', 'Nhoque', 'Pudim', 'Queijo', 'Ravioli', 'Torrada'],
    },
    sobrenomes: [
      'Bebe-Canecas', 'Cai-de-Cara', 'Chora-por-Ouro', 'Come-Tudo', 'Dorme-em-Pé',
      'Erra-o-Dado', 'Foge-do-Dragão', 'Mão-de-Alface', 'Patinha-Torta', 'Pé-de-Pano',
      'Põe-Fogo-na-Taverna', 'Quebra-Caneca', 'Roedor-de-Botas', 'Tira-Um-no-d20', 'Tropeça-no-Nada',
    ],
    prefixos: [
      { m: 'Doutor', f: 'Doutora', n: 'Especialista' },
      { m: 'Capitão', f: 'Capitã', n: 'Estagiário' },
      { m: 'Rei', f: 'Rainha', n: 'Lorde' },
      { m: 'Barão', f: 'Baronesa', n: 'Conde' },
      { m: 'Ilustríssimo', f: 'Ilustríssima', n: 'Supremo' },
    ],
    sufixos: [
      { m: 'das Mil Desculpas', f: 'das Mil Desculpas', n: 'das Mil Desculpas' },
      { m: 'o Atrapalhado', f: 'a Atrapalhada', n: 'Atrapalhador' },
      { m: 'do Fiado Eterno', f: 'do Fiado Eterno', n: 'do Fiado Eterno' },
      { m: 'Terror das Canecas', f: 'Terror das Canecas', n: 'Terror das Canecas' },
      { m: 'o Quase-Herói', f: 'a Quase-Heroína', n: 'Quase-Lenda' },
      { m: 'de Pijamas', f: 'de Pijamas', n: 'de Pijamas' },
      { m: 'Caçador de Migalhas', f: 'Caçadora de Migalhas', n: 'Caçador de Migalhas' },
    ],
  },
  romantico: {
    label: 'Romântico',
    nomes: {
      masculino: ['Aurelio', 'Caelor', 'Dorian', 'Florian', 'Isandro', 'Lorien', 'Orpheus', 'Sylvain', 'Valerian', 'Zephiran'],
      feminino: ['Amara', 'Aurora', 'Belinda', 'Celestia', 'Dália', 'Elowen', 'Isadora', 'Lyra', 'Rosália', 'Serenata', 'Violante'],
      neutro: ['Ágape', 'Brisa', 'Canção', 'Estrela', 'Íris', 'Lírio', 'Luar', 'Poesia', 'Soneto', 'Suspiro'],
    },
    sobrenomes: [
      'Beijo-da-Lua', 'Coração-Aberto', 'da Rosa-Branca', 'do Luar', 'Estrela-Cadente',
      'Flor-de-Cerejeira', 'Olhar-de-Mel', 'Promessa-Eterna', 'Sussurro-de-Seda', 'Voz-de-Veludo',
    ],
    prefixos: [
      { m: 'Belo', f: 'Bela', n: 'Doce' },
      { m: 'Trovador', f: 'Trovadora', n: 'Poeta' },
      { m: 'Dom', f: 'Dona', n: 'Queride' },
      { m: 'Príncipe', f: 'Princesa', n: 'Encanto' },
    ],
    sufixos: [
      { m: 'do Coração Partido', f: 'do Coração Partido', n: 'do Coração Partido' },
      { m: 'dos Versos de Ouro', f: 'dos Versos de Ouro', n: 'dos Versos de Ouro' },
      { m: 'da Rosa Eterna', f: 'da Rosa Eterna', n: 'da Rosa Eterna' },
      { m: 'o Apaixonado', f: 'a Apaixonada', n: 'de Alma Apaixonada' },
      { m: 'da Serenata', f: 'da Serenata', n: 'da Serenata' },
      { m: 'Sorriso-de-Prata', f: 'Sorriso-de-Prata', n: 'Sorriso-de-Prata' },
    ],
  },
  sombrio: {
    label: 'Sombrio',
    nomes: {
      masculino: ['Azrael', 'Corvus', 'Dusk', 'Erebus', 'Kaelen', 'Malkor', 'Noctis', 'Obsidian', 'Sable', 'Vesper'],
      feminino: ['Belladonna', 'Carmilla', 'Dravena', 'Hecate', 'Lilith', 'Morgana', 'Morrigan', 'Nyx', 'Ravena', 'Tenebra'],
      neutro: ['Breu', 'Cinza', 'Eclipse', 'Lamento', 'Lúgubre', 'Névoa', 'Noite', 'Penumbra', 'Sombra', 'Umbra'],
    },
    sobrenomes: [
      'Alma-Fria', 'Asa-de-Corvo', 'Caminha-no-Breu', 'Cinza-Antiga', 'da Cripta',
      'da Meia-Noite', 'do Sepulcro', 'Luar-Sangrento', 'Ossos-de-Marfim', 'Véu-da-Noite',
    ],
    prefixos: [
      { m: 'Andarilho', f: 'Andarilha', n: 'Errante' },
      { m: 'Exilado', f: 'Exilada', n: 'Espectro' },
      { m: 'Coveiro', f: 'Coveira', n: 'Oráculo' },
      { m: 'Irmão', f: 'Irmã', n: 'Sacerdote' },
    ],
    sufixos: [
      { m: 'da Noite Sem Lua', f: 'da Noite Sem Lua', n: 'da Noite Sem Lua' },
      { m: 'o Silencioso', f: 'a Silenciosa', n: 'do Silêncio' },
      { m: 'das Cinzas', f: 'das Cinzas', n: 'das Cinzas' },
      { m: 'Olho-da-Coruja', f: 'Olho-da-Coruja', n: 'Olho-da-Coruja' },
      { m: 'o Esquecido', f: 'a Esquecida', n: 'Esquecido' },
      { m: 'Sussurro-Frio', f: 'Sussurro-Frio', n: 'Sussurro-Frio' },
    ],
  },
  nobre: {
    label: 'Nobre',
    nomes: {
      masculino: ['Alaric', 'Alistair', 'Astor', 'Benedict', 'Caelum', 'Corvin', 'Darius', 'Halvard', 'Thalor', 'Valdris', 'Varian'],
      feminino: ['Adelaide', 'Anastásia', 'Arabela', 'Aurelia', 'Eleanor', 'Isolde', 'Morvaine', 'Seraphina', 'Valeria', 'Vesperia'],
      neutro: ['Aureon', 'Caelis', 'Dorian', 'Honor', 'Imperial', 'Laurel', 'Nobilis', 'Regent', 'Sovereign', 'Valois'],
    },
    sobrenomes: [
      'de Montfort', 'de Valença', 'von Eisen', 'von Geist', 'de Gorus',
      'Coroa-de-Ouro', 'da Casa Alta', 'du Soleil', 'di Fiore', 'Castelbranco', 'Ravencourt', 'Valemont',
    ],
    prefixos: [
      { m: 'Duque', f: 'Duquesa', n: 'Vossa Graça' },
      { m: 'Barão', f: 'Baronesa', n: 'Nobre' },
      { m: 'Conde', f: 'Condessa', n: 'Vossa Excelência' },
      { m: 'Arquiduque', f: 'Arquiduquesa', n: 'Regente' },
      { m: 'Lorde', f: 'Lady', n: 'Conselheiro' },
    ],
    sufixos: [
      { m: 'o Primeiro', f: 'a Primeira', n: 'de Linhagem Alta' },
      { m: 'de Sangue Azul', f: 'de Sangue Azul', n: 'de Sangue Azul' },
      { m: 'da Corte Dourada', f: 'da Corte Dourada', n: 'da Corte Dourada' },
      { m: 'do Trono de Marfim', f: 'do Trono de Marfim', n: 'do Trono de Marfim' },
      { m: 'o Magnífico', f: 'a Magnífica', n: 'de Alta Casa' },
    ],
  },
};

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function resolveGender(gender: NameGender): 'masculino' | 'feminino' | 'neutro' {
  if (gender === 'qualquer') {
    return pick(['masculino', 'feminino', 'neutro']);
  }
  return gender;
}

function resolveTitle(pair: TitlePair, gender: 'masculino' | 'feminino' | 'neutro'): string {
  if (gender === 'masculino') return pair.m;
  if (gender === 'feminino') return pair.f;
  return pair.n;
}

function normalizeSpecies(species: NameSpeciesFilter | string): Exclude<NameSpeciesFilter, 'todas'> {
  if (species === 'todas') {
    const keys = Object.keys(SPECIES_NAME_POOLS) as Exclude<NameSpeciesFilter, 'todas'>[];
    return pick(keys);
  }
  if (species in SPECIES_NAME_POOLS) {
    return species as Exclude<NameSpeciesFilter, 'todas'>;
  }
  return 'generico';
}

export function generateCharacterName(options: NameGeneratorOptions): string {
  const gender = resolveGender(options.gender);
  const speciesKey = normalizeSpecies(options.species);
  const speciesPool = SPECIES_NAME_POOLS[speciesKey];

  const themeKey: Exclude<NameTheme, 'qualquer'> | null =
    options.theme === 'qualquer' ? null : options.theme;
  const activeTheme = themeKey ? THEME_POOLS[themeKey] : null;
  const titleThemePool = activeTheme ?? pick(Object.values(THEME_POOLS));

  // Preserva identidade racial: quando uma espécie específica está selecionada,
  // prioriza fortemente o pool da espécie (85%), exceto no tema "engraçado".
  const specificSpecies = options.species !== 'todas' && options.species !== 'generico';
  const themeFirstChance =
    themeKey === 'engracado' ? 0.65 : specificSpecies ? 0.15 : 0.4;
  const themeSurnameChance =
    themeKey === 'engracado' ? 0.65 : specificSpecies ? 0.2 : 0.4;

  let firstName: string;
  if (activeTheme?.nomes && Math.random() < themeFirstChance) {
    firstName = pick(activeTheme.nomes[gender]);
  } else {
    firstName = pick(speciesPool[gender]);
  }

  // Sobrenome / clã
  const includeSurname = options.includeSurname !== false;
  let surname = '';
  if (includeSurname) {
    if (activeTheme?.sobrenomes && Math.random() < themeSurnameChance) {
      surname = pick(activeTheme.sobrenomes);
    } else {
      surname = pick(speciesPool.sobrenomes);
    }
  }

  // Título / epíteto (prefixo ou sufixo)
  const shouldAddTitle =
    options.titleMode === 'sempre' ||
    (options.titleMode === 'as_vezes' && Math.random() < 0.4);

  const baseName = surname ? `${firstName} ${surname}` : firstName;
  if (!shouldAddTitle) {
    return baseName;
  }

  const usePrefix = Math.random() < 0.45;
  if (usePrefix) {
    const prefix = resolveTitle(pick(titleThemePool.prefixos), gender);
    return `${prefix} ${baseName}`;
  }
  const suffix = resolveTitle(pick(titleThemePool.sufixos), gender);
  return `${baseName}, ${suffix}`;
}

export function generateCharacterNameBatch(
  options: NameGeneratorOptions,
  count = 6
): string[] {
  const results = new Set<string>();
  let attempts = 0;
  const maxAttempts = count * 12;
  while (results.size < count && attempts < maxAttempts) {
    results.add(generateCharacterName(options));
    attempts += 1;
  }
  return Array.from(results);
}

/** Total estimado de combinações únicas (aprox.) só para exibir no painel. */
export function countNameDatabaseStats(): {
  firstNames: number;
  surnames: number;
  titles: number;
} {
  let firstNames = 0;
  let surnames = 0;
  for (const pool of Object.values(SPECIES_NAME_POOLS)) {
    firstNames += pool.masculino.length + pool.feminino.length + pool.neutro.length;
    surnames += pool.sobrenomes.length;
  }
  let titles = 0;
  for (const theme of Object.values(THEME_POOLS)) {
    if (theme.nomes) {
      firstNames += theme.nomes.masculino.length + theme.nomes.feminino.length + theme.nomes.neutro.length;
    }
    if (theme.sobrenomes) surnames += theme.sobrenomes.length;
    titles += theme.prefixos.length + theme.sufixos.length;
  }
  return { firstNames, surnames, titles };
}
