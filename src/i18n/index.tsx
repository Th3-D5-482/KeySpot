import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { useLocales } from "expo-localization";
import { englishMessages } from "./messages";

const en = englishMessages;

type TranslationKey = keyof typeof en;
type Messages = Record<TranslationKey, string>;

const es: Messages = {
  hear: "ESCUCHA",
  know: "ENTIENDE",
  tagPlay: "TOCA",
  craftedBy: "CREADO POR",
  back: "Volver",
  homeTab: "Inicio",
  transposeTab: "Transponer",
  bestRoute: "Mejor ruta",
  musicKeyDetector: "DETECTOR DE TONALIDAD",
  audioSource: "Fuente de audio",
  audioSourceHelp: "Elige cómo KeySpot escucha la música",
  keyDetectionOption: "Detectar tonalidad",
  keyDetectionDescription: "Detecta la tonalidad de una canción",
  bpmTimeSignature: "BPM y compás",
  bpmTimeSignatureDescription: "Detecta el tempo y el compás.",
  keyDetectionBadge: "DETECCIÓN DE TONALIDAD",
  bpmTimeSignatureBadge: "BPM Y COMPÁS",
  musicAnalysis: "Análisis musical",
  keyLabel: "Tonalidad",
  tempoLabel: "Tempo",
  rhythmLabel: "Ritmo",
  knowKeyFeelRhythm: "Descubre la tonalidad. Siente el ritmo.",
  readyAnalyzeMusic: "¿Listo para analizar tu música?",
  playSongAnalyzeMusic:
    "Reproduce una canción y deja que KeySpot identifique su tonalidad, tempo y compás.",
  hearIt: "Escúchala.",
  feelIt: "Siente el ritmo.",
  knowTheKey: "Descubre la tonalidad. Toca con la música.",
  findTempoAndFeelRhythm: "Encuentra el tempo. Siente el ritmo.",
  tapTo: "Toca para",
  listen: "escuchar",
  analyze: "Analizar",
  identifyMusicButton: "Toca para identificar la tonalidad",
  listening: "Escuchando",
  listeningForChords: "Escuchando los cambios de acordes",
  listeningForRhythm: "Escuchando el ritmo",
  keepPlaying: "Sigue tocando la progresión",
  keepMusicPlaying: "Mantén la canción sonando 15 segundos; no hace falta batería.",
  readyIdentify: "¿Listo para descubrir la tonalidad?",
  readyAnalyzeRhythm: "¿Listo para analizar el ritmo?",
  homeDescription: "Reproduce una canción o progresión de acordes y KeySpot hará el resto.",
  bpmHomeDescription:
    "Mantén la canción sonando durante 15 segundos. No hace falta que tenga batería.",
  explore: "Explorar",
  moreMusicTools: "Más herramientas para tu música",
  findRoute: "Buscar una ruta",
  discoverEasierKeys: "Descubre tonalidades más fáciles de tocar",
  changeSongToDifferentKey: "Cambia la tonalidad de tu canción.",
  changeKeyPrompt: "¿Quieres cambiar una tonalidad?",
  noMusicTitle: "No se detectó música",
  noMusicBody:
    "KeySpot no ha podido escuchar suficiente música para identificar la tonalidad. Reproduce una canción o progresión de acordes e inténtalo de nuevo.",
  bpmNoMusicTitle: "No se pudo estimar el tempo",
  bpmNoMusicBody:
    "KeySpot no ha podido estimar el tempo de esta grabación. Mantén la canción sonando durante los 15 segundos completos e inténtalo de nuevo. No hace falta que tenga batería.",
  analysisError: "Error de análisis",
  analysisFallback: "KeySpot no ha podido analizar la grabación.",
  bpmAnalysisFallback: "KeySpot no ha podido analizar el tempo de la grabación.",
  bpmAnalysisComplete: "ANÁLISIS COMPLETADO",
  detectedResult: "Resultado detectado",
  findSongsKey: "Encontrar la tonalidad de la canción",
  discoverKeyForInstrument: "Descubre la tonalidad para tocar con tu instrumento",
  bpmResultHeading: "BPM Y COMPÁS",
  beatsPerMinute: "PULSOS POR MINUTO",
  detectedTimeSignature: "COMPÁS",
  tempoConfidence: "Confianza del tempo",
  meterConfidence: "Confianza del compás",
  bpmEstimateNote:
    "El tempo y el compás son estimaciones de esta grabación de 15 segundos. Compruébalos de oído.",
  tryAgain: "Intentar de nuevo",
  microphoneError: "Error del micrófono",
  microphoneStartError: "KeySpot no ha podido iniciar el micrófono.",
  microphonePermissionRequired: "Se necesita acceso al micrófono",
  microphonePermissionDescription:
    "KeySpot necesita acceso al micrófono para escuchar música. Permite el acceso al micrófono en los ajustes del teléfono.",
  cancel: "Cancelar",
  openSettings: "Abrir ajustes",
  permissionError: "Error de permisos",
  permissionRequestError:
    "KeySpot no ha podido solicitar permiso para usar el micrófono.",
  easyPlayTitle: "Tocar fácil",
  smartKeyRouting: "ENRUTADO INTELIGENTE DE TONALIDADES",
  findYourBestRoute: "Encuentra tu mejor posición",
  discoverEasyKeys:
    "Descubre tonalidades más fáciles para tocar tus canciones favoritas con tu instrumento.",
  findBestRoute: "Buscar la mejor posición",
  playYourWay: "Toca a tu manera",
  routeFinder: "BUSCADOR DE POSICIONES",
  reachDetectedKey: "Toca en la tonalidad detectada",
  reachSelectedKey: "Toca en la tonalidad seleccionada",
  chooseInstrument: "Elige tu instrumento. Encontraremos una forma fácil de tocar.",
  detectedKey: "TONALIDAD DETECTADA",
  selectedKey: "TONALIDAD SELECCIONADA",
  selectedKeySubtitle: "Tonalidad musical",
  majorScale: "Escala mayor",
  keyFound: "TONALIDAD ENCONTRADA",
  keySelected: "TONALIDAD SELECCIONADA",
  readyToPlay: "Listo para tocar",
  chooseYourInstrument: "ELIGE TU INSTRUMENTO",
  switchInstrument: "Cambiar instrumento",
  keyboard: "Teclado",
  guitar: "Guitarra",
  keyboardInstrumentDescription: "Piano y teclados",
  guitarInstrumentDescription: "Sugerencias de cejilla",
  keyboardRoutes: "Posiciones para teclado",
  guitarCapoRoutes: "Posiciones de guitarra con cejilla",
  optionsCount: "{count} OPCIONES",
  keyboardRouteDescription:
    "Usa una posición familiar y transpón el teclado.",
  guitarRouteDescription:
    "Mantén las posiciones de acordes abiertos. La cejilla eleva la tonalidad.",
  easyWhiteKey: "Posición sencilla con teclas blancas",
  comfortableHand: "Posición cómoda para la mano",
  transposeLabel: "TRANSPONER",
  capoFretLabel: "TRASTE DE CEJILLA",
  recommendedRoute: "MEJOR OPCIÓN",
  routeKeyUnavailable: "Detecta primero una tonalidad para ver las mejores opciones.",
  barreChordShape: "Posición móvil con cejilla",
  play: "Toca",
  major: "Mayor",
  minor: "Menor",
  detectedKeyTitle: "TONALIDAD DETECTADA",
  keyDetected: "TONALIDAD DETECTADA",
  analysisConfidence: "Fiabilidad del análisis",
  transposeThisKey: "Transponer esta tonalidad",
  changeKeyToSuit: "Cambia la tonalidad según tus necesidades",
  relativeChords: "Acordes relativos",
  diatonicFamily: "La familia de acordes diatónicos",
  chordsHeard: "Acordes escuchados",
  identifiedRecording: "Identificados en la grabación",
  detectAnotherSong: "Analizar otra canción",
  transposeTitle: "Transponer",
  changeMusicKey: "Cambia la tonalidad de tu música.",
  selectKeysDescription:
    "Elige una tonalidad y una tonalidad de destino\npara calcular la transposición.",
  originalKey: "TONALIDAD SELECCIONADA",
  targetKey: "TONALIDAD DE DESTINO",
  selectOriginalKey: "Selecciona una tonalidad",
  selectTargetKey: "Selecciona la tonalidad de destino",
  selectKey: "Selecciona una tonalidad",
  chooseMusicalKey: "Elige una tonalidad musical",
  closeKeySelector: "Cerrar selector de tonalidad",
  availableKeys: "{count} TONALIDADES DISPONIBLES",
  calculateTransposition: "Calcular transposición",
  from: "DESDE",
  to: "HASTA",
  transposeUp: "Transponer hacia arriba",
  transposeDown: "Transponer hacia abajo",
  semitone: "semitono",
  semitones: "semitonos",
  transposeResult: "RESULTADO DE LA TRANSPOSICIÓN",
  transposition: "TRANSPOSICIÓN",
  conversionBreakdown: "Detalles del cambio de tonalidad",
  or: "O",
  instrumentGuide: "Guía de instrumentos",
  applyTransposition: "Aplica la transposición a tu instrumento.",
  keyboardTransposeHelp:
    "Ajusta la transposición del teclado los semitonos necesarios.",
  useCapoHelp: "Usa estos acordes con una cejilla para tocar en la tonalidad de destino.",
  up: "SUBIR",
  down: "BAJAR",
  capoAtFret: "Cejilla en el traste {fret}",
  noCapo: "Sin cejilla",
  transposeBySemitones: "Transponer {semitones} semitonos",
  capoOption: "Cejilla · traste {fret}",
  fretPosition: "Posición del traste",
  useChordShapeWithCapo:
    "Usar los acordes de {key} con cejilla en el traste {fret}",
  showFewerCapoOptions: "Mostrar menos opciones de cejilla",
  showMoreCapoOptions: "Mostrar {count} opciones más de cejilla",
  showFewerOptions: "Mostrar menos opciones",
  showMoreOptions: "Mostrar {count} opciones más",
  guitarOptionsUnavailable: "No hay opciones de cejilla disponibles.",
  compareChordShapes: "Compara los acordes de {key} con la tonalidad de destino.",
  selectCapoToCompare:
    "Selecciona una cejilla para comparar sus acordes con la tonalidad de destino.",
  keyOf: "Tonalidad de {key}",
  guitarShape: "Posición de guitarra",
  notAvailable: "No disponible",
  original: "Seleccionada",
  target: "Destino",
  targetWithCapo: "Destino · {capo}",
  noChordsAvailable: "No hay acordes disponibles.",
};

