const views = document.querySelectorAll('.view');
let activeId = null;

function setActive(id, push = true){
  if(!id) id = 'home';
  if(activeId === id) return;

  const prev = document.querySelector('.view.active');
  const next = document.getElementById(id);
  if(!next) return;

  views.forEach(v=>{
    v.classList.remove('active','left');
  });

  if(prev) prev.classList.add('left');
  next.classList.add('active');

  activeId = id;
  if(push) history.pushState({view:id}, '', '#'+id);
}

/* 🔥 초기 렌더 안정화 */
const start = location.hash ? location.hash.slice(1) : 'home';
requestAnimationFrame(()=>{
  setActive(start, false);
});

/* 메뉴 이동 */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    if(!id) return;
    e.preventDefault();
    setActive(id);
  });
});

/* 뒤로가기 */
window.addEventListener('popstate', ()=>{
  const id = location.hash ? location.hash.slice(1) : 'home';
  setActive(id, false);
});

/* 초대 링크 */
document.getElementById('copyInvite')?.addEventListener('click', ()=>{
  navigator.clipboard.writeText('https://discord.gg/pb9AVKzM')
    .then(()=>alert('초대 링크가 복사되었습니다!'));
});

window.contactCopy = function(){
  navigator.clipboard.writeText('https://discord.gg/pb9AVKzM')
    .then(()=>alert('초대 링크가 복사되었습니다!'));
};
/* ================= 첫 진입 로딩 ================= */
window.addEventListener('load', ()=>{
  const loader = document.getElementById('loader');
  if(!loader) return;

  // 최소 0.6초는 보여주기 (너무 빨리 꺼지면 허전함)
  setTimeout(()=>{
    loader.classList.add('hide');
  }, 600);
});
