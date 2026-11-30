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
     ];