const fr: Messages = {
  hear: "ÉCOUTER",
  know: "COMPRENDRE",
  tagPlay: "JOUER",
  craftedBy: "CRÉÉ PAR",
  back: "Retour",
  homeTab: "Accueil",
  transposeTab: "Transposer",
  bestRoute: "Meilleur itinéraire",
  musicKeyDetector: "DÉTECTEUR DE TONALITÉ",
  audioSource: "Source audio",
  audioSourceHelp: "Choisissez comment KeySpot écoute la musique",
  keyDetectionOption: "Détection de tonalité",
  keyDetectionDescription: "Détecter la tonalité d'un morceau",
  bpmTimeSignature: "BPM et mesure",
  bpmTimeSignatureDescription: "Détecter le tempo et la mesure.",
  keyDetectionBadge: "DÉTECTION DE TONALITÉ",
  bpmTimeSignatureBadge: "BPM ET MESURE",
  musicAnalysis: "Analyse musicale",
  keyLabel: "Tonalité",
  tempoLabel: "Tempo",
  rhythmLabel: "Rythme",
  knowKeyFeelRhythm: "Découvrez la tonalité. Ressentez le rythme.",
  readyAnalyzeMusic: "Prêt à analyser votre musique ?",
  playSongAnalyzeMusic:
    "Jouez un morceau et laissez KeySpot identifier sa tonalité, son tempo et sa mesure.",
  hearIt: "Écoutez.",
  feelIt: "Ressentez le rythme.",
  knowTheKey: "Trouvez la tonalité. Jouez avec la musique.",
  findTempoAndFeelRhythm: "Trouvez le tempo. Ressentez le rythme.",
  tapTo: "Appuyez pour",
  listen: "écouter",
  analyze: "Analyser",
  identifyMusicButton: "Appuyez pour identifier la tonalité",
  listening: "Écoute en cours",
  listeningForChords: "Détection des changements d'accords",
  listeningForRhythm: "Écoute du rythme",
  keepPlaying: "Continuez à jouer la progression",
  keepMusicPlaying: "Laissez le morceau jouer 15 secondes ; la batterie n'est pas nécessaire.",
  readyIdentify: "Prêt à trouver votre tonalité ?",
  readyAnalyzeRhythm: "Prêt à analyser votre rythme ?",
  homeDescription: "Jouez un morceau ou une progression d'accords et KeySpot s'occupe du reste.",
  bpmHomeDescription:
    "Laissez le morceau jouer pendant 15 secondes. La batterie n'est pas nécessaire.",
  explore: "Explorer",
  moreMusicTools: "Plus d'outils pour votre musique",
  findRoute: "Trouver un itinéraire",
  discoverEasierKeys: "Découvrez des tonalités plus faciles à jouer",
  changeSongToDifferentKey: "Changez la tonalité de votre morceau.",
  changeKeyPrompt: "Envie de changer de tonalité ?",
  noMusicTitle: "Aucune musique détectée",
  noMusicBody:
    "KeySpot n'a pas entendu assez de musique pour identifier la tonalité. Jouez un morceau ou une progression d'accords, puis réessayez.",
  bpmNoMusicTitle: "Tempo impossible à estimer",
  bpmNoMusicBody:
    "KeySpot n'a pas pu estimer le tempo de cet enregistrement. Laissez le morceau jouer pendant 15 secondes et réessayez. La batterie n'est pas nécessaire.",
  analysisError: "Erreur d'analyse",
  analysisFallback: "KeySpot n'a pas pu analyser l'enregistrement.",
  bpmAnalysisFallback: "KeySpot n'a pas pu analyser le tempo de l'enregistrement.",
  bpmAnalysisComplete: "ANALYSE TERMINÉE",
  detectedResult: "Résultat détecté",
  findSongsKey: "Trouver la tonalité du morceau",
  discoverKeyForInstrument: "Découvrez la tonalité pour jouer avec votre instrument",
  bpmResultHeading: "BPM ET MESURE",
  beatsPerMinute: "BATTEMENTS PAR MINUTE",
  detectedTimeSignature: "MESURE",
  tempoConfidence: "Fiabilité du tempo",
  meterConfidence: "Fiabilité de la mesure",
  bpmEstimateNote:
    "Le tempo et la mesure sont estimés à partir de cet enregistrement de 15 secondes. Vérifiez à l'oreille.",
  tryAgain: "Réessayer",
  microphoneError: "Erreur de microphone",
  microphoneStartError: "KeySpot n'a pas pu démarrer le microphone.",
  microphonePermissionRequired: "Autorisation du microphone requise",
  microphonePermissionDescription:
    "KeySpot a besoin du microphone pour écouter la musique. Autorisez l'accès au microphone dans les réglages de votre téléphone.",
  cancel: "Annuler",
  openSettings: "Ouvrir les réglages",
  permissionError: "Erreur d'autorisation",
  permissionRequestError:
    "KeySpot n'a pas pu demander l'autorisation d'utiliser le microphone.",
  easyPlayTitle: "Jeu facile",
  smartKeyRouting: "GUIDAGE INTELLIGENT DES TONALITÉS",
  findYourBestRoute: "Trouve ta meilleure voie",
  discoverEasyKeys:
    "Découvrez des tonalités plus faciles pour jouer vos morceaux préférés avec votre instrument.",
  findBestRoute: "Trouver la meilleure voie",
  playYourWay: "Jouez à votre façon",
  routeFinder: "GUIDE DE JEU",
  reachDetectedKey: "Jouez dans la tonalité détectée",
  reachSelectedKey: "Jouez dans la tonalité sélectionnée",
  chooseInstrument: "Choisissez votre instrument. Nous trouverons une façon simple de vous accompagner.",
  detectedKey: "TONALITÉ DÉTECTÉE",
  selectedKey: "TONALITÉ SÉLECTIONNÉE",
  selectedKeySubtitle: "Tonalité musicale",
  majorScale: "Gamme majeure",
  keyFound: "TONALITÉ TROUVÉE",
  keySelected: "TONALITÉ SÉLECTIONNÉE",
  readyToPlay: "Prêt à jouer",
  chooseYourInstrument: "CHOISISSEZ VOTRE INSTRUMENT",
  switchInstrument: "Changer d'instrument",
  keyboard: "Clavier",
  guitar: "Guitare",
  keyboardInstrumentDescription: "Piano et claviers",
  guitarInstrumentDescription: "Suggestions de capo",
  keyboardRoutes: "Positions au clavier",
  guitarCapoRoutes: "Positions de guitare avec capo",
  optionsCount: "{count} OPTIONS",
  keyboardRouteDescription:
    "Gardez une position familière et transposez votre clavier.",
  guitarRouteDescription:
    "Gardez vos accords ouverts. Le capo augmente la tonalité.",
  easyWhiteKey: "Position facile sur touches blanches",
  comfortableHand: "Position confortable pour la main",
  transposeLabel: "TRANSPOSITION",
  capoFretLabel: "FRET DU CAPO",
  recommendedRoute: "MEILLEURE OPTION",
  routeKeyUnavailable: "Détectez d’abord une tonalité pour voir les meilleures options.",
  barreChordShape: "Accord barré mobile",
  play: "Jouer",
  major: "Majeur",
  minor: "Mineur",
  detectedKeyTitle: "TONALITÉ DÉTECTÉE",
  keyDetected: "TONALITÉ DÉTECTÉE",
  analysisConfidence: "Fiabilité de l'analyse",
  transposeThisKey: "Transposer cette tonalité",
  changeKeyToSuit: "Adaptez la tonalité à vos besoins",
  relativeChords: "Accords relatifs",
  diatonicFamily: "La famille d'accords diatoniques",
  chordsHeard: "Accords entendus",
  identifiedRecording: "Identifiés dans votre enregistrement",
  detectAnotherSong: "Analyser un autre morceau",
  transposeTitle: "Transposer",
  changeMusicKey: "Changez la tonalité de votre musique.",
  selectKeysDescription:
    "Sélectionnez une tonalité et une tonalité cible\npour calculer la transposition.",
  originalKey: "TONALITÉ SÉLECTIONNÉE",
  targetKey: "TONALITÉ CIBLE",
  selectOriginalKey: "Sélectionner une tonalité",
  selectTargetKey: "Sélectionner la tonalité cible",
  selectKey: "Sélectionner une tonalité",
  chooseMusicalKey: "Choisissez une tonalité musicale",
  closeKeySelector: "Fermer le sélecteur de tonalité",
  availableKeys: "{count} TONALITÉS DISPONIBLES",
  calculateTransposition: "Calculer la transposition",
  from: "DE",
  to: "VERS",
  transposeUp: "Transposer vers le haut",
  transposeDown: "Transposer vers le bas",
  semitone: "demi-ton",
  semitones: "demi-tons",
  transposeResult: "RÉSULTAT DE LA TRANSPOSITION",
  transposition: "TRANSPOSITION",
  conversionBreakdown: "Détail du changement de tonalité",
  or: "OU",
  instrumentGuide: "Guide des instruments",
  applyTransposition: "Appliquez la transposition à votre instrument.",
  keyboardTransposeHelp:
    "Réglez la transposition du clavier du nombre de demi-tons nécessaire.",
  useCapoHelp: "Utilisez ces accords avec un capo pour jouer dans la tonalité cible.",
  up: "HAUT",
  down: "BAS",
  capoAtFret: "Capo à la case {fret}",
  noCapo: "Sans capo",
  transposeBySemitones: "Transposer de {semitones} demi-tons",
  capoOption: "Capo · case {fret}",
  fretPosition: "Position sur le manche",
  useChordShapeWithCapo:
    "Utiliser les accords de {key} avec un capo à la case {fret}",
  showFewerCapoOptions: "Afficher moins d'options de capo",
  showMoreCapoOptions: "Afficher {count} options de capo supplémentaires",
  showFewerOptions: "Afficher moins d'options",
  showMoreOptions: "Afficher {count} options supplémentaires",
  guitarOptionsUnavailable: "Aucune option de capo disponible.",
  compareChordShapes: "Comparez les accords de {key} à la tonalité cible.",
  selectCapoToCompare:
    "Sélectionnez un capo pour comparer ses accords à la tonalité cible.",
  keyOf: "Tonalité de {key}",
  guitarShape: "Position guitare",
  notAvailable: "Indisponible",
  original: "Sélectionnée",
  target: "Cible",
  targetWithCapo: "Cible · {capo}",
  noChordsAvailable: "Aucun accord disponible.",
};

