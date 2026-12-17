import { APP_URL } from "../../config";

function FooterLink({ onClick, href, children }) {
  const cls = "block py-1 text-left text-[0.75rem] text-muted hover:text-ink hover:underline underline-offset-2";
  return href ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="tone-gray bg-bg border-t border-line/10">
      <div className="wrap py-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-line/15 pb-8 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <div className="text-[1.25rem] font-semibold leading-none tracking-[-0.04em]">felnt.</div>
            <p className="mt-3 text-[0.75rem] text-muted">Engineering Systems for Truth.</p>
          </div>

          <div>
            <div className="text-[0.75rem] font-semibold">Products</div>
            <div className="mt-2">
              <FooterLink onClick={() => onNavigate("flight-recorder")}>Flight Recorder</FooterLink>
              <FooterLink onClick={() => onNavigate("socialsync")}>SocialSync</FooterLink>
              <FooterLink onClick={() => onNavigate("products")}>All products</FooterLink>
            </div>
          </div>

          <div>
            <div className="text-[0.75rem] font-semibold">Company</div>
            <div className="mt-2">
              <FooterLink onClick={() => onNavigate("company")}>About felnt.</FooterLink>
            </div>
          </div>

          <div>
            <div className="text-[0.75rem] font-semibold">Legal</div>
            <div className="mt-2">
              <FooterLink href={`${APP_URL}/privacy`}>Privacy</FooterLink>
              <FooterLink href={`${APP_URL}/terms`}>Terms</FooterLink>
            </div>
          </div>
          <div>
            <div className="text-[0.75rem] font-semibold">Contact</div>
            <div className="mt-2">
              <FooterLink href="mailto:hello@felnt.com">hello@felnt.com</FooterLink>
            </div>
          </div>
        </div>

        <p className="pt-5 text-[0.75rem] text-muted">
          Copyright {new Date().getFullYear()} felnt. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
