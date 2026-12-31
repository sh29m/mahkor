// Original illustrations, one per menu item. viewBox 0 0 200 160.
const ART = (() => {
  const shadow = '<ellipse cx="100" cy="142" rx="62" ry="7" fill="#2a100d" opacity=".14"/>';
  const steam = '<g class="steam" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M86 34c-9-9 8-14 0-25"/><path d="M103 30c-9-9 8-14 0-25"/><path d="M119 34c-9-9 8-14 0-25"/></g>';
  const leaf = (x,y,r,c='#3f6b45') => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C10-13 28-12 36 0 26 13 9 12 0 0Z" fill="${c}"/><path d="M3 0H31" stroke="#f4efe4" stroke-width="1" opacity=".6"/></g>`;
  const istikana = (liquid, extra='') => `${shadow}<ellipse cx="100" cy="134" rx="52" ry="9" fill="#be1622"/><ellipse cx="100" cy="131" rx="40" ry="6" fill="#f4efe4"/>
    <path d="M73 44C73 70 87 74 87 90S76 108 78 129h44c2-21-9-23-9-39s14-20 14-46Z" fill="#fff" opacity=".45"/>
    <path d="M76 58C79 72 90 76 90 90S80 108 81 126h38c1-18-9-22-9-36s11-18 14-32Z" fill="${liquid}"/>
    <ellipse cx="100" cy="58" rx="24" ry="4" fill="#fff" opacity=".28"/>
    <path d="M73 44C73 70 87 74 87 90S76 108 78 129h44c2-21-9-23-9-39s14-20 14-46" fill="none" stroke="#2a100d" stroke-width="1.6"/>
    <ellipse cx="100" cy="44" rx="27" ry="5" fill="none" stroke="#c59a45" stroke-width="2.5"/>${extra}${steam}`;
  const tumbler = (liquid, garnish) => `${shadow}<path d="M118 14 104 70" stroke="#be1622" stroke-width="5" stroke-linecap="round"/>
    <path d="M68 46h64l-9 94H77Z" fill="#fff" opacity=".5"/><path d="M71 62h58l-7 74H78Z" fill="${liquid}"/>
    <g fill="#fff" opacity=".38"><rect x="80" y="68" width="19" height="19" rx="4" transform="rotate(-14 90 78)"/><rect x="101" y="80" width="18" height="18" rx="4" transform="rotate(18 110 89)"/><rect x="87" y="102" width="17" height="17" rx="4" transform="rotate(8 95 110)"/></g>
    <path d="M68 46h64l-9 94H77Z" fill="none" stroke="#2a100d" stroke-width="1.6"/>${garnish}`;
  const slice = (cx,cy,f,r) => `<circle cx="${cx}" cy="${cy}" r="18" fill="${f}"/><circle cx="${cx}" cy="${cy}" r="13" fill="${r}"/><path d="M${cx-13} ${cy}h26M${cx} ${cy-13}v26M${cx-9} ${cy-9}l18 18M${cx+9} ${cy-9}l-18 18" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
  const plate = `${shadow}<ellipse cx="100" cy="122" rx="78" ry="20" fill="#fff"/><ellipse cx="100" cy="119" rx="64" ry="14" fill="none" stroke="#be1622" stroke-width="1.5"/>`;
  const dome = (x,y,c,d) => `<path d="M${x-26} ${y}c0-34 52-34 52 0 0 9-52 9-52 0Z" fill="${c}"/><path d="M${x-15} ${y-20}q15 8 30 0M${x-21} ${y-8}q21 10 42 0M${x} ${y-25}v30" fill="none" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`;
  const round = (x,y,r,c,dot) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.72}" fill="${c}"/><circle cx="${x}" cy="${y-r*.3}" r="${r*.22}" fill="${dot}"/>`;
  const cookie = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a45"/><g fill="#3b1c10"><circle cx="${x-r*.4}" cy="${y-r*.2}" r="3"/><circle cx="${x+r*.3}" cy="${y-r*.4}" r="2.5"/><circle cx="${x+r*.2}" cy="${y+r*.35}" r="3.2"/><circle cx="${x-r*.25}" cy="${y+r*.4}" r="2"/></g>`;
  const block = (x,y) => `<path d="M${x} ${y}l30-12 34 9-30 13Z" fill="#5a2b17"/><path d="M${x} ${y}l34 10v24L${x} ${y+22}Z" fill="#3b1a0e"/><path d="M${x+34} ${y+10}l30-13v23l-30 14Z" fill="#2b120a"/>`;

  const cup = (liquid, foam='') => `<path d="M128 84c30-4 24 34-6 30" fill="none" stroke="#be1622" stroke-width="9"/><path d="M62 72h76c0 40-14 60-38 60S62 112 62 72Z" fill="#fff" stroke="#2a100d" stroke-width="1.6"/><ellipse cx="100" cy="72" rx="38" ry="8" fill="${liquid}" stroke="#c59a45" stroke-width="2.5"/>${foam}<path d="M68 100q32 10 64 0" fill="none" stroke="#be1622" stroke-width="3"/>`;
  const saucer = '<ellipse cx="100" cy="134" rx="56" ry="8" fill="#be1622"/>';
  const thermos = `<path d="M128 58c34 0 34 58 0 62" fill="none" stroke="#2a100d" stroke-width="8"/><path d="M70 46h60l4 94H66Z" fill="#be1622"/><path d="M70 46 52 36l18 30Z" fill="#7a0f18"/><path d="M74 46c0-22 52-22 52 0Z" fill="#2a100d"/><circle cx="100" cy="25" r="6" fill="#c59a45"/><path d="M68 66h64M67 122h66" stroke="#c59a45" stroke-width="4"/>`;

  return {
    teaflask: () => `${shadow}${thermos}<path d="M153 100c0 13 8 14 8 21s-6 8-5 17h22c1-9-5-10-5-17s8-8 8-21Z" fill="#9e2a12" stroke="#2a100d" stroke-width="1.5"/>`,
    dallah: () => `${shadow}${thermos}<path d="M152 112h30c-2 20-8 28-15 28s-13-8-15-28Z" fill="#fff" stroke="#2a100d" stroke-width="1.5"/><ellipse cx="167" cy="113" rx="14" ry="3" fill="#b98a3e"/>`,
    milkcoffee: () => `${shadow}${saucer}${cup('#c39a6b','<path d="M88 72c4-7 12-4 12 0 0-4 8-7 12 0-3 5-9 6-12 6s-9-1-12-6Z" fill="#f7ecd6"/>')}${steam}`,
    turkish: () => `${shadow}${saucer}${cup('#3b1c10')}${steam}`,
    flask: () => `${shadow}${thermos}<g transform="translate(112 75) scale(.48)">${cup('#3b1c10')}</g>`,
    red:   () => istikana('#9e2a12'),
    green: () => istikana('#b9a62c', leaf(126,104,-35) + leaf(46,112,-150)),
    sahlab:() => `${shadow}<path d="M140 80c30-4 28 38-6 34" fill="none" stroke="#be1622" stroke-width="10"/><path d="M58 62h86c0 52-14 76-43 76S58 114 58 62Z" fill="#be1622"/><ellipse cx="101" cy="62" rx="43" ry="10" fill="#f7ecd6"/><g fill="#8a4b1f"><circle cx="86" cy="61" r="2"/><circle cx="96" cy="65" r="1.6"/><circle cx="108" cy="59" r="2"/><circle cx="118" cy="64" r="1.6"/><circle cx="101" cy="57" r="1.4"/></g><g fill="#6e8b3d"><circle cx="92" cy="58" r="2"/><circle cx="113" cy="66" r="2"/></g>${steam}`,
    box:   () => `${shadow}<path d="M66 40h68l8 18v80H58V58Z" fill="#be1622"/><path d="M58 58h84" stroke="#7d0d16" stroke-width="2"/><path d="M76 40c0-26 48-26 48 0" fill="none" stroke="#2a100d" stroke-width="5"/><rect x="74" y="76" width="52" height="40" rx="20" fill="#f4efe4"/>${leaf(83,100,-28,'#be1622')}<rect x="142" y="110" width="9" height="12" fill="#2a100d"/><path d="M160 112h22l-4 28h-14Z" fill="#fff" stroke="#2a100d" stroke-width="1.5"/><path d="M19 112h22l-4 28H23Z" fill="#fff" stroke="#2a100d" stroke-width="1.5"/>`,
    iced:  () => tumbler('#b85a1c', slice(132,48,'#e8b62c','#f6d96a') + leaf(64,46,-150)),
    lemon: () => tumbler('#c7d65a', slice(68,50,'#d9b91e','#f8e778') + leaf(100,46,-55) + leaf(106,46,-10)),
    melon: () => tumbler('#e2454b', '<path d="M120 46a26 26 0 0 0 40-12Z" fill="#e2454b" stroke="#3f6b45" stroke-width="6"/><g fill="#2a100d"><circle cx="138" cy="44" r="1.8"/><circle cx="146" cy="42" r="1.8"/></g>'),
    karkade:() => tumbler('#8e0f33', '<g transform="translate(68 46)" fill="#be1622"><circle cy="-11" r="10"/><circle cx="11" cy="-2" r="10"/><circle cx="7" cy="11" r="10"/><circle cx="-7" cy="11" r="10"/><circle cx="-11" cy="-2" r="10"/><circle r="5" fill="#f2c14e"/></g>'),
    maamoul:() => plate + dome(68,112,'#ecd5a6','#b98e52') + dome(132,112,'#b9813f','#7d4f1f') + dome(100,122,'#e6c98f','#a87a3c'),
    ghraiba:() => plate + round(62,108,21,'#f3e2bd','#6e8b3d') + round(138,108,21,'#c99a5b','#6e8b3d') + round(88,118,22,'#f0dcb2','#6e8b3d') + round(116,100,21,'#cfa264','#6e8b3d'),
    sandwich:() => plate + '<path d="M40 108 100 52l60 56Z" fill="#e8c083"/><path d="M42 108h116l-4 8H46Z" fill="#6e8b3d"/><path d="M46 116h108l-4 7H50Z" fill="#be1622"/><path d="M50 123h100l-5 8H55Z" fill="#d9a75f"/><path d="M58 101 100 62l42 39Z" fill="#f3d8a6"/>',
    hais:  () => plate + round(70,112,22,'#7a4420','#e6c98f') + round(130,112,22,'#8a5128','#e6c98f') + round(100,96,22,'#6b3a1b','#e6c98f') + round(100,121,22,'#80481f','#e6c98f') + steam,
    cake:  () => plate + '<path d="M50 78c6-30 94-30 100 0v40H50Z" fill="#a9662a"/><path d="M56 82c6-22 82-22 88 0v30H56Z" fill="#efcf86"/><g fill="#8e0f33"><circle cx="78" cy="88" r="4"/><circle cx="104" cy="80" r="3"/><circle cx="122" cy="98" r="4"/></g><g fill="#3f6b45"><circle cx="92" cy="102" r="3"/><circle cx="130" cy="84" r="3"/></g>',
    cookies:() => plate + cookie(66,106,24) + cookie(134,104,24) + cookie(100,90,26) + cookie(102,117,22),
    brownie:() => plate + block(40,90) + block(100,94) + block(68,62),
    croissant:() => plate + '<g fill="#d08a32" stroke="#8d531a" stroke-width="1.5"><path d="M36 118c2-18 14-28 26-28l6 24c-14 0-22 2-32 4Z"/><path d="M164 118c-2-18-14-28-26-28l-6 24c14 0 22 2 32 4Z"/><path d="M58 92l28-20 10 46-28-3Z"/><path d="M142 92l-28-20-10 46 28-3Z"/><path d="M80 70c12-9 28-9 40 0l-10 50H90Z" fill="#e3a344"/></g>',
    honey: () => plate + [[100,88],[76,100],[124,100],[76,117],[124,117],[100,112],[100,66]].slice(0,6).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#d99a3d" stroke="#8d531a" stroke-width="1.5"/><circle cx="${x-4}" cy="${y-5}" r="6" fill="#f3c46b"/><circle cx="${x+3}" cy="${y+2}" r="1.5" fill="#2a100d"/>`).join(''),
    nuts:  () => `${shadow}<g fill="#c58b4a" stroke="#7d4f1f"><ellipse cx="72" cy="84" rx="16" ry="10" transform="rotate(-30 72 84)"/><ellipse cx="128" cy="83" rx="16" ry="10" transform="rotate(28 128 83)"/><ellipse cx="100" cy="72" rx="15" ry="10"/><ellipse cx="94" cy="90" rx="16" ry="10" transform="rotate(50 94 90)"/></g><g fill="#8fa64b"><ellipse cx="114" cy="92" rx="12" ry="8"/><ellipse cx="55" cy="94" rx="12" ry="8"/><ellipse cx="146" cy="95" rx="12" ry="8"/></g><path d="M40 96h120c-4 30-28 44-60 44s-56-14-60-44Z" fill="#be1622"/><path d="M48 108h104" stroke="#f4efe4" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>`
  };
})();
const artSVG = k => `<svg viewBox="0 0 200 160" aria-hidden="true" focusable="false">${ART[k]()}</svg>`;
