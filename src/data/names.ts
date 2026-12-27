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
  | 'efa-forjado-belico';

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
