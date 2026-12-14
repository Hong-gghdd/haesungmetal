(function(){
  var h=document.getElementById('header');
  var top=document.querySelector('.top-btn');
  function onScroll(){
    var y=window.scrollY;
    if(h&&!h.classList.contains('sub')) h.classList.toggle('on',y>40);
    if(top) top.classList.toggle('show',y>500);
  }
  window.addEventListener('scroll',onScroll);onScroll();
  if(top) top.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};

  // mobile menu
  var m=document.getElementById('mnav');
  document.querySelectorAll('.btn-menu').forEach(function(b){b.onclick=function(){m.classList.add('open')}});
  if(m){m.querySelector('.close').onclick=function(){m.classList.remove('open')};
    m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open')})});}

  // hero slider
  var hero=document.querySelector('.hero');
  if(hero){
    var s=hero.querySelectorAll('.slide'),i=0,t,bar=hero.querySelector('.bar i'),num=hero.querySelector('.num b');
    function go(n){
      s[i].classList.remove('act');i=(n+s.length)%s.length;s[i].classList.add('act');
      num.textContent=('0'+(i+1)).slice(-2);
      bar.classList.remove('run');void bar.offsetWidth;bar.classList.add('run');
      clearTimeout(t);t=setTimeout(function(){go(i+1)},6000);
    }
    hero.querySelector('.prev').onclick=function(){go(i-1)};
    hero.querySelector('.next').onclick=function(){go(i+1)};
    go(0);
  }

  // reveal on scroll
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
  },{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});

  // sub nav highlight
  var links=document.querySelectorAll('.snb a[href^="#"]');
  if(links.length){
    var secs=[].map.call(links,function(a){return document.querySelector(a.getAttribute('href'))});
    window.addEventListener('scroll',function(){
      var y=window.scrollY+200,k=0;
      secs.forEach(function(sc,j){if(sc&&sc.offsetTop<=y)k=j});
      links.forEach(function(a,j){a.classList.toggle('on',j===k)});
    });
  }

  // inquiry form -> email
  var f=document.getElementById('inq');
  if(f) f.onsubmit=function(e){
    e.preventDefault();
    if(!f.agree.checked){alert('개인정보 수집·이용에 동의해 주세요.');return;}
    var body='회사명: '+f.company.value+'\n담당자: '+f.name.value+'\n연락처: '+f.tel.value+'\n이메일: '+f.email.value+'\n문의 품목: '+f.item.value+'\n\n'+f.msg.value;
    location.href='mailto:lim2666903@nate.com?subject='+encodeURIComponent('[견적문의] '+f.company.value+' '+f.name.value)+'&body='+encodeURIComponent(body);
  };
})();
