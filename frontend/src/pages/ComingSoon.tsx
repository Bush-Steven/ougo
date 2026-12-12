import { useLocation } from 'react-router-dom';

/** Placeholder route target used until each page is built in Phase 2+. */
export default function ComingSoon() {
  const { pathname } = useLocation();
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-3xl text-navy">Page under construction</h1>
      <p className="mt-3 text-slate2">The page <code>{pathname}</code> is scheduled for a later build phase.</p>
    </section>
  );
}
