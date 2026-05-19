// isla-nav.js — renders the bottom nav bar and top bar helpers

function renderBottomNav(active) {
  const sess = ISLA.getSession();
  const isAdmin = sess && sess.role === 'admin';

  const items = [
    { href:'explorar.html',  icon:'search',              label:'Explorar',   key:'explorar' },
    { href:'mis-clases.html', icon:'calendar_today',     label:'Mis Clases', key:'misclases' },
    { href:'loyalty.html',   icon:'military_tech',       label:'Loyalty',    key:'loyalty' },
  ];
  if (isAdmin) {
    items.push({ href:'admin.html', icon:'admin_panel_settings', label:'Admin', key:'admin' });
  }

  const html = `
  <nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-2
              bg-white/90 backdrop-blur-sm border-t border-[#d3c3c0]/50 h-[72px] z-50">
    ${items.map(it => {
      const isActive = it.key === active;
      return `
      <a href="${it.href}" class="flex flex-col items-center justify-center gap-0.5 min-w-[56px] transition-all ${isActive ? '' : 'opacity-60 hover:opacity-100'}">
        <div class="${isActive ? 'bg-[#c9a6a0] text-[#553b37] rounded-full px-4 py-1' : 'text-[#6b5b56]'} flex flex-col items-center">
          <span class="material-symbols-outlined text-[22px]" ${isActive ? `style="font-variation-settings:'FILL' 1"` : ''}>${it.icon}</span>
          <span class="text-[10px] font-semibold uppercase tracking-wider mt-0.5">${it.label}</span>
        </div>
      </a>`;
    }).join('')}
  </nav>`;

  document.body.insertAdjacentHTML('beforeend', html);
}

function renderTopBar(title) {
  const sess = ISLA.getSession();
  const name = sess ? sess.name : '';
  const initials = name ? name.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase() : '?';

  const html = `
  <header class="sticky top-0 z-40 flex justify-between items-center px-5 md:px-16 py-3
                 bg-[#fcf9f7]/90 backdrop-blur-sm border-b border-[#d3c3c0]/40">
    <div class="w-9 h-9 rounded-full bg-[#c9a6a0] flex items-center justify-center text-[#553b37] font-bold text-sm cursor-pointer"
         onclick="if(confirm('¿Cerrar sesión?')) ISLA.logout();" title="Cerrar sesión">
      ${initials}
    </div>
    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnuGHflH1DVrSq3Mri2UjSPH8f5PFxM5iYDzdOxQ0FZZxOVaFCSVc9QHUyJEe2lkPYCHNV_wwuTVOuoTY5eN8wHNya07LiDjz6fyQH3DBKEewZt_Pf8IctaE4gP_sa_WYokA-TrSDy-bwZERKyT-fu4xDmsw0dxEInozrs_K2F4dQz9a3b6o8DsGSdIyis4SLmkQok2Z1XyOo8g0XehM-MZL6-iSLmnE5G8BJwm3B7ab9jVBsrQ55anOVGwmRThKt06WzSGWo3rOI"
         alt="ISLA" class="h-8 w-auto object-contain">
    <button class="w-9 h-9 rounded-full flex items-center justify-center text-[#827472] hover:bg-[#f0edeb] transition-colors">
      <span class="material-symbols-outlined text-xl">notifications</span>
    </button>
  </header>`;

  document.body.insertAdjacentHTML('afterbegin', html);
}
