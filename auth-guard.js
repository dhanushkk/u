/* CareerOS Auth Guard + Nav User Badge
   Include this script in <head> of every protected page.
   It runs synchronously BEFORE the page renders to prevent flash.
   Updated to work with name-based session (no email required).
*/
(function(){
  var session = null;
  try { session = JSON.parse(localStorage.getItem('careeros_session') || 'null'); } catch(e){}

  // Accept session that has a name (new auth) OR email (legacy)
  if(!session || (!session.name && !session.email)){
    sessionStorage.setItem('careeros_redirect', window.location.pathname.split('/').pop() || 'index.html');
    window.location.replace('auth.html');
    document.write('<style>body{display:none!important}</style>');
    return;
  }

  document.addEventListener('DOMContentLoaded', function(){
    var navCta = document.querySelector('.nav-cta');
    if(!navCta) return;

    var displayName = session.name || session.email || 'User';
    var initial = displayName.charAt(0).toUpperCase();

    var menu = document.createElement('div');
    menu.id = 'userMenu';
    menu.style.cssText = 'position:relative;display:inline-flex;align-items:center;gap:8px';

    var avatar = document.createElement('div');
    avatar.style.cssText = 'width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#00d4ff,#7c3aed);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#fff;cursor:pointer;flex-shrink:0';
    avatar.textContent = initial;
    avatar.title = displayName;

    var nameSpan = document.createElement('span');
    nameSpan.style.cssText = 'font-size:13px;font-weight:600;color:#e2e8f0;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer';
    nameSpan.textContent = displayName;

    var providerBadge = '';
    if(session.provider === 'github'){
      providerBadge = '<div style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:#94a3b8;margin-top:2px"><svg width="12" height="12" viewBox="0 0 24 24" fill="#94a3b8"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg> GitHub</div>';
    }

    var drop = document.createElement('div');
    drop.style.cssText = 'display:none;position:absolute;top:44px;right:0;background:#161d2e;border:1px solid #1f2d45;border-radius:12px;padding:8px;min-width:200px;z-index:9999;box-shadow:0 12px 40px rgba(0,0,0,.5)';
    drop.innerHTML =
      '<div style="padding:10px 12px 8px;border-bottom:1px solid #1f2d45;margin-bottom:6px">' +
        '<div style="font-size:13px;font-weight:700;color:#e2e8f0">' + displayName + '</div>' +
        providerBadge +
      '</div>' +
      '<button onclick="careerOsLogout()" style="width:100%;background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.2);color:#ef4444;border-radius:8px;padding:9px 12px;font-family:\'Outfit\',sans-serif;font-size:13px;font-weight:600;cursor:pointer;text-align:left">Sign Out</button>';

    var open = false;
    function toggleDrop(){ open=!open; drop.style.display=open?'block':'none'; }
    avatar.onclick = toggleDrop;
    nameSpan.onclick = toggleDrop;
    document.addEventListener('click', function(e){ if(!menu.contains(e.target)){ open=false; drop.style.display='none'; }});

    menu.appendChild(avatar);
    menu.appendChild(nameSpan);
    menu.appendChild(drop);
    navCta.parentNode.replaceChild(menu, navCta);
  });

  window.careerOsLogout = function(){
    localStorage.removeItem('careeros_session');
    window.location.replace('auth.html');
  };
})();
