// Numeri permanenti e unici tra le categorie; aggiungere qui i prossimi itinerari.
const ROUTES = [
  { number: '01', id: 'parterre-torreone', name: 'Parterre Torreone', category: 'walk', distance: '9,2', gpx: 'percorsi/01-parterre-torreone.gpx', speed: 'percorsi/01-velocita.json',
    photos: [{distanceM: 6340, src: 'images/raccolta-2026/album/colline-boschi-img_1982.webp',
      alt: {it: 'Colline boscose e case tra gli ulivi.', en: 'Wooded hills and houses among olive trees.'},
      caption: {it: 'Uno sguardo sulle colline', en: 'A view across the hills'}}] },
  { number: '02', id: 'escursione-02', name: 'Le Corchie', category: 'walk', distance: '7,8', gpx: 'percorsi/02-escursione-02.gpx', speed: 'percorsi/02-velocita.json',
    photos:
     [{distanceM: 2791, src: 'images/percorsi/02-img-2058.webp', alt: {it: 'Arbusto con frutti rossi e fiori chiari.', en: 'Shrub with red fruit and pale flowers.'}, caption: {it: 'Fiori e frutti del Corbezzolo', en: 'Flowers and Fruits of Corbezzolo'}},
      {distanceM: 2962, src: 'images/percorsi/02-img-2059.webp', alt: {it: 'Panorama sulle colline tra gli alberi.', en: 'View of the hills between the trees.'}, caption: {it: 'Uno sguardo sulle colline', en: 'A view across the hills'}},
      {distanceM: 3443, src: 'images/percorsi/02-img-2061.webp', alt: {it: 'Una torre di pietra tra gli alberi.', en: 'A stone tower among the trees.'}, caption: {it: 'Una torre tra gli alberi', en: 'A tower among the trees'}},
      {distanceM: 3488, src: 'images/percorsi/02-img-2063.webp', alt: {it: 'Sentiero sterrato e colline in lontananza.', en: 'A dirt trail with distant hills.'}, caption: {it: 'Il sentiero verso la valle', en: 'The trail towards the valley'}},
      {distanceM: 3658, src: 'images/percorsi/02-img-2065.webp', alt: {it: 'Un piccolo edificio in pietra lungo il percorso.', en: 'A small stone building along the route.'}, caption: {it: 'Un edificio in pietra', en: 'A stone building'}},
      {distanceM: 3728, src: 'images/percorsi/02-img-2066.webp', width: 1080, height: 1440, alt: {it: 'Torre in pietra vista tra i rami.', en: 'Stone tower seen through branches.'}, caption: {it: 'La torre tra i rami', en: 'The tower through the branches'}},
      {distanceM: 3776, src: 'images/percorsi/02-img-2067.webp', width: 1080, height: 1440, alt: {it: 'Una torre in pietra sotto il cielo nuvoloso.', en: 'A stone tower under a cloudy sky.'}, caption: {it: 'Una torre in pietra', en: 'A stone tower'}}] },
  { number: '03', id: 'teccognano', name: 'Teccognano', category: 'walk', distance: '9,9', gpx: 'percorsi/03-teccognano.gpx', speed: 'percorsi/03-velocita.json', photos: [] },
  { number: '04', id: 'via-romana', name: 'Via Romana', category: 'walk', distance: '10,4', gpx: 'percorsi/04-via-romana.gpx', speed: 'percorsi/04-velocita.json', photos: [] },
  { number: '05', id: 'sant-angelo', name: "Sant'Angelo", category: 'walk', distance: '4,9', gpx: 'percorsi/05-sant-angelo.gpx', speed: 'percorsi/05-velocita.json',
    video: 'images/percorsi/05-sant-angelo/nwct3775.mp4',
    photos: [
      {distanceM: 2491, src: 'images/percorsi/05-sant-angelo/img_7596.webp', width: 1080, height: 1440, alt: {it: 'Facciata di una chiesa in pietra.', en: 'Facade of a stone church.'}, caption: {it: 'La chiesa in pietra', en: 'The stone church'}},
      {distanceM: 2546, src: 'images/percorsi/05-sant-angelo/img_7599.webp', width: 1440, height: 1080, alt: {it: 'Chiesa in pietra vista di lato, accanto a un grande albero.', en: 'Side view of a stone church beside a large tree.'}, caption: {it: 'La chiesa e il grande albero', en: 'The church and the large tree'}}
    ] }
  ,
  { number: '06', id: 'palazzone-e-cortona', name: 'Palazzone e Cortona', category: 'walk', distance: '12,2', gpx: 'percorsi/06-palazzone-e-cortona.gpx', speed: 'percorsi/06-velocita.json',
    photos: [
  {
    "distanceM": 3694,
    "src": "images/percorsi/06-palazzone/img_7626.webp",
    "width": 1080,
    "height": 1440,
    "alt": {
      "it": "Una torre in pietra accanto a edifici gialli.",
      "en": "A stone tower beside yellow buildings."
    },
    "caption": {
      "it": "La torre e gli edifici",
      "en": "The tower and buildings"
    }
  },
  {
    "distanceM": 3699,
    "src": "images/percorsi/06-palazzone/img_7629.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Mura merlate e cipressi.",
      "en": "Battlements and cypress trees."
    },
    "caption": {
      "it": "Mura e cipressi",
      "en": "Walls and cypress trees"
    }
  },
  {
    "distanceM": 3703,
    "src": "images/percorsi/06-palazzone/img_7630.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Panorama attraverso le mura in pietra.",
      "en": "A view through stone walls."
    },
    "caption": {
      "it": "Uno sguardo tra le mura",
      "en": "A view through the walls"
    }
  },
  {
    "distanceM": 3706,
    "src": "images/percorsi/06-palazzone/img_7631.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Colline viste tra le mura.",
      "en": "Hills seen through stone walls."
    },
    "caption": {
      "it": "Le colline tra le mura",
      "en": "Hills through the walls"
    }
  },
  {
    "distanceM": 3886,
    "src": "images/percorsi/06-palazzone/img_7633.webp",
    "width": 1080,
    "height": 1440,
    "alt": {
      "it": "Un vicolo tra muri in pietra e cipressi.",
      "en": "A lane between stone walls and cypress trees."
    },
    "caption": {
      "it": "Il vicolo tra i cipressi",
      "en": "The lane among cypress trees"
    }
  },
  {
    "distanceM": 3891,
    "src": "images/percorsi/06-palazzone/img_7635.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Il cartello della villa Il Palazzone.",
      "en": "A sign for Il Palazzone villa."
    },
    "caption": {
      "it": "Il Palazzone",
      "en": "Il Palazzone"
    }
  },
  {
    "distanceM": 4121,
    "src": "images/percorsi/06-palazzone/img_7641.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Una strada tra muri in pietra.",
      "en": "A road between stone walls."
    },
    "caption": {
      "it": "La strada tra i muri",
      "en": "The road between the walls"
    }
  },
  {
    "distanceM": 4137,
    "src": "images/percorsi/06-palazzone/img_7643.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Panorama sulla valle tra gli alberi.",
      "en": "A view of the valley through trees."
    },
    "caption": {
      "it": "La valle tra gli alberi",
      "en": "The valley through the trees"
    }
  },
  {
    "distanceM": 5497,
    "src": "images/percorsi/06-palazzone/img_7654.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Tetti e panorama sulla valle.",
      "en": "Rooftops and a view over the valley."
    },
    "caption": {
      "it": "Tetti e valle",
      "en": "Rooftops and valley"
    }
  },
  {
    "distanceM": 5497,
    "src": "images/percorsi/06-palazzone/img_7655.webp",
    "width": 1440,
    "height": 1080,
    "alt": {
      "it": "Panorama sulla valle accanto a un grande albero.",
      "en": "A valley view beside a large tree."
    },
    "caption": {
      "it": "La valle e il grande albero",
      "en": "The valley and the large tree"
    }
  },
  {
    "distanceM": 5511,
    "src": "images/percorsi/06-palazzone/img_7657.webp",
    "width": 1440,
    "height": 1440,
    "alt": {
      "it": "Facciata di una chiesa in pietra.",
      "en": "Facade of a stone church."
    },
    "caption": {
      "it": "Una chiesa in pietra",
      "en": "A stone church"
    }
  },
  {
    "distanceM": 5597,
    "src": "images/percorsi/06-palazzone/img_7659.webp",
    "width": 1440,
    "height": 1093,
    "alt": {
      "it": "Case sul pendio e colline in lontananza.",
      "en": "Houses on a hillside and distant hills."
    },
    "caption": {
      "it": "Case e colline",
      "en": "Houses and hills"
    }
  },
  {
    "distanceM": 5880,
    "src": "images/percorsi/06-palazzone/img_7664.webp",
    "width": 1440,
    "height": 1440,
    "alt": {
      "it": "Una piazza con una torre dell’orologio.",
      "en": "A square with a clock tower."
    },
    "caption": {
      "it": "La piazza e la torre",
      "en": "The square and tower"
    }
  },
  {
    "distanceM": 5936,
    "src": "images/percorsi/06-palazzone/img_7670.webp",
    "width": 1440,
    "height": 1440,
    "alt": {
      "it": "Edifici affacciati su una piazza.",
      "en": "Buildings around a square."
    },
    "caption": {
      "it": "La piazza",
      "en": "The square"
    }
  },
  {
    "distanceM": 6024,
    "src": "images/percorsi/06-palazzone/img_7671.webp",
    "width": 1440,
    "height": 1440,
    "alt": {
      "it": "Un edificio con portico e archi.",
      "en": "A building with an arched portico."
    },
    "caption": {
      "it": "Il portico",
      "en": "The portico"
    }
  },
  {
    "distanceM": 6226,
    "src": "images/percorsi/06-palazzone/img_7677.webp",
    "width": 1440,
    "height": 1440,
    "alt": {
      "it": "Facciata di una chiesa in pietra sulla piazza.",
      "en": "A stone church facade on the square."
    },
    "caption": {
      "it": "La chiesa sulla piazza",
      "en": "The church on the square"
    }
  },
  {
    "distanceM": 6238,
    "src": "images/percorsi/06-palazzone/img_7678.webp",
    "width": 1440,
    "height": 1373,
    "alt": {
      "it": "Panorama sulla valle da una terrazza.",
      "en": "A view over the valley from a terrace."
    },
    "caption": {
      "it": "Panorama sulla valle",
      "en": "View over the valley"
    }
  },
  {
    "distanceM": 6431,
    "src": "images/percorsi/06-palazzone/img_7680.webp",
    "width": 1080,
    "height": 1440,
    "alt": {
      "it": "Un edificio in pietra in una piazza.",
      "en": "A stone building on a square."
    },
    "caption": {
      "it": "Tra le vie del centro",
      "en": "Through the town centre"
    }
  },
  {
    "distanceM": 6925,
    "src": "images/percorsi/06-palazzone/img_7692.webp",
    "width": 1080,
    "height": 1440,
    "alt": {
      "it": "Una scultura in un giardino.",
      "en": "A sculpture in a garden."
    },
    "caption": {
      "it": "Nel giardino",
      "en": "In the garden"
    }
  },
  {
    "distanceM": 7232,
    "src": "images/percorsi/06-palazzone/img_7695.webp",
    "width": 1080,
    "height": 1440,
    "alt": {
      "it": "Un viale alberato.",
      "en": "A tree-lined lane."
    },
    "caption": {
      "it": "Il viale alberato",
      "en": "The tree-lined lane"
    }
  }
] }
     ];
