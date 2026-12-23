// Admin page: film and category management
import FilmManager from '../components/FilmManager';
import CategoryManager from '../components/CategoryManager';

export default function Admin() {
  return (
    <section id="admin" className="on enter">
      <FilmManager />
      <CategoryManager />
    </section>
  );
}
