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
  | 'tiferino';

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
 * Imenso acervo de nomes típicos por espécie D&D 2024 + banco genérico de fantasia.
 */
export const SPECIES_NAME_POOLS: Record<Exclude<NameSpeciesFilter, 'todas'>, SpeciesNamePool> = {
  generico: {
    label: 'Genérico',
    masculino: [
      'Aldric', 'Alaric', 'Arden', 'Balthazar', 'Bastian', 'Bram', 'Caelum', 'Cedric',
      'Corvin', 'Dante', 'Darian', 'Dorian', 'Edric', 'Elias', 'Evander', 'Fabian',
      'Faelan', 'Gareth', 'Gideon', 'Hadrian', 'Henrik', 'Iago', 'Isidore', 'Julian',
      'Kael', 'Kalen', 'Lander', 'Leander', 'Lucian', 'Magnus', 'Malrik', 'Marcus',
      'Matthias', 'Nikolai', 'Orion', 'Oswin', 'Roderick', 'Rowan', 'Sander', 'Sebastian',
      'Silas', 'Soren', 'Tarek', 'Theron', 'Tobias', 'Tristan', 'Ulric', 'Valen',
      'Victor', 'Willem', 'Xander', 'Zane',
    ],
    feminino: [
      'Adelaide', 'Aelin', 'Alina', 'Amara', 'Anastasia', 'Ariadne', 'Astrid', 'Aurelia',
      'Beatrice', 'Brielle', 'Camila', 'Cassia', 'Celeste', 'Clara', 'Cordelia', 'Dahlia',
      'Diana', 'Elena', 'Elara', 'Elowen', 'Evelyn', 'Freya', 'Gabriela', 'Gwendolyn',
      'Helena', 'Iris', 'Isabela', 'Isolde', 'Juliana', 'Kira', 'Lavinia', 'Liana',
      'Liliana', 'Linnea', 'Lyra', 'Maeve', 'Marina', 'Mirela', 'Morgana', 'Nadia',
      'Noemi', 'Nora', 'Ophelia', 'Ravena', 'Rosalind', 'Sabrina', 'Selene', 'Seraphina',
      'Sienna', 'Thalia', 'Valeria', 'Vivienne', 'Yara',
    ],
    neutro: [
      'Aeron', 'Arden', 'Ariel', 'Ash', 'Avery', 'Briar', 'Caden', 'Cael', 'Cipher',
      'Daryn', 'Devon', 'Echo', 'Eden', 'Ellis', 'Ember', 'Fable', 'Finley', 'Haven',
      'Indigo', 'Jules', 'Kestrel', 'Lark', 'Linden', 'Morgan', 'Nyx', 'Onyx', 'Orion',
      'Phoenix', 'Quinn', 'Raven', 'Rei', 'Ren', 'Riven', 'Robin', 'Rowan', 'Rune',
      'Sage', 'Sable', 'Shay', 'Sol', 'Soren', 'Talen', 'Tarin', 'Vael', 'Vesper', 'Wren', 'Zephyr',
    ],
    sobrenomes: [
      'Alvorada', 'Águia-Prateada', 'Blackwood', 'Brasa-Fria', 'Caldeira', 'Caminhante',
      'Coração-de-Ferro', 'Corvo-Branco', 'da Névoa', 'da Torre', 'do Vale', 'Espada-Alta',
      'Estrela-do-Norte', 'Falcão', 'Ferro-Negro', 'Folha-de-Prata', 'Grimm', 'Guarda-Céu',
      'Lobo-Cinza', 'Lume-de-Ouro', 'Mãos-de-Bruma', 'Montenegro', 'Noite-Eterna', 'Pedraverde',
      'Pena-Negra', 'Quebra-Escudo', 'Rios-Claros', 'Rocha-Alta', 'Sanguinário', 'Silvaris',
      'Solís', 'Sombra-Longa', 'Tempestade', 'Thorne', 'Vane', 'Vento-Forte', 'Vespera',
      'Voz-de-Trovão', 'Winterfell', 'Zéfiro',
    ],
  },
  aasimar: {
    label: 'Aasimar',
    masculino: [
      'Abiel', 'Azael', 'Caelum', 'Cassiel', 'Daelor', 'Eliam', 'Gabriel', 'Haelion',
      'Ithuriel', 'Jophiel', 'Lumen', 'Mael', 'Nathaniel', 'Oriel', 'Rafael', 'Samael',
      'Seraphiel', 'Solaris', 'Taelen', 'Uriel', 'Valerion', 'Zadkiel',
    ],
    feminino: [
      'Amariel', 'Aurelia', 'Caelia', 'Celestia', 'Eloria', 'Gabrielly', 'Iarael', 'Lumina',
      'Micaela', 'Nuria', 'Ophiel', 'Raziela', 'Seraphina', 'Solana', 'Talia', 'Uriela',
      'Valeska', 'Vesperia', 'Zariel', 'Zoraia',
    ],
    neutro: [
      'Alba', 'Aster', 'Aurora', 'Cael', 'Ciel', 'Clarim', 'Elohim', 'Halos', 'Lux',
      'Meridian', 'Nove', 'Ori', 'Radiance', 'Serafim', 'Solstice', 'Zenith',
    ],
    sobrenomes: [
      'Alva-Asa', 'Aurora-Dourada', 'Brilho-Calmo', 'Chama-Sagrada', 'Coroa-de-Luz',
      'da Alvorada', 'do Firmamento', 'Estrela-Guia', 'Fulgor', 'Guardião-Celeste',
      'Luz-Eterna', 'Manto-Alvo', 'Pena-Solar', 'Raio-de-Prata', 'Sol-Nascente',
      'Voz-Angelical', 'Zênite',
    ],
  },
  anao: {
    label: 'Anão',
    masculino: [
      'Adrik', 'Alberich', 'Baern', 'Barendd', 'Brottor', 'Bruenor', 'Dain', 'Darrak',
      'Delg', 'Eberk', 'Einkil', 'Fargrim', 'Flint', 'Gardain', 'Harbek', 'Kildrak',
      'Morgran', 'Orsik', 'Oskar', 'Rangrim', 'Rurik', 'Taklinn', 'Thoradin', 'Thorin',
      'Tordek', 'Traubon', 'Travok', 'Ulfgar', 'Veit', 'Vondal',
    ],
    feminino: [
      'Amber', 'Artin', 'Audhild', 'Bardryn', 'Dagnal', 'Diesa', 'Eldeth', 'Falkrunn',
      'Finellen', 'Gunnloda', 'Gurdis', 'Helja', 'Hlin', 'Kathra', 'Kristryd', 'Ilde',
      'Liftrasa', 'Mardred', 'Riswynn', 'Sannl', 'Torbera', 'Torgga', 'Vistra',
    ],
    neutro: [
      'Beryl', 'Bram', 'Cairn', 'Chumbo', 'Cobre', 'Dorn', 'Forja', 'Granito',
      'Krag', 'Malho', 'Mica', 'Núcleo', 'Ônix', 'Pyrite', 'Quartzo', 'Runa', 'Torr',
    ],
    sobrenomes: [
      'Barba-de-Fogo', 'Barba-de-Ferro', 'Bigorna-Forte', 'Bota-de-Pedra', 'Braço-de-Bronze',
      'Coração-de-Granito', 'Escudo-de-Carvalho', 'Forjador', 'Fundidor', 'Fúria-da-Rocha',
      'Machado-de-Ouro', 'Martelo-de-Prata', 'Mão-de-Aço', 'Mina-Funda', 'Montanha-Cinza',
      'Pedra-Alta', 'Pico-Gelado', 'Punho-de-Ferro', 'Quebra-Pedra', 'Runaforte', 'Torrão-Duro',
    ],
  },
  draconato: {
    label: 'Draconato',
    masculino: [
      'Arjhan', 'Balasar', 'Bharash', 'Donaar', 'Ghesh', 'Heskan', 'Kriv', 'Medrash',
      'Mehen', 'Nadarr', 'Pandjed', 'Patrin', 'Rhogar', 'Shamash', 'Shedinn', 'Tarhun',
      'Torinn', 'Vaelgor', 'Vrak', 'Zorath',
    ],
    feminino: [
      'Akra', 'Biri', 'Daar', 'Farideh', 'Harann', 'Havilar', 'Jheri', 'Kava',
      'Korinn', 'Mishann', 'Nala', 'Perra', 'Raiann', 'Sora', 'Surina', 'Thava',
      'Uadjit', 'Vezera', 'Zara', 'Zyntha',
    ],
    neutro: [
      'Arkan', 'Brassa', 'Cinder', 'Drakon', 'Ember', 'Ignis', 'Kaelith', 'Korr',
      'Pyros', 'Rhox', 'Sarn', 'Scyl', 'Tarkh', 'Vexir', 'Vyrm', 'Zeph',
    ],
    sobrenomes: [
      'Clethtinthiallor', 'Daardendrian', 'Delmirev', 'Drachedandion', 'Fenkenkabradon',
      'Kepeshkmolik', 'Kerrhylon', 'Kimbatuul', 'Linxakasendalor', 'Myastan', 'Nemmonis',
      'Norixius', 'Ophinshtalajiir', 'Prexijandilin', 'Shestendeliath', 'Turnuroth',
      'Verthisathurgiesh', 'Yarjerit', 'Escama-de-Ouro', 'Sopro-de-Brasa', 'Garra-Rubra',
    ],
  },
  elfo: {
    label: 'Elfo',
    masculino: [
      'Adran', 'Aelar', 'Aramil', 'Arannis', 'Aust', 'Beiro', 'Berrian', 'Carric',
      'Enialis', 'Erdan', 'Erevan', 'Galinndan', 'Hadarai', 'Heian', 'Himo', 'Immeral',
      'Ivellios', 'Laucian', 'Mindartis', 'Paelias', 'Peren', 'Quarion', 'Riardon',
      'Rolen', 'Soveliss', 'Thamior', 'Tharivol', 'Theren', 'Varis',
    ],
    feminino: [
      'Adrie', 'Althaea', 'Anastrianna', 'Andraste', 'Antinua', 'Bethrynna', 'Birel',
      'Caelynn', 'Drusilia', 'Enna', 'Felosial', 'Ielenia', 'Jelenneth', 'Keyleth',
      'Leshanna', 'Lia', 'Meriele', 'Mialee', 'Naivara', 'Quelenna', 'Quillathe',
      'Sariel', 'Shanairra', 'Shava', 'Silaqui', 'Theirastra', 'Thia', 'Vadania', 'Valanthe', 'Xanaphia',
    ],
    neutro: [
      'Aelen', 'Aeryn', 'Ail', 'Caelis', 'Elar', 'Fael', 'Ilyas', 'Lir', 'Lórien',
      'Nym', 'Quin', 'Rael', 'Sael', 'Selen', 'Syl', 'Thael', 'Vaelen', 'Yllin',
    ],
    sobrenomes: [
      'Amakiir', 'Amastacia', 'Brisa-Prateada', 'Canto-da-Floresta', 'Estrela-da-Manhã',
      'Flor-de-Outono', 'Folha-de-Ouro', 'Galanodel', 'Holimion', 'Ilphelkiir',
      'Liadon', 'Lume-de-Luar', 'Meliamne', 'Naïlo', 'Passo-de-Sombra', 'Raiz-Antiga',
      'Siannodel', 'Sussurro-Verde', 'Vento-Estelar', 'Xiloscient',
    ],
  },
  gnomo: {
    label: 'Gnomo',
    masculino: [
      'Alston', 'Alvyn', 'Boddynock', 'Brocc', 'Burgell', 'Dimble', 'Eldon', 'Erky',
      'Fonkin', 'Frug', 'Gerbo', 'Gimble', 'Glim', 'Jebeddo', 'Kellen', 'Namfoodle',
      'Orryn', 'Roondar', 'Seebo', 'Sindri', 'Warryn', 'Wrenn', 'Zook',
    ],
    feminino: [
      'Bimpnottin', 'Breena', 'Caramip', 'Carlin', 'Donella', 'Duvamil', 'Ella', 'Ellyjobell',
      'Ellywick', 'Lilli', 'Loopmottin', 'Lorilla', 'Mardnab', 'Nissa', 'Nyx', 'Oda',
      'Orla', 'Roywyn', 'Shamil', 'Tana', 'Waywocket', 'Zanna',
    ],
    neutro: [
      'Bibble', 'Bink', 'Clink', 'Cog', 'Fizz', 'Gidget', 'Jink', 'Lumen',
      'Moppet', 'Nib', 'Pip', 'Quill', 'Spark', 'Tink', 'Wick', 'Zig',
    ],
    sobrenomes: [
      'Beren', 'Botão-de-Cobre', 'Chispa-Rápida', 'Coroa-de-Engrenagem', 'Daergel',
      'Folkor', 'Garrick', 'Gira-Roda', 'Mola-Fina', 'Nackle', 'Murnig', 'Ningel',
      'Olho-de-Lupa', 'Pena-de-Tinta', 'Raulnor', 'Scheppen', 'Sino-de-Latão',
      'Tique-Taque', 'Timbers', 'Turen', 'Zombeteiro',
    ],
  },
  golias: {
    label: 'Golias',
    masculino: [
      'Aukan', 'Eglath', 'Gae-Al', 'Gauthak', 'Ilikan', 'Keothi', 'Kuori', 'Lo-Kag',
      'Manneo', 'Maveith', 'Nalla', 'Orilo', 'Paavu', 'Pethani', 'Thalai', 'Thotham',
      'Uthal', 'Vaunea', 'Vimak', 'Vokar',
    ],
    feminino: [
      'Beatha', 'Gathakanathi', 'Haelia', 'Kalai', 'Kori', 'Letha', 'Mavea', 'Nallia',
      'Orea', 'Paavia', 'Soraia', 'Thalia', 'Uthara', 'Vaunara', 'Vimia', 'Zora',
      'Kaelga', 'Mornia', 'Tala', 'Ygritte',
    ],
    neutro: [
      'Auk', 'Bruma', 'Cume', 'Geada', 'Gran', 'Kag', 'Kor', 'Lume', 'Morn',
      'Neve', 'Pico', 'Rocha', 'Thal', 'Trovão', 'Uth', 'Vento',
    ],
    sobrenomes: [
      'Agarra-Nuvem', 'Alto-Pico', 'Amansa-Ursa', 'Anda-no-Gelo', 'Bate-Rocha',
      'Caça-Avalanche', 'Coração-de-Pedra', 'Esmaga-Escudo', 'Fende-Cume',
      'Guarda-Passo', 'Lança-Trovão', 'Olho-de-Águia', 'Passo-de-Trovão',
      'Quebra-Gelo', 'Raio-de-Montanha', 'Sangue-de-Geada', 'Sem-Medo', 'Voz-de-Pedra',
    ],
  },
  humano: {
    label: 'Humano',
    masculino: [
      'Adriano', 'Afonso', 'Arthur', 'Bernardo', 'Bruno', 'Caio', 'Carlos', 'Daniel',
      'Diogo', 'Eduardo', 'Enrico', 'Felipe', 'Gabriel', 'Gonçalo', 'Guilherme', 'Heitor',
      'Henrique', 'Hugo', 'Igor', 'João', 'Leonardo', 'Lorenzo', 'Lucas', 'Marcos',
      'Mateus', 'Miguel', 'Nicolau', 'Otávio', 'Pedro', 'Rafael', 'Ricardo', 'Rodrigo',
      'Samuel', 'Thiago', 'Tomás', 'Vasco', 'Vicente',
    ],
    feminino: [
      'Alice', 'Amanda', 'Ana', 'Beatriz', 'Bianca', 'Camila', 'Carolina', 'Catarina',
      'Cecília', 'Clara', 'Eduarda', 'Elisa', 'Fernanda', 'Gabriela', 'Giovanna', 'Helena',
      'Inês', 'Isabela', 'Joana', 'Júlia', 'Laura', 'Letícia', 'Lívia', 'Luísa',
      'Manuela', 'Mariana', 'Melissa', 'Natália', 'Olívia', 'Rafaela', 'Sofia', 'Teresa', 'Valentina',
    ],
    neutro: [
      'Alex', 'Ariel', 'Cris', 'Dani', 'Dominique', 'Eden', 'Gabi', 'Jules',
      'Léo', 'Lucca', 'Mika', 'Noah', 'René', 'Robin', 'Sam', 'Sasha', 'Theo', 'Val', 'Yuri',
    ],
    sobrenomes: [
      'Alencar', 'Almeida', 'Andrade', 'Araújo', 'Barbosa', 'Barros', 'Bastos', 'Borges',
      'Brandão', 'Cavalcanti', 'Correia', 'Costa', 'Duarte', 'Ferreira', 'Fonseca',
      'Freitas', 'Gomes', 'Lopes', 'Macedo', 'Machado', 'Martins', 'Medeiros', 'Mendes',
      'Monteiro', 'Moreira', 'Moura', 'Nogueira', 'Oliveira', 'Pereira', 'Pinto',
      'Ribeiro', 'Rocha', 'Santos', 'Silva', 'Silveira', 'Sousa', 'Teixeira', 'Vasconcelos', 'Vieira',
    ],
  },
  orc: {
    label: 'Orc',
    masculino: [
      'Dench', 'Feng', 'Gell', 'Grom', 'Henk', 'Holg', 'Imsh', 'Keth', 'Krusk',
      'Mhurren', 'Ront', 'Shump', 'Thokk', 'Uzgash', 'Varg', 'Zug', 'Drog', 'Goruk', 'Kragor', 'Mog',
    ],
    feminino: [
      'Baggi', 'Emen', 'Engong', 'Kansif', 'Myev', 'Neega', 'Ovak', 'Ownka',
      'Shautha', 'Sutha', 'Vola', 'Volen', 'Yevelda', 'Zora', 'Grisha', 'Korga', 'Morga', 'Ursa',
    ],
    neutro: [
      'Ash', 'Brug', 'Dorn', 'Gar', 'Gorg', 'Gru', 'Hark', 'Krag', 'Mog', 'Nok', 'Ruk', 'Skar', 'Thag', 'Urg', 'Vrak',
    ],
    sobrenomes: [
      'Cicatriz-Funda', 'Colmado-de-Aço', 'Crânio-Rendido', 'Dente-de-Lobo', 'Derruba-Muro',
      'Espírito-Feroz', 'Grito-de-Guerra', 'Lança-Quebrada', 'Machado-Roxo', 'Mão-Vermelha',
      'Olho-de-Fogo', 'Passo-Pesado', 'Pele-de-Ferro', 'Presa-Branca', 'Punho-de-Pedra',
      'Quebra-Ossos', 'Sangue-Quente', 'Sem-Correntes', 'Trovão-Verde',
    ],
  },
  halfling: {
    label: 'Pequenino',
    masculino: [
      'Alton', 'Ander', 'Cade', 'Corrin', 'Eldon', 'Errich', 'Finnan', 'Garret',
      'Lindal', 'Lyle', 'Merric', 'Milo', 'Osborn', 'Perrin', 'Reed', 'Roscoe',
      'Samwise', 'Wellby', 'Bram', 'Pippin', 'Toby', 'Will',
    ],
    feminino: [
      'Andry', 'Bree', 'Callie', 'Cora', 'Euphemia', 'Jillian', 'Kithri', 'Lavinia',
      'Lidda', 'Merla', 'Nedda', 'Paela', 'Portia', 'Seraphina', 'Shaena', 'Trym',
      'Vani', 'Verna', 'Flora', 'Milly', 'Nora', 'Rosie',
    ],
    neutro: [
      'Bean', 'Bram', 'Clover', 'Fin', 'Jem', 'Kit', 'Lark', 'Merry',
      'Pip', 'Poppy', 'Reed', 'Rob', 'Sage', 'Sunny', 'Toby', 'Wren',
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
      'Akmenos', 'Amnon', 'Barakas', 'Damakos', 'Ekemon', 'Iados', 'Kairon', 'Leucis',
      'Melech', 'Mordai', 'Morthos', 'Pelaios', 'Skamos', 'Therai', 'Azazel', 'Malphas',
      'Vex', 'Zarek', 'Dante', 'Lucien',
    ],
    feminino: [
      'Akta', 'Anakis', 'Bryseis', 'Criella', 'Damaia', 'Ea', 'Kallista', 'Lerissa',
      'Makaria', 'Nemeia', 'Orianna', 'Phelaia', 'Rieta', 'Lilith', 'Carmilla', 'Nyxia',
      'Ravena', 'Sable', 'Vespera', 'Zara',
    ],
    neutro: [
      'Arte', 'Bruma', 'Carmesim', 'Cinza', 'Crença', 'Desespero', 'Eco', 'Glória',
      'Ideal', 'Ironia', 'Lamento', 'Medo', 'Música', 'Pena', 'Promessa', 'Sombra', 'Temeridade', 'Tormento',
    ],
    sobrenomes: [
      'Asa-de-Cinza', 'Brasa-Sombria', 'Chifre-Quebrado', 'Chama-Pálida', 'Coroa-de-Espinhos',
      'da Encruzilhada', 'do Eclipse', 'Dente-de-Ônix', 'Fio-de-Prata', 'Fogo-Frio',
      'Meia-Noite', 'Olho-de-Brasa', 'Pacto-Antigo', 'Pétala-Negra', 'Rastro-de-Fumaça',
      'Rubi-Sombrio', 'Sangue-de-Estrela', 'Sussurro-Rubro', 'Véu-de-Obsidiana',
    ],
  },
};

