"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCcApplePay,
  faCcMastercard,
  faCcPaypal,
  faCcVisa,
  faFacebookF,
  faGooglePay,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const COLUMNS = [
  {
    title: "Company",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "Help",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "Resources",
    links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
];

const SOCIALS = [faInstagram, faFacebookF, faTwitter, faYoutube];
const PAYMENTS = [faCcVisa, faCcMastercard, faCcApplePay, faGooglePay, faCcPaypal];

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-shop py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8">
          <div className="max-w-[290px]">
            <Link href="/" className="text-2xl font-black tracking-[-0.06em]">
              SHOP<span className="text-accent">.</span>CO
            </Link>
            <p className="mt-4 text-sm leading-6 text-white/60">
              We have clothes that suit your style and which you&apos;re proud to wear.
              From women to men.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIALS.map((icon, index) => (
                <Link
                  key={index}
                  href="/category"
                  aria-label="Social media"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-sm transition-colors hover:bg-white hover:text-ink"
                >
                  <FontAwesomeIcon icon={icon} />
                </Link>
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold uppercase tracking-wider">{column.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {column.links.map((item) => (
                  <li key={item}>
                    <Link href="/category" className="transition-colors hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-white/50">
            © 2026 SHOP.CO. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            {PAYMENTS.map((icon, index) => (
              <span
                key={index}
                className="grid h-8 min-w-[48px] place-items-center rounded bg-white px-2 text-ink"
              >
                <FontAwesomeIcon icon={icon} className="text-base" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
