import { Link } from 'react-router-dom';
import Logo from './Logo';
import { company, disclaimer } from '../utils/config';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div><Logo className="h-20" /><p className="mt-4 text-sm">{company.location}</p></div>
        <div className="text-sm">
          <h3 className="mb-3 font-semibold text-white">Contact</h3>
          <p>{company.email}</p><p>{company.phone}</p><p>{company.whatsapp}</p>
        </div>
        <div className="text-sm">
          <h3 className="mb-3 font-semibold text-white">Legal</h3>
          <ul className="space-y-1">
            <li><Link to="/legal/privacy">Privacy Policy</Link></li>
            <li><Link to="/legal/terms">Terms and Conditions</Link></li>
            <li><Link to="/legal/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-xs text-white/60">
        <p className="mx-auto max-w-7xl">{disclaimer}</p>
        <p className="mx-auto mt-3 max-w-7xl">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
