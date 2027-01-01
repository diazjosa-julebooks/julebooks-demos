
(function(){var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12}):null;
document.querySelectorAll('section .wrap > *:not(.hin), .card, .adv, .step, .spot, .prow').forEach(function(el){el.classList.add('rv');io?io.observe(el):el.classList.add('in')});
document.querySelectorAll('.qz').forEach(function(f){var st=f.querySelectorAll('.qs'),bar=f.querySelector('.bar i'),i=0;function go(n){i=n;st.forEach(function(s,k){s.classList.toggle('on',k==i)});bar.style.width=((i+1)/st.length*100)+'%'}
f.querySelectorAll('.opt').forEach(function(o){o.addEventListener('click',function(){o.parentNode.querySelectorAll('.opt').forEach(function(x){x.classList.remove('sel')});o.classList.add('sel');setTimeout(function(){go(Math.min(i+1,st.length-1))},180)})});
f.querySelectorAll('.back').forEach(function(b){b.addEventListener('click',function(){go(Math.max(i-1,0))})});
f.addEventListener('submit',function(ev){ev.preventDefault();f.innerHTML='<div class="done"><b>Thanks! This is a demo.</b>On the live site, your request goes straight to the owner\'s phone and email.</div>'})})})();
