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
    var s=hero.querySelectorAll('.slide'),i=0,t,bar=hero.querySelector('.bar i'),num=hero.querySelector('.num b'),dots=hero.querySelectorAll('.dot');
    dots.forEach(function(d,k){d.onclick=function(){go(k)}});
    function go(n){
      s[i].classList.remove('act');i=(n+s.length)%s.length;s[i].classList.add('act');
      num.textContent=('0'+(i+1)).slice(-2);
      dots.forEach(function(d,k){d.classList.toggle('on',k===i)});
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
    if(!f.agree.checked){alert(document.documentElement.lang==='zh-CN'?'请同意收集和使用个人信息。':'개인정보 수집·이용에 동의해 주세요.');return;}
    var zh=document.documentElement.lang==='zh-CN';
    var L=zh?['公司名称','联系人','联系电话','电子邮箱','咨询品类','询价']:['회사명','담당자','연락처','이메일','문의 품목','견적문의'];
    var body=L[0]+': '+f.company.value+'\n'+L[1]+': '+f.name.value+'\n'+L[2]+': '+f.tel.value+'\n'+L[3]+': '+f.email.value+'\n'+L[4]+': '+f.item.value+'\n\n'+f.msg.value;
    location.href='mailto:lim2666903@nate.com?subject='+encodeURIComponent('['+L[5]+'] '+f.company.value+' '+f.name.value)+'&body='+encodeURIComponent(body);
  };
})();
