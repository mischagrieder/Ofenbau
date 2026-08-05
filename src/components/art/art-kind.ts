/**
 * Motivarten der Grafik-Komponente Art.astro.
 *
 * ember    = Glut, Feuerraum. Fuer Ofenbau und Kachelofen.
 * firebox  = Cheminée-Front mit Sichtscheibe.
 * stove    = Freistehender Pellet- oder Cheminéeofen.
 * kachel   = Kachelraster als Materialstudie.
 * stone    = Steinmaserung mit Fugen.
 * grid     = Plattenraster.
 * coil     = Heizschlangen, Bodenheizung.
 * portrait = Portraetfeld fuer Teamplaetze.
 * material = Warmer Verlauf, neutral.
 */
export type ArtKind =
  | 'ember'
  | 'firebox'
  | 'stove'
  | 'kachel'
  | 'stone'
  | 'grid'
  | 'coil'
  | 'portrait'
  | 'material';