const de: Messages = {
  hear: "HÖREN",
  know: "ERKENNEN",
  tagPlay: "SPIELEN",
  craftedBy: "ENTWICKELT VON",
  back: "Zurück",
  homeTab: "Start",
  transposeTab: "Transponieren",
  bestRoute: "Beste Route",
  musicKeyDetector: "TONARTERKENNUNG",
  audioSource: "Audioquelle",
  audioSourceHelp: "Wähle, wie KeySpot Musik hört",
  keyDetectionOption: "Tonart erkennen",
  keyDetectionDescription: "Tonart eines Liedes erkennen",
  bpmTimeSignature: "BPM und Taktart",
  bpmTimeSignatureDescription: "Tempo und Taktart erkennen.",
  keyDetectionBadge: "TONARTERKENNUNG",
  bpmTimeSignatureBadge: "BPM UND TAKTART",
  musicAnalysis: "Musikanalyse",
  keyLabel: "Tonart",
  tempoLabel: "Tempo",
  rhythmLabel: "Rhythmus",
  knowKeyFeelRhythm: "Erkenne die Tonart. Fühl den Rhythmus.",
  readyAnalyzeMusic: "Bereit, deine Musik zu analysieren?",
  playSongAnalyzeMusic:
    "Spiel ein Lied und lass KeySpot Tonart, Tempo und Taktart erkennen.",
  hearIt: "Hör genau hin.",
  feelIt: "Fühl den Rhythmus.",
  knowTheKey: "Erkenne die Tonart. Spiel einfach mit.",
  findTempoAndFeelRhythm: "Finde das Tempo. Fühl den Rhythmus.",
  tapTo: "Tippen zum",
  listen: "Anhören",
  analyze: "Analysieren",
  identifyMusicButton: "Tippen, um die Tonart zu erkennen",
  listening: "Hört zu",
  listeningForChords: "Akkordwechsel werden erkannt",
  listeningForRhythm: "Der Rhythmus wird erkannt",
  keepPlaying: "Spiele die Akkordfolge weiter",
  keepMusicPlaying: "Lass das Lied 15 Sekunden laufen; Schlagzeug ist nicht nötig.",
  readyIdentify: "Bereit, deine Tonart zu erkennen?",
  readyAnalyzeRhythm: "Bereit, deinen Rhythmus zu analysieren?",
  homeDescription: "Spiele ein Lied oder eine Akkordfolge – KeySpot erledigt den Rest.",
  bpmHomeDescription:
    "Lass das Lied 15 Sekunden laufen. Schlagzeug ist nicht erforderlich.",
  explore: "Entdecken",
  moreMusicTools: "Weitere Musiktools",
  findRoute: "Beste Route finden",
  discoverEasierKeys: "Entdecke leichter spielbare Tonarten",
  changeSongToDifferentKey: "Ändere die Tonart deines Liedes.",
  changeKeyPrompt: "Möchtest du die Tonart ändern?",
  noMusicTitle: "Keine Musik erkannt",
  noMusicBody:
    "KeySpot hat nicht genug Musik gehört, um die Tonart zu erkennen. Spiele ein Lied oder eine Akkordfolge und versuche es erneut.",
  bpmNoMusicTitle: "Tempo konnte nicht geschätzt werden",
  bpmNoMusicBody:
    "KeySpot konnte das Tempo dieser Aufnahme nicht schätzen. Lass das Lied die vollen 15 Sekunden laufen und versuche es erneut. Schlagzeug ist nicht erforderlich.",
  analysisError: "Analysefehler",
  analysisFallback: "KeySpot konnte die Aufnahme nicht analysieren.",
  bpmAnalysisFallback: "KeySpot konnte das Tempo der Aufnahme nicht analysieren.",
  bpmAnalysisComplete: "ANALYSE ABGESCHLOSSEN",
  detectedResult: "Erkanntes Ergebnis",
  findSongsKey: "Tonart des Liedes finden",
  discoverKeyForInstrument: "Entdecke die Tonart, um mit deinem Instrument zu spielen",
  bpmResultHeading: "BPM UND TAKTART",
  beatsPerMinute: "SCHLÄGE PRO MINUTE",
  detectedTimeSignature: "TAKTART",
  tempoConfidence: "Tempo-Sicherheit",
  meterConfidence: "Taktart-Sicherheit",
  bpmEstimateNote:
    "Tempo und Taktart sind Schätzungen aus dieser 15-sekündigen Aufnahme. Bitte nach Gehör prüfen.",
  tryAgain: "Erneut versuchen",
  microphoneError: "Mikrofonfehler",
  microphoneStartError: "KeySpot konnte das Mikrofon nicht starten.",
  microphonePermissionRequired: "Mikrofonzugriff erforderlich",
  microphonePermissionDescription:
    "KeySpot benötigt Mikrofonzugriff, um Musik aufzunehmen. Erlaube den Mikrofonzugriff in den Einstellungen deines Telefons.",
  cancel: "Abbrechen",
  openSettings: "Einstellungen öffnen",
  permissionError: "Berechtigungsfehler",
  permissionRequestError:
    "KeySpot konnte keine Mikrofonberechtigung anfordern.",
  easyPlayTitle: "Leicht spielen",
  smartKeyRouting: "INTELLIGENTE TONARTENAUSWAHL",
  findYourBestRoute: "Finde deine beste Option",
  discoverEasyKeys:
    "Entdecke einfachere Tonarten, um deine Lieblingssongs mit deinem Instrument zu spielen.",
  findBestRoute: "Beste Option finden",
  playYourWay: "Spiel auf deine Art",
  routeFinder: "SPIELHILFE",
  reachDetectedKey: "Spiele in der erkannten Tonart",
  reachSelectedKey: "Spiele in der ausgewählten Tonart",
  chooseInstrument: "Wähle dein Instrument. Wir finden einen einfachen Weg zum Mitspielen.",
  detectedKey: "ERKANNTE TONART",
  selectedKey: "AUSGEWÄHLTE TONART",
  selectedKeySubtitle: "Musikalische Tonart",
  majorScale: "Dur-Tonleiter",
  keyFound: "TONART GEFUNDEN",
  keySelected: "TONART AUSGEWÄHLT",
  readyToPlay: "Bereit zum Spielen",
  chooseYourInstrument: "INSTRUMENT WÄHLEN",
  switchInstrument: "Instrument wechseln",
  keyboard: "Keyboard",
  guitar: "Gitarre",
  keyboardInstrumentDescription: "Klavier & Tasten",
  guitarInstrumentDescription: "Kapodaster-Tipps",
  keyboardRoutes: "Keyboard-Varianten",
  guitarCapoRoutes: "Gitarrenvarianten mit Kapodaster",
  optionsCount: "{count} OPTIONEN",
  keyboardRouteDescription:
    "Nutze eine vertraute Lage und transponiere dein Keyboard.",
  guitarRouteDescription:
    "Behalte offene Akkordgriffe bei. Ein Kapodaster erhöht die Tonart.",
  easyWhiteKey: "Einfache Lage auf weißen Tasten",
  comfortableHand: "Bequeme Handposition",
  transposeLabel: "TRANSPONIEREN",
  capoFretLabel: "KAPODASTER-BUND",
  recommendedRoute: "BESTE OPTION",
  routeKeyUnavailable: "Erkenne zuerst eine Tonart, um die besten Optionen zu sehen.",
  barreChordShape: "Verschiebbare Barré-Akkordform",
  play: "Spielen",
  major: "Dur",
  minor: "Moll",
  detectedKeyTitle: "ERKANNTE TONART",
  keyDetected: "TONART ERKANNT",
  analysisConfidence: "Analysegenauigkeit",
  transposeThisKey: "Diese Tonart transponieren",
  changeKeyToSuit: "Passe die Tonart an deine Bedürfnisse an",
  relativeChords: "Verwandte Akkorde",
  diatonicFamily: "Die diatonische Akkordfamilie",
  chordsHeard: "Erkannte Akkorde",
  identifiedRecording: "In deiner Aufnahme erkannt",
  detectAnotherSong: "Weiteres Lied erkennen",
  transposeTitle: "Transponieren",
  changeMusicKey: "Ändere die Tonart deiner Musik.",
  selectKeysDescription:
    "Wähle eine Tonart und die Zieltonart,\num die Transposition zu berechnen.",
  originalKey: "AUSGEWÄHLTE TONART",
  targetKey: "ZIELTONART",
  selectOriginalKey: "Tonart auswählen",
  selectTargetKey: "Zieltonart auswählen",
  selectKey: "Tonart auswählen",
  chooseMusicalKey: "Wähle eine Tonart",
  closeKeySelector: "Tonartauswahl schließen",
  availableKeys: "{count} VERFÜGBARE TONARTEN",
  calculateTransposition: "Transposition berechnen",
  from: "VON",
  to: "NACH",
  transposeUp: "Nach oben transponieren",
  transposeDown: "Nach unten transponieren",
  semitone: "Halbton",
  semitones: "Halbtöne",
  transposeResult: "TRANSPOSITIONSERGEBNIS",
  transposition: "TRANSPOSITION",
  conversionBreakdown: "Übersicht der Tonartänderung",
  or: "ODER",
  instrumentGuide: "Instrumentenhilfe",
  applyTransposition: "Setze die Transposition auf deinem Instrument um.",
  keyboardTransposeHelp:
    "Stelle die Keyboard-Transposition um die erforderlichen Halbtöne ein.",
  useCapoHelp: "Nutze diese Akkordgriffe mit Kapodaster in der Zieltonart.",
  up: "HOCH",
  down: "RUNTER",
  capoAtFret: "Kapodaster am {fret}. Bund",
  noCapo: "Ohne Kapodaster",
  transposeBySemitones: "Um {semitones} Halbtöne transponieren",
  capoOption: "Kapo · Bund {fret}",
  fretPosition: "Bundposition",
  useChordShapeWithCapo:
    "Akkordgriffe von {key} mit Kapodaster am {fret}. Bund verwenden",
  showFewerCapoOptions: "Weniger Kapodaster-Optionen anzeigen",
  showMoreCapoOptions: "{count} weitere Kapodaster-Optionen anzeigen",
  showFewerOptions: "Weniger Optionen anzeigen",
  showMoreOptions: "{count} weitere Optionen anzeigen",
  guitarOptionsUnavailable: "Keine Kapodaster-Optionen verfügbar.",
  compareChordShapes: "Vergleiche die Akkordgriffe von {key} mit der Zieltonart.",
  selectCapoToCompare:
    "Wähle einen Kapodaster, um die Akkordgriffe mit der Zieltonart zu vergleichen.",
  keyOf: "Tonart {key}",
  guitarShape: "Gitarrengriff",
  notAvailable: "Nicht verfügbar",
  original: "Ausgewählt",
  target: "Ziel",
  targetWithCapo: "Ziel · {capo}",
  noChordsAvailable: "Keine Akkorde verfügbar.",
};

