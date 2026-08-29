export function formatCurrency(amount) {
  if (amount === undefined || amount === null) return '₹0';
  return '₹' + Number(amount).toLocaleString('en-IN');
}

export function formatDistance(km) {
  if (km === undefined || km === null) return 'N/A';
  return km + ' km';
}

export function getCategoryBadgeColor(category) {
  const c = (category || '').toLowerCase();
  if (c.includes('adventure') || c.includes('trekking')) {
    return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
  }
  if (c.includes('nature') || c.includes('eco') || c.includes('botanical') || c.includes('park')) {
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
  }
  if (c.includes('heritage') || c.includes('temple') || c.includes('historical') || c.includes('monument')) {
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  }
  if (c.includes('spiritual') || c.includes('sacred') || c.includes('mutt')) {
    return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
  }
  if (c.includes('beach') || c.includes('coastal')) {
    return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
  }
  if (c.includes('wellness') || c.includes('meditation')) {
    return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
  }
  return 'bg-slate-800 text-slate-300 border-slate-700';
}
