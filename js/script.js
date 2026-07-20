  document.querySelectorAll('.acc-head').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.parentElement;
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.acc-item').forEach(i=>i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });
  document.querySelectorAll('#navPanel a').forEach(a=>{
    a.addEventListener('click', ()=> document.getElementById('navPanel').classList.remove('open'));
  });
