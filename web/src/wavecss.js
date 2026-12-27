// How the desktop is set on the print: the apps in the empty sky, the song above them,
// and the buttons as red seals. The day and its list stay out of sight until you press Today, and then come up on a slip of paper. Everything is the same markup the samurai desktop uses, so both always have the same things in them.
export const WAVE_CSS = `
#sea{display:none}.wave #sea{display:block;position:fixed;inset:0;width:100%;height:100%}
.wave{--w-ink:#0f2144;--w-halo:rgba(248,241,222,.9);--w-red:#a8281c;--w-slip:#f8f1de}.wave.night{--w-ink:#f4efde;--w-halo:rgba(8,18,42,.95);--w-red:#d0402f;--w-num:#ff8a78;--w-slip:#13244a}
.wave.flat{--w-ink:#0f2144;--w-halo:rgba(248,241,222,.9);--w-red:#a8281c}.wave.flat #sea{background:url(wave.webp) 50% 45%/cover}
.wave body{background:#f8f1de;color:var(--w-ink);-webkit-font-smoothing:antialiased}.wave.night body{background:#0a1630}
.wave #scene,.wave #tone,.wave #intro,.wave #cut,.wave #star,.wave #morn{display:none!important}
.wave body .ui{transform:none!important}.wave #home{left:0;top:0;right:0;bottom:0;display:block;transition:opacity .9s}
.wave:not(.printed) #home,.wave:not(.printed) #song{opacity:0!important}
.wave #home header{position:absolute;z-index:2;right:27.6vw;bottom:calc(var(--bottom) + max(3.2vh,22px) + clamp(50px,6.6vh,80px));width:clamp(340px,33vw,640px);max-height:calc(100vh - var(--top) - var(--bottom) - 130px);overflow-y:auto;scrollbar-width:none;padding:1.15em 1.4em 1.2em;background:var(--w-slip);border-radius:3px 5px 4px 6px;box-shadow:0 10px 30px rgba(6,14,34,.38),inset 0 0 0 1px rgba(20,40,77,.16);opacity:0;visibility:hidden;translate:0 14px;transition:opacity .22s,translate .35s cubic-bezier(.2,.8,.2,1),visibility 0s .35s}
.wave .today #home header{opacity:1;visibility:visible;translate:0 0;transition:opacity .22s,translate .35s cubic-bezier(.2,.8,.2,1)}
#todayb{display:none}.wave #todayb{display:block}.wave .today #todayb{background:#841c12}
.wave #title,.wave #artist,.wave #menu .lbl,.wave #sc .lbl{text-shadow:0 0 12px var(--w-halo),0 0 4px var(--w-halo),0 0 2px var(--w-halo)}
.wave #time,.wave #date{display:inline-block;position:static;width:auto;height:auto;clip-path:none;overflow:visible;font:400 clamp(21px,min(1.75vw,2.9vh),36px)/1.15 Yuji,serif;text-shadow:none}.wave #wx,.wave #pv,.wave #today3{text-shadow:none}.wave #time{margin-right:.7em}
.wave #wx{display:flex;flex-wrap:wrap;column-gap:1.1em;font-size:clamp(14.5px,min(1.06vw,1.75vh),21px);margin-top:.15em}
.wave #today3{margin-top:.55em;max-width:none;font-size:clamp(15px,min(1.14vw,1.9vh),23px);line-height:1.38}.wave #today3 li{margin-bottom:.22em}.wave body #today3 span{display:block}.wave #today3 li::before{color:var(--w-num,#a8281c);font-weight:600}
.wave .ink{color:inherit}.wave .ink .ink-stroke,.wave .ink .over{display:none}
.wave #menu{position:absolute;left:74.5vw;top:max(calc(var(--top) + 17.5vh),150px);gap:0}
.wave #menu .ink{font-size:clamp(20px,3vh,38px);line-height:1.3;padding:.1em 14px .1em 0;transition:translate .5s cubic-bezier(.2,.8,.2,1)}
.wave #menu .ink::before,.wave #sc .ink::before{content:'';position:absolute;left:-.86em;top:50%;width:.44em;height:.44em;margin-top:-.2em;background:var(--w-red);border-radius:12% 20% 14% 22%;scale:0;rotate:-14deg;transition:scale .18s cubic-bezier(.3,1.6,.6,1),rotate .18s}
.wave #menu .ink.hot,.wave #menu .ink:focus-visible{translate:10px 0}.wave .ink.hot::before,.wave .ink:focus-visible::before{scale:1!important;rotate:-4deg}
.wave #song{left:74.5vw;right:max(2.4vw,24px);top:max(calc(var(--top) + 3.2vh),24px);max-width:none;text-align:left;padding:0;border:0;transition:opacity .9s;transform:none}
.wave #title{font-size:clamp(20px,min(1.75vw,2.9vh),36px);padding:.1em 0;margin:0}.wave #row{display:block;margin-top:0}.wave #artist{padding:0;margin:0;font-size:clamp(14.5px,min(1.06vw,1.75vh),21px)}
.wave #sc{gap:2em;margin:.3em 0 0;font-size:clamp(17px,2.2vh,27px)}.wave #sc .ink{font-size:1em}.wave #sc .ink:first-child::before{left:-.8em}
.wave #foot,.wave #power{position:absolute;left:auto;right:max(2.4vw,24px);bottom:calc(var(--bottom) + max(3.2vh,22px));gap:12px;transform:none}
.wave #foot .ink,.wave #power .ink{padding:.42em .72em .48em;background:#a8281c;color:#fbf5e4;font-size:clamp(17px,2.15vh,26px);line-height:1.1;border-radius:4px 6px 5px 7px;rotate:-1.6deg;transition:background .15s,translate .2s}
.wave #foot .ink:nth-child(even),.wave #power .ink:nth-child(even){rotate:1.2deg;border-radius:6px 4px 7px 5px}.wave #foot .lbl,.wave #power .lbl{text-shadow:none}
.wave #foot .ink.hot,.wave #power .ink.hot{background:#841c12;translate:0 -3px}.wave #foot .ink::before,.wave #power .ink::before{content:none}
.wave .ink:focus-visible{outline:2px solid var(--w-red);outline-offset:3px;border-radius:3px}.wave #foot .ink:focus-visible,.wave #power .ink:focus-visible{outline-color:#fbf5e4}
.wave .leaf #song,.wave .leaf #menu,.wave .leaf #foot,.wave .leaf header,.wave .open #song{opacity:0!important;pointer-events:none;transition:opacity .25s}.wave #foot,.wave #menu{transition:opacity .4s}
.wave .leaving #home,.wave .leaving #song{transition:opacity .25s!important}
@media (max-aspect-ratio:1/1){.wave #home header{right:44vw;width:50vw}.wave #menu,.wave #song{left:58vw}}
@media (prefers-reduced-motion:reduce){.wave #home header,.wave .ink,.wave .ink::before,.wave #home,.wave #song{transition:none!important}}`;
