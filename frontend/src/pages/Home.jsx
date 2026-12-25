import { Link } from 'react-router-dom';
import { ArrowUpRight, Cloud, FileText, LockKeyhole, Link2, FolderTree, Upload, Check, ShieldCheck } from 'lucide-react';
import FolderShelf from '../components/FolderShelf';
import useAuth from '../useAuth';
import '../studio.css';

export default function Home() {
  const { user } = useAuth();
  const start = user ? '/dashboard' : '/register';
  return <main className="studio">
    <section className="mint-cover">
      <nav className="studio-nav"><Link className="studio-brand" to="/"><Cloud />CloudVault</Link>
        <a className="feature-link" href="#features">Features</a>
        <Link to={user ? '/files' : '/login'}>{user ? 'My files' : 'Sign in'}</Link>
        <Link className="ink-button" to={start}>{user ? 'Dashboard' : 'Get started'} <ArrowUpRight size={15}/></Link>
      </nav>
      <div className="studio-title"><span className="studio-kicker"><Cloud size={14}/> Personal cloud storage</span>
        <h1><em>CloudVault.</em> Your files,<br/>smartly organized.</h1>
        <p>Store, share, and find your files in one private workspace.</p>
        <Link className="ink-button" to={start}>{user ? 'Open workspace' : 'Create your workspace'} <ArrowUpRight size={16}/></Link>
      </div>
      <FolderShelf/>
      <div className="studio-tags"><span><ShieldCheck/> Private storage</span><span><FolderTree/> Nested folders</span><span><Link2/> Read-only sharing</span></div>
    </section>
    <section id="features" className="studio-features"><h2>Cloud storage,<br/>down to the details.</h2>
      <div className="feature-pair">
        <article><div className="feature-stage"><div className="mini-panel"><Upload/><strong>File uploaded</strong><small>Research notes.pdf</small><div className="mini-progress"/><small>Upload complete <Check size={13}/></small></div></div><h3>From desktop to workspace.</h3><p>Drag in documents, images, and project files up to 50 MB each.</p></article>
        <article><div className="feature-stage"><div className="mini-panel"><Link2/><strong>Share file</strong><small><FileText/> Project brief.pdf</small><hr/><small><LockKeyhole/> Read-only link <b>7 days</b></small></div></div><h3>Share on your terms.</h3><p>Send a read-only link that expires, or revoke access sooner.</p></article>
      </div>
    </section>
  </main>;
}
