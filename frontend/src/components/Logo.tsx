import logo from '../assets/logo-white.png';

/** Approved OUgo logo (white version). Never restyle or distort: only size via height. */
export default function Logo({ className = 'h-16' }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="OUgo Immigration & Relocation Services. From Arrival to Belonging."
      className={`${className} w-auto`}
    />
  );
}
