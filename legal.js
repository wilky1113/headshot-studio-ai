fetch('/api/config').then(r=>r.json()).then(c=>{document.getElementById('business').textContent=c.business;document.getElementById('support').textContent=c.support});