const ja: Messages = {
  hear: "聴く",
  know: "知る",
  tagPlay: "演奏する",
  craftedBy: "制作",
  back: "戻る",
  homeTab: "ホーム",
  transposeTab: "移調",
  bestRoute: "おすすめの演奏方法",
  musicKeyDetector: "音楽キー検出",
  audioSource: "音源",
  audioSourceHelp: "KeySpotで音楽を聴く方法を選択",
  keyDetectionOption: "キー検出",
  keyDetectionDescription: "曲のキーを検出します",
  bpmTimeSignature: "BPMと拍子",
  bpmTimeSignatureDescription: "テンポと拍子を検出します。",
  keyDetectionBadge: "キー検出",
  bpmTimeSignatureBadge: "BPMと拍子",
  musicAnalysis: "音楽解析",
  keyLabel: "キー",
  tempoLabel: "テンポ",
  rhythmLabel: "リズム",
  knowKeyFeelRhythm: "キーを見つけて、リズムを感じよう。",
  readyAnalyzeMusic: "音楽を解析する準備はできましたか？",
  playSongAnalyzeMusic:
    "曲を再生すると、KeySpotがキー、テンポ、拍子を識別します。",
  hearIt: "音を聴こう。",
  feelIt: "リズムを感じよう。",
  knowTheKey: "キーを見つけて、一緒に演奏しよう。",
  findTempoAndFeelRhythm: "テンポを見つけて、リズムを感じよう。",
  tapTo: "タップして",
  listen: "聴く",
  analyze: "解析",
  identifyMusicButton: "タップしてキーを検出",
  listening: "聴き取り中",
  listeningForChords: "コードの変化を検出しています",
  listeningForRhythm: "リズムを聴き取っています",
  keepPlaying: "コード進行を演奏し続けてください",
  keepMusicPlaying: "曲を15秒間再生してください。ドラムは必要ありません。",
  readyIdentify: "キーを検出する準備はできましたか？",
  readyAnalyzeRhythm: "リズムを解析する準備はできましたか？",
  homeDescription: "曲やコード進行を演奏すると、あとはKeySpotにおまかせ。",
  bpmHomeDescription:
    "曲を15秒間再生してください。ドラムがなくても分析できます。",
  explore: "見つける",
  moreMusicTools: "音楽に役立つその他のツール",
  findRoute: "演奏方法を探す",
  discoverEasierKeys: "演奏しやすいキーを見つける",
  changeSongToDifferentKey: "曲のキーを変更します。",
  changeKeyPrompt: "キーを変更しますか？",
  noMusicTitle: "音楽を検出できません",
  noMusicBody:
    "キーを特定するには音楽が足りませんでした。曲やコード進行を演奏して、もう一度お試しください。",
  bpmNoMusicTitle: "テンポを推定できませんでした",
  bpmNoMusicBody:
    "録音からテンポを推定できませんでした。曲を15秒間再生して、もう一度お試しください。ドラムは必要ありません。",
  analysisError: "解析エラー",
  analysisFallback: "録音を解析できませんでした。",
  bpmAnalysisFallback: "録音からテンポを解析できませんでした。",
  bpmAnalysisComplete: "解析完了",
  detectedResult: "検出結果",
  findSongsKey: "曲のキーを見つける",
  discoverKeyForInstrument: "楽器で演奏するキーを見つけましょう",
  bpmResultHeading: "BPMと拍子",
  beatsPerMinute: "1分あたりの拍数",
  detectedTimeSignature: "拍子",
  tempoConfidence: "テンポの信頼度",
  meterConfidence: "拍子の信頼度",
  bpmEstimateNote:
    "テンポと拍子は15秒間の録音からの推定値です。最良の結果を得るには耳で確認してください。",
  tryAgain: "もう一度試す",
  microphoneError: "マイクエラー",
  microphoneStartError: "マイクを起動できませんでした。",
  microphonePermissionRequired: "マイクの許可が必要です",
  microphonePermissionDescription:
    "KeySpotが音楽を聴くにはマイクへのアクセスが必要です。端末の設定でマイクの使用を許可してください。",
  cancel: "キャンセル",
  openSettings: "設定を開く",
  permissionError: "権限エラー",
  permissionRequestError: "マイクの使用許可をリクエストできませんでした。",
  easyPlayTitle: "かんたん演奏",
  smartKeyRouting: "スマートキーガイド",
  findYourBestRoute: "最適な演奏方法を見つける",
  discoverEasyKeys:
    "お気に入りの曲を楽器で演奏しやすいキーを見つけましょう。",
  findBestRoute: "最適な方法を検索",
  playYourWay: "自分らしく演奏",
  routeFinder: "演奏ガイド",
  reachDetectedKey: "検出されたキーで演奏",
  reachSelectedKey: "選択したキーで演奏",
  chooseInstrument: "楽器を選んでください。演奏しやすい方法をご案内します。",
  detectedKey: "検出されたキー",
  selectedKey: "選択したキー",
  selectedKeySubtitle: "音楽キー",
  majorScale: "メジャースケール",
  keyFound: "キーを検出しました",
  keySelected: "キーを選択しました",
  readyToPlay: "演奏できます",
  chooseYourInstrument: "楽器を選択",
  switchInstrument: "楽器を切り替える",
  keyboard: "キーボード",
  guitar: "ギター",
  keyboardInstrumentDescription: "ピアノ・鍵盤",
  guitarInstrumentDescription: "カポの提案",
  keyboardRoutes: "キーボードの演奏方法",
  guitarCapoRoutes: "ギターのカポタスト演奏方法",
  optionsCount: "{count}件の選択肢",
  keyboardRouteDescription:
    "慣れた鍵盤の形を使い、キーボードの移調を設定します。",
  guitarRouteDescription:
    "オープンコードの形を保ちます。カポでキーを上げられます。",
  easyWhiteKey: "白鍵で弾きやすい形",
  comfortableHand: "手に馴染みやすいポジション",
  transposeLabel: "移調",
  capoFretLabel: "カポのフレット",
  recommendedRoute: "おすすめ",
  routeKeyUnavailable: "最適な方法を見るには、先にキーを検出してください。",
  barreChordShape: "移動可能なバレーコードの形",
  play: "演奏",
  major: "メジャー",
  minor: "マイナー",
  detectedKeyTitle: "検出されたキー",
  keyDetected: "キーを検出しました",
  analysisConfidence: "解析の信頼度",
  transposeThisKey: "このキーを移調",
  changeKeyToSuit: "用途に合わせてキーを変更",
  relativeChords: "ダイアトニックコード",
  diatonicFamily: "ダイアトニックコードの構成",
  chordsHeard: "検出されたコード",
  identifiedRecording: "録音から特定",
  detectAnotherSong: "別の曲を検出",
  transposeTitle: "移調",
  changeMusicKey: "曲のキーを変更します。",
  selectKeysDescription:
    "移調を計算するために、キーと移調先のキーを選択してください。",
  originalKey: "選択したキー",
  targetKey: "移調先のキー",
  selectOriginalKey: "キーを選択",
  selectTargetKey: "移調先のキーを選択",
  selectKey: "キーを選択",
  chooseMusicalKey: "キーを選択してください",
  closeKeySelector: "キー選択を閉じる",
  availableKeys: "{count}個のキー",
  calculateTransposition: "移調を計算",
  from: "元",
  to: "先",
  transposeUp: "上に移調",
  transposeDown: "下に移調",
  semitone: "半音",
  semitones: "半音",
  transposeResult: "移調結果",
  transposition: "移調",
  conversionBreakdown: "キー変更の詳細",
  or: "または",
  instrumentGuide: "楽器別ガイド",
  applyTransposition: "移調内容を楽器に反映します。",
  keyboardTransposeHelp:
    "必要な半音数に合わせてキーボードの移調設定を調整してください。",
  useCapoHelp: "カポを使い、このコードフォームで移調先のキーを演奏します。",
  up: "上げる",
  down: "下げる",
  capoAtFret: "{fret}フレットにカポ",
  noCapo: "カポなし",
  transposeBySemitones: "{semitones}半音移調",
  capoOption: "{fret}フレット・カポ",
  fretPosition: "フレット位置",
  useChordShapeWithCapo:
    "{fret}フレットにカポを付けて{key}のコードフォームを使用",
  showFewerCapoOptions: "カポの選択肢を折りたたむ",
  showMoreCapoOptions: "カポの選択肢をあと{count}件表示",
  showFewerOptions: "選択肢を減らす",
  showMoreOptions: "あと{count}件表示",
  guitarOptionsUnavailable: "利用可能なカポの選択肢はありません。",
  compareChordShapes: "{key}のコードフォームと移調先のキーを比較します。",
  selectCapoToCompare:
    "カポを選択すると、コードフォームと移調先のキーを比較できます。",
  keyOf: "{key}のキー",
  guitarShape: "ギターのフォーム",
  notAvailable: "利用不可",
  original: "選択したキー",
  target: "移調先",
  targetWithCapo: "移調先 · {capo}",
  noChordsAvailable: "コードがありません。",
};

