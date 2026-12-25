import { Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import FolderShelf from './FolderShelf';

export const AuthVisualPanel = () => (
  <section className="auth-landscape">
    <Link to="/" className="studio-brand"><Cloud />CloudVault</Link>
    <div><h2>Your files,<br/>smartly organized.</h2><FolderShelf /></div>
  </section>
);
