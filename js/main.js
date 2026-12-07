/* ============================================================
   CONFIGURAÇÃO
   ============================================================ */
const WHATSAPP = '554791139898';

const EMAIL_DESTINO = 'renascernegociosimob@gmail.com';

function waUrl(msg){
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);
}

function ligarLinksWhatsApp(raiz){
  raiz.querySelectorAll('.wa-link').forEach(a=>{
    a.href = waUrl(a.dataset.msg || 'Olá! Vim pelo site da Renascer.');
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

const PASTA_FOTOS = 'img/imoveis/';
const EXTENSAO = '.png';   // troque para '.png' ou '.webp' se exportar nesse formato
const PROVISORIAS = ['img/A00001.png','img/A00002.png','img/A00003.png','img/A00004.png','img/A00005.png','img/A00006.png'];

const IMOVEIS = [
  {cod:'A00001', titulo:'Vende-se Casa',        local:'Comasa · Joinville/SC', area :'450', preco:'R$ 750.000,00'},
  {cod:'A00002', titulo:'Vende-se Geminado',    local:'Comasa · Joinville/SC', area:'70', preco:'R$ 450.000,00'},
  {cod:'A00003', titulo:'Vende-se Casa',        local:'São Cristovão · Barra Velha/SC', area:'(Casa) 150', preco:'R$ 700.000,00'},
  {cod:'A00004', titulo:'Vende-se Casa',        local:'Aventureiro · Joinville/SC', area:'217,99', preco:'R$ 780.000,00'},
  {cod:'A00005', titulo:'Vende-se Casa',        local:'[Itinga · Joinville/SC]', area:'420', preco:'R$ 500.000,00'},
  {cod:'A00006', titulo:'Vende-se Chacara de Alto Padrão',    local:'Garuva/SC', area:'3000', preco:'2.490.000,00'},

];

document.getElementById('props').innerHTML = IMOVEIS.map((p,i)=>`
  <article class="prop">
    <img src="${PASTA_FOTOS}${p.cod}${EXTENSAO}" alt="${p.titulo}" loading="lazy" onerror="this.onerror=null;this.src='${PROVISORIAS[i % PROVISORIAS.length]}';this.classList.add('ph')">
    <div class="bd">
      <span class="loc">${p.local}</span>
      <h3>${p.titulo}</h3>
      <div class="chips"><span class="chip">${p.area} m²</span></div>
      <div class="pr"><b>${p.preco}</b>
        <a class="link wa-link" data-msg="Olá! Tenho interesse no imóvel cód. ${p.cod} (${p.titulo})." href="#">Tenho interesse &rarr;</a>
      </div>
    </div>
  </article>`).join('');

ligarLinksWhatsApp(document);

(function(){
  const track = document.getElementById('props');
  const prev = document.querySelector('.carousel .prev');
  const next = document.querySelector('.carousel .next');
  const dotsEl = document.getElementById('dots');
  const passo = () => track.querySelector('.prop').offsetWidth + 20;
  const paginas = () => Math.max(1, Math.ceil((track.scrollWidth - track.clientWidth) / passo()) + 1);

  function desenharDots(){
    dotsEl.innerHTML = Array.from({length: paginas()}, (_, i) => `<button aria-label="Ir para ${i+1}"></button>`).join('');
    dotsEl.querySelectorAll('button').forEach((b, i) => b.onclick = () => track.scrollTo({left: i * passo()}));
    atualizar();
  }
  function atualizar(){
    const i = Math.round(track.scrollLeft / passo());
    dotsEl.querySelectorAll('button').forEach((b, k) => b.classList.toggle('on', k === i));
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
  }
  prev.onclick = () => track.scrollBy({left: -passo()});
  next.onclick = () => track.scrollBy({left: passo()});
  track.addEventListener('scroll', () => requestAnimationFrame(atualizar));
  window.addEventListener('resize', desenharDots);
  desenharDots();

  let pausado = false;
  const area = document.querySelector('.carousel');
  area.addEventListener('mouseenter', () => pausado = true);
  area.addEventListener('mouseleave', () => pausado = false);
  area.addEventListener('touchstart', () => pausado = true, {passive: true});
  setInterval(() => {
    if (pausado) return;
    const fim = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    fim ? track.scrollTo({left: 0}) : track.scrollBy({left: passo()});
  }, 5000);
})();

document.getElementById('form').addEventListener('submit', e=>{
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const dados = {
    nome: v('nome'),
    quero: document.querySelector('input[name="fin"]:checked').value,
    tipo: v('tipo'),
    quartos: v('quartos'),
    bairro: v('bairro') || '-',
    observacoes: v('obs') || '-'
  };

  const msg = [
    `Olá! Meu nome é ${dados.nome}.`,
    `Quero ${dados.quero} um imóvel.`,
    `Tipo: ${dados.tipo}`,
    `Quartos: ${dados.quartos}`,
    `Bairro/região: ${dados.bairro}`,
    `Observações: ${dados.observacoes}`
  ].join('\n');
  const url = waUrl(msg);
  const fb = document.getElementById('fallback');
  fb.href = url; fb.style.display = 'block';
  window.open(url, '_blank');

  const st = document.getElementById('status');
  if (!EMAIL_DESTINO) return;
  st.className = 'status'; st.style.display = 'block'; st.textContent = 'Enviando...';
  fetch('https://formsubmit.co/ajax/' + EMAIL_DESTINO, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
    body: JSON.stringify({
      _subject: `Site Renascer: ${dados.nome} quer ${dados.quero} um imóvel`,
      _template: 'table',
      ...dados
    })
  })
  .then(r => { if (!r.ok) throw new Error(); st.textContent = 'Mensagem enviada! A Renascer vai entrar em contato.'; })
  .catch(() => { st.className = 'status err'; st.textContent = 'Não foi possível enviar por e-mail. Use o WhatsApp.'; });
});