/**
 * Pools temáticos (nomes extras, sobrenomes e títulos/epítetos com concordância de gênero).
 */
export const THEME_POOLS: Record<Exclude<NameTheme, 'qualquer'>, ThemePool> = {
  heroi: {
    label: 'Herói',
    nomes: {
      masculino: ['Valerius', 'Galahad', 'Aurelian', 'Triumph', 'Leônidas', 'Sigurd', 'Arthurus', 'Solaire'],
      feminino: ['Athena', 'Valquíria', 'Aurora', 'Alvorada', 'Esperança', 'Vitória', 'Brilhante', 'Solange'],
      neutro: ['Alvor', 'Baluarte', 'Centelha', 'Égide', 'Faro', 'Justiça', 'Solstice', 'Valor'],
    },
    sobrenomes: ['Coragem', 'Escudo-do-Povo', 'Estrela-da-Alvorada', 'Lâmina-Justa', 'Luz-Invicta', 'Quebra-Correntes', 'Sem-Temor'],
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
      masculino: ['Malakor', 'Vordak', 'Morgath', 'Xalazar', 'Draven', 'Severus', 'Kaelthor', 'Necron'],
      feminino: ['Malefica', 'Bellatrix', 'Vespera', 'Morwenna', 'Carmilla', 'Jezebel', 'Nyxara', 'Sanguina'],
      neutro: ['Abyss', 'Flagelo', 'Malícia', 'Peste', 'Rancor', 'Ruína', 'Sombra', 'Veneno'],
    },
    sobrenomes: ['Coração-de-Cinza', 'Corta-Gargantas', 'Devorador', 'Dono-da-Noite', 'Esmaga-Almas', 'Lâmina-Podre', 'Traição'],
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
      masculino: ['Bolinho', 'Trololó', 'Zé', 'Batata', 'Bisteca', 'Caneca', 'Chulé', 'Fubá', 'Gordinho', 'Jubileu', 'Pãozinho', 'Pipoca', 'Quindim', 'Salsicha'],
      feminino: ['Ameixa', 'Biscoita', 'Cebolinha', 'Dona', 'Farofa', 'Jujuba', 'Lasanha', 'Mandioca', 'Paçoca', 'Pamonha', 'Sardinha', 'Tangerina', 'Zuzu'],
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
      { m: 'Tio', f: 'Tia', n: 'Primo' },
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
      masculino: ['Aurelio', 'Casanova', 'Dorian', 'Florian', 'Isandro', 'Leandro', 'Lúcio', 'Rafaelo', 'Romeu', 'Valentino'],
      feminino: ['Amada', 'Aurora', 'Belinda', 'Clarice', 'Dália', 'Florência', 'Isadora', 'Julieta', 'Lis', 'Rosália', 'Serenata', 'Violante'],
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
      masculino: ['Afonso', 'Alistair', 'Astor', 'Benedict', 'Constantino', 'Frederico', 'Henrico', 'Leopoldo', 'Maximiliano', 'Octávio', 'Sebastian', 'Teodoro'],
      feminino: ['Adelaide', 'Anastásia', 'Arabela', 'Beatrice', 'Carlota', 'Catarina', 'Eleanor', 'Guilhermina', 'Henrieta', 'Isabela', 'Josefina', 'Vitória'],
      neutro: ['Aureon', 'Célio', 'Dorian', 'Honor', 'Imperial', 'Laurel', 'Nobilis', 'Regent', 'Sovereign', 'Valois'],
    },
    sobrenomes: [
      'de Montfort', 'de Valença', 'von Eisen', 'de Alencar', 'de Bragança',
      'Coroa-de-Ouro', 'da Casa Alta', 'du Soleil', 'di Fiore', 'Castelbranco', 'Sovereign', 'Villarreal',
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

  // Primeiro nome: quando há tema selecionado, 45% de chance de vir do pool temático e 55% da espécie
  let firstName: string;
  if (activeTheme?.nomes && Math.random() < 0.45) {
    firstName = pick(activeTheme.nomes[gender]);
  } else {
    firstName = pick(speciesPool[gender]);
  }

  // Sobrenome / clã: 90% de chance por padrão
  const includeSurname = options.includeSurname !== false;
  let surname = '';
  if (includeSurname) {
    if (activeTheme?.sobrenomes && Math.random() < 0.45) {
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
