// This file handles film posters (stored in src/images)
import orbite from '../images/orbite.svg';
import tetouan from '../images/tetouan.svg';
import port from '../images/port.svg';
import phare from '../images/phare.svg';
import essaouira from '../images/essaouira.svg';
import casablanca from '../images/casablanca.svg';
import caravane from '../images/caravane.svg';
import jardin from '../images/jardin.svg';
import fallback from '../images/fallback.svg';

const posters = { orbite, tetouan, port, phare, essaouira, casablanca, caravane, jardin };

// A new film without a picture gets the generic poster
// Images uploaded by the admin start with data: and are used directly
export const getPoster = (name) => {
  if (name && name.startsWith('data:')) return name;
  return posters[name] || fallback;
};
