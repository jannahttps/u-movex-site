'use client';

import type { AnchorHTMLAttributes } from 'react';

export default function MoveRequestLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} href="/#quote" onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById('quote');
    if (!target) return;
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }} />;
}
