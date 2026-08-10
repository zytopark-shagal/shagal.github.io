(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();const ve="modulepreload",pe=function(s){return"/bible-app-preview/"+s},Rt={},se=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),a=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));i=Promise.allSettled(e.map(h=>{if(h=pe(h),h in Rt)return;Rt[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":ve,d||(u.as="script"),u.crossOrigin="",u.href=h,a&&u.setAttribute("nonce",a),document.head.appendChild(u),d)return new Promise((b,m)=>{u.addEventListener("load",b),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return i.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})};let R=null;const Ht={ko:{},en:{},ja:{}},Ut={ko:"bible",en:"bible-en",ja:"bible-ja"},ne="/bible-app-preview/";async function fe(){if(R)return;R=await(await fetch(`${ne}data/bible-index.json`)).json()}function Dt(){return R}function me(s){return((R==null?void 0:R.books)??[]).filter(t=>t.testament===s)}function Vt(s){return(R==null?void 0:R.books.find(t=>t.id===s))??null}async function ie(s,t="ko"){const e=Ht[t]??(Ht[t]={});if(!e[s]){const n=Ut[t]??Ut.ko,i=await fetch(`${ne}data/${n}/${s}.json`);if(!i.ok)throw new Error(`책 로드 실패: ${s} (${t})`);e[s]=await i.json()}return e[s]}async function Bt(s,t,e="ko"){return(await ie(s,e)).chapters[String(t)]??{}}async function be(){try{const s=await ie("시"),t=Object.keys(s.chapters),e=t[Math.floor(Math.abs(Math.sin(Wt())*t.length))],n=s.chapters[e],i=Object.keys(n),o=i[Math.floor(Math.abs(Math.cos(Wt())*i.length))];return{ref:`시편 ${e}편 ${o}절`,text:n[o]}}catch{return{ref:"요한복음 3장 16절",text:"하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니..."}}}function Wt(){const s=new Date,t=new Date(s.getFullYear(),0,0);return Math.floor((s-t)/864e5)}const Z={SETTINGS:"malssum_settings",LAST_READ:"malssum_last_read",BOOKMARKS:"malssum_bookmarks"};function xt(){try{return JSON.parse(localStorage.getItem(Z.SETTINGS))||{}}catch{return{}}}function st(s){const t=xt();localStorage.setItem(Z.SETTINGS,JSON.stringify({...t,...s}))}function qt(){try{return JSON.parse(localStorage.getItem(Z.LAST_READ))||null}catch{return null}}function ge({bookId:s,bookName:t,chapter:e}){localStorage.setItem(Z.LAST_READ,JSON.stringify({bookId:s,bookName:t,chapter:e,timestamp:Date.now()}))}function ft(){try{return JSON.parse(localStorage.getItem(Z.BOOKMARKS))||[]}catch{return[]}}function ke({bookId:s,bookName:t,chapter:e,verse:n,text:i}){const o=ft().filter(r=>!(r.bookId===s&&r.chapter===e&&r.verse===n));o.unshift({bookId:s,bookName:t,chapter:e,verse:n,text:i,date:new Date().toLocaleDateString("ko-KR")}),localStorage.setItem(Z.BOOKMARKS,JSON.stringify(o))}function oe(s,t,e){const n=ft().filter(i=>!(i.bookId===s&&i.chapter===t&&i.verse===e));localStorage.setItem(Z.BOOKMARKS,JSON.stringify(n))}function Kt(s,t,e){return ft().some(n=>n.bookId===s&&n.chapter===t&&n.verse===e)}const ye=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"];class we{show(t){this.container=t,this._render()}async _render(){var r,a,h;const t=qt(),e=ft().slice(0,3),n=await be(),i=new Date,o=`${i.getFullYear()}년 ${i.getMonth()+1}월 ${i.getDate()}일 ${ye[i.getDay()]}`;this.container.innerHTML=`
      <div class="screen-body">
        <div class="home-wrap">
          <div>
            <div class="home-date">${o}</div>
            <div class="home-appname">말씀</div>
          </div>

          ${t?`
          <div>
            <div class="section-label">이어 읽기</div>
            <div class="continue-card" id="btn-continue">
              <div class="continue-label">마지막으로 읽은 곳</div>
              <div class="continue-ref">${t.bookName} ${t.chapter}장</div>
              <div class="continue-prev">탭하여 이어 읽기</div>
            </div>
          </div>`:""}

          <div>
            <div class="section-label">바로 가기</div>
            <div class="quick-grid">
              <button class="quick-btn" id="btn-ot">
                <div class="quick-btn-main">구약</div>
                <div class="quick-btn-sub">창세기 · 39권</div>
              </button>
              <button class="quick-btn" id="btn-nt">
                <div class="quick-btn-main">신약</div>
                <div class="quick-btn-sub">마태복음 · 27권</div>
              </button>
            </div>
          </div>

          <div>
            <div class="section-label">오늘의 말씀</div>
            <div class="today-card">
              <div class="today-ref">${n.ref}</div>
              <div class="today-text">${n.text}</div>
            </div>
          </div>

          ${e.length?`
          <div>
            <div class="section-label">최근 북마크</div>
            <div class="recent-bm-list">
              ${e.map(d=>`
              <div class="recent-bm-item" data-book="${d.bookId}" data-ch="${d.chapter}">
                <div class="recent-bm-ref">${d.bookName} ${d.chapter}:${d.verse}</div>
                <div class="recent-bm-text">${d.text}</div>
              </div>`).join("")}
            </div>
          </div>`:""}
        </div>
      </div>`,(r=this.container.querySelector("#btn-continue"))==null||r.addEventListener("click",()=>{window.__app.navigateToBible(t.bookId,t.chapter)}),(a=this.container.querySelector("#btn-ot"))==null||a.addEventListener("click",()=>{window.__app.showTab("bible")}),(h=this.container.querySelector("#btn-nt"))==null||h.addEventListener("click",()=>{window.__app.showTab("bible"),setTimeout(()=>{var d;(d=document.querySelector(".tt-btn:last-child"))==null||d.click()},50)}),this.container.querySelectorAll(".recent-bm-item").forEach(d=>{d.addEventListener("click",()=>{window.__app.navigateToBible(d.dataset.book,parseInt(d.dataset.ch))})})}}let G=null,Gt=null;function Lt(s,t=2e3){G||(G=document.createElement("div"),G.className="toast",document.body.appendChild(G)),G.textContent=s,G.classList.add("show"),clearTimeout(Gt),Gt=setTimeout(()=>G.classList.remove("show"),t)}/*! Capacitor: https://capacitorjs.com/ - MIT License */const _e=s=>{const t=new Map;t.set("web",{name:"web"});const e=s.CapacitorPlatforms||{currentPlatform:{name:"web"},platforms:t},n=(o,r)=>{e.platforms.set(o,r)},i=o=>{e.platforms.has(o)&&(e.currentPlatform=e.platforms.get(o))};return e.addPlatform=n,e.setPlatform=i,e},Le=s=>s.CapacitorPlatforms=_e(s),re=Le(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});re.addPlatform;re.setPlatform;var rt;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(rt||(rt={}));class It extends Error{constructor(t,e,n){super(t),this.message=t,this.code=e,this.data=n}}const Se=s=>{var t,e;return s!=null&&s.androidBridge?"android":!((e=(t=s==null?void 0:s.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},xe=s=>{var t,e,n,i,o;const r=s.CapacitorCustomPlatform||null,a=s.Capacitor||{},h=a.Plugins=a.Plugins||{},d=s.CapacitorPlatforms,f=()=>r!==null?r.name:Se(s),u=((t=d==null?void 0:d.currentPlatform)===null||t===void 0?void 0:t.getPlatform)||f,b=()=>u()!=="web",m=((e=d==null?void 0:d.currentPlatform)===null||e===void 0?void 0:e.isNativePlatform)||b,k=l=>{const c=B.get(l);return!!(c!=null&&c.platforms.has(u())||y(l))},p=((n=d==null?void 0:d.currentPlatform)===null||n===void 0?void 0:n.isPluginAvailable)||k,v=l=>{var c;return(c=a.PluginHeaders)===null||c===void 0?void 0:c.find(g=>g.name===l)},y=((i=d==null?void 0:d.currentPlatform)===null||i===void 0?void 0:i.getPluginHeader)||v,C=l=>s.console.error(l),Q=(l,c,g)=>Promise.reject(`${g} does not have an implementation of "${c}".`),B=new Map,mt=(l,c={})=>{const g=B.get(l);if(g)return console.warn(`Capacitor plugin "${l}" already registered. Cannot register plugins twice.`),g.proxy;const q=u(),tt=y(l);let O;const de=async()=>(!O&&q in c?O=typeof c[q]=="function"?O=await c[q]():O=c[q]:r!==null&&!O&&"web"in c&&(O=typeof c.web=="function"?O=await c.web():O=c.web),O),he=(w,_)=>{var I,H;if(tt){const U=tt==null?void 0:tt.methods.find(E=>_===E.name);if(U)return U.rtype==="promise"?E=>a.nativePromise(l,_.toString(),E):(E,gt)=>a.nativeCallback(l,_.toString(),E,gt);if(w)return(I=w[_])===null||I===void 0?void 0:I.bind(w)}else{if(w)return(H=w[_])===null||H===void 0?void 0:H.bind(w);throw new It(`"${l}" plugin is not implemented on ${q}`,rt.Unimplemented)}},Et=w=>{let _;const I=(...H)=>{const U=de().then(E=>{const gt=he(E,w);if(gt){const kt=gt(...H);return _=kt==null?void 0:kt.remove,kt}else throw new It(`"${l}.${w}()" is not implemented on ${q}`,rt.Unimplemented)});return w==="addListener"&&(U.remove=async()=>_()),U};return I.toString=()=>`${w.toString()}() { [capacitor code] }`,Object.defineProperty(I,"name",{value:w,writable:!1,configurable:!1}),I},Mt=Et("addListener"),jt=Et("removeListener"),ue=(w,_)=>{const I=Mt({eventName:w},_),H=async()=>{const E=await I;jt({eventName:w,callbackId:E},_)},U=new Promise(E=>I.then(()=>E({remove:H})));return U.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},U},Tt=new Proxy({},{get(w,_){switch(_){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return tt?ue:Mt;case"removeListener":return jt;default:return Et(_)}}});return h[l]=Tt,B.set(l,{name:l,proxy:Tt,platforms:new Set([...Object.keys(c),...tt?[q]:[]])}),Tt},bt=((o=d==null?void 0:d.currentPlatform)===null||o===void 0?void 0:o.registerPlugin)||mt;return a.convertFileSrc||(a.convertFileSrc=l=>l),a.getPlatform=u,a.handleError=C,a.isNativePlatform=m,a.isPluginAvailable=p,a.pluginMethodNoop=Q,a.registerPlugin=bt,a.Exception=It,a.DEBUG=!!a.DEBUG,a.isLoggingEnabled=!!a.isLoggingEnabled,a.platform=a.getPlatform(),a.isNative=a.isNativePlatform(),a},$e=s=>s.Capacitor=xe(s),dt=$e(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ot=dt.registerPlugin;dt.Plugins;class ae{constructor(t){this.listeners={},this.retainedEventArguments={},this.windowListeners={},t&&(console.warn(`Capacitor WebPlugin "${t.name}" config object was deprecated in v3 and will be removed in v4.`),this.config=t)}addListener(t,e){let n=!1;this.listeners[t]||(this.listeners[t]=[],n=!0),this.listeners[t].push(e);const o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),n&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,e);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,n){const i=this.listeners[t];if(!i){if(n){let o=this.retainedEventArguments[t];o||(o=[]),o.push(e),this.retainedEventArguments[t]=o}return}i.forEach(o=>o(e))}hasListeners(t){return!!this.listeners[t].length}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:n=>{this.notifyListeners(e,n)}}}unimplemented(t="not implemented"){return new dt.Exception(t,rt.Unimplemented)}unavailable(t="not available"){return new dt.Exception(t,rt.Unavailable)}async removeListener(t,e){const n=this.listeners[t];if(!n)return;const i=n.indexOf(e);this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(n=>{this.notifyListeners(t,n)}))}}const Ft=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),zt=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Ce extends ae{async getCookies(){const t=document.cookie,e={};return t.split(";").forEach(n=>{if(n.length<=0)return;let[i,o]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=zt(i).trim(),o=zt(o).trim(),e[i]=o}),e}async setCookie(t){try{const e=Ft(t.key),n=Ft(t.value),i=`; expires=${(t.expires||"").replace("expires=","")}`,o=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${n||""}${i}; path=${o}; ${r};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}Ot("CapacitorCookies",{web:()=>new Ce});const Ee=async s=>new Promise((t,e)=>{const n=new FileReader;n.onload=()=>{const i=n.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>e(i),n.readAsDataURL(s)}),Te=(s={})=>{const t=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,o,r)=>(i[o]=s[t[r]],i),{})},Ie=(s,t=!0)=>s?Object.entries(s).reduce((n,i)=>{const[o,r]=i;let a,h;return Array.isArray(r)?(h="",r.forEach(d=>{a=t?encodeURIComponent(d):d,h+=`${o}=${a}&`}),h.slice(0,-1)):(a=t?encodeURIComponent(r):r,h=`${o}=${a}`),`${n}&${h}`},"").substr(1):null,Pe=(s,t={})=>{const e=Object.assign({method:s.method||"GET",headers:s.headers},t),i=Te(s.headers)["content-type"]||"";if(typeof s.data=="string")e.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const o=new URLSearchParams;for(const[r,a]of Object.entries(s.data||{}))o.set(r,a);e.body=o.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const o=new FormData;if(s.data instanceof FormData)s.data.forEach((a,h)=>{o.append(h,a)});else for(const a of Object.keys(s.data))o.append(a,s.data[a]);e.body=o;const r=new Headers(e.headers);r.delete("content-type"),e.headers=r}else(i.includes("application/json")||typeof s.data=="object")&&(e.body=JSON.stringify(s.data));return e};class Ae extends ae{async request(t){const e=Pe(t,t.webFetchExtra),n=Ie(t.params,t.shouldEncodeUrlParams),i=n?`${t.url}?${n}`:t.url,o=await fetch(i,e),r=o.headers.get("content-type")||"";let{responseType:a="text"}=o.ok?t:{};r.includes("application/json")&&(a="json");let h,d;switch(a){case"arraybuffer":case"blob":d=await o.blob(),h=await Ee(d);break;case"json":h=await o.json();break;case"document":case"text":default:h=await o.text()}const f={};return o.headers.forEach((u,b)=>{f[b]=u}),{data:h,headers:f,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}Ot("CapacitorHttp",{web:()=>new Ae});var Jt;(function(s){s[s.Flush=0]="Flush",s[s.Add=1]="Add"})(Jt||(Jt={}));const ht=Ot("TextToSpeech",{web:()=>se(()=>import("./web-GsCUm_NZ.js"),[]).then(s=>new s.TextToSpeechWeb)}),ct=dt.isNativePlatform(),S=ct?null:window.speechSynthesis??null;let ut=[],$t=0,L=!1,x=0,Y=null,lt=null,V=null,W=null,M=null,K=null,D=null,at=!1,nt=null,A=null,j=null;const J=(()=>{var s;try{return((s=JSON.parse(localStorage.getItem("malssum_settings")))==null?void 0:s.tts)||{}}catch{return{}}})();let $={lang:J.lang??"ko-KR",voiceName:J.voiceName??null,rate:typeof J.rate=="number"&&J.rate>0?J.rate:1};D=J.voiceIndex!=null?parseInt(J.voiceIndex):null;function Be(){try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return;A=new s;const t=A.createBuffer(1,A.sampleRate,A.sampleRate);j=A.createBufferSource(),j.buffer=t,j.loop=!0,j.connect(A.destination),j.start(0)}catch{}}function qe(){try{j==null||j.stop()}catch{}try{A==null||A.close()}catch{}j=A=null}async function Oe(){if("wakeLock"in navigator)try{nt=await navigator.wakeLock.request("screen"),document.addEventListener("visibilitychange",ce)}catch{}}async function ce(){if(L&&document.visibilityState==="visible")try{nt=await navigator.wakeLock.request("screen")}catch{}}function Ne(){document.removeEventListener("visibilitychange",ce);try{nt==null||nt.release()}catch{}nt=null}function Me(s,t){"mediaSession"in navigator&&(navigator.mediaSession.metadata=new MediaMetadata({title:`${s??""} ${t??""}장`,artist:"말씀"}),navigator.mediaSession.playbackState="playing",navigator.mediaSession.setActionHandler("pause",()=>ot()),navigator.mediaSession.setActionHandler("stop",()=>ot()),navigator.mediaSession.setActionHandler("previoustrack",()=>St(-1)),navigator.mediaSession.setActionHandler("nexttrack",()=>St(1)))}function je(){"mediaSession"in navigator&&(navigator.mediaSession.playbackState="none",["pause","stop","previoustrack","nexttrack"].forEach(s=>{try{navigator.mediaSession.setActionHandler(s,null)}catch{}}))}async function Re(){if(D==null)try{const{voices:s}=await ht.getSupportedVoices(),t=$.lang.split("-")[0].toLowerCase(),e=(s||[]).map((n,i)=>({...n,voiceIndex:i})).find(n=>{var i;return(i=n.lang)==null?void 0:i.toLowerCase().startsWith(t)});e!=null&&(D=e.voiceIndex)}catch{}}async function Nt(s,t){if(!(!L||t!==x)){if(s>=ut.length){V==null||V();return}if(s<0){W==null||W();return}if(at){if(at=!1,await Re(),!L||t!==x)return;if(K){const e=K;K=null;try{await ht.speak({text:e,lang:$.lang,rate:$.rate,pitch:1,volume:1,...D!=null?{voice:D}:{}})}catch{}if(!L||t!==x)return}}$t=s,Y==null||Y(s);try{await ht.speak({text:ut[s].text,lang:$.lang,rate:$.rate,pitch:1,volume:1,...D!=null?{voice:D}:{}})}catch{}L&&t===x&&Nt(s+1,t)}}function it(s,t){if(!L||t!==x||!S)return;if(s>=ut.length){V==null||V();return}if(s<0){W==null||W();return}if(at&&(at=!1,K)){const n=K;K=null;const i=new SpeechSynthesisUtterance(n);i.lang=$.lang,i.rate=$.rate,i.onend=()=>{L&&t===x&&it(s,t)},i.onerror=()=>{L&&t===x&&it(s,t)},S.speak(i);return}$t=s,Y==null||Y(s);const e=new SpeechSynthesisUtterance(ut[s].text);e.lang=$.lang,e.rate=$.rate,e.onend=()=>{L&&t===x&&it(s+1,t)},e.onerror=()=>{L&&t===x&&it(s+1,t)},S.speak(e)}function Yt(s,t={}){const{startIdx:e=0,bookId:n,bookName:i,chapter:o,onHighlight:r,onDone:a,onChapterEnd:h,onChapterStart:d,announcement:f}=t;K=f??null,at=!0,ut=s,L=!0,Y=r??null,lt=a??null,V=h??null,W=d??null;const u=++x;Be(),Oe(),Me(i,o),ct?Nt(e,u):(S==null||S.cancel(),it(e,u))}function ot(){++x,L=!1,K=null,at=!1,V=null,W=null,ct?ht.stop().catch(()=>{}):S==null||S.cancel(),je(),Ne(),qe(),lt==null||lt(),lt=null}function St(s){if(!L)return;const t=$t+s,e=++x;ct?Nt(t,e):(S==null||S.cancel(),it(t,e))}function F(){return L}function Pt(){return $t}function z(s,t,e){M={bookId:s,chapter:t,idx:e}}function yt(s,t){return(M==null?void 0:M.bookId)===s&&(M==null?void 0:M.chapter)===t?M.idx:0}function N(){M=null}function He(){return{...$}}function et(s){Object.prototype.hasOwnProperty.call(s,"voiceIndex")&&(D=s.voiceIndex!=null?s.voiceIndex:null);const{voiceIndex:t,...e}=s;$={...$,...e}}async function Ue(s){const t=s.split("-")[0].toLowerCase();if(ct)try{const{voices:e}=await ht.getSupportedVoices();return(e||[]).map((n,i)=>({...n,voiceIndex:i})).filter(n=>{var i;return(i=n.lang)==null?void 0:i.toLowerCase().startsWith(t)})}catch{return[]}else return S?S.getVoices().map((e,n)=>({...e,voiceIndex:n})).filter(e=>e.lang.toLowerCase().startsWith(t)):[]}const Xt=ct,Zt={ko:"ko-KR",en:"en-US",ja:"ja-JP"};function P(){return xt().bibleLang||"ko"}async function Qt(s,t,e){if(e!=="ko")try{const n=await Bt(s,t,e);if(Object.keys(n).length)return n}catch{}return Bt(s,t,"ko")}function T(s,t){return s?t==="en"?s.nameEn||s.name:t==="ja"&&s.nameJa||s.name:""}const te={ko:{bibleTitle:"성경",ot:"구약 39권",nt:"신약 27권",backToList:"목록",chapterOf:(s,t)=>`${s}장 중 ${t}장`,chapterTitle:(s,t)=>`${s} ${t}장`,chapterOnly:s=>`${s}장`,prevChapter:"이전 장",nextChapter:"다음 장",bookList:"책 목록",loading:"불러오는 중…",empty:"내용이 없습니다."},en:{bibleTitle:"Bible",ot:"Old Testament (39)",nt:"New Testament (27)",backToList:"Back",chapterOf:(s,t)=>`Chapter ${t} of ${s}`,chapterTitle:(s,t)=>`${s} ${t}`,chapterOnly:s=>`Chapter ${s}`,prevChapter:"Previous",nextChapter:"Next",bookList:"Books",loading:"Loading…",empty:"No content."},ja:{bibleTitle:"聖書",ot:"旧約聖書(39)",nt:"新約聖書(27)",backToList:"戻る",chapterOf:(s,t)=>`全${s}章中 第${t}章`,chapterTitle:(s,t)=>`${s} ${t}章`,chapterOnly:s=>`${s}章`,prevChapter:"前の章",nextChapter:"次の章",bookList:"書籍一覧",loading:"読み込み中…",empty:"内容がありません。"}};function wt(s){return te[s]??te.ko}class De{constructor(){this.view="books",this.testament="OT",this.bookId=null,this.bookName=null,this.chapter=1,this.chapterCount=1,this.container=null,this._ttsSettingsEl=null}show(t){this.container=t,this._render()}goList(){this._removeTtsSettings(),this.view="books",this.container&&this._renderBooks()}canGoBack(){return this.view==="reader"||this.view==="chapters"}goBack(){this._removeTtsSettings(),F()&&(z(this.bookId,this.chapter,Pt()),ot()),this.view==="reader"?(this.view="chapters",this.container&&this._renderChapters()):this.view==="chapters"&&(this.view="books",this.container&&this._renderBooks())}async goReader(t,e){const n=Vt(t);this.bookId=t,this.bookName=T(n,P())||t,this.chapterCount=(n==null?void 0:n.chapterCount)??1,this.testament=(n==null?void 0:n.testament)??"OT",this.chapter=parseInt(e)||1,this.view="reader",this.container&&await this._renderReader()}_render(){this.view==="books"?this._renderBooks():this.view==="chapters"?this._renderChapters():this.view==="reader"&&this._renderReader()}_renderBooks(){const t=P(),e=wt(t),n=me(this.testament),i=qt();this.container.innerHTML=`
      <div class="topbar">
        <div class="topbar-title">${e.bibleTitle}</div>
      </div>
      <div class="testament-toggle">
        <div class="tt-btn ${this.testament==="OT"?"active":""}" data-t="OT">${e.ot}</div>
        <div class="tt-btn ${this.testament==="NT"?"active":""}" data-t="NT">${e.nt}</div>
      </div>
      <div class="screen-body">
        <div class="book-grid">
          ${n.map(o=>`
            <div class="book-chip ${(i==null?void 0:i.bookId)===o.id?"current":""}" data-id="${o.id}">
              ${T(o,t)}
            </div>`).join("")}
        </div>
      </div>`,this.container.querySelectorAll(".tt-btn").forEach(o=>o.addEventListener("click",()=>{this.testament=o.dataset.t,this._renderBooks()})),this.container.querySelectorAll(".book-chip").forEach(o=>o.addEventListener("click",()=>this._goChapters(o.dataset.id)))}_goChapters(t){const e=Vt(t);this.bookId=t,this.bookName=T(e,P())||t,this.chapterCount=(e==null?void 0:e.chapterCount)??1,this.view="chapters",this._renderChapters()}_renderChapters(){const t=wt(P()),e=qt(),n=Array.from({length:this.chapterCount},(i,o)=>o+1);this.container.innerHTML=`
      <div class="chapter-header">
        <button class="chapter-back" id="btn-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>
          ${t.backToList}
        </button>
        <div class="chapter-book-name">${this.bookName}</div>
        <div style="width:60px;"></div>
      </div>
      <div class="screen-body">
        <div class="chapter-grid">
          ${n.map(i=>`
            <div class="chapter-num ${(e==null?void 0:e.bookId)===this.bookId&&(e==null?void 0:e.chapter)===i?"last-read":""}"
                 data-n="${i}">${i}</div>`).join("")}
        </div>
      </div>`,this.container.querySelector("#btn-back").addEventListener("click",()=>{this.view="books",this._renderBooks()}),this.container.querySelectorAll(".chapter-num").forEach(i=>i.addEventListener("click",()=>{this.chapter=parseInt(i.dataset.n),this.view="reader",this._renderReader()}))}async _renderReader(){const t=P(),e=wt(t);this.container.innerHTML=`
      <div class="reader-topbar">
        <div style="width:44px;"></div>
        <div class="reader-ref">
          <div class="reader-ref-main">${e.chapterTitle(this.bookName,this.chapter)}</div>
          <div class="reader-ref-sub">${e.loading}</div>
        </div>
        <div style="width:44px;"></div>
      </div>
      <div style="flex:1;display:flex;align-items:center;justify-content:center;color:var(--dim);">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="8"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".8s" repeatCount="indefinite"/></circle></svg>
      </div>`;const n=await Qt(this.bookId,this.chapter,t);et({lang:Zt[t]??"ko-KR"}),ge({bookId:this.bookId,bookName:this.bookName,chapter:this.chapter});const i=Object.entries(n);if(!i.length){this.container.innerHTML+=`<div class="empty-state"><p>${e.empty}</p></div>`;return}const o=document.documentElement.dataset.font||"medium",r=this._getPrevBook(),a=this._getNextBook(),h=this.chapter>1?e.chapterTitle(this.bookName,this.chapter-1):r?e.chapterTitle(T(r,t),r.chapterCount):null,d=this.chapter<this.chapterCount?e.chapterTitle(this.bookName,this.chapter+1):a?e.chapterTitle(T(a,t),1):null;this.container.innerHTML=`
      <div class="reader-topbar">
        <button class="reader-arrow" id="btn-prev" aria-label="${e.prevChapter}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="22" height="22"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="reader-ref">
          <div class="reader-ref-main">${e.chapterTitle(this.bookName,this.chapter)}</div>
          <div class="reader-ref-sub">${e.chapterOf(this.chapterCount,this.chapter)}</div>
        </div>
        <button class="reader-arrow" id="btn-next" aria-label="${e.nextChapter}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="22" height="22"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
      <div class="reader-body" id="reader-body">
        <div class="chapter-ghost">${this.chapter}</div>
        ${i.map(([f,u])=>`<div class="verse-row${Kt(this.bookId,this.chapter,f)?" bookmarked":""}" data-v="${f}">
            <div class="verse-num">${f}</div>
            <div class="verse-text">${u}</div>
          </div>`).join("")}
        <div class="reader-bottom-nav">
          <button class="bottom-nav-btn${h?"":" hidden"}" id="btn-prev-bottom" aria-label="${e.prevChapter}">
            <span class="bottom-nav-dir">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="13" height="13"><polyline points="15 18 9 12 15 6"/></svg>
              ${e.prevChapter}
            </span>
            <span class="bottom-nav-target">${h??""}</span>
          </button>
          <button class="bottom-nav-btn${d?"":" hidden"}" id="btn-next-bottom" aria-label="${e.nextChapter}">
            <span class="bottom-nav-dir">
              ${e.nextChapter}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="13" height="13"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
            <span class="bottom-nav-target">${d??""}</span>
          </button>
        </div>
      </div>
      <div class="reader-footer">
        <div class="font-toggle">
          <button class="font-toggle-btn${o==="small"?" active":""}" data-fs="small" style="font-size:11px;">가</button>
          <button class="font-toggle-btn${o==="medium"?" active":""}" data-fs="medium" style="font-size:14px;">가</button>
          <button class="font-toggle-btn${o==="large"?" active":""}" data-fs="large" style="font-size:18px;">가</button>
        </div>
        <div class="tts-controls">
          <button class="tts-btn" id="btn-tts-prev" aria-label="이전 절">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>
          </button>
          <button class="tts-btn tts-play" id="btn-tts" aria-label="듣기">
            <svg id="tts-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="20" height="20"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </button>
          <button class="tts-btn" id="btn-tts-next" aria-label="다음 절">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>
          </button>
          <button class="tts-btn tts-cfg-btn" id="btn-tts-cfg" aria-label="음성 설정">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="15" height="15"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
        <button class="reader-footer-btn" id="btn-book-list">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          ${e.bookList}
        </button>
      </div>`,this._setupReaderEvents(i)}_setupReaderEvents(t){var mt,bt;const e=this.container.querySelector("#btn-prev"),n=this.container.querySelector("#btn-next"),i=this.container.querySelector("#reader-body");e.addEventListener("click",()=>this._changeChapter(-1)),n.addEventListener("click",()=>this._changeChapter(1)),(mt=this.container.querySelector("#btn-prev-bottom"))==null||mt.addEventListener("click",()=>this._changeChapter(-1)),(bt=this.container.querySelector("#btn-next-bottom"))==null||bt.addEventListener("click",()=>this._changeChapter(1));const o=this.container.querySelector("#btn-tts"),r=this.container.querySelector("#btn-tts-prev"),a=this.container.querySelector("#btn-tts-next"),h=this.container.querySelector("#btn-tts-cfg"),d=this.container.querySelector("#tts-icon"),f=t.map(([l,c])=>({v:l,text:c})),u='<polygon points="5 3 19 12 5 21 5 3"/>',b='<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',m=l=>{var g;this.container.querySelectorAll(".verse-row.reading").forEach(q=>q.classList.remove("reading"));const c=this.container.querySelector(`.verse-row[data-v="${(g=f[l])==null?void 0:g.v}"]`);c&&(c.classList.add("reading"),c.scrollIntoView({behavior:"smooth",block:"center"}))},k=l=>{d.innerHTML=l?b:u,o.classList.toggle("active",l)},p=()=>this.container.querySelectorAll(".verse-row.reading").forEach(l=>l.classList.remove("reading")),v=l=>{Yt(f,{startIdx:l,bookId:this.bookId,bookName:this.bookName,chapter:this.chapter,onHighlight:c=>{z(this.bookId,this.chapter,c),m(c)},onDone:()=>{k(!1),p()},onChapterEnd:()=>{if(this.chapter>=this.chapterCount){const c=this._getNextBook();if(!c){k(!1),p();return}N(),this.bookId=c.id,this.bookName=T(c,P()),this.chapterCount=c.chapterCount,this.testament=c.testament,this._ttsContinueToChapter(1,0,!0);return}N(),this._ttsContinueToChapter(this.chapter+1,0,!1)},onChapterStart:()=>{if(this.chapter<=1){const c=this._getPrevBook();if(!c)return;N(),this.bookId=c.id,this.bookName=T(c,P()),this.chapterCount=c.chapterCount,this.testament=c.testament,this._ttsContinueToChapter(c.chapterCount,"last",!0);return}N(),this._ttsContinueToChapter(this.chapter-1,"last",!1)}}),k(!0)};F()&&k(!0);const y=yt(this.bookId,this.chapter);y>0&&m(y),o.addEventListener("click",()=>{if(F())z(this.bookId,this.chapter,Pt()),ot(),k(!1);else{const l=yt(this.bookId,this.chapter);v(l)}}),r.addEventListener("click",()=>{if(F())St(-1);else{const l=yt(this.bookId,this.chapter),c=Math.max(0,l-1);z(this.bookId,this.chapter,c),m(c)}}),a.addEventListener("click",()=>{if(F())St(1);else{const l=yt(this.bookId,this.chapter),c=Math.min(f.length-1,l+1);z(this.bookId,this.chapter,c),m(c)}}),h.addEventListener("click",()=>this._showTtsSettings()),this.container.querySelector("#btn-book-list").addEventListener("click",()=>{this._removeTtsSettings(),F()&&(z(this.bookId,this.chapter,Pt()),ot()),this.view="books",this._renderBooks()}),this.container.querySelectorAll(".font-toggle-btn").forEach(l=>{l.style.color=l.classList.contains("active")?"var(--gold)":"var(--dim)",l.addEventListener("click",()=>{const c=l.dataset.fs;document.documentElement.dataset.font=c,st({font:c}),this.container.querySelectorAll(".font-toggle-btn").forEach(g=>{g.classList.toggle("active",g.dataset.fs===c),g.style.color=g.dataset.fs===c?"var(--gold)":"var(--dim)"})})}),this.container.querySelectorAll(".verse-row").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.v,g=l.querySelector(".verse-text").textContent;Kt(this.bookId,this.chapter,c)?(oe(this.bookId,this.chapter,c),l.classList.remove("bookmarked"),Lt("북마크 해제")):(ke({bookId:this.bookId,bookName:this.bookName,chapter:this.chapter,verse:c,text:g}),l.classList.add("bookmarked"),Lt("북마크 추가"))})});let C=0,Q=0,B=null;i.addEventListener("touchstart",l=>{C=l.touches[0].clientX,Q=l.touches[0].clientY,B=null},{passive:!0}),i.addEventListener("touchmove",l=>{const c=l.touches[0].clientX-C,g=l.touches[0].clientY-Q;B===null&&(B=Math.abs(c)>Math.abs(g)&&Math.abs(c)>12),B&&l.preventDefault()},{passive:!1}),i.addEventListener("touchend",l=>{if(!B)return;const c=l.changedTouches[0].clientX-C;c<-60?this._changeChapter(1):c>60&&this._changeChapter(-1)})}_changeChapter(t){let e=this.chapter+t;if(e<1){const n=this._getPrevBook();if(!n)return;this.bookId=n.id,this.bookName=T(n,P()),this.chapterCount=n.chapterCount,this.testament=n.testament,e=n.chapterCount}else if(e>this.chapterCount){const n=this._getNextBook();if(!n)return;this.bookId=n.id,this.bookName=T(n,P()),this.chapterCount=n.chapterCount,this.testament=n.testament,e=1}this._removeTtsSettings(),F()&&ot(),N(),this.chapter=e,this._renderReader()}_getNextBook(){const t=Dt();if(!t)return null;const e=t.books,n=e.findIndex(i=>i.id===this.bookId);return n<0||n>=e.length-1?null:e[n+1]}_getPrevBook(){const t=Dt();if(!t)return null;const e=t.books,n=e.findIndex(i=>i.id===this.bookId);return n<=0?null:e[n-1]}async _ttsContinueToChapter(t,e,n){this.chapter=t;const i=P(),o=wt(i);et({lang:Zt[i]??"ko-KR"});const r=await Qt(this.bookId,t,i),a=Object.entries(r);if(!a.length)return;const h=n?o.chapterTitle(this.bookName,t):o.chapterOnly(t),d=a.map(([v,y])=>({v,text:y})),f=e==="last"?d.length-1:e||0,u=this.bookId,b=this.bookName,m=t,k='<polygon points="5 3 19 12 5 21 5 3"/>',p=()=>{if(!this.container)return;const v=this.container.querySelector("#tts-icon"),y=this.container.querySelector("#btn-tts");v&&(v.innerHTML=k),y&&y.classList.remove("active"),this.container.querySelectorAll(".verse-row.reading").forEach(C=>C.classList.remove("reading"))};Yt(d,{startIdx:f,bookId:u,bookName:b,chapter:m,announcement:h,onHighlight:v=>{var y;if(z(u,m,v),this.chapter===m&&this.container){this.container.querySelectorAll(".verse-row.reading").forEach(Q=>Q.classList.remove("reading"));const C=this.container.querySelector(`.verse-row[data-v="${(y=d[v])==null?void 0:y.v}"]`);C&&(C.classList.add("reading"),C.scrollIntoView({behavior:"smooth",block:"center"}))}},onDone:()=>p(),onChapterEnd:()=>{if(m>=this.chapterCount){const v=this._getNextBook();if(!v){p();return}N(),this.bookId=v.id,this.bookName=T(v,i),this.chapterCount=v.chapterCount,this.testament=v.testament,this._ttsContinueToChapter(1,0,!0);return}N(),this._ttsContinueToChapter(m+1,0,!1)},onChapterStart:()=>{if(m<=1){const v=this._getPrevBook();if(!v)return;N(),this.bookId=v.id,this.bookName=T(v,i),this.chapterCount=v.chapterCount,this.testament=v.testament,this._ttsContinueToChapter(v.chapterCount,"last",!0);return}N(),this._ttsContinueToChapter(m-1,"last",!1)}}),this.container&&this.view==="reader"&&await this._renderReader()}_removeTtsSettings(){this._ttsSettingsEl&&(this._ttsSettingsEl.remove(),this._ttsSettingsEl=null)}_showTtsSettings(){this._removeTtsSettings();const t=He(),e={ko:"한국어",en:"English",ja:"日本語"};let n=t.lang,i=t.rate,o=t.voiceName;const r=document.createElement("div");r.className="tts-cfg-backdrop",r.innerHTML=`
      <div class="tts-cfg-sheet">
        <div class="tts-cfg-handle"></div>
        <div class="tts-cfg-title">
          <span>음성 설정</span>
          <button class="tts-cfg-close" id="tts-cfg-close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                 stroke-linecap="round" width="18" height="18">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="tts-cfg-section">
          <div class="tts-cfg-label">언어</div>
          <div class="tts-cfg-lang-display">
            ${e[n.split("-")[0]]??n}
            <span style="color:var(--dim);font-size:12px;margin-left:6px;">(설정 화면의 "성경 언어"에서 변경)</span>
          </div>
        </div>

        <div class="tts-cfg-section">
          <div class="tts-cfg-label">읽기 속도 &nbsp;<span id="tts-speed-val">${i.toFixed(1)}×</span></div>
          <div class="tts-speed-row">
            <span class="tts-speed-edge">0.5×</span>
            <input type="range" id="tts-speed" min="0.5" max="3.0" step="0.1" value="${i}">
            <span class="tts-speed-edge">3.0×</span>
          </div>
        </div>

        <div class="tts-cfg-section">
          <div class="tts-cfg-label">음성</div>
          <div class="tts-voice-list" id="tts-voice-list">
            <div class="tts-voice-loading">불러오는 중…</div>
          </div>
        </div>
      </div>`,document.body.appendChild(r),this._ttsSettingsEl=r;const a=u=>{var k;const b=r.querySelector("#tts-voice-list"),m=[...Xt?[]:[{name:null,label:"기본 (시스템 자동)",local:!0,voiceIndex:null}],...u.map(p=>({name:p.name,label:p.name,local:p.localService??!0,voiceIndex:p.voiceIndex??null}))];if(b.innerHTML=m.map(p=>`
        <div class="tts-voice-item${p.name===o?" selected":""}"
             data-name="${p.name??""}"
             data-voice-index="${p.voiceIndex??""}">
          <span class="tts-voice-name">${p.label}</span>
          ${p.local?'<span class="tts-voice-badge">기기</span>':'<span class="tts-voice-badge net">온라인</span>'}
        </div>`).join(""),!u.length){const p=e[n.split("-")[0]]??n;b.insertAdjacentHTML("beforeend",`
          <div class="tts-android-tip">
            <p>${p} 음성이 설치되지 않았습니다.<br>기기 TTS 설정에서 언어 팩을 다운로드하세요.</p>
            <button class="tts-open-cfg-btn" id="btn-open-tts">⚙ 기기 TTS 설정 열기</button>
          </div>`),(k=b.querySelector("#btn-open-tts"))==null||k.addEventListener("click",()=>{try{window.location.href="intent:#Intent;action=android.settings.TTS_SETTINGS;end"}catch{}})}b.querySelectorAll(".tts-voice-item").forEach(p=>{p.addEventListener("click",()=>{b.querySelectorAll(".tts-voice-item").forEach(y=>y.classList.remove("selected")),p.classList.add("selected"),o=p.dataset.name||null;const v=p.dataset.voiceIndex!==""?parseInt(p.dataset.voiceIndex):null;et({voiceName:o,voiceIndex:v}),st({tts:{lang:n,rate:i,voiceName:o,voiceIndex:v}})})})};(async u=>{try{const b=await Ue(u),m=Xt?b.filter(p=>p.localService!==!1):b,k=m.length>0?m:b;if(k.length){const v=(o?k.find(y=>y.name===o):null)??k[0];o=v.name,et({voiceName:o,voiceIndex:v.voiceIndex}),st({tts:{lang:n,rate:i,voiceName:o,voiceIndex:v.voiceIndex}})}a(k)}catch{a([])}})(n);const d=r.querySelector("#tts-speed"),f=r.querySelector("#tts-speed-val");d.addEventListener("input",()=>{i=parseFloat(d.value),f.textContent=`${i.toFixed(1)}×`,et({rate:i}),st({tts:{lang:n,rate:i,voiceName:o}})}),r.querySelector("#tts-cfg-close").addEventListener("click",()=>this._removeTtsSettings()),r.addEventListener("click",u=>{u.target===r&&this._removeTtsSettings()})}}class Ve{show(t){this.container=t,this._render()}_render(){const t=ft();this.container.innerHTML=`
      <div class="topbar">
        <div class="topbar-title">북마크</div>
        ${t.length?`<div class="topbar-count">${t.length}</div>`:""}
      </div>
      <div class="screen-body">
        ${t.length===0?`<div class="empty-state">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
              <p>저장된 북마크가 없습니다.<br>성경 읽기 중 절을 탭하면 북마크됩니다.</p>
            </div>`:`<div class="bm-list" id="bm-list">
              ${t.map((e,n)=>`
                <div class="bm-wrap" data-i="${n}">
                  <div class="bm-item" data-book="${e.bookId}" data-ch="${e.chapter}" data-v="${e.verse}">
                    <div class="bm-ref">${e.bookName} ${e.chapter}장 ${e.verse}절</div>
                    <div class="bm-text">${e.text}</div>
                    <div class="bm-date">${e.date}</div>
                  </div>
                  <button class="bm-delete" data-book="${e.bookId}" data-ch="${e.chapter}" data-v="${e.verse}" aria-label="북마크 해제">
                    해제
                  </button>
                </div>`).join("")}
            </div>`}
      </div>`,t.length&&this._setupEvents()}_setupEvents(){this.container.querySelectorAll(".bm-delete").forEach(t=>{t.addEventListener("click",e=>{var r;e.stopPropagation();const{book:n,ch:i,v:o}=t.dataset;oe(n,parseInt(i),o),Lt("북마크 해제"),this._render(),(r=window.__app)!=null&&r.refreshBookmarks&&window.__app.refreshBookmarks()})}),this.container.querySelectorAll(".bm-item").forEach(t=>{t.addEventListener("click",()=>{window.__app.navigateToBible(t.dataset.book,parseInt(t.dataset.ch))})}),this.container.querySelectorAll(".bm-wrap").forEach(t=>{const e=t.querySelector(".bm-item");let n=0,i=0,o=null,r=!1;e.addEventListener("touchstart",a=>{n=a.touches[0].clientX,i=a.touches[0].clientY,o=null},{passive:!0}),e.addEventListener("touchmove",a=>{const h=a.touches[0].clientX-n,d=a.touches[0].clientY-i;if(o===null&&(o=Math.abs(h)>Math.abs(d)&&Math.abs(h)>8),!o)return;a.preventDefault();const f=r?Math.min(0,-80+h):Math.min(0,h),u=Math.max(-80,f);e.style.transform=`translateX(${u}px)`},{passive:!1}),e.addEventListener("touchend",a=>{if(!o)return;a.changedTouches[0].clientX-n<-40?(e.style.transform="translateX(-80px)",r=!0,this._closeOthers(t)):(e.style.transform="",r=!1)})})}_closeOthers(t){this.container.querySelectorAll(".bm-wrap").forEach(e=>{if(e===t)return;const n=e.querySelector(".bm-item");n&&(n.style.transform="")})}}class We{constructor(){this._query="",this._hymns=null,this._view="list",this._hymn=null,this.container=null}show(t){this.container=t,this._render()}goList(){this._view="list",this._hymn=null,this.container&&this._renderListShell()}canGoBack(){return this._view==="reader"}goBack(){this._view="list",this._hymn=null,this.container&&this._renderListShell()}async _render(){this._hymns||await this._loadHymns(),this._view==="reader"&&this._hymn?this._renderReader():(this._view="list",this._renderListShell())}async _loadHymns(){try{const t=await fetch("/bible-app-preview/data/hymnal.json");if(!t.ok)throw new Error("not found");this._hymns=await t.json()}catch{this._hymns=[]}}_filter(){const t=this._query.trim(),e=this._hymns??[];if(!t)return e;const n=t.toLowerCase();return e.filter(i=>String(i.number).includes(t)||i.title.toLowerCase().includes(n)||(i.verses??[]).some(o=>o.toLowerCase().includes(n)))}_renderListShell(){const t=this._hymns??[];this.container.innerHTML=`
      <div class="topbar">
        <div class="topbar-title">찬송가</div>
      </div>
      ${t.length>0?`
      <div class="search-wrap">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="16" height="16"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="search-input" id="hymn-search" type="search"
            placeholder="번호 · 제목 · 가사 검색" autocomplete="off" value="${this._query}">
        </div>
      </div>`:""}
      <div class="screen-body">
        <div id="hymn-results"></div>
      </div>`;const e=this.container.querySelector("#hymn-search");e&&e.addEventListener("input",n=>{this._query=n.target.value,this._updateResults()}),this._updateResults()}_updateResults(){const t=this.container.querySelector("#hymn-results");if(!t)return;const e=this._hymns??[],n=this._query.trim(),i=this._filter();if(e.length===0){t.innerHTML=`
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
            <path d="M9 18V5l12-2v13"/>
            <circle cx="6" cy="18" r="3"/>
            <circle cx="18" cy="16" r="3"/>
          </svg>
          <p>찬송가 데이터가 없습니다.</p>
          <p style="font-size:13px;color:var(--dim);">
            <code>public/data/hymnal.json</code> 파일을 추가하면<br>찬송가를 볼 수 있습니다.
          </p>
        </div>`;return}if(i.length===0){t.innerHTML=`
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <p>"${n}"에 대한 결과가 없습니다.</p>
        </div>`;return}t.innerHTML=`
      <div class="hymn-list">
        ${i.map(o=>`
          <div class="hymn-item" data-num="${o.number}">
            <div class="hymn-num">${o.number}</div>
            <div class="hymn-info">
              <div class="hymn-title">${o.title}</div>
              ${o.firstLine?`<div class="hymn-first">${o.firstLine}</div>`:""}
            </div>
          </div>`).join("")}
      </div>`,t.querySelectorAll(".hymn-item").forEach(o=>{o.addEventListener("click",()=>{const r=parseInt(o.dataset.num);this._hymn=(this._hymns??[]).find(a=>a.number===r),this._hymn&&(this._view="reader",this._renderReader())})})}_renderReader(){const t=this._hymn;if(!t){this._view="list",this._renderListShell();return}const e=Array.isArray(t.verses)?t.verses:[],n=t.chorus??null;this.container.innerHTML=`
      <div class="chapter-header">
        <button class="chapter-back" id="btn-back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><polyline points="15 18 9 12 15 6"/></svg>
          목록
        </button>
        <div class="chapter-book-name">${t.number}. ${t.title}</div>
        <div style="width:60px;"></div>
      </div>
      <div class="reader-body">
        <div class="chapter-ghost" style="font-size:80px;">${t.number}</div>
        ${e.map((i,o)=>`
          <div class="hymn-verse-block">
            <div class="hymn-verse-num">${o+1}절</div>
            <div class="hymn-verse-text">${i.replace(/\n/g,"<br>")}</div>
          </div>
          ${n?`
          <div class="hymn-chorus-block">
            <div class="hymn-verse-num">후렴</div>
            <div class="hymn-verse-text">${n.replace(/\n/g,"<br>")}</div>
          </div>`:""}
        `).join("")}
      </div>`,this.container.querySelector("#btn-back").addEventListener("click",()=>{this._view="list",this._renderListShell()})}}const Ke=[{code:"ko",label:"한국어"},{code:"en",label:"English"},{code:"ja",label:"日本語"}],Ge={ko:"ko-KR",en:"en-US",ja:"ja-JP"},ee={ko:"개역개정 4판",en:"World English Bible",ja:"口語訳聖書"},_t={ko:"태초에 하나님이 천지를 창조하시니라",en:"In the beginning God created the heavens and the earth.",ja:"はじめに神は天と地とを創造された。"};class Fe{show(t){this.container=t,this._render()}async _getPreviewText(t){try{return(await Bt("창",1,t))[1]||_t[t]||_t.ko}catch{return _t[t]||_t.ko}}async _render(){const t=xt(),e=t.theme||"dark",n=t.font||"medium",i=t.spacing||"normal",o=t.bibleLang||"ko",r=await this._getPreviewText(o);this.container.innerHTML=`
      <div class="topbar">
        <div class="topbar-title">설정</div>
      </div>
      <div class="screen-body">
        <div class="settings-wrap">

          <div class="settings-section">
            <div class="settings-section-label">성경 언어</div>

            <div class="settings-row">
              <div class="settings-row-label">읽기 · 듣기 언어</div>
              <div class="seg-ctrl" id="ctrl-bible-lang">
                ${Ke.map(a=>`
                  <button class="seg-btn${a.code===o?" active":""}" data-v="${a.code}">${a.label}</button>`).join("")}
              </div>
            </div>
          </div>

          <div class="settings-section">
            <div class="settings-section-label">화면</div>

            <div class="settings-row">
              <div class="settings-row-label">테마</div>
              <div class="seg-ctrl" id="ctrl-theme">
                <button class="seg-btn${e==="dark"?" active":""}" data-v="dark">다크</button>
                <button class="seg-btn${e==="light"?" active":""}" data-v="light">라이트</button>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-label">글자 크기</div>
              <div class="seg-ctrl" id="ctrl-font">
                <button class="seg-btn${n==="small"?" active":""}" data-v="small" style="font-size:11px;">가작</button>
                <button class="seg-btn${n==="medium"?" active":""}" data-v="medium" style="font-size:14px;">가중</button>
                <button class="seg-btn${n==="large"?" active":""}" data-v="large" style="font-size:18px;">가대</button>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-label">줄 간격</div>
              <div class="seg-ctrl" id="ctrl-spacing">
                <button class="seg-btn${i==="normal"?" active":""}" data-v="normal">보통</button>
                <button class="seg-btn${i==="wide"?" active":""}" data-v="wide">넓게</button>
              </div>
            </div>
          </div>

          <div class="settings-section">
            <div class="settings-section-label">정보</div>
            <div class="settings-info-card">
              <div class="info-row">
                <span class="info-label">성경</span>
                <span class="info-val">${ee[o]||ee.ko}</span>
              </div>
              <div class="info-row">
                <span class="info-label">버전</span>
                <span class="info-val">1.0.0</span>
              </div>
              <div class="info-row">
                <span class="info-label">저작권</span>
                <span class="info-val">개인/가족 사용</span>
              </div>
            </div>
          </div>

          <div class="settings-preview">
            <div style="font-size:var(--verse-size);line-height:var(--verse-line);color:var(--text);">
              ${r}
            </div>
            <div style="font-size:12px;color:var(--dim);margin-top:6px;">창세기 1:1 — 미리보기</div>
          </div>

        </div>
      </div>`,this._setupEvents()}_setupEvents(){const t=(e,n)=>{st({[e]:n}),e==="theme"&&(document.documentElement.dataset.theme=n),e==="font"&&(document.documentElement.dataset.font=n),e==="spacing"&&(document.documentElement.dataset.spacing=n)};this._bindSeg("#ctrl-theme","theme",e=>t("theme",e)),this._bindSeg("#ctrl-font","font",e=>t("font",e)),this._bindSeg("#ctrl-spacing","spacing",e=>t("spacing",e)),this._bindSeg("#ctrl-bible-lang","bibleLang",e=>{st({bibleLang:e}),et({lang:Ge[e]??"ko-KR",voiceName:null,voiceIndex:null}),this._render()})}_bindSeg(t,e,n){const i=this.container.querySelector(t);i&&i.querySelectorAll(".seg-btn").forEach(o=>{o.addEventListener("click",()=>{i.querySelectorAll(".seg-btn").forEach(r=>r.classList.remove("active")),o.classList.add("active"),n(o.dataset.v)})})}}const vt=document.getElementById("screen"),le=document.getElementById("bottom-nav"),X={home:new we,bible:new De,bookmark:new Ve,hymnal:new We,settings:new Fe};let pt=null;function Ct(s){pt=s,le.querySelectorAll(".nav-item").forEach(t=>t.classList.toggle("active",t.dataset.tab===s)),vt.innerHTML="",X[s].show(vt)}function ze(s,t){Ct("bible"),X.bible.goReader(s,t)}function Je(){pt==="bookmark"&&X.bookmark.show(vt),pt==="home"&&X.home.show(vt)}window.__app={showTab:Ct,navigateToBible:ze,refreshBookmarks:Je};function Ye(){const s=xt(),t=document.documentElement;t.dataset.theme=s.theme||"dark",t.dataset.font=s.font||"medium",t.dataset.spacing=s.spacing||"normal"}le.addEventListener("click",s=>{const t=s.target.closest(".nav-item");if(!(t!=null&&t.dataset.tab))return;const e=t.dataset.tab;e===pt&&X[e].goList?X[e].goList():Ct(e)});let At=!1;async function Xe(){var t,e;if(!((e=(t=window.Capacitor)==null?void 0:t.isNativePlatform)!=null&&e.call(t)))return;const{App:s}=await se(async()=>{const{App:n}=await import("./index-rpybJXQy.js");return{App:n}},[]);s.addListener("backButton",()=>{var i;const n=X[pt];if((i=n==null?void 0:n.canGoBack)!=null&&i.call(n)){n.goBack();return}if(At){s.exitApp();return}At=!0,Lt("한 번 더 누르면 종료됩니다"),setTimeout(()=>{At=!1},2e3)})}Xe();"serviceWorker"in navigator&&navigator.serviceWorker.register("/bible-app-preview/sw.js").catch(()=>{});Ye();fe().then(()=>Ct("home")).catch(()=>{vt.innerHTML=`
      <div class="empty-state" style="height:100%;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p>성경 데이터를 불러올 수 없습니다.<br><code>npm run convert</code>를 먼저 실행해주세요.</p>
      </div>`});export{ae as W,se as _,Ot as r};
