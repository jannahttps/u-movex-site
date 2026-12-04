'use client';

import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

export default function MoveRequestLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <Link {...props} href="/#quote" onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById('quote');
    if (!target) return;
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }} />;
}
