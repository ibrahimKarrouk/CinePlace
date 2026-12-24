// This file handles film posters (stored in src/images)
import orbite from '../images/orbite.jpg';
import tetouan from '../images/tetouan.svg';
import port from '../images/port.jpg';
import phare from '../images/phare.jpg';
import essaouira from '../images/essaouira.jpg';
import casablanca from '../images/casablanca.jpg';
import caravane from '../images/caravane.jpg';
import jardin from '../images/jardin.jpg';
import fallback from '../images/fallback.svg';

const posters = { orbite, tetouan, port, phare, essaouira, casablanca, caravane, jardin };

// A new film without a picture gets the generic poster
// Images uploaded by the admin start with data: and are used directly
export const getPoster = (name) => {
  if (name && name.startsWith('data:')) return name;
  return posters[name] || fallback;
};