const translations = { en, es, fr, de, ja };
const bundledLanguages = new Set(Object.keys(translations));
type BundledLanguage = keyof typeof translations;
type RemoteMessages = Partial<Record<TranslationKey, string>>;
type Translate = (
  key: TranslationKey,
  values?: Record<string, string | number>
) => string;

type TranslationContextValue = {
  language: string;
  t: Translate;
};

const TranslationContext = createContext<TranslationContextValue | null>(null);
const translationApiUrl = process.env.EXPO_PUBLIC_TRANSLATION_API_URL?.trim();

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const readRemoteMessages = (
  value: unknown,
  expectedLanguage: string
): RemoteMessages => {
  if (
    !isRecord(value) ||
    value.targetLanguage !== expectedLanguage ||
    !isRecord(value.translations)
  ) {
    throw new Error("The translation service returned an invalid response.");
  }

  const messages: RemoteMessages = {};
  for (const key of Object.keys(en) as TranslationKey[]) {
    const translated = value.translations[key];
    if (typeof translated !== "string") {
      throw new Error("The translation service returned an incomplete catalog.");
    }

    messages[key] = translated;
  }

  return messages;
};

export function TranslationProvider({ children }: PropsWithChildren) {
  const locales = useLocales();
  const language =
    locales[0]?.languageCode?.trim().toLowerCase() || "en";
  const [remoteTranslations, setRemoteTranslations] = useState<{
    language: string;
    messages: RemoteMessages;
  } | null>(null);

  useEffect(() => {
    if (!translationApiUrl || bundledLanguages.has(language)) {
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);
    let isActive = true;

    const loadTranslations = async () => {
      try {
        const response = await fetch(translationApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ targetLanguage: language }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Translation service responded with status ${response.status}.`
          );
        }

        const messages = readRemoteMessages(await response.json(), language);
        if (isActive) {
          setRemoteTranslations({ language, messages });
        }
      } catch (error) {
        if (isActive) {
          console.warn(
            `Could not load translations for "${language}"; using English fallback.`,
            error
          );
        }
      } finally {
        clearTimeout(timeout);
      }
    };

    void loadTranslations();

    return () => {
      isActive = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, [language]);

  const t = useCallback<Translate>((key, values) => {
    const remoteMessage =
      remoteTranslations?.language === language
        ? remoteTranslations.messages[key]
        : undefined;
    const bundledMessages = bundledLanguages.has(language)
      ? translations[language as BundledLanguage]
      : undefined;
    let message = remoteMessage ?? bundledMessages?.[key] ?? en[key];

    for (const [name, value] of Object.entries(values ?? {})) {
      message = message.replaceAll(`{${name}}`, String(value));
    }

    return message;
  }, [language, remoteTranslations]);

  const contextValue = useMemo(() => ({ language, t }), [language, t]);

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);

  if (!context) {
    throw new Error("useTranslation must be used within TranslationProvider.");
  }

  return context;
}
