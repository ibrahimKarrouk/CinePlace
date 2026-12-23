// الملف المسؤول عن صور الأفلام (موجودة في src/images)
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

// الفيلم الجديد الذي ليست له صورة يأخذ الصورة العامة
export const getPoster = (name) => posters[name] || fallback;
