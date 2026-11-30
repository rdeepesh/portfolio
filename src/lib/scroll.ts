export function scrollToTarget(href: string, currentPathname: string): void {
  if (currentPathname !== '/') return;

  if (href === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const hashIndex = href.indexOf('#');
  if (hashIndex !== -1) {
    const id = href.slice(hashIndex + 1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
