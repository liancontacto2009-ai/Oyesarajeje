/**
 * ============================================================================
 * OYE SARA — CONFIGURACIÓN CENTRALIZADA
 * ============================================================================
 * Edita únicamente este archivo para cambiar textos, fotografías,
 * tu dibujo original del conejito, los videos y las 21 páginas.
 * ============================================================================
 */

export const CONFIG = {
  meta: {
    siteTitle: 'Oye Sara',
    totalPages: 21,
  },

  assets: {
    bunny: {
      src: './assets/images/conejito-original.png',
      alt: 'Dibujo original del conejo',
    },
  },

  chapters: [
    { id: 'I', short: 'I · Bienvenida', name: 'Capítulo I — Bienvenida', pages: [1, 2, 3, 4, 5] },
    { id: 'II', short: 'II · Recuerdos', name: 'Capítulo II — Recuerdos y detalles', pages: [6, 7, 8, 9, 10] },
    { id: 'III', short: 'III · Juegos', name: 'Capítulo III — Interacciones', pages: [11, 12, 13] },
    { id: 'IV', short: 'IV · Especial', name: 'Capítulo IV — Detalles especiales', pages: [14, 15, 16, 17] },
    { id: 'V', short: 'V · Despedida', name: 'Capítulo V — Despedida', pages: [18, 19, 20, 21] },
  ],

  /* -------------------- CAPÍTULO I — BIENVENIDA -------------------- */
  page01: {
    title: '¡Feliz Navidad!',
    lines: [
      'Y también feliz cumpleaños atrasado🥀',
      'jejeje, tengo una pequeña sorpresa para ti tonta',
    ],
    handNote: '',
    cta: 'Continuar',
    photo: {
      src: 'https://i.pinimg.com/736x/58/51/19/585119f16c93b2f5e12e27248583ebfc.jpg',
      alt: 'Fotografía principal de portada',
      caption: '',
    },
  },

  page02: {
    kicker: '',
    title: 'Un video especial para ti y así',
    handNote: '',
    videoSrc: './assets/video/video-especial.mp4',
    posterSrc: '',
    caption: '',
  },

  page03: {
    kicker: '',
    title: 'Una carta para ti tonta',
    envelopePrompt: 'Toca el corazón para abrir el sobre',
    dateLabel: '',
    greeting: 'Feliz navidad Sara',
    paragraphs: [
      'Quería empezar con una cartita rápida antes de que sigas pasando páginas y ver lo que he hecho, más que nada para decirte que todo esto lo fuí haciendo pensando en ti, en las tonterías de todo el año y asi, y sobre todo en lo mucho que te quiero, desde que empezamos a hablar allá por marzo no me imaginaba en ninguna circunstancia que llegaramos a ser tan cercanos, y hoy me alegra mucho haberme cruzado contigo, y entre tantas veces que nos molestamos o nos decimos que nos odiamos, te tengo un gran cariño y de verdad eres alguien especial para mí',
      'En las páginas puse cosas serias combinadas con algunas cosas tontas jeje, así que tómate tú tiempo para ver todo con calma, gracias por acompañarme este año tanto, fea fea tonta tonta tonta',
    ],
    signature: '-Lian67',
  },

  page04: {
    kicker: '',
    title: 'Un regalo para ti',
    subtitle: 'Toca el regalo para abrir y ver oro y diamantes',
    boxHint: '¡Toca para abrir!',
    modalTitle: 'dibujo_67.png',
    step1Text: 'Eres como mi media naranja',
    step1Cta: 'click para continuar',
    step2Label: 'mi media favorita',
    sockSrc: './assets/kawaii/media-naranja.webp',
  },

  page05: {
    kicker: '',
    title: 'Un álbum especial',
    subtitle: '',
    photos: [
      {
        src: './assets/images/album-01.webp',
        alt: 'Foto 1',
        caption: '',
        style: 'polaroid',
        tilt: 'tilt-left',
        aspect: 'aspect-natural',
        placeholder: false,
      },
      {
        src: './assets/images/album-02.webp',
        alt: 'Foto 2',
        caption: '',
        style: 'taped',
        tilt: 'tilt-right',
        aspect: 'aspect-natural',
        placeholder: false,
      },
      {
        src: './assets/images/album-03.webp',
        alt: 'Foto 3',
        caption: '',
        style: 'paper-frame',
        tilt: 'tilt-subtle',
        aspect: 'aspect-natural',
        placeholder: false,
      },
      {
        src: './assets/images/album-04.webp',
        alt: 'Foto 4',
        caption: '',
        style: 'polaroid-wide',
        tilt: '',
        aspect: 'aspect-natural',
        placeholder: false,
      },
    ],
  },

  /* ---------------- CAPÍTULO II — RECUERDOS Y DETALLES ---------------- */
  page06: {
    kicker: '',
    title: 'Cosas que aprecio de ti',
    subtitle: '',
    items: [
      'Aprecio que seas tan atenta',
      'Aprecio que siempre estés dispuesta a escucharme',
      'Aprecio que confíes en mi para contarme tus cosas',
      'Aprecio que te preocupes por mi',
      'Aprecio los momentos que hemos pasado juntos',
      'Aprecio que hagas mis días malos mejores con el hecho que estés ahí',
      'Aprecio que seas dedicada a nuestra amistad',
      'Aprecio que seas honesta conmigo',
      'Aprecio que me hayas acompañado en mis peores momentos',
      'Aprecio que me tengas paciencia a pesar que sea un tonto contigo a veces',
      'Aprecio que me quieras tanto como yo te quiero a ti',
      'Aprecio los regalos que me haces',
      'Aprecio que aunque estés ocupada tengas un poco de tiempo para mi',
      'Aprecio cuando hacemos cosas juntos',
      'Y sobre todo te aprecio a ti jejeje',
    ],
  },

  page07: {
    kicker: '',
    title: 'Algunas tonterías de antes',
    subtitle: '',
    entries: [
      {
        date: '5/27/26',
        title: 'La primera vez que dije que te queria jejeje',
        comment: '',
        photo: {
          src: './assets/images/recuerdo-01.webp',
          alt: 'Recuerdo 1',
          style: 'polaroid-wide',
          aspect: 'aspect-natural',
          placeholder: false,
        },
      },
      {
        date: '5/27/26',
        title: 'La primera vez que te dije no nada, muy importante',
        comment: '',
        photo: {
          src: './assets/images/recuerdo-02.webp',
          alt: 'Recuerdo 2',
          style: 'taped',
          aspect: 'aspect-natural',
          placeholder: false,
        },
      },
      {
        date: '5/23/26',
        title: 'Los banners siendo fan del otro 🥀',
        comment: '',
        slides: [
          {
            src: './assets/images/recuerdo-03a.webp',
            alt: 'Banner rosa pastel: fan de Sally',
            tag: 'fan de Sally',
          },
          {
            src: './assets/images/recuerdo-03b.webp',
            alt: 'Banner manga blanco y negro: Fan de Lian',
            tag: 'Fan de Lian ⋆',
          },
        ],
      },
    ],
  },

  page08: {
    kicker: '',
    title: 'Un ramo para ti',
    subtitle: 'Toca cada flor para leer lo que te escribí antes',
    defaultPrompt: 'Elige una de las dos flores para leerla',
    flowers: [
      {
        id: 1,
        name: '✿ Flor 01',
        paragraphs: [
          'Hola si, soy yo escribiendo esto a las 12:50am jeje',
          'Sabes sally, cuando nos ponemos a hablar cosas en serio y no a decir que nos odiamos por vez número 67 millones en el día, me pongo a pensar en como hay personas que tipo, nunca pensas que vas a conocer bien o que simplemente no son tu tipo de amigos, y ahí justo me acuerdo de vos y como nos conocimos, que realmente si alguien me hubiera dicho cuando apenas hablabamos en sutaffu que tu te convertirias en una de las personas más importantes y cercanas para mí, realmente no lo hubiera creído, pero ya ves, ahora estoy acá escribiendote a medianoche un textote para decirte cuanto te quiero y lo importante que eres para mí, que como entre tantas conversaciones que hemos tenido aunque la mayoría del tiempo sean diciendo que nos odiamos, al final del día nos hemos contado muchas cosas, y pues te haz ido convirtiendo poco a poco en alguien tan tan importante para mí, como empecé a encontrar en ti una compañia que de verdad me hace bien, alguien con quien puedo hablar, compartir cosas tontas o sentimer mejor en días que realmente no son faciles para mí, pero tu siempre estás ahí',
          'Y eso es de las cosas que siempre he valorado de ti, que aunque vos a veces no te des cuenta, tu compañia me ayuda muchisimo más de lo que te imaginas, hay situaciones o días que realmente no sé muy bien como sentirme o como llevar ciertas cosas pero aún con todo, hablar contigo hace que todo sea un poco más facil de llevar y no porque vos me des o seas la solución a todos mis problemas, si no porque tenerte ahí, hablar contigo y saber que te puedo contar lo que me pasa es como un gran diferencia para mí',
          'Y quiero que te queden algunas cosas bien claras, que yo siempre siempre voy a valorar tu tiempo, tus palabras, nuestras conversaciones y todas las pequeñas bobadas que siempre hablamos a diario, porque hay veces que uno no se da cuenta lo bien que le hace una persona hasta que te paras a pensar cuanto aporta a ti realmente, y yo cuando pienso en ti sally, realmente agradezco que estes acá para mí',
          'Gracias por ser mi amiga, por escucharme, por hacerme compañia, por soportar mis estupideces a diario y que seas parte de mi vida, gracias por hacerme sentir que incluso en los días que me siento muy mal pueden haber cosas buenas y realmente deseo es que nuestra amistad pueda seguir mucho mucho mucho tiempo, que podamos seguir compartiendo muchas cosas, aunque sean bobadas, que nos acompañemos en los buenos momentos y en los no tan buenos, pero que siempre podamos seguir así, y quiero que tú tambien sepas que yo estoy acá tambien para ti, para lo que sea, porque te quiero, y lo que más quiero es que tu seas feliz tambien, así como tu me haces feliz a mi, que aunque no tenga la mejor suerte del mundo, me hace sentir afortunado haberte conocido, fea',
        ],
        closing: ['Te quiero, Sara'],
      },
      {
        id: 2,
        name: '✿ Flor 02',
        paragraphs: [
          'Oye Sara, sabes, hace rato quería tomarme el tiempo de escribirte algo lindo de verdad y cosas que he estado pensando y así',
          'Con todo lo de molestarnos siempre todos los días no te suelo decir que te quiero y que te aprecio mucho, lo importante que sos para mí y eso, con el tiempo te haz vuelto, aunque tu no lo creas, en mi mejor amiga, valoro mucho como siento que siempre estás ahí Sara, aunque realmente no estemos hablando de nada importante o solo molestandonos entre los dos, puede parecer así como un poco tonto pero contigo siento que los días son menos pesados, a pesar de que ande super ocupado nunca se me quitan las ganas de hablar contigo, no se en que momento empezastes a ser tan importante para mi, pero supongo que entre tantas convesaciones y tiempo con el que hablamos, aunque realmente no haya sido mucho hasta recién unas semanas, precisamente siento que todos esas pequeñas cosas han hecho que te hayas hecho tan importante para mí',
          'Tambien agradecerte por esas veces que sin decierte necesito compañia, y voy contigo a hablar un rato, mandarte mis estupideces, molestarte o enviarte six seven millones de videos de ola ola pasa pasa y así, esas cosas pequeñas signifcan mucho para mi, sabes, tampoco es que yo sea mucho de hacer cosas con mis amigos, cosas como jugar un juego, ver videos o cosas así, porque realmente no me dan ganas, pero contigo si, de 1068 veces que me digas de hacer algo 1067 te voy a decir que sí porque de verdad me gusta pasar tiempo con vos y me da una re pena admitirlo pero si y aunque el 99.67% del tiempo te pase diciendo fea y mandandote basura, hay cariño detrás de eso, y no soy el mejor escribiendo estas cosas ni demostrando cariño pero por una vez te tenía que decir todo esto bien, creo 67',
          'Te prefiero 67 veces más sobre todos los demás Sara, así que nunca me volvas a decir que soy malo y que no te quiero maldita fea 44 toneladas 😠 ⬅️ Verity 😡 ⬅️ Cruelity ⬅️ Falsility ⬅️ Lovity six seven mango ola ola 🏄‍♂️ pasa pasa',
          'Son las 1 de mañana y me estoy muriendo ya, escribí esto con todas las olas olas pasas pasas del mundo',
        ],
        closing: ['Con un poco de odio', '-Lian6767676767'],
      },
    ],
  },

  page09: {
    kicker: '',
    title: 'Si te tuviera que describir en palabras',
    subtitle: 'Pulsa el frasco para sacar un papel diferente cada vez',
    buttonLabel: 'Sacar papel',
    notes: [
      'Atenta',
      'Dedicada',
      'Tonta 😂😂',
      'Interesante',
      'Honesta',
      'Linda',
    ],
  },

  page10: {
    kicker: '',
    title: 'Feliz cumpleaños',
    subtitle: 'Toca cada vela o usa el botón para soplarlas todas y pedir un deseo.',
    candlesCount: 5,
    wishHeading: '¡Feliz cumpleaños atrasado, Sara!',
    wishParagraphs: [
      'Jejeje, feliz cumpleaños super atrasado Sara, se supone que esto te lo iba a decir cuando era tu cumpleaños pero pasaron cosas',
      'Sabes que no soy mucho de escribir cosas bonitas sin decir alguna tontería por medio para que no te de pena, pero en tu cumpleaños sí quería decírtelo en serio, me siento muy afortunado de haberte conocido, para mí eres la persona que más quiero en este mundo, valoro lo atenta que eres, la confianza que me tienes siempre y como siempre me haz hecho sentir querido a pesar de todo, por eso quiero desde ahora tambien empezar a esforzarme un poco para ser mejor y quizás empezar a ser un poco cariñoso, ganas no me faltan, pero me da pena y así, porque siento un gran cariño y dedicación genuina hacía ti, te volvistes mi mejor amiga y lo que más quiero hacer es demostrartelo jejeje pero dejando de lado todo eso espero hayas pasado un feliz cumpleaños y ahora una feliz navidad y que nos podamos seguir acompañando muchos cumpleaños de ambos más',
    ],
    wishSignature: '',
  },

  /* -------------------- CAPÍTULO III — INTERACCIONES -------------------- */
  page11: {
    kicker: '',
    title: '¿Cuánto nos conocemos?',
    subtitle: 'Pues yo que se tonta, mira respondiendo las preguntas',
    questions: [
      {
        prompt: '¿Que es lo que más me gusta?',
        options: ['A: El seis siete', 'B: Phonk ☠️☠️☠️', 'C: Israel'],
        correctIndex: 0,
        note: '',
      },
      {
        prompt: '¿Cuándo hablamos por primera vez?',
        options: ['A: 3/24', 'B: 3/25', 'C: 67/67'],
        correctIndex: 0,
        note: '',
      },
      {
        prompt: 'Oye sally',
        options: ['A: No nada', 'B: Hola como estas', 'C: Si'],
        correctIndex: 0,
        note: '',
      },
      {
        prompt: '¿Qué fue lo primero que hicimos juntos?',
        options: ['A: Ver videos', 'B: Jugar roblox', 'C: Escuchar phonk ☠️☠️☠️'],
        correctIndex: 0,
        note: '',
      },
    ],
    finishMessage: '',
  },

  page12: {
    kicker: '',
    title: 'Ruleta de sorpresas',
    subtitle: '',
    segments: [
      {
        label: 'Premio 1',
        image: './assets/images/ruleta-01.webp',
        alt: 'Premio 1',
      },
      {
        label: 'Premio 2',
        image: './assets/images/ruleta-02.webp',
        alt: 'Premio 2',
      },
      {
        label: 'Premio 3',
        image: './assets/images/ruleta-03.webp',
        alt: 'Premio 3',
      },
      {
        label: 'Premio 4',
        image: './assets/images/ruleta-04.webp',
        alt: 'Premio 4',
      },
      {
        label: 'Premio 5',
        image: './assets/images/ruleta-05.webp',
        alt: 'Premio 5',
      },
    ],
  },

  page14: {
    kicker: '',
    title: 'Un rompecabezas',
    subtitle: 'Pulsa dos piezas para intercambiarlas hasta armar la imagen completa.',
    photoSrc: './assets/images/rompecabezas.webp',
    solvedTitle: '',
    solvedMessage: 'Tung tung tung navideño 🥶👌☠️',
  },

  /* ---------------- CAPÍTULO IV — DETALLES ESPECIALES ---------------- */
  page16: {
    kicker: '',
    title: 'Nuestra playlist',
    subtitle: 'Toca una canción para ver su portada o ábrela directo en Spotify',
    cassetteLabel: 'SIDE A · OYE SARA',
    defaultCover: './assets/kawaii/anime-banner.webp',
    playlistUrl: '',
    playlistButtonLabel: 'Abrir playlist completa',
    tracks: [
      {
        title: 'DameLove (feat. Cuco)',
        artist: 'Girl Ultra',
        note: '',
        cover: 'https://www.musiclab.mx/cdn/shop/files/NUEVOS-AIRES.webp?v=1700848331',
        url: 'https://open.spotify.com/intl-es/track/50jNfTe68NRfCXsBdTgh5W',
        platform: 'Spotify',
        audioSrc: '',
      },
      {
        title: 'MANGO PHONK',
        artist: 'Spigras',
        note: '',
        cover: 'https://c.saavncdn.com/774/MANGOS-PHONK-English-2024-20241019213002-500x500.jpg',
        url: 'https://open.spotify.com/intl-es/track/5cThp3h3iwFzYoWWLv2bip',
        platform: 'Spotify',
        audioSrc: '',
      },
      {
        title: 'Music To Watch Boys To',
        artist: 'Lana Del Rey',
        note: '',
        cover: './assets/images/cover-music-to-watch-boys-to.webp',
        lockCover: true,
        url: 'https://open.spotify.com/track/5ErTGeUJeV2wx0vUsf1bmp',
        platform: 'Spotify',
        audioSrc: '',
      },
      {
        title: 'Skibidi Toilet Minion',
        artist: 'Banana Minions Family',
        note: '',
        cover: './assets/kawaii/anime-banner.webp',
        url: 'https://open.spotify.com/track/7D3D7SOdazrA0XHW3KlOip',
        platform: 'Spotify',
        audioSrc: '',
      },
    ],
  },

  page18: {
    kicker: '',
    title: 'Un cielo para ti',
    subtitle: 'Pulsa cada estrella para iluminarla y leer su mensaje.',
    defaultCaption: 'Todo lo que tu representas para mi Sara',
    stars: [
      { id: 1, x: 14, y: 36, label: 'Estrella I', message: 'Mi mejor amiga' },
      { id: 2, x: 27, y: 20, label: 'Estrella II', message: 'En quien puedo confiar' },
      { id: 3, x: 40, y: 46, label: 'Estrella III', message: 'Quien me puede consolar' },
      { id: 4, x: 53, y: 24, label: 'Estrella IV', message: 'Mi persona #1' },
      { id: 5, x: 64, y: 58, label: 'Estrella V', message: 'Mi persona especial' },
      { id: 6, x: 75, y: 28, label: 'Estrella VI', message: 'La persona que decidí elegir sobre todas las demás' },
      { id: 7, x: 86, y: 48, label: 'Estrella VII', message: 'Mi mejor compañia' },
    ],
  },

  page19: {
    kicker: '',
    title: 'Cosas que nunca te dije (por suerte)',
    marginDate: '',
    marginQuote: 'Texto que planeaba mandarte antes de irme de discord y de todos lados',
    paragraphs: [
      'Hola sally, se que puede ser un poco inesperado todo pero realmente me siento muy mal ahora mismo y no creo que es algo que pueda soportar y seguir acá, agradezco el tiempo contigo pero tengo que irme, agradecería que no me buscaras después de esto de una u otra forma, te aviso solamente porque te prometí que te lo iba a decir antes de irme.',
      'Suerte con todo.',
    ],
  },

  page20: {
    kicker: '',
    title: 'Para el futuro',
    subtitle: '',
    wishes: [
      { id: 'w1', label: 'Deseo 1', text: 'Que nuestra amistad se vuelva aún más fuerte de lo que ya es' },
      { id: 'w2', label: 'Deseo 2', text: 'Seguir compartiendo mucho tiempo juntos' },
      { id: 'w3', label: 'Deseo 3', text: 'Siempre estar para ti y que tú siempre estés para mi' },
    ],
  },

  /* -------------------- CAPÍTULO V — DESPEDIDA -------------------- */
  page23: {
    kicker: '',
    title: 'Una Navidad en miniatura',
    subtitle: 'Toca cada bola del árbol hasta encenderlas todas',
    pendingTitle: 'Enciende el árbol',
    pendingHint: 'Dale clic a todas las bolas del árbol para descubrir la sorpresa.',
    completeTitle: '',
    rewardImage: './assets/images/navidad-premio.webp',
    rewardAlt: 'Gato navideño con corona de girasol',
    ornaments: [
      { id: 1, cx: 145, cy: 105 },
      { id: 2, cx: 122, cy: 142 },
      { id: 3, cx: 165, cy: 150 },
      { id: 4, cx: 112, cy: 185 },
      { id: 5, cx: 168, cy: 192 },
    ],
  },

  page23b: {
    kicker: '',
    title: 'Video especial x67',
    windowTitle: 'video_especial_x67.mp4',
    handNote: '',
    videoSrc: './assets/video/video-especial-x67.mp4',
    posterSrc: '',
    caption: '',
  },

  page24: {
    kicker: '',
    title: 'El último regalo',
    subtitle: 'Desenvuelve lo ultimo que tengo por decirte hoy',
    steps: ['Desatar el lazo', 'Quitar el sello', 'Abrir el papel'],
    revealTitle: '',
    revealMessage: 'Te quiero con todo mi corazón Sara, que pases una feliz navidad',
    revealLinkLabel: '',
    revealLinkUrl: '',
  },

  page25: {
    kicker: '',
    title: '',
    paragraphs: [
      'Y ese fue mi regalo para ti esta navidad Sara jejeje, espero que te haya gustado, me esforcé mucho y le puse todo el amor del mundo, creo que nunca había pasado tanto haciendo algo para alguien, pero para ti si pienso que vale la pena, te quiero mucho tonta, que la pases muy bien',
    ],
    signature: '-Con cariño Lian67',
    dateNote: '24/12/26',
    restartLabel: 'Volver a la portada',
  },
};
