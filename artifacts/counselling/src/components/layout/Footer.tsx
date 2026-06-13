import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#241f23] text-white py-16 border-t border-[#332f31]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-2xl font-sans tracking-tight text-white mb-4 block"
            >
              CounselIQ
            </Link>
            <p className="text-[#969696] font-medium max-w-sm text-sm">
              India's most intelligent engineering college counselling guide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-widest mb-6 uppercase">
              Explore
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/colleges"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  Colleges
                </Link>
              </li>
              <li>
                <Link
                  href="/counsellings"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  Counsellings
                </Link>
              </li>
              <li>
                <Link
                  href="/cutoffs"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  Cutoffs
                </Link>
              </li>
              <li>
                <Link
                  href="/predictions"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  Predictions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white tracking-widest mb-6 uppercase">
              Resources
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/about"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#969696] hover:text-white transition-colors text-sm font-medium"
                >
                  Contact
                </Link>
              </li>
              <li></li>
              <li></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#332f31] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-[#969696]">
          <p>
            © 2026 CounselIQ. Not affiliated with NTA, JoSAA or any government
            body.
          </p>
          <p>Data updated June 2026</p>
        </div>
      </div>
    </footer>
  );
}
