(function () {
  const formField=document.querySelector('#board-search');
  if(!formField)return;
  const list=[...document.querySelectorAll('.board-row')], buttons=[...document.querySelectorAll('button[data-filter]')], stars=[...document.querySelectorAll('.board-star')];
  const status=document.querySelector('#board-status'), empty=document.querySelector('#board-empty'), favCount=document.querySelector('#board-fav-count');
  const storageKey='study-board.bookmarks.v1';let mode='all',favorites=new Set();
  try{const saved=JSON.parse(window.localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved))favorites=new Set(saved.filter(id=>list.some(el=>el.dataset.id===id)));}catch{}
  function update(){
    const words=formField.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let shown=0;
    for(const row of list){
      const matchGroup=mode==='all'||(mode==='favorites'?favorites.has(row.dataset.id):row.dataset.group===mode);
      row.hidden=!(matchGroup&&words.every(w=>row.dataset.search.toLocaleLowerCase().includes(w)));
      if(!row.hidden)shown++;
    }
    for(const button of buttons)button.setAttribute('aria-pressed',String(mode===button.dataset.filter));
    for(const star of stars){
      const yes=favorites.has(star.dataset.id);
      star.textContent=yes?'★':'☆';star.setAttribute('aria-pressed',String(yes));
      star.setAttribute('aria-label',(yes?'取消收藏':'收藏')+' '+star.dataset.title);
    }
    status.textContent='显示 '+shown+' / '+list.length+' 门';empty.hidden=shown!==0;
    favCount.textContent=String(favorites.size);
  }
  for(const b of buttons)b.addEventListener('click',()=>{mode=b.dataset.filter;update();});
  for(const st of stars)st.addEventListener('click',()=>{
    const id=st.dataset.id;
    if(favorites.has(id))favorites.delete(id);else favorites.add(id);
    try{window.localStorage.setItem(storageKey,JSON.stringify([...favorites]));}catch{}
    update();
    if(mode==='favorites'&&!favorites.has(id))buttons.find(b=>b.dataset.filter==='favorites').focus();
  });
  formField.addEventListener('input',update);
  document.querySelector('#board-reset').addEventListener('click',()=>{mode='all';formField.value='';update();formField.focus();});
  document.documentElement.classList.add('board-enhanced');update();
})();
