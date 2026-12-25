import { FileText, FileSpreadsheet, Image } from 'lucide-react';

const folders = [
  ['sky', 'Design files', 'Research.fig', 'Final thesis.pdf', FileText],
  ['leaf', 'Documents', 'Training schedule.csv', 'Client contract.docx', FileSpreadsheet],
  ['gold', 'Project assets', 'Resume template.ai', 'Website mockup.png', Image],
];

export default function FolderShelf() {
  return <div className="folder-shelf" aria-label="Illustration of organized files">
    {folders.map(([color, name, first, second, Icon]) => <div key={color} className={'folio ' + color}>
      <div className="folio-back" />
      {[first, second].map((file, i) => <div key={file} className={'paper paper-' + i}><Icon size={16} />{file}</div>)}
      <div className="folio-front"><span>{name}</span></div>
    </div>)}
  </div>;
}
