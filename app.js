(()=>{var Z0=Object.defineProperty;var J0=(i,t,e)=>t in i?Z0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Wp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Ie=(i,t,e)=>J0(i,typeof t!="symbol"?t+"":t,e);var S0=Wp((Nd,M0)=>{/*!
 * GSAP 3.15.1
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */(function(i,t){typeof Nd=="object"&&typeof M0<"u"?t(Nd):typeof define=="function"&&define.amd?define(["exports"],t):t((i=i||self).window=i.window||{})})(Nd,function(i){"use strict";function t(h,o){h.prototype=Object.create(o.prototype),(h.prototype.constructor=h).__proto__=o}function e(h){if(h===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return h}function n(h){return typeof h=="string"}function s(h){return typeof h=="function"}function r(h){return typeof h=="number"}function a(h){return h===void 0}function l(h){return typeof h=="object"}function c(h){return h!==!1}function u(){return typeof window<"u"}function f(h){return s(h)||n(h)}function _(h){return(q=ls(h,ve))&&pi}function g(h,o){return console.warn("Invalid property",h,"set to",o,"Missing plugin? gsap.registerPlugin()")}function m(h,o){return!o&&console.warn(h)}function x(h,o){return h&&(ve[h]=o)&&q&&(q[h]=o)||ve}function w(){return 0}function y(h){var o,d,p=h[0];if(l(p)||s(p)||(h=[h]),!(o=(p._gsap||{}).harness)){for(d=ui.length;d--&&!ui[d].targetTest(p););o=ui[d]}for(d=h.length;d--;)h[d]&&(h[d]._gsap||(h[d]._gsap=new Oo(h[d],o)))||h.splice(d,1);return h}function v(h){return h._gsap||y(Mn(h))[0]._gsap}function R(h,o,d){return(d=h[o])&&s(d)?h[o]():a(d)&&h.getAttribute&&h.getAttribute(o)||d}function N(h,o){return(h=h.split(",")).forEach(o)||h}function C(h){return Math.round(1e5*h)/1e5||0}function B(h){return Math.round(1e7*h)/1e7||0}function D(h,o){var d=o.charAt(0),p=parseFloat(o.substr(2));return h=parseFloat(h),d==="+"?h+p:d==="-"?h-p:d==="*"?h*p:h/p}function b(h,o){for(var d=o.length,p=0;h.indexOf(o[p])<0&&++p<d;);return p<d}function I(){var h,o,d=mn.length,p=mn.slice(0);for(Jn={},h=mn.length=0;h<d;h++)(o=p[h])&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)}function O(h){return!!(h._initted||h._startAt||h.add)}function G(h,o,d,p){mn.length&&!qt&&I(),h.render(o,d,p||!!(qt&&o<0&&O(h))),mn.length&&!qt&&I()}function Z(h){var o=parseFloat(h);return(o||o===0)&&(h+"").match(ue).length<2?o:n(h)?h.trim():h}function Q(h){return h}function ht(h,o){for(var d in o)d in h||(h[d]=o[d]);return h}function W(h,o){for(var d in o)d!=="__proto__"&&d!=="constructor"&&d!=="prototype"&&(h[d]=l(o[d])?W(h[d]||(h[d]={}),o[d]):o[d]);return h}function J(h,o){var d,p={};for(d in h)d in o||(p[d]=h[d]);return p}function st(h){var o=h.parent||Tt,d=h.keyframes?(function(M){return function(S,P){for(var E in P)E in S||E==="duration"&&M||E==="ease"||(S[E]=P[E])}})(ri(h.keyframes)):ht;if(c(h.inherit))for(;o;)d(h,o.vars.defaults),o=o.parent||o._dp;return h}function $(h,o,d,p,M){d===void 0&&(d="_first"),p===void 0&&(p="_last");var S,P=h[p];if(M)for(S=o[M];P&&P[M]>S;)P=P._prev;return P?(o._next=P._next,P._next=o):(o._next=h[d],h[d]=o),o._next?o._next._prev=o:h[p]=o,o._prev=P,o.parent=o._dp=h,o}function gt(h,o,d,p){d===void 0&&(d="_first"),p===void 0&&(p="_last");var M=o._prev,S=o._next;M?M._next=S:h[d]===o&&(h[d]=S),S?S._prev=M:h[p]===o&&(h[p]=M),o._next=o._prev=o.parent=null}function at(h,o){h.parent&&(!o||h.parent.autoRemoveChildren)&&h.parent.remove&&h.parent.remove(h),h._act=0}function wt(h,o){if(h&&(!o||o._end>h._dur||o._start<0))for(var d=h;d;)d._dirty=1,d=d.parent;return h}function Et(h,o,d,p){return h._startAt&&(qt?h._startAt.revert(wn):h.vars.immediateRender&&!h.vars.autoRevert||h._startAt.render(o,!0,p))}function Wt(h){return h._repeat?ti(h._tTime,h=h.duration()+h._rDelay)*h:0}function re(h,o){return(h-o._start)*o._ts+(0<=o._ts?0:o._dirty?o.totalDuration():o._tDur)}function xt(h){return h._end=B(h._start+(h._tDur/Math.abs(h._ts||h._rts||cn)||0))}function Zt(h,o){var d=h._dp;return d&&d.smoothChildTiming&&h._ts&&(h._start=B(d._time-(0<h._ts?o/h._ts:((h._dirty?h.totalDuration():h._tDur)-o)/-h._ts)),xt(h),d._dirty||wt(d,h)),h}function le(h,o){var d;if((o._time||!o._dur&&o._initted||o._start<h._time&&(o._dur||!o.add))&&(d=re(h.rawTime(),o),(!o._dur||yn(0,o.totalDuration(),d)-o._tTime>cn)&&o.render(d,!0)),wt(h,o)._dp&&h._initted&&h._time>=h._dur&&h._ts){if(h._dur<h.duration())for(d=h;d._dp;)0<=d.rawTime()&&d.totalTime(d._tTime),d=d._dp;h._zTime=-cn}}function me(h,o,d,p){return o.parent&&at(o),o._start=B((r(d)?d:!d&&ps(o)&&(!h._last||h._last._start>=h._time)?h._last?h._last._start:h._time:d||h!==Tt?Mi(h,d,o):h._time)+o._delay),o._end=B(o._start+(o.totalDuration()/Math.abs(o.timeScale())||0)),$(h,o,"_first","_last",h._sort?"_start":0),ps(o)||(h._recent=o),p||le(h,o),h._ts<0&&Zt(h,h._tTime),h}function ce(h,o){return(ve.ScrollTrigger||g("scrollTrigger",o))&&ve.ScrollTrigger.create(o,h)}function Se(h,o,d,p,M){return An(h,o,M),h._initted?!d&&h._pt&&!qt&&(h._dur&&h.vars.lazy!==!1||!h._dur&&h.vars.lazy)&&Y!==cs.frame?(mn.push(h),h._lazy=[M,p],1):void 0:1}function rn(h,o,d,p){var M=h._repeat,S=B(o)||0,P=h._tTime/h._tDur;return P&&!p&&(h._time*=S/h._dur),h._dur=S,h._tDur=M?M<0?1e10:B(S*(M+1)+h._rDelay*M):S,0<P&&!p&&Zt(h,h._tTime=h._tDur*P),h.parent&&xt(h),d||wt(h.parent,h),h}function Oe(h){return h instanceof Ji?wt(h):rn(h,h._dur)}function It(h,o,d){var p,M,S=r(o[1]),P=(S?2:1)+(h<2?0:1),E=o[P];if(S&&(E.duration=o[1]),E.parent=d,h){for(p=E,M=d;M&&!("immediateRender"in p);)p=M.vars.defaults||{},M=c(M.vars.inherit)&&M.parent;E.immediateRender=c(p.immediateRender),h<2?E.runBackwards=1:E.startAt=o[P-1]}return new Ui(o[0],E,o[1+P])}function Ft(h,o){return h||h===0?o(h):o}function it(h,o){return n(h)&&(o=Me.exec(h))?o[1]:""}function vt(h,o){return h&&l(h)&&"length"in h&&(!o&&!h.length||h.length-1 in h&&l(h[0]))&&!h.nodeType&&h!==ee}function At(h){return h=Mn(h)[0]||m("Invalid scope")||{},function(o){var d=h.current||h.nativeElement||h;return Mn(o,d.querySelectorAll?d:d===h?m("Invalid scope")||H.createElement("div"):h)}}function Vt(h){return h.sort(function(){return .5-Math.random()})}function zt(h){if(s(h))return h;var o=l(h)?h:{each:h},d=Bs(o.ease),p=o.from||0,M=parseFloat(o.base)||0,S={},P=0<p&&p<1,E=isNaN(p)||P,k=o.axis,X=p,mt=p;return n(p)?X=mt={center:.5,edges:.5,end:1}[p]||0:!P&&E&&(X=p[0],mt=p[1]),function(yt,lt,Pt){var Qt,te,we,jt,se,Ht,Yt,oe,$t,Gt=(Pt||o).length,fe=S[Gt];if(!fe){if(!($t=o.grid==="auto"?0:(o.grid||[1,fn])[1])){for(Yt=-fn;Yt<(Yt=Pt[$t++].getBoundingClientRect().left)&&$t<Gt;);$t<Gt&&$t--}for(fe=S[Gt]=[],Qt=E?Math.min($t,Gt)*X-.5:p%$t,te=$t===fn?0:E?Gt*mt/$t-.5:p/$t|0,oe=fn,Ht=Yt=0;Ht<Gt;Ht++)we=Ht%$t-Qt,jt=te-(Ht/$t|0),fe[Ht]=se=k?Math.abs(k==="y"?jt:we):Ni(we*we+jt*jt),Yt<se&&(Yt=se),se<oe&&(oe=se);p==="random"&&Vt(fe),fe.max=Yt-oe,fe.min=oe,fe.v=Gt=(parseFloat(o.amount)||parseFloat(o.each)*(Gt<$t?Gt-1:k?k==="y"?Gt/$t:$t:Math.max($t,Gt/$t))||0)*(p==="edges"?-1:1),fe.b=Gt<0?M-Gt:M,fe.u=it(o.amount||o.each)||0,d=d&&Gt<0?qd(d):d}return Gt=(fe[yt]-fe.min)/fe.max||0,B(fe.b+(d?d(Gt):Gt)*fe.v)+fe.u}}function Ee(h){var o=Math.pow(10,((h+"").split(".")[1]||"").length);return function(d){var p=B(Math.round(parseFloat(d)/h)*h*o);return(p-p%1)/o+(r(d)?0:it(d))}}function de(h,o){var d,p,M=ri(h);return!M&&l(h)&&(d=M=h.radius||fn,h.values?(h=Mn(h.values),(p=!r(h[0]))&&(d*=d)):h=Ee(h.increment)),Ft(o,M?s(h)?function(S){return p=h(S),Math.abs(p-S)<=d?p:S}:function(S){for(var P,E,k=parseFloat(p?S.x:S),X=parseFloat(p?S.y:0),mt=fn,yt=0,lt=h.length;lt--;)(P=p?(P=h[lt].x-k)*P+(E=h[lt].y-X)*E:Math.abs(h[lt]-k))<mt&&(mt=P,yt=lt);return yt=!d||mt<=d?h[yt]:S,p||yt===S||r(S)?yt:yt+it(S)}:Ee(h))}function Fe(h,o,d,p){return Ft(ri(h)?!o:d===!0?!!(d=0):!p,function(){return ri(h)?h[~~(Math.random()*h.length)]:(d=d||1e-5)&&(p=d<1?Math.pow(10,(d+"").length-2):1)&&Math.floor(Math.round((h-d/2+Math.random()*(o-h+.99*d))/d)*d*p)/p})}function Ge(h,o,d){return Ft(d,function(p){return h[~~o(p)]})}function De(h){return h.replace(L,function(o){var d=o.indexOf("[")+1,p=o.substring(d||7,d?o.indexOf("]"):o.length-1).split(j);return Fe(d?p:+p[0],d?0:+p[1],+p[2]||1e-5)})}function K(h,o,d){var p,M,S,P=h.labels,E=fn;for(p in P)(M=P[p]-o)<0==!!d&&M&&E>(M=Math.abs(M))&&(S=p,E=M);return S}function un(h){return at(h),h.scrollTrigger&&h.scrollTrigger.kill(!!qt),h.progress()<1&&Hn(h,"onInterrupt"),h}function tn(h){if(h)if(h=!h.name&&h.default||h,u()||h.headless){var o=h.name,d=s(h),p=o&&!d&&h.init?function(){this._props=[]}:h,M={init:w,render:nt,add:Bl,kill:Lt,modifier:ct,rawVars:0},S={targetTest:0,get:0,getSetter:zo,aliases:{},register:0};if(Cr(),h!==p){if(Ye[o])return;ht(p,ht(J(h,M),S)),ls(p.prototype,ls(M,J(h,S))),Ye[p.prop=o]=p,h.targetTest&&(ui.push(p),xn[o]=1),o=(o==="css"?"CSS":o.charAt(0).toUpperCase()+o.substr(1))+"Plugin"}x(o,p),h.register&&h.register(pi,p,ie)}else Xs.push(h)}function Bn(h,o,d){return(6*(h+=h<0?1:1<h?-1:0)<1?o+(d-o)*h*6:h<.5?d:3*h<2?o+(d-o)*(2/3-h)*6:o)*en+.5|0}function Kt(h,o,d){var p,M,S,P,E,k,X,mt,yt,lt,Pt=h?r(h)?[h>>16,h>>8&en,h&en]:0:Os.black;if(!Pt){if(h.substr(-1)===","&&(h=h.substr(0,h.length-1)),Os[h])Pt=Os[h];else if(h.charAt(0)==="#"){if(h.length<6&&(h="#"+(p=h.charAt(1))+p+(M=h.charAt(2))+M+(S=h.charAt(3))+S+(h.length===5?h.charAt(4)+h.charAt(4):"")),h.length===9)return[(Pt=parseInt(h.substr(1,6),16))>>16,Pt>>8&en,Pt&en,parseInt(h.substr(7),16)/255];Pt=[(h=parseInt(h.substr(1),16))>>16,h>>8&en,h&en]}else if(h.substr(0,3)==="hsl")if(Pt=lt=h.match(St),o){if(~h.indexOf("="))return Pt=h.match(dt),d&&Pt.length<4&&(Pt[3]=1),Pt}else P=+Pt[0]%360/360,E=Pt[1]/100,p=2*(k=Pt[2]/100)-(M=k<=.5?k*(E+1):k+E-k*E),3<Pt.length&&(Pt[3]*=1),Pt[0]=Bn(P+1/3,p,M),Pt[1]=Bn(P,p,M),Pt[2]=Bn(P-1/3,p,M);else Pt=h.match(St)||Os.transparent;Pt=Pt.map(Number)}return o&&!lt&&(p=Pt[0]/en,M=Pt[1]/en,S=Pt[2]/en,k=((X=Math.max(p,M,S))+(mt=Math.min(p,M,S)))/2,X===mt?P=E=0:(yt=X-mt,E=.5<k?yt/(2-X-mt):yt/(X+mt),P=X===p?(M-S)/yt+(M<S?6:0):X===M?(S-p)/yt+2:(p-M)/yt+4,P*=60),Pt[0]=~~(P+.5),Pt[1]=~~(100*E+.5),Pt[2]=~~(100*k+.5)),d&&Pt.length<4&&(Pt[3]=1),Pt}function ln(h){var o=[],d=[],p=-1;return h.split(Ar).forEach(function(M){var S=M.match(ft)||[];o.push.apply(o,S),d.push(p+=S.length+1)}),o.c=d,o}function ge(h,o,d){var p,M,S,P,E="",k=(h+E).match(Ar),X=o?"hsla(":"rgba(",mt=0;if(!k)return h;if(k=k.map(function(yt){return(yt=Kt(yt,o,1))&&X+(o?yt[0]+","+yt[1]+"%,"+yt[2]+"%,"+yt[3]:yt.join(","))+")"}),d&&(S=ln(h),(p=d.c).join(E)!==S.c.join(E)))for(P=(M=h.replace(Ar,"1").split(ft)).length-1;mt<P;mt++)E+=M[mt]+(~p.indexOf(mt)?k.shift()||X+"0,0,0,0)":(S.length?S:k.length?k:d).shift());if(!M)for(P=(M=h.split(Ar)).length-1;mt<P;mt++)E+=M[mt]+k[mt];return E+M[P]}function He(h){var o,d=h.join(" ");if(Ar.lastIndex=0,Ar.test(d))return o=Fo.test(d),h[1]=ge(h[1],o),h[0]=ge(h[0],o,ln(h[1])),!0}function V(h){var o=(h+"").split("("),d=Ae[o[0]];return d&&1<o.length&&d.config?d.config.apply(null,~h.indexOf("{")?[(function(M){for(var S,P,E,k={},X=M.substr(1,M.length-3).split(":"),mt=X[0],yt=1,lt=X.length;yt<lt;yt++)P=X[yt],S=yt!==lt-1?P.lastIndexOf(","):P.length,E=P.substr(0,S),k[mt]=isNaN(E)?E.replace(_a,"").trim():+E,mt=P.substr(S+1).trim();return k})(o[1])]:(function(M){var S=M.indexOf("(")+1,P=M.indexOf(")"),E=M.indexOf("(",S);return M.substring(S,~E&&E<P?M.indexOf(")",P+1):P)})(h).split(",").map(Z)):Ae._CE&&Ol.test(h)?Ae._CE("",h):d}function A(h,o,d,p){d===void 0&&(d=function(E){return 1-o(1-E)}),p===void 0&&(p=function(E){return E<.5?o(2*E)/2:1-o(2*(1-E))/2});var M,S={easeIn:o,easeOut:d,easeInOut:p};return N(h,function(P){for(var E in Ae[P]=ve[P]=S,Ae[M=P.toLowerCase()]=d,S)Ae[M+(E==="easeIn"?".in":E==="easeOut"?".out":".inOut")]=Ae[P+"."+E]=S[E]}),S}function pt(h){return function(o){return o<.5?(1-h(1-2*o))/2:.5+h(2*(o-.5))/2}}function Xt(h,o,d){function p(k){return k===1?1:M*Math.pow(2,-10*k)*xi((k-P)*S)+1}var M=1<=o?o:1,S=(d||(h?.3:.45))/(o<1?o:1),P=S/Zi*(Math.asin(1/M)||0),E=h==="out"?p:h==="in"?function(k){return 1-p(1-k)}:pt(p);return S=Zi/S,E.config=function(k,X){return Xt(h,k,X)},E}function Ot(h,o){function d(M){return M?--M*M*((o+1)*M+o)+1:0}o===void 0&&(o=1.70158);var p=h==="out"?d:h==="in"?function(M){return 1-d(1-M)}:pt(d);return p.config=function(M){return Ot(h,M)},p}var ne,qt,Mt,Tt,ee,T,H,q,et,Y,rt,_t,Ct,ot,bt,ut,Bt,Dt,Ut,ye,Jt,_e,Ve,$e,Pe,pe,an,dn,qe={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},zn={duration:.5,overwrite:!1,delay:0},fn=1e8,cn=1/fn,Zi=2*Math.PI,Un=Zi/4,Qi=0,Ni=Math.sqrt,Er=Math.cos,xi=Math.sin,tr=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ri=Array.isArray,L=/random\([^)]+\)/g,j=/,\s*/g,St=/(?:-?\.?\d|\.)+/gi,dt=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ft=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,he=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Te=/[+-]=-?[.\d]+/,ue=/[^,'"\[\]\s]+/gi,Me=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ve={},Be={suppressEvents:!0,isStart:!0,kill:!1},wn={suppressEvents:!0,kill:!1},Le={suppressEvents:!0},xn={},mn=[],Jn={},Ye={},yi={},xe=30,ui=[],Fn="",ls=function(o,d){for(var p in d)o[p]=d[p];return o},ti=function(o,d){var p=Math.floor(o=B(o/d));return o&&p===o?p-1:p},ps=function(o){var d=o.data;return d==="isFromStart"||d==="isStart"},Ts={_start:0,endTime:w,totalDuration:w},Mi=function h(o,d,p){var M,S,P,E=o.labels,k=o._recent||Ts,X=o.duration()>=fn?k.endTime(!1):o._dur;return n(d)&&(isNaN(d)||d in E)?(S=d.charAt(0),P=d.substr(-1)==="%",M=d.indexOf("="),S==="<"||S===">"?(0<=M&&(d=d.replace(/=/,"")),(S==="<"?k._start:k.endTime(0<=k._repeat))+(parseFloat(d.substr(1))||0)*(P?(M<0?k:p).totalDuration()/100:1)):M<0?(d in E||(E[d]=X),E[d]):(S=parseFloat(d.charAt(M-1)+d.substr(M+1)),P&&p&&(S=S/100*(ri(p)?p[0]:p).totalDuration()),1<M?h(o,d.substr(0,M-1),p)+S:X+S)):d==null?X:+d},yn=function(o,d,p){return p<o?o:d<p?d:p},di=[].slice,Mn=function(o,d,p){return Mt&&!d&&Mt.selector?Mt.selector(o):!n(o)||p||!T&&Cr()?ri(o)?(function(S,P,E){return E===void 0&&(E=[]),S.forEach(function(k){return n(k)&&!P||vt(k,1)?E.push.apply(E,Mn(k)):E.push(k)})||E})(o,p):vt(o)?di.call(o,0):o?[o]:[]:di.call((d||H).querySelectorAll(o),0)},On=function(o,d,p,M,S){var P=d-o,E=M-p;return Ft(S,function(k){return p+((k-o)/P*E||0)})},Hn=function(o,d,p){var M,S,P,E=o.vars,k=E[d],X=Mt,mt=o._ctx;if(k)return M=E[d+"Params"],S=E.callbackScope||o,p&&mn.length&&I(),mt&&(Mt=mt),P=M?k.apply(S,M):k.call(S),Mt=X,P},Xs=[],en=255,Os={aqua:[0,en,en],lime:[0,en,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,en],navy:[0,0,128],white:[en,en,en],olive:[128,128,0],yellow:[en,en,0],orange:[en,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[en,0,0],pink:[en,192,203],cyan:[0,en,en],transparent:[en,en,en,0]},Ar=(function(){var h,o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(h in Os)o+="|"+h+"\\b";return new RegExp(o+")","gi")})(),Fo=/hsl[a]?\(/,cs=(Ut=Date.now,ye=500,Jt=33,_e=Ut(),Ve=_e,Pe=$e=1e3/240,ut={time:0,frame:0,tick:function(){ms(!0)},deltaRatio:function(o){return Bt/(1e3/(o||60))},wake:function(){et&&(!T&&u()&&(ee=T=window,H=ee.document||{},ve.gsap=pi,(ee.gsapVersions||(ee.gsapVersions=[])).push(pi.version),_(q||ee.GreenSockGlobals||!ee.gsap&&ee||{}),Xs.forEach(tn)),bt=typeof requestAnimationFrame<"u"&&requestAnimationFrame,Ct&&ut.sleep(),ot=bt||function(o){return setTimeout(o,Pe-1e3*ut.time+1|0)},_t=1,ms(2))},sleep:function(){(bt?cancelAnimationFrame:clearTimeout)(Ct),_t=0,ot=w},lagSmoothing:function(o,d){ye=o||1/0,Jt=Math.min(d||33,ye)},fps:function(o){$e=1e3/(o||240),Pe=1e3*ut.time+$e},add:function(o,d,p){var M=d?function(S,P,E,k){o(S,P,E,k),ut.remove(M)}:o;return ut.remove(o),pe[p?"unshift":"push"](M),Cr(),M},remove:function(o,d){~(d=pe.indexOf(o))&&pe.splice(d,1)&&d<=Dt&&Dt--},_listeners:pe=[]}),Cr=function(){return!_t&&cs.wake()},Ae={},Ol=/^[\d.\-M][\d.\-,\s]/,_a=/["']/g,qd=function(o){return function(d){return 1-o(1-d)}},Bs=function(o,d){return o&&(s(o)?o:Ae[o]||V(o))||d};function ms(h){var o,d,p,M,S=Ut()-Ve,P=h===!0;if((ye<S||S<0)&&(_e+=S-Jt),(0<(o=(p=(Ve+=S)-_e)-Pe)||P)&&(M=++ut.frame,Bt=p-1e3*ut.time,ut.time=p/=1e3,Pe+=o+($e<=o?0:$e-o),d=1),P||(Ct=ot(ms)),d)for(Dt=0;Dt<pe.length;Dt++)pe[Dt](p,Bt,M,h)}function Jr(h){return h<dn?an*h*h:h<.7272727272727273?an*Math.pow(h-1.5/2.75,2)+.75:h<.9090909090909092?an*(h-=2.25/2.75)*h+.9375:an*Math.pow(h-2.625/2.75,2)+.984375}N("Linear,Quad,Cubic,Quart,Quint,Strong",function(h,o){var d=o<5?o+1:o;A(h+",Power"+(d-1),o?function(p){return Math.pow(p,d)}:function(p){return p},function(p){return 1-Math.pow(1-p,d)},function(p){return p<.5?Math.pow(2*p,d)/2:1-Math.pow(2*(1-p),d)/2})}),Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn,A("Elastic",Xt("in"),Xt("out"),Xt()),an=7.5625,dn=1/2.75,A("Bounce",function(h){return 1-Jr(1-h)},Jr),A("Expo",function(h){return Math.pow(2,10*(h-1))*h+h*h*h*h*h*h*(1-h)}),A("Circ",function(h){return-(Ni(1-h*h)-1)}),A("Sine",function(h){return h===1?1:1-Er(h*Un)}),A("Back",Ot("in"),Ot("out"),Ot()),Ae.SteppedEase=Ae.steps=ve.SteppedEase={config:function(o,d){o===void 0&&(o=1);var p=1/o,M=o+(d?0:1),S=d?1:0;return function(P){return((M*yn(0,.99999999,P)|0)+S)*p}}},zn.ease=Ae["quad.out"],N("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(h){return Fn+=h+","+h+"Params,"});var kn,Oo=function(o,d){this.id=Qi++,(o._gsap=this).target=o,this.harness=d,this.get=d?d.get:R,this.set=d?d.getSetter:zo},$r=((kn=fr.prototype).delay=function(o){return o||o===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+o-this._delay),this._delay=o,this):this._delay},kn.duration=function(o){return arguments.length?this.totalDuration(0<this._repeat?o+(o+this._rDelay)*this._repeat:o):this.totalDuration()&&this._dur},kn.totalDuration=function(o){return arguments.length?(this._dirty=0,rn(this,this._repeat<0?o:(o-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},kn.totalTime=function(o,d){if(Cr(),!arguments.length)return this._tTime;var p=this._dp;if(p&&p.smoothChildTiming&&this._ts){for(Zt(this,o),!p._dp||p.parent||le(p,this);p&&p.parent;)p.parent._time!==p._start+(0<=p._ts?p._tTime/p._ts:(p.totalDuration()-p._tTime)/-p._ts)&&p.totalTime(p._tTime,!0),p=p.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&o<this._tDur||this._ts<0&&0<o||!this._tDur&&!o)&&me(this._dp,this,this._start-this._delay)}return(this._tTime!==o||!this._dur&&!d||this._initted&&Math.abs(this._zTime)===cn||!this._initted&&this._dur&&o||!o&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=o),G(this,o,d)),this},kn.time=function(o,d){return arguments.length?this.totalTime(Math.min(this.totalDuration(),o+Wt(this))%(this._dur+this._rDelay)||(o?this._dur:0),d):this._time},kn.totalProgress=function(o,d){return arguments.length?this.totalTime(this.totalDuration()*o,d):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},kn.progress=function(o,d){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?o:1-o)+Wt(this),d):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},kn.iteration=function(o,d){var p=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(o-1)*p,d):this._repeat?ti(this._tTime,p)+1:1},kn.timeScale=function(o,d){if(!arguments.length)return this._rts===-cn?0:this._rts;if(this._rts===o)return this;var p=this.parent&&this._ts?re(this.parent._time,this):this._tTime,M=this._rts<0;this._rts=+o||0,this._ts=this._ps||o===-cn?0:this._rts;var S=this.totalDuration();return(M!=this._rts<0||0<p&&p<S)&&this.totalTime(yn(-Math.abs(this._delay),S,p),d!==!1),xt(this),(function(E){for(var k=E.parent;k&&k.parent;)k._dirty=1,k.totalDuration(),k=k.parent;return E})(this)},kn.paused=function(o){if(!arguments.length)return this._ps;if(this._ps!==o)if(this._ps=o)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Cr(),this._ts=this._rts;var d,p=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,M=this.progress()===1&&Math.abs(this._zTime)!==cn;if(M)for(this._tTime-=cn,d=this._first;d;){if(!d._dur&&d._zTime<0&&d._ts&&d._start<=p+cn){M=!1;break}d=d._next}this.totalTime(p,M)}return this},kn.startTime=function(o){if(arguments.length){this._start=B(o);var d=this.parent||this._dp;return!d||!d._sort&&this.parent||me(d,this,this._start-this._delay),this}return this._start},kn.endTime=function(o){return this._start+(c(o)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},kn.rawTime=function(o){var d=this.parent||this._dp;return d?o&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?re(d.rawTime(o),this):this._tTime:this._tTime},kn.revert=function(o){o===void 0&&(o=Le);var d=qt;return qt=o,O(this)&&(this.timeline&&this.timeline.revert(o),this.totalTime(-.01,o.suppressEvents)),this.data!=="nested"&&o.kill!==!1&&this.kill(),qt=d,this},kn.globalTime=function(o){for(var d=this,p=arguments.length?o:d.rawTime();d;)p=d._start+p/(Math.abs(d._ts)||1),d=d._dp;return!this.parent&&this._sat?this._sat.globalTime(o):p},kn.repeat=function(o){return arguments.length?(this._repeat=o===1/0?-2:o,Oe(this)):this._repeat===-2?1/0:this._repeat},kn.repeatDelay=function(o){if(arguments.length){var d=this._time;return this._rDelay=o,Oe(this),d?this.time(d):this}return this._rDelay},kn.yoyo=function(o){return arguments.length?(this._yoyo=o,this):this._yoyo},kn.seek=function(o,d){return this.totalTime(Mi(this,o),c(d))},kn.restart=function(o,d){return this.play().totalTime(o?-this._delay:0,c(d)),this._dur||(this._zTime=-cn),this},kn.play=function(o,d){return o!=null&&this.seek(o,d),this.reversed(!1).paused(!1)},kn.reverse=function(o,d){return o!=null&&this.seek(o||this.totalDuration(),d),this.reversed(!0).paused(!1)},kn.pause=function(o,d){return o!=null&&this.seek(o,d),this.paused(!0)},kn.resume=function(){return this.paused(!1)},kn.reversed=function(o){return arguments.length?(!!o!==this.reversed()&&this.timeScale(-this._rts||(o?-cn:0)),this):this._rts<0},kn.invalidate=function(){return this._initted=this._act=0,this._zTime=-cn,this},kn.isActive=function(){var o,d=this.parent||this._dp,p=this._start;return!(d&&!(this._ts&&this._initted&&d.isActive()&&(o=d.rawTime(!0))>=p&&o<this.endTime(!0)-cn))},kn.eventCallback=function(o,d,p){var M=this.vars;return 1<arguments.length?(d?(M[o]=d,p&&(M[o+"Params"]=p),o==="onUpdate"&&(this._onUpdate=d)):delete M[o],this):M[o]},kn.then=function(o){var d=this,p=d._prom;return new Promise(function(M){function S(){var E=d.then;d.then=null,p&&p(),s(P)&&(P=P(d))&&(P.then||P===d)&&(d.then=E),M(P),d.then=E}var P=s(o)?o:Q;d._initted&&d.totalProgress()===1&&0<=d._ts||!d._tTime&&d._ts<0?S():d._prom=S})},kn.kill=function(){un(this)},fr);function fr(h){this.vars=h,this._delay=+h.delay||0,(this._repeat=h.repeat===1/0?-2:h.repeat||0)&&(this._rDelay=h.repeatDelay||0,this._yoyo=!!h.yoyo||!!h.yoyoEase),this._ts=1,rn(this,+h.duration,1,1),this.data=h.data,Mt&&(this._ctx=Mt).data.push(this),_t||cs.wake()}ht($r.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-cn,_prom:0,_ps:!1,_rts:1});var Ji=(function(h){function o(p,M){var S;return p===void 0&&(p={}),(S=h.call(this,p)||this).labels={},S.smoothChildTiming=!!p.smoothChildTiming,S.autoRemoveChildren=!!p.autoRemoveChildren,S._sort=c(p.sortChildren),Tt&&me(p.parent||Tt,e(S),M),p.reversed&&S.reverse(),p.paused&&S.paused(!0),p.scrollTrigger&&ce(e(S),p.scrollTrigger),S}t(o,h);var d=o.prototype;return d.to=function(M,S,P){return It(0,arguments,this),this},d.from=function(M,S,P){return It(1,arguments,this),this},d.fromTo=function(M,S,P,E){return It(2,arguments,this),this},d.set=function(M,S,P){return S.duration=0,S.parent=this,st(S).repeatDelay||(S.repeat=0),S.immediateRender=!!S.immediateRender,new Ui(M,S,Mi(this,P),1),this},d.call=function(M,S,P){return me(this,Ui.delayedCall(0,M,S),P)},d.staggerTo=function(M,S,P,E,k,X,mt){return P.duration=S,P.stagger=P.stagger||E,P.onComplete=X,P.onCompleteParams=mt,P.parent=this,new Ui(M,P,Mi(this,k)),this},d.staggerFrom=function(M,S,P,E,k,X,mt){return P.runBackwards=1,st(P).immediateRender=c(P.immediateRender),this.staggerTo(M,S,P,E,k,X,mt)},d.staggerFromTo=function(M,S,P,E,k,X,mt,yt){return E.startAt=P,st(E).immediateRender=c(E.immediateRender),this.staggerTo(M,S,E,k,X,mt,yt)},d.render=function(M,S,P){var E,k,X,mt,yt,lt,Pt,Qt,te,we,jt,se,Ht=this._time,Yt=this._dirty?this.totalDuration():this._tDur,oe=this._dur,$t=M<=0?0:B(M),Gt=this._zTime<0!=M<0&&(this._initted||!oe);if(this!==Tt&&Yt<$t&&0<=M&&($t=Yt),$t!==this._tTime||P||Gt){if(Ht!==this._time&&oe&&($t+=this._time-Ht,M+=this._time-Ht),E=$t,te=this._start,lt=!(Qt=this._ts),Gt&&(oe||(Ht=this._zTime),!M&&S||(this._zTime=M)),this._repeat){if(jt=this._yoyo,yt=oe+this._rDelay,this._repeat<-1&&M<0)return this.totalTime(100*yt+M,S,P);if(E=B($t%yt),$t===Yt?(mt=this._repeat,E=oe):((mt=~~(we=B($t/yt)))&&mt===we&&(E=oe,mt--),oe<E&&(E=oe)),we=ti(this._tTime,yt),!Ht&&this._tTime&&we!==mt&&this._tTime-we*yt-this._dur<=0&&(we=mt),jt&&1&mt&&(E=oe-E,se=1),mt!==we&&!this._lock){var fe=jt&&1&we,Xe=fe===(jt&&1&mt);if(mt<we&&(fe=!fe),Ht=fe?0:$t%oe?oe:$t,this._lock=1,this.render(Ht||(se?0:B(mt*yt)),S,!oe)._lock=0,this._tTime=$t,!S&&this.parent&&Hn(this,"onRepeat"),this.vars.repeatRefresh&&!se&&(this.invalidate()._lock=1,we=mt),Ht&&Ht!==this._time||lt!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(oe=this._dur,Yt=this._tDur,Xe&&(this._lock=2,Ht=fe?oe:-1e-4,this.render(Ht,!0),this.vars.repeatRefresh&&!se&&this.invalidate()),this._lock=0,!this._ts&&!lt)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(Pt=(function(qn,gi,wi){var Je;if(gi<wi)for(Je=qn._first;Je&&Je._start<=wi;){if(Je.data==="isPause"&&Je._start>gi)return Je;Je=Je._next}else for(Je=qn._last;Je&&Je._start>=wi;){if(Je.data==="isPause"&&Je._start<gi)return Je;Je=Je._prev}})(this,B(Ht),B(E)))&&($t-=E-(E=Pt._start)),this._tTime=$t,this._time=E,this._act=!!Qt,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=M,Ht=0),!Ht&&$t&&oe&&!S&&!we&&(Hn(this,"onStart"),this._tTime!==$t))return this;if(Ht<=E&&0<=M)for(k=this._first;k;){if(X=k._next,(k._act||E>=k._start)&&k._ts&&Pt!==k){if(k.parent!==this)return this.render(M,S,P);if(k.render(0<k._ts?(E-k._start)*k._ts:(k._dirty?k.totalDuration():k._tDur)+(E-k._start)*k._ts,S,P),E!==this._time||!this._ts&&!lt){Pt=0,X&&($t+=this._zTime=-cn);break}}k=X}else{k=this._last;for(var _n=M<0?M:E;k;){if(X=k._prev,(k._act||_n<=k._end)&&k._ts&&Pt!==k){if(k.parent!==this)return this.render(M,S,P);if(k.render(0<k._ts?(_n-k._start)*k._ts:(k._dirty?k.totalDuration():k._tDur)+(_n-k._start)*k._ts,S,P||qt&&O(k)),E!==this._time||!this._ts&&!lt){Pt=0,X&&($t+=this._zTime=_n?-cn:cn);break}}k=X}}if(Pt&&!S&&(this.pause(),Pt.render(Ht<=E?0:-cn)._zTime=Ht<=E?1:-1,this._ts))return this._start=te,xt(this),this.render(M,S,P);this._onUpdate&&!S&&Hn(this,"onUpdate",!0),($t===Yt&&this._tTime>=this.totalDuration()||!$t&&Ht)&&(te!==this._start&&Math.abs(Qt)===Math.abs(this._ts)||this._lock||(!M&&oe||!($t===Yt&&0<this._ts||!$t&&this._ts<0)||at(this,1),S||M<0&&!Ht||!$t&&!Ht&&Yt||(Hn(this,$t===Yt&&0<=M?"onComplete":"onReverseComplete",!0),!this._prom||$t<Yt&&0<this.timeScale()||this._prom())))}return this},d.add=function(M,S){var P=this;if(r(S)||(S=Mi(this,S,M)),!(M instanceof $r)){if(ri(M))return M.forEach(function(E){return P.add(E,S)}),this;if(n(M))return this.addLabel(M,S);if(!s(M))return this;M=Ui.delayedCall(0,M)}return this!==M?me(this,M,S):this},d.getChildren=function(M,S,P,E){M===void 0&&(M=!0),S===void 0&&(S=!0),P===void 0&&(P=!0),E===void 0&&(E=-fn);for(var k=[],X=this._first;X;)X._start>=E&&(X instanceof Ui?S&&k.push(X):(P&&k.push(X),M&&k.push.apply(k,X.getChildren(!0,S,P)))),X=X._next;return k},d.getById=function(M){for(var S=this.getChildren(1,1,1),P=S.length;P--;)if(S[P].vars.id===M)return S[P]},d.remove=function(M){return n(M)?this.removeLabel(M):s(M)?this.killTweensOf(M):(M.parent===this&&gt(this,M),M===this._recent&&(this._recent=this._last),wt(this))},d.totalTime=function(M,S){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=B(cs.time-(0<this._ts?M/this._ts:(this.totalDuration()-M)/-this._ts))),h.prototype.totalTime.call(this,M,S),this._forcing=0,this):this._tTime},d.addLabel=function(M,S){return this.labels[M]=Mi(this,S),this},d.removeLabel=function(M){return delete this.labels[M],this},d.addPause=function(M,S,P){var E=Ui.delayedCall(0,S||w,P);return E.data="isPause",this._hasPause=1,me(this,E,Mi(this,M))},d.removePause=function(M){var S=this._first;for(M=Mi(this,M);S;)S._start===M&&S.data==="isPause"&&at(S),S=S._next},d.killTweensOf=function(M,S,P){for(var E=this.getTweensOf(M,P),k=E.length;k--;)zs!==E[k]&&E[k].kill(M,S);return this},d.getTweensOf=function(M,S){for(var P,E=[],k=Mn(M),X=this._first,mt=r(S);X;)X instanceof Ui?b(X._targets,k)&&(mt?(!zs||X._initted&&X._ts)&&X.globalTime(0)<=S&&X.globalTime(X.totalDuration())>S:!S||X.isActive())&&E.push(X):(P=X.getTweensOf(k,S)).length&&E.push.apply(E,P),X=X._next;return E},d.tweenTo=function(M,S){S=S||{};var P,E=this,k=Mi(E,M),X=S.startAt,mt=S.onStart,yt=S.onStartParams,lt=S.immediateRender,Pt=Ui.to(E,ht({ease:S.ease||"none",lazy:!1,immediateRender:!1,time:k,overwrite:"auto",duration:S.duration||Math.abs((k-(X&&"time"in X?X.time:E._time))/E.timeScale())||cn,onStart:function(){if(E.pause(),!P){var te=S.duration||Math.abs((k-(X&&"time"in X?X.time:E._time))/E.timeScale());Pt._dur!==te&&rn(Pt,te,0,1).render(Pt._time,!0,!0),P=1}mt&&mt.apply(Pt,yt||[])}},S));return lt?Pt.render(0):Pt},d.tweenFromTo=function(M,S,P){return this.tweenTo(S,ht({startAt:{time:Mi(this,M)}},P))},d.recent=function(){return this._recent},d.nextLabel=function(M){return M===void 0&&(M=this._time),K(this,Mi(this,M))},d.previousLabel=function(M){return M===void 0&&(M=this._time),K(this,Mi(this,M),1)},d.currentLabel=function(M){return arguments.length?this.seek(M,!0):this.previousLabel(this._time+cn)},d.shiftChildren=function(M,S,P){P===void 0&&(P=0);var E,k=this._first,X=this.labels;for(M=B(M);k;)k._start>=P&&(k._start+=M,k._end+=M),k=k._next;if(S)for(E in X)X[E]>=P&&(X[E]+=M);return wt(this)},d.invalidate=function(M){var S=this._first;for(this._lock=0;S;)S.invalidate(M),S=S._next;return h.prototype.invalidate.call(this,M)},d.clear=function(M){M===void 0&&(M=!0);for(var S,P=this._first;P;)S=P._next,this.remove(P),P=S;return this._dp&&(this._time=this._tTime=this._pTime=0),M&&(this.labels={}),wt(this)},d.totalDuration=function(M){var S,P,E,k=0,X=this,mt=X._last,yt=fn;if(arguments.length)return X.timeScale((X._repeat<0?X.duration():X.totalDuration())/(X.reversed()?-M:M));if(X._dirty){for(E=X.parent;mt;)S=mt._prev,mt._dirty&&mt.totalDuration(),yt<(P=mt._start)&&X._sort&&mt._ts&&!X._lock?(X._lock=1,me(X,mt,P-mt._delay,1)._lock=0):yt=P,P<0&&mt._ts&&(k-=P,(!E&&!X._dp||E&&E.smoothChildTiming)&&(X._start+=B(P/X._ts),X._time-=P,X._tTime-=P),X.shiftChildren(-P,!1,-1/0),yt=0),mt._end>k&&mt._ts&&(k=mt._end),mt=S;rn(X,X===Tt&&X._time>k?X._time:k,1,1),X._dirty=0}return X._tDur},o.updateRoot=function(M){if(Tt._ts&&(G(Tt,re(M,Tt)),Y=cs.frame),cs.frame>=xe){xe+=qe.autoSleep||120;var S=Tt._first;if((!S||!S._ts)&&qe.autoSleep&&cs._listeners.length<2){for(;S&&!S._ts;)S=S._next;S||cs.sleep()}}},o})($r);ht(Ji.prototype,{_lock:0,_hasPause:0,_forcing:0});function fo(h,o,d,p,M,S){var P,E,k,X;if(Ye[h]&&(P=new Ye[h]).init(M,P.rawVars?o[h]:(function(yt,lt,Pt,Qt,te){if(s(yt)&&(yt=oi(yt,te,lt,Pt,Qt)),!l(yt)||yt.style&&yt.nodeType||ri(yt)||tr(yt))return n(yt)?oi(yt,te,lt,Pt,Qt):yt;var we,jt={};for(we in yt)jt[we]=oi(yt[we],te,lt,Pt,Qt);return jt})(o[h],p,M,S,d),d,p,S)!==!1&&(d._pt=E=new ie(d._pt,M,h,0,1,P.render,P,0,P.priority),d!==rt))for(k=d._ptLookup[d._targets.indexOf(M)],X=P._props.length;X--;)k[P._props[X]]=E;return P}function Yd(h,o,d,p){var M,S,P=o.ease||p||"power1.inOut";if(ri(o))S=d[h]||(d[h]=[]),o.forEach(function(E,k){return S.push({t:k/(o.length-1)*100,v:E,e:P})});else for(M in o)S=d[M]||(d[M]=[]),M==="ease"||S.push({t:parseFloat(h),v:o[M],e:P})}var zs,za,Bl=function(o,d,p,M,S,P,E,k,X,mt){s(M)&&(M=M(S||0,o,P));var yt,lt=o[d],Pt=p!=="get"?p:s(lt)?X?o[d.indexOf("set")||!s(o["get"+d.substr(3)])?d:"get"+d.substr(3)](X):o[d]():lt,Qt=s(lt)?X?Jd:go:Bo;if(n(M)&&(~M.indexOf("random(")&&(M=De(M)),M.charAt(1)==="="&&(!(yt=D(Pt,M)+(it(Pt)||0))&&yt!==0||(M=yt))),!mt||Pt!==M||za)return isNaN(Pt*M)||M===""?(lt||d in o||g(d,M),function(we,jt,se,Ht,Yt,oe,$t){var Gt,fe,Xe,_n,jn,qn,gi,wi,Je=new ie(this._pt,we,jt,0,1,z,null,Yt),Li=0,zi=0;for(Je.b=se,Je.e=Ht,se+="",(gi=~(Ht+="").indexOf("random("))&&(Ht=De(Ht)),oe&&(oe(wi=[se,Ht],we,jt),se=wi[0],Ht=wi[1]),fe=se.match(he)||[];Gt=he.exec(Ht);)_n=Gt[0],jn=Ht.substring(Li,Gt.index),Xe?Xe=(Xe+1)%5:jn.substr(-5)==="rgba("&&(Xe=1),_n!==fe[zi++]&&(qn=parseFloat(fe[zi-1])||0,Je._pt={_next:Je._pt,p:jn||zi===1?jn:",",s:qn,c:_n.charAt(1)==="="?D(qn,_n)-qn:parseFloat(_n)-qn,m:Xe&&Xe<4?Math.round:0},Li=he.lastIndex);return Je.c=Li<Ht.length?Ht.substring(Li,Ht.length):"",Je.fp=$t,(Te.test(Ht)||gi)&&(Je.e=0),this._pt=Je}.call(this,o,d,Pt,M,Qt,k||qe.stringFilter,X)):(yt=new ie(this._pt,o,d,+Pt||0,M-(Pt||0),typeof lt=="boolean"?U:F,0,Qt),X&&(yt.fp=X),E&&yt.modifier(E,this,o),this._pt=yt)},An=function h(o,d,p){var M,S,P,E,k,X,mt,yt,lt,Pt,Qt,te,we,jt=o.vars,se=jt.ease,Ht=jt.startAt,Yt=jt.immediateRender,oe=jt.lazy,$t=jt.onUpdate,Gt=jt.runBackwards,fe=jt.yoyoEase,Xe=jt.keyframes,_n=jt.autoRevert,jn=o._dur,qn=o._startAt,gi=o._targets,wi=o.parent,Je=wi&&wi.data==="nested"?wi.vars.targets:gi,Li=o._overwrite==="auto"&&!ne,zi=o.timeline,js=jt.easeReverse||fe;if(!zi||Xe&&se||(se="none"),o._ease=Bs(se,zn.ease),o._rEase=js&&(Bs(js)||o._ease),o._from=!zi&&!!jt.runBackwards,o._from&&(o.ratio=1),!zi||Xe&&!jt.stagger){if(te=(yt=gi[0]?v(gi[0]).harness:0)&&jt[yt.prop],M=J(jt,xn),qn&&(qn._zTime<0&&qn.progress(1),d<0&&Gt&&Yt&&!_n?qn.render(-1,!0):qn.revert(Gt&&jn?wn:Be),qn._lazy=0),Ht){if(at(o._startAt=Ui.set(gi,ht({data:"isStart",overwrite:!1,parent:wi,immediateRender:!0,lazy:!qn&&c(oe),startAt:null,delay:0,onUpdate:$t&&function(){return Hn(o,"onUpdate")},stagger:0},Ht))),o._startAt._dp=0,o._startAt._sat=o,d<0&&(qt||!Yt&&!_n)&&o._startAt.revert(wn),Yt&&jn&&d<=0&&p<=0)return void(d&&(o._zTime=d))}else if(Gt&&jn&&!qn)if(d&&(Yt=!1),P=ht({overwrite:!1,data:"isFromStart",lazy:Yt&&!qn&&c(oe),immediateRender:Yt,stagger:0,parent:wi},M),te&&(P[yt.prop]=te),at(o._startAt=Ui.set(gi,P)),o._startAt._dp=0,o._startAt._sat=o,d<0&&(qt?o._startAt.revert(wn):o._startAt.render(-1,!0)),o._zTime=d,Yt){if(!d)return}else h(o._startAt,cn,cn);for(o._pt=o._ptCache=0,oe=jn&&c(oe)||oe&&!jn,S=0;S<gi.length;S++){if(mt=(k=gi[S])._gsap||y(gi)[S]._gsap,o._ptLookup[S]=Pt={},Jn[mt.id]&&mn.length&&I(),Qt=Je===gi?S:Je.indexOf(k),yt&&(lt=new yt).init(k,te||M,o,Qt,Je)!==!1&&(o._pt=E=new ie(o._pt,k,lt.name,0,1,lt.render,lt,0,lt.priority),lt._props.forEach(function(Or){Pt[Or]=E}),lt.priority&&(X=1)),!yt||te)for(P in M)Ye[P]&&(lt=fo(P,M,o,Qt,k,Je))?lt.priority&&(X=1):Pt[P]=E=Bl.call(o,k,P,"get",M[P],Qt,Je,0,jt.stringFilter);o._op&&o._op[S]&&o.kill(k,o._op[S]),Li&&o._pt&&(zs=o,Tt.killTweensOf(k,Pt,o.globalTime(d)),we=!o.parent,zs=0),o._pt&&oe&&(Jn[mt.id]=1)}X&&kt(o),o._onInit&&o._onInit(o)}o._onUpdate=$t,o._initted=(!o._op||o._pt)&&!we,Xe&&d<=0&&zi.render(fn,!0,!0)},oi=function(o,d,p,M,S){return s(o)?o.call(d,p,M,S):n(o)&&~o.indexOf("random(")?De(o):o},po=Fn+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",mo={};N(po+",id,stagger,delay,duration,paused,scrollTrigger",function(h){return mo[h]=1}),po=po.split(",");var Ui=(function(h){function o(p,M,S,P){var E;typeof M=="number"&&(S.duration=M,M=S,S=null);var k,X,mt,yt,lt,Pt,Qt,te,we=(E=h.call(this,P?M:st(M))||this).vars,jt=we.duration,se=we.delay,Ht=we.immediateRender,Yt=we.stagger,oe=we.overwrite,$t=we.keyframes,Gt=we.defaults,fe=we.scrollTrigger,Xe=M.parent||Tt,_n=(ri(p)||tr(p)?r(p[0]):"length"in M)?[p]:Mn(p);if(E._targets=_n.length?y(_n):m("GSAP target "+p+" not found. https://gsap.com",!qe.nullTargetWarn)||[],E._ptLookup=[],E._overwrite=oe,$t||Yt||f(jt)||f(se)){var jn=(M=E.vars).easeReverse||M.yoyoEase;if((k=E.timeline=new Ji({data:"nested",defaults:Gt||{},targets:Xe&&Xe.data==="nested"?Xe.vars.targets:_n})).kill(),k.parent=k._dp=e(E),k._start=0,Yt||f(jt)||f(se)){if(yt=_n.length,Qt=Yt&&zt(Yt),l(Yt))for(lt in Yt)~po.indexOf(lt)&&((te=te||{})[lt]=Yt[lt]);for(X=0;X<yt;X++)(mt=J(M,mo)).stagger=0,jn&&(mt.easeReverse=jn),te&&ls(mt,te),Pt=_n[X],mt.duration=+oi(jt,e(E),X,Pt,_n),mt.delay=(+oi(se,e(E),X,Pt,_n)||0)-E._delay,!Yt&&yt===1&&mt.delay&&(E._delay=se=mt.delay,E._start+=se,mt.delay=0),k.to(Pt,mt,Qt?Qt(X,Pt,_n):0),k._ease=Ae.none;k.duration()?jt=se=0:E.timeline=0}else if($t){st(ht(k.vars.defaults,{ease:"none"})),k._ease=Bs($t.ease||M.ease||"none");var qn,gi,wi,Je=0;if(ri($t))$t.forEach(function(Li){return k.to(_n,Li,">")}),k.duration();else{for(lt in mt={},$t)lt==="ease"||lt==="easeEach"||Yd(lt,$t[lt],mt,$t.easeEach);for(lt in mt)for(qn=mt[lt].sort(function(Li,zi){return Li.t-zi.t}),X=Je=0;X<qn.length;X++)(wi={ease:(gi=qn[X]).e,duration:(gi.t-(X?qn[X-1].t:0))/100*jt})[lt]=gi.v,k.to(_n,wi,Je),Je+=wi.duration;k.duration()<jt&&k.to({},{duration:jt-k.duration()})}}jt||E.duration(jt=k.duration())}else E.timeline=0;return oe!==!0||ne||(zs=e(E),Tt.killTweensOf(_n),zs=0),me(Xe,e(E),S),M.reversed&&E.reverse(),M.paused&&E.paused(!0),(Ht||!jt&&!$t&&E._start===B(Xe._time)&&c(Ht)&&(function Li(zi){return!zi||zi._ts&&Li(zi.parent)})(e(E))&&Xe.data!=="nested")&&(E._tTime=-cn,E.render(Math.max(0,-se)||0)),fe&&ce(e(E),fe),E}t(o,h);var d=o.prototype;return d.render=function(M,S,P){var E,k,X,mt,yt,lt,Pt,Qt,te=this._time,we=this._tDur,jt=this._dur,se=M<0,Ht=we-cn<M&&!se?we:M<cn?0:M;if(jt){if(Ht!==this._tTime||!M||P||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=se||this._lazy){if(E=Ht,Qt=this.timeline,this._repeat){if(mt=jt+this._rDelay,this._repeat<-1&&se)return this.totalTime(100*mt+M,S,P);if(E=B(Ht%mt),Ht===we?(X=this._repeat,E=jt):(X=~~(yt=B(Ht/mt)))&&X===yt?(E=jt,X--):jt<E&&(E=jt),(lt=this._yoyo&&1&X)&&(E=jt-E),yt=ti(this._tTime,mt),E===te&&!P&&this._initted&&X===yt)return this._tTime=Ht,this;X!==yt&&this.vars.repeatRefresh&&!lt&&!this._lock&&E!==mt&&this._initted&&(this._lock=P=1,this.render(B(mt*X),!0).invalidate()._lock=0)}if(!this._initted){if(Se(this,se?M:E,P,S,Ht))return this._tTime=0,this;if(!(te===this._time||P&&this.vars.repeatRefresh&&X!==yt))return this;if(jt!==this._dur)return this.render(M,S,P)}if(this._rEase){var Yt=E<te;if(Yt!==this._inv){var oe=Yt?te:jt-te;this._inv=Yt,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=te,this._invRecip=oe?(Yt?-1:1)/oe:0,this._invScale=Yt?-this.ratio:1-this.ratio,this._invEase=Yt?this._rEase:this._ease}this.ratio=Pt=this._invRatio+this._invScale*this._invEase((E-this._invTime)*this._invRecip)}else this.ratio=Pt=this._ease(E/jt);if(this._from&&(this.ratio=Pt=1-Pt),this._tTime=Ht,this._time=E,!this._act&&this._ts&&(this._act=1,this._lazy=0),!te&&Ht&&!S&&!yt&&(Hn(this,"onStart"),this._tTime!==Ht))return this;for(k=this._pt;k;)k.r(Pt,k.d),k=k._next;Qt&&Qt.render(M<0?M:Qt._dur*Qt._ease(E/this._dur),S,P)||this._startAt&&(this._zTime=M),this._onUpdate&&!S&&(se&&Et(this,M,0,P),Hn(this,"onUpdate")),this._repeat&&X!==yt&&this.vars.onRepeat&&!S&&this.parent&&Hn(this,"onRepeat"),Ht!==this._tDur&&Ht||this._tTime!==Ht||(se&&!this._onUpdate&&Et(this,M,0,!0),!M&&jt||!(Ht===this._tDur&&0<this._ts||!Ht&&this._ts<0)||at(this,1),S||se&&!te||!(Ht||te||lt)||(Hn(this,Ht===we?"onComplete":"onReverseComplete",!0),!this._prom||Ht<we&&0<this.timeScale()||this._prom()))}}else(function(Gt,fe,Xe,_n){var jn,qn,gi,wi=Gt.ratio,Je=fe<0||!fe&&(!Gt._start&&(function js(Or){var _r=Or.parent;return _r&&_r._ts&&_r._initted&&!_r._lock&&(_r.rawTime()<0||js(_r))})(Gt)&&(Gt._initted||!ps(Gt))||(Gt._ts<0||Gt._dp._ts<0)&&!ps(Gt))?0:1,Li=Gt._rDelay,zi=0;if(Li&&Gt._repeat&&(zi=yn(0,Gt._tDur,fe),qn=ti(zi,Li),Gt._yoyo&&1&qn&&(Je=1-Je),qn!==ti(Gt._tTime,Li)&&(wi=1-Je,Gt.vars.repeatRefresh&&Gt._initted&&Gt.invalidate())),Je!==wi||qt||_n||Gt._zTime===cn||!fe&&Gt._zTime){if(!Gt._initted&&Se(Gt,fe,_n,Xe,zi))return;for(gi=Gt._zTime,Gt._zTime=fe||(Xe?cn:0),Xe=Xe||fe&&!gi,Gt.ratio=Je,Gt._from&&(Je=1-Je),Gt._time=0,Gt._tTime=zi,jn=Gt._pt;jn;)jn.r(Je,jn.d),jn=jn._next;fe<0&&Et(Gt,fe,0,!0),Gt._onUpdate&&!Xe&&Hn(Gt,"onUpdate"),zi&&Gt._repeat&&!Xe&&Gt.parent&&Hn(Gt,"onRepeat"),(fe>=Gt._tDur||fe<0)&&Gt.ratio===Je&&(Je&&at(Gt,1),Xe||qt||(Hn(Gt,Je?"onComplete":"onReverseComplete",!0),Gt._prom&&Gt._prom()))}else Gt._zTime||(Gt._zTime=fe)})(this,M,S,P);return this},d.targets=function(){return this._targets},d.invalidate=function(M){return M&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(M),h.prototype.invalidate.call(this,M)},d.resetTo=function(M,S,P,E,k){_t||cs.wake(),this._ts||this.play();var X,mt=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||An(this,mt),X=this._ease(mt/this._dur),(function(lt,Pt,Qt,te,we,jt,se,Ht){var Yt,oe,$t,Gt,fe=(lt._pt&&lt._ptCache||(lt._ptCache={}))[Pt];if(!fe)for(fe=lt._ptCache[Pt]=[],$t=lt._ptLookup,Gt=lt._targets.length;Gt--;){if((Yt=$t[Gt][Pt])&&Yt.d&&Yt.d._pt)for(Yt=Yt.d._pt;Yt&&Yt.p!==Pt&&Yt.fp!==Pt;)Yt=Yt._next;if(!Yt)return za=1,lt.vars[Pt]="+=0",An(lt,se),za=0,Ht?m(Pt+" not eligible for reset. Try splitting into individual properties"):1;fe.push(Yt)}for(Gt=fe.length;Gt--;)(Yt=(oe=fe[Gt])._pt||oe).s=!te&&te!==0||we?Yt.s+(te||0)+jt*Yt.c:te,Yt.c=Qt-Yt.s,oe.e&&(oe.e=C(Qt)+it(oe.e)),oe.b&&(oe.b=Yt.s+it(oe.b))})(this,M,S,P,E,X,mt,k)?this.resetTo(M,S,P,E,1):(Zt(this,0),this.parent||$(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},d.kill=function(M,S){if(S===void 0&&(S="all"),!(M||S&&S!=="all"))return this._lazy=this._pt=0,this.parent?un(this):this.scrollTrigger&&this.scrollTrigger.kill(!!qt),this;if(this.timeline){var P=this.timeline.totalDuration();return this.timeline.killTweensOf(M,S,zs&&zs.vars.overwrite!==!0)._first||un(this),this.parent&&P!==this.timeline.totalDuration()&&rn(this,this._dur*this.timeline._tDur/P,0,1),this}var E,k,X,mt,yt,lt,Pt,Qt=this._targets,te=M?Mn(M):Qt,we=this._ptLookup,jt=this._pt;if((!S||S==="all")&&(function(Ht,Yt){for(var oe=Ht.length,$t=oe===Yt.length;$t&&oe--&&Ht[oe]===Yt[oe];);return oe<0})(Qt,te))return S==="all"&&(this._pt=0),un(this);for(E=this._op=this._op||[],S!=="all"&&(n(S)&&(yt={},N(S,function(se){return yt[se]=1}),S=yt),S=(function(Ht,Yt){var oe,$t,Gt,fe,Xe=Ht[0]?v(Ht[0]).harness:0,_n=Xe&&Xe.aliases;if(!_n)return Yt;for($t in oe=ls({},Yt),_n)if($t in oe)for(Gt=(fe=_n[$t].split(",")).length;Gt--;)oe[fe[Gt]]=oe[$t];return oe})(Qt,S)),Pt=Qt.length;Pt--;)if(~te.indexOf(Qt[Pt]))for(yt in k=we[Pt],S==="all"?(E[Pt]=S,mt=k,X={}):(X=E[Pt]=E[Pt]||{},mt=S),mt)(lt=k&&k[yt])&&("kill"in lt.d&&lt.d.kill(yt)!==!0||gt(this,lt,"_pt"),delete k[yt]),X!=="all"&&(X[yt]=1);return this._initted&&!this._pt&&jt&&un(this),this},o.to=function(M,S,P){return new o(M,S,P)},o.from=function(M,S){return It(1,arguments)},o.delayedCall=function(M,S,P,E){return new o(S,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:M,onComplete:S,onReverseComplete:S,onCompleteParams:P,onReverseCompleteParams:P,callbackScope:E})},o.fromTo=function(M,S,P){return It(2,arguments)},o.set=function(M,S){return S.duration=0,S.repeatDelay||(S.repeat=0),new o(M,S)},o.killTweensOf=function(M,S,P){return Tt.killTweensOf(M,S,P)},o})($r);ht(Ui.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),N("staggerTo,staggerFrom,staggerFromTo",function(h){Ui[h]=function(){var o=new Ji,d=di.call(arguments,0);return d.splice(h==="staggerFromTo"?5:4,0,0),o[h].apply(o,d)}});function oh(h,o,d){return h.setAttribute(o,d)}function Zd(h,o,d,p){p.mSet(h,o,p.m.call(p.tween,d,p.mt),p)}var Bo=function(o,d,p){return o[d]=p},go=function(o,d,p){return o[d](p)},Jd=function(o,d,p,M){return o[d](M.fp,p)},zo=function(o,d){return s(o[d])?go:a(o[d])&&o.setAttribute?oh:Bo},F=function(o,d){return d.set(d.t,d.p,Math.round(1e6*(d.s+d.c*o))/1e6,d)},U=function(o,d){return d.set(d.t,d.p,!!(d.s+d.c*o),d)},z=function(o,d){var p=d._pt,M="";if(!o&&d.b)M=d.b;else if(o===1&&d.e)M=d.e;else{for(;p;)M=p.p+(p.m?p.m(p.s+p.c*o):Math.round(1e4*(p.s+p.c*o))/1e4)+M,p=p._next;M+=d.c}d.set(d.t,d.p,M,d)},nt=function(o,d){for(var p=d._pt;p;)p.r(o,p.d),p=p._next},ct=function(o,d,p,M){for(var S,P=this._pt;P;)S=P._next,P.p===M&&P.modifier(o,d,p),P=S},Lt=function(o){for(var d,p,M=this._pt;M;)p=M._next,M.p===o&&!M.op||M.op===o?gt(this,M,"_pt"):M.dep||(d=1),M=p;return!d},kt=function(o){for(var d,p,M,S,P=o._pt;P;){for(d=P._next,p=M;p&&p.pr>P.pr;)p=p._next;(P._prev=p?p._prev:S)?P._prev._next=P:M=P,(P._next=p)?p._prev=P:S=P,P=d}o._pt=M},ie=(Ne.prototype.modifier=function(o,d,p){this.mSet=this.mSet||this.set,this.set=Zd,this.m=o,this.mt=p,this.tween=d},Ne);function Ne(h,o,d,p,M,S,P,E,k){this.t=o,this.s=p,this.c=M,this.p=d,this.r=S||F,this.d=P||this,this.set=E||Bo,this.pr=k||0,(this._next=h)&&(h._prev=this)}N(Fn+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(h){return xn[h]=1}),ve.TweenMax=ve.TweenLite=Ui,ve.TimelineLite=ve.TimelineMax=Ji,Tt=new Ji({sortChildren:!1,defaults:zn,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),qe.stringFilter=He;function ze(h){return(bn[h]||li).map(function(o){return o()})}function hn(){var h=Date.now(),o=[];2<h-gs&&(ze("matchMediaInit"),We.forEach(function(d){var p,M,S,P,E=d.queries,k=d.conditions;for(M in E)(p=ee.matchMedia(E[M]).matches)&&(S=1),p!==k[M]&&(k[M]=p,P=1);P&&(d.revert(),S&&o.push(d))}),ze("matchMediaRevert"),o.forEach(function(d){return d.onMatch(d,function(p){return d.add(null,p)})}),gs=h,ze("matchMedia"))}var Sn,We=[],bn={},li=[],gs=0,Cn=0,fi=((Sn=Pi.prototype).add=function(o,d,p){function M(){var P,E=Mt,k=S.selector;return E&&E!==S&&E.data.push(S),p&&(S.selector=At(p)),Mt=S,P=d.apply(S,arguments),s(P)&&S._r.push(P),Mt=E,S.selector=k,S.isReverted=!1,P}s(o)&&(p=d,d=o,o=s);var S=this;return S.last=M,o===s?M(S,function(P){return S.add(null,P)}):o?S[o]=M:M},Sn.ignore=function(o){var d=Mt;Mt=null,o(this),Mt=d},Sn.getTweens=function(){var o=[];return this.data.forEach(function(d){return d instanceof Pi?o.push.apply(o,d.getTweens()):d instanceof Ui&&!(d.parent&&d.parent.data==="nested")&&o.push(d)}),o},Sn.clear=function(){this._r.length=this.data.length=0},Sn.kill=function(o,d){var p=this;if(o?(function(){for(var S,P=p.getTweens(),E=p.data.length;E--;)(S=p.data[E]).data==="isFlip"&&(S.revert(),S.getChildren(!0,!0,!1).forEach(function(k){return P.splice(P.indexOf(k),1)}));for(P.map(function(k){return{g:k._dur||k._delay||k._sat&&!k._sat.vars.immediateRender?k.globalTime(0):-1/0,t:k}}).sort(function(k,X){return X.g-k.g||-1/0}).forEach(function(k){return k.t.revert(o)}),E=p.data.length;E--;)(S=p.data[E])instanceof Ji?S.data!=="nested"&&(S.scrollTrigger&&S.scrollTrigger.revert(),S.kill()):S instanceof Ui||!S.revert||S.revert(o);p._r.forEach(function(k){return k(o,p)}),p.isReverted=!0})():this.data.forEach(function(S){return S.kill&&S.kill()}),this.clear(),d){for(var M=We.length;M--;)We[M].id===this.id&&We.splice(M,1);this._mqs&&this._mqs.forEach(function(S){return S.removeListener?S.removeListener(hn):S.removeEventListener("change",hn)}),this._mqs=null}},Sn.revert=function(o){this.kill(o||{})},Pi);function Pi(h,o){this.selector=o&&At(o),this.data=[],this._r=[],this.isReverted=!1,this.id=Cn++,h&&this.add(h)}var Vi,Dn=((Vi=In.prototype).add=function(o,d,p){l(o)||(o={matches:o});var M,S,P,E=new fi(0,p||this.scope),k=E.conditions={};for(S in Mt&&!E.selector&&(E.selector=Mt.selector),this.contexts.push(E),d=E.add("onMatch",d),E.queries=o)S==="all"?P=1:(M=ee.matchMedia(o[S]))&&(We.indexOf(E)<0&&We.push(E),(k[S]=M.matches)&&(P=1),M.addListener?M.addListener(hn):M.addEventListener("change",hn),(E._mqs||(E._mqs=[])).push(M));return P&&d(E,function(X){return E.add(null,X)}),this},Vi.revert=function(o){this.kill(o||{})},Vi.kill=function(o){this.contexts.forEach(function(d){return d.kill(o,!0)})},In);function In(h){this.contexts=[],this.scope=h,Mt&&Mt.data.push(this)}var Gi={registerPlugin:function(){for(var o=arguments.length,d=new Array(o),p=0;p<o;p++)d[p]=arguments[p];d.forEach(function(M){return tn(M)})},timeline:function(o){return new Ji(o)},getTweensOf:function(o,d){return Tt.getTweensOf(o,d)},getProperty:function(o,d,p,M){n(o)&&(o=Mn(o)[0]);var S=v(o||{}).get,P=p?Q:Z;return p==="native"&&(p=""),o&&(d?P((Ye[d]&&Ye[d].get||S)(o,d,p,M)):function(E,k,X){return P((Ye[E]&&Ye[E].get||S)(o,E,k,X))})},quickSetter:function(o,d,p){if(1<(o=Mn(o)).length){var M=o.map(function(mt){return pi.quickSetter(mt,d,p)}),S=M.length;return function(mt){for(var yt=S;yt--;)M[yt](mt)}}o=o[0]||{};var P=Ye[d],E=v(o),k=E.harness&&(E.harness.aliases||{})[d]||d,X=P?function(mt){var yt=new P;rt._pt=0,yt.init(o,p?mt+p:mt,rt,0,[o]),yt.render(1,yt),rt._pt&&nt(1,rt)}:E.set(o,k);return P?X:function(mt){return X(o,k,p?mt+p:mt,E,1)}},quickTo:function(o,d,p){function M(E,k,X){return P.resetTo(d,E,k,X)}var S,P=pi.to(o,ht(((S={})[d]="+=0.1",S.paused=!0,S.stagger=0,S),p||{}));return M.tween=P,M},isTweening:function(o){return 0<Tt.getTweensOf(o,!0).length},defaults:function(o){return o&&o.ease&&(o.ease=Bs(o.ease,zn.ease)),W(zn,o||{})},config:function(o){return W(qe,o||{})},registerEffect:function(o){var d=o.name,p=o.effect,M=o.plugins,S=o.defaults,P=o.extendTimeline;(M||"").split(",").forEach(function(E){return E&&!Ye[E]&&!ve[E]&&m(d+" effect requires "+E+" plugin.")}),yi[d]=function(E,k,X){return p(Mn(E),ht(k||{},S),X)},P&&(Ji.prototype[d]=function(E,k,X){return this.add(yi[d](E,l(k)?k:(X=k)&&{},this),X)})},registerEase:function(o,d){Ae[o]=Bs(d)},parseEase:function(o,d){return arguments.length?Bs(o,d):Ae},getById:function(o){return Tt.getById(o)},exportRoot:function(o,d){o===void 0&&(o={});var p,M,S=new Ji(o);for(S.smoothChildTiming=c(o.smoothChildTiming),Tt.remove(S),S._dp=0,S._time=S._tTime=Tt._time,p=Tt._first;p;)M=p._next,!d&&!p._dur&&p instanceof Ui&&p.vars.onComplete===p._targets[0]||me(S,p,p._start-p._delay),p=M;return me(Tt,S,0),S},context:function(o,d){return o?new fi(o,d):Mt},matchMedia:function(o){return new Dn(o)},matchMediaRefresh:function(){return We.forEach(function(o){var d,p,M=o.conditions;for(p in M)M[p]&&(M[p]=!1,d=1);d&&o.revert()})||hn()},addEventListener:function(o,d){var p=bn[o]||(bn[o]=[]);~p.indexOf(d)||p.push(d)},removeEventListener:function(o,d){var p=bn[o],M=p&&p.indexOf(d);0<=M&&p.splice(M,1)},utils:{wrap:function h(o,d,p){var M=d-o;return ri(o)?Ge(o,h(0,o.length),d):Ft(p,function(S){return(M+(S-o)%M)%M+o})},wrapYoyo:function h(o,d,p){var M=d-o,S=2*M;return ri(o)?Ge(o,h(0,o.length-1),d):Ft(p,function(P){return o+(M<(P=(S+(P-o)%S)%S||0)?S-P:P)})},distribute:zt,random:Fe,snap:de,normalize:function(o,d,p){return On(o,d,0,1,p)},getUnit:it,clamp:function(o,d,p){return Ft(p,function(M){return yn(o,d,M)})},splitColor:Kt,toArray:Mn,selector:At,mapRange:On,pipe:function(){for(var o=arguments.length,d=new Array(o),p=0;p<o;p++)d[p]=arguments[p];return function(M){return d.reduce(function(S,P){return P(S)},M)}},unitize:function(o,d){return function(p){return o(parseFloat(p))+(d||it(p))}},interpolate:function h(o,d,p,M){var S=isNaN(o+d)?0:function(Pt){return(1-Pt)*o+Pt*d};if(!S){var P,E,k,X,mt,yt=n(o),lt={};if(p===!0&&(M=1)&&(p=null),yt)o={p:o},d={p:d};else if(ri(o)&&!ri(d)){for(k=[],X=o.length,mt=X-2,E=1;E<X;E++)k.push(h(o[E-1],o[E]));X--,S=function(Qt){Qt*=X;var te=Math.min(mt,~~Qt);return k[te](Qt-te)},p=d}else M||(o=ls(ri(o)?[]:{},o));if(!k){for(P in d)Bl.call(lt,o,P,"get",d[P]);S=function(Qt){return nt(Qt,lt)||(yt?o.p:o)}}}return Ft(p,S)},shuffle:Vt},install:_,effects:yi,ticker:cs,updateRoot:Ji.updateRoot,plugins:Ye,globalTimeline:Tt,core:{PropTween:ie,globals:x,Tween:Ui,Timeline:Ji,Animation:$r,getCache:v,_removeLinkedListItem:gt,reverting:function(){return qt},context:function(o){return o&&Mt&&(Mt.data.push(o),o._ctx=Mt),Mt},suppressOverwrites:function(o){return ne=o}}};N("to,from,fromTo,delayedCall,set,killTweensOf",function(h){return Gi[h]=Ui[h]}),cs.add(Ji.updateRoot),rt=Gi.to({},{duration:0});function hs(h,o){for(var d=h._pt;d&&d.p!==o&&d.op!==o&&d.fp!==o;)d=d._next;return d}function Es(h,o){return{name:h,headless:1,rawVars:1,init:function(p,M,S){S._onInit=function(P){var E,k;if(n(M)&&(E={},N(M,function(X){return E[X]=1}),M=E),o){for(k in E={},M)E[k]=o(M[k]);M=E}(function(mt,yt){var lt,Pt,Qt,te=mt._targets;for(lt in yt)for(Pt=te.length;Pt--;)(Qt=(Qt=mt._ptLookup[Pt][lt])&&Qt.d)&&(Qt._pt&&(Qt=hs(Qt,lt)),Qt&&Qt.modifier&&Qt.modifier(yt[lt],mt,te[Pt],lt))})(P,M)}}}}var pi=Gi.registerPlugin({name:"attr",init:function(o,d,p,M,S){var P,E,k;for(P in this.tween=p,d)k=o.getAttribute(P)||"",(E=this.add(o,"setAttribute",(k||0)+"",d[P],M,S,0,0,P)).op=P,E.b=k,this._props.push(P)},render:function(o,d){for(var p=d._pt;p;)qt?p.set(p.t,p.p,p.b,p):p.r(o,p.d),p=p._next}},{name:"endArray",headless:1,init:function(o,d){for(var p=d.length;p--;)this.add(o,p,o[p]||0,d[p],0,0,0,0,0,1)}},Es("roundProps",Ee),Es("modifiers"),Es("snap",de))||Gi;Ui.version=Ji.version=pi.version="3.15.1",et=1,u()&&Cr();function Rr(h,o){return o.set(o.t,o.p,Math.round(1e4*(o.s+o.c*h))/1e4+o.u,o)}function ts(h,o){return o.set(o.t,o.p,h===1?o.e:Math.round(1e4*(o.s+o.c*h))/1e4+o.u,o)}function Pr(h,o){return o.set(o.t,o.p,h?Math.round(1e4*(o.s+o.c*h))/1e4+o.u:o.b,o)}function er(h,o){return o.set(o.t,o.p,h===1?o.e:h?Math.round(1e4*(o.s+o.c*h))/1e4+o.u:o.b,o)}function Ei(h,o){var d=o.s+o.c*h;o.set(o.t,o.p,~~(d+(d<0?-.5:.5))+o.u,o)}function _s(h,o){return o.set(o.t,o.p,h?o.e:o.b,o)}function mi(h,o){return o.set(o.t,o.p,h!==1?o.b:o.e,o)}function Hi(h,o,d){return h.style[o]=d}function nn(h,o,d){return h.style.setProperty(o,d)}function Ir(h,o,d){return h._gsap[o]=d}function vs(h,o,d){return h._gsap.scaleX=h._gsap.scaleY=d}function xs(h,o,d,p,M){var S=h._gsap;S.scaleX=S.scaleY=d,S.renderTransform(M,S)}function nr(h,o,d,p,M){var S=h._gsap;S[o]=d,S.renderTransform(M,S)}function pr(h,o){var d=this,p=this.target,M=p.style,S=p._gsap;if(h in Qn&&M){if(this.tfm=this.tfm||{},h==="transform")return bi.transform.split(",").forEach(function(P){return pr.call(d,P,o)});if(~(h=bi[h]||h).indexOf(",")?h.split(",").forEach(function(P){return d.tfm[P]=Ks(p,P)}):this.tfm[h]=S.x?S[h]:Ks(p,h),h===Bi&&(this.tfm.zOrigin=S.zOrigin),0<=this.props.indexOf(Xn))return;S.svg&&(this.svgo=p.getAttribute("data-svg-origin"),this.props.push(Bi,o,"")),h=Xn}(M||o)&&this.props.push(h,o,M[h])}function ir(h){h.translate&&(h.removeProperty("translate"),h.removeProperty("scale"),h.removeProperty("rotate"))}function Kr(){var h,o,d=this.props,p=this.target,M=p.style,S=p._gsap;for(h=0;h<d.length;h+=3)d[h+1]?d[h+1]===2?p[d[h]](d[h+2]):p[d[h]]=d[h+2]:d[h+2]?M[d[h]]=d[h+2]:M.removeProperty(d[h].substr(0,2)==="--"?d[h]:d[h].replace(hi,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)S[o]=this.tfm[o];S.svg&&(S.renderTransform(),p.setAttribute("data-svg-origin",this.svgo||"")),(h=rr())&&h.isStart||M[Xn]||(ir(M),S.zOrigin&&M[Bi]&&(M[Bi]+=" "+S.zOrigin+"px",S.zOrigin=0,S.renderTransform()),S.uncache=1)}}function Lr(h,o){var d={target:h,props:[],revert:Kr,save:pr};return h._gsap||pi.core.getCache(h),o&&h.style&&h.nodeType&&o.split(",").forEach(function(p){return d.save(p)}),d}function sr(h,o){var d=Nt.createElementNS?Nt.createElementNS((o||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),h):Nt.createElement(h);return d&&d.style?d:Nt.createElement(h)}function ii(h,o,d){var p=getComputedStyle(h);return p[o]||p.getPropertyValue(o.replace(hi,"-$1").toLowerCase())||p.getPropertyValue(o)||!d&&ii(h,$s(o)||o,1)||""}function qs(){(function(){return typeof window<"u"})()&&window.document&&(Vn=window,Nt=Vn.document,Oi=Nt.documentElement,us=sr("div")||{style:{}},sr("div"),Xn=$s(Xn),Bi=Xn+"Origin",us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",xa=!!$s("perspective"),rr=pi.core.reverting,Cs=1)}function Dr(h){var o,d=h.ownerSVGElement,p=sr("svg",d&&d.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),M=h.cloneNode(!0);M.style.display="block",p.appendChild(M),Oi.appendChild(p);try{o=M.getBBox()}catch{}return p.removeChild(M),Oi.removeChild(p),o}function jr(h,o){for(var d=o.length;d--;)if(h.hasAttribute(o[d]))return h.getAttribute(o[d])}function Wi(h){var o,d;try{o=h.getBBox()}catch{o=Dr(h),d=1}return o&&(o.width||o.height)||d||(o=Dr(h)),!o||o.width||o.x||o.y?o:{x:+jr(h,["x","cx","x1"])||0,y:+jr(h,["y","cy","y1"])||0,width:0,height:0}}function sn(h){return!(!h.getCTM||h.parentNode&&!h.ownerSVGElement||!Wi(h))}function Fi(h,o){if(o){var d,p=h.style;o in Qn&&o!==Bi&&(o=Xn),p.removeProperty?((d=o.substr(0,2))!=="ms"&&o.substr(0,6)!=="webkit"||(o="-"+o),p.removeProperty(d==="--"?o:o.replace(hi,"-$1").toLowerCase())):p.removeAttribute(o)}}function Ys(h,o,d,p,M,S){var P=new ie(h._pt,o,d,0,1,S?mi:_s);return(h._pt=P).b=p,P.e=M,h._props.push(d),P}function ys(h,o,d,p){var M,S,P,E,k=parseFloat(d)||0,X=(d+"").trim().substr((k+"").length)||"px",mt=us.style,yt=mr.test(o),lt=h.tagName.toLowerCase()==="svg",Pt=(lt?"client":"offset")+(yt?"Width":"Height"),Qt=p==="px",te=p==="%";if(p===X||!k||zl[p]||zl[X])return k;if(X==="px"||Qt||(k=ys(h,o,d,"px")),E=h.getCTM&&sn(h),(te||X==="%")&&(Qn[o]||~o.indexOf("adius")))return M=E?h.getBBox()[yt?"width":"height"]:h[Pt],C(te?k/M*100:k/100*M);if(mt[yt?"width":"height"]=100+(Qt?X:p),S=p!=="rem"&&~o.indexOf("adius")||p==="em"&&h.appendChild&&!lt?h:h.parentNode,E&&(S=(h.ownerSVGElement||{}).parentNode),S&&S!==Nt&&S.appendChild||(S=Nt.body),(P=S._gsap)&&te&&P.width&&yt&&P.time===cs.time&&!P.uncache)return C(k/P.width*100);if(!te||o!=="height"&&o!=="width")!te&&X!=="%"||ko[ii(S,"display")]||(mt.position=ii(h,"position")),S===h&&(mt.position="static"),S.appendChild(us),M=us[Pt],S.removeChild(us),mt.position="absolute";else{var we=h.style[o];h.style[o]=100+p,M=h[Pt],we?h.style[o]=we:Fi(h,o)}return yt&&te&&((P=v(S)).time=cs.time,P.width=S[Pt]),C(Qt?M*k/100:M&&k?100/M*k:0)}function _o(h,o,d,p){if(!d||d==="none"){var M=$s(o,h,1),S=M&&ii(h,M,1);S&&S!==d?(o=M,d=S):o==="borderColor"&&(d=ii(h,"borderTopColor"))}var P,E,k,X,mt,yt,lt,Pt,Qt,te,we,jt=new ie(this._pt,h.style,o,0,1,z),se=0,Ht=0;if(jt.b=d,jt.e=p,d+="",(p+="").substring(0,6)==="var(--"&&(p=ii(h,p.substring(4,p.indexOf(")")))),p==="auto"&&(yt=h.style[o],h.style[o]=p,p=ii(h,o)||p,yt?h.style[o]=yt:Fi(h,o)),He(P=[d,p]),p=P[1],k=(d=P[0]).match(ft)||[],(p.match(ft)||[]).length){for(;E=ft.exec(p);)lt=E[0],Qt=p.substring(se,E.index),mt?mt=(mt+1)%5:Qt.substr(-5)!=="rgba("&&Qt.substr(-5)!=="hsla("||(mt=1),lt!==(yt=k[Ht++]||"")&&(X=parseFloat(yt)||0,we=yt.substr((X+"").length),lt.charAt(1)==="="&&(lt=D(X,lt)+we),Pt=parseFloat(lt),te=lt.substr((Pt+"").length),se=ft.lastIndex-te.length,te||(te=te||qe.units[o]||we,se===p.length&&(p+=te,jt.e+=te)),we!==te&&(X=ys(h,o,yt,te)||0),jt._pt={_next:jt._pt,p:Qt||Ht===1?Qt:",",s:X,c:Pt-X,m:mt&&mt<4||o==="zIndex"?Math.round:0});jt.c=se<p.length?p.substring(se,p.length):""}else jt.r=o==="display"&&p==="none"?mi:_s;return Te.test(p)&&(jt.e=0),this._pt=jt}function vo(h){var o=h.split(" "),d=o[0],p=o[1]||"50%";return d!=="top"&&d!=="bottom"&&p!=="left"&&p!=="right"||(h=d,d=p,p=h),o[0]=ar[d]||d,o[1]=ar[p]||p,o.join(" ")}function ka(h,o){if(o.tween&&o.tween._time===o.tween._dur){var d,p,M,S=o.t,P=S.style,E=o.u,k=S._gsap;if(E==="all"||E===!0)P.cssText="",p=1;else for(M=(E=E.split(",")).length;-1<--M;)d=E[M],Qn[d]&&(p=1,d=d==="transformOrigin"?Bi:Xn),Fi(S,d);p&&(Fi(S,Xn),k&&(k.svg&&S.removeAttribute("transform"),P.scale=P.rotate=P.translate="none",Ms(S,1),k.uncache=1,ir(P)))}}function ci(h){return h==="matrix(1, 0, 0, 1, 0, 0)"||h==="none"||!h}function va(h){var o=ii(h,Xn);return ci(o)?ns:o.substr(7).match(dt).map(C)}function Xi(h,o){var d,p,M,S,P=h._gsap||v(h),E=h.style,k=va(h);return P.svg&&h.getAttribute("transform")?(k=[(M=h.transform.baseVal.consolidate().matrix).a,M.b,M.c,M.d,M.e,M.f]).join(",")==="1,0,0,1,0,0"?ns:k:(k!==ns||h.offsetParent||h===Oi||P.svg||(M=E.display,E.display="block",(d=h.parentNode)&&(h.offsetParent||h.getBoundingClientRect().width)||(S=1,p=h.nextElementSibling,Oi.appendChild(h)),k=va(h),M?E.display=M:Fi(h,"display"),S&&(p?d.insertBefore(h,p):d?d.appendChild(h):Oi.removeChild(h))),o&&6<k.length?[k[0],k[1],k[4],k[5],k[12],k[13]]:k)}function gn(h,o,d,p,M,S){var P,E,k,X=h._gsap,mt=M||Xi(h,!0),yt=X.xOrigin||0,lt=X.yOrigin||0,Pt=X.xOffset||0,Qt=X.yOffset||0,te=mt[0],we=mt[1],jt=mt[2],se=mt[3],Ht=mt[4],Yt=mt[5],oe=o.split(" "),$t=parseFloat(oe[0])||0,Gt=parseFloat(oe[1])||0;d?mt!==ns&&(E=te*se-we*jt)&&(k=$t*(-we/E)+Gt*(te/E)-(te*Yt-we*Ht)/E,$t=$t*(se/E)+Gt*(-jt/E)+(jt*Yt-se*Ht)/E,Gt=k):($t=(P=Wi(h)).x+(~oe[0].indexOf("%")?$t/100*P.width:$t),Gt=P.y+(~(oe[1]||oe[0]).indexOf("%")?Gt/100*P.height:Gt)),p||p!==!1&&X.smooth?(Ht=$t-yt,Yt=Gt-lt,X.xOffset=Pt+(Ht*te+Yt*jt)-Ht,X.yOffset=Qt+(Ht*we+Yt*se)-Yt):X.xOffset=X.yOffset=0,X.xOrigin=$t,X.yOrigin=Gt,X.smooth=!!p,X.origin=o,X.originIsAbsolute=!!d,h.style[Bi]="0px 0px",S&&(Ys(S,X,"xOrigin",yt,$t),Ys(S,X,"yOrigin",lt,Gt),Ys(S,X,"xOffset",Pt,X.xOffset),Ys(S,X,"yOffset",Qt,X.yOffset)),h.setAttribute("data-svg-origin",$t+" "+Gt)}function As(h,o,d){var p=it(o);return C(parseFloat(o)+parseFloat(ys(h,"x",d+"px",p)))+p}function Nr(h,o,d,p,M){var S,P,E=360,k=n(M),X=parseFloat(M)*(k&&~M.indexOf("rad")?Si:1)-p,mt=p+X+"deg";return k&&((S=M.split("_")[1])==="short"&&(X%=E)!==X%180&&(X+=X<0?E:-E),S==="cw"&&X<0?X=(X+36e9)%E-~~(X/E)*E:S==="ccw"&&0<X&&(X=(X-36e9)%E-~~(X/E)*E)),h._pt=P=new ie(h._pt,o,d,p,X,ts),P.e=mt,P.u="deg",h._props.push(d),P}function Ze(h,o){for(var d in o)h[d]=o[d];return h}function es(h,o,d){var p,M,S,P,E,k,X,mt=Ze({},d._gsap),yt=d.style;for(M in mt.svg?(S=d.getAttribute("transform"),d.setAttribute("transform",""),yt[Xn]=o,p=Ms(d,1),Fi(d,Xn),d.setAttribute("transform",S)):(S=getComputedStyle(d)[Xn],yt[Xn]=o,p=Ms(d,1),yt[Xn]=S),Qn)(S=mt[M])!==(P=p[M])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(M)<0&&(E=it(S)!==(X=it(P))?ys(d,M,S,X):parseFloat(S),k=parseFloat(P),h._pt=new ie(h._pt,p,M,E,k-E,Rr),h._pt.u=X||0,h._props.push(M));Ze(p,mt)}var Vn,Nt,Oi,Cs,us,Ur,rr,xa,Rt=Ae.Power0,Qr=Ae.Power1,Va=Ae.Power2,qi=Ae.Power3,ks=Ae.Power4,Zs=Ae.Linear,Js=Ae.Quad,Ai=Ae.Cubic,ya=Ae.Quart,Ce=Ae.Quint,ei=Ae.Strong,Ii=Ae.Elastic,be=Ae.Back,ke=Ae.SteppedEase,Ue=Ae.Bounce,Tn=Ae.Sine,Rn=Ae.Expo,Pn=Ae.Circ,Qn={},Si=180/Math.PI,Zn=Math.PI/180,Wn=Math.atan2,hi=/([A-Z])/g,mr=/(left|right|width|margin|padding|x)/i,Kn=/[\s,\(]\S/,bi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Xn="transform",Bi=Xn+"Origin",ta="O,Moz,ms,Ms,Webkit".split(","),$s=function(o,d,p){var M=(d||us).style,S=5;if(o in M&&!p)return o;for(o=o.charAt(0).toUpperCase()+o.substr(1);S--&&!(ta[S]+o in M););return S<0?null:(S===3?"ms":0<=S?ta[S]:"")+o},zl={deg:1,rad:1,turn:1},ko={grid:1,flex:1},Ks=function(o,d,p,M){var S;return Cs||qs(),d in bi&&d!=="transform"&&~(d=bi[d]).indexOf(",")&&(d=d.split(",")[0]),Qn[d]&&d!=="transform"?(S=Ms(o,M),S=d!=="transformOrigin"?S[d]:S.svg?S.origin:ea(ii(o,Bi))+" "+S.zOrigin+"px"):(S=o.style[d])&&S!=="auto"&&!M&&!~(S+"").indexOf("calc(")||(S=Fr[d]&&Fr[d](o,d,p)||ii(o,d)||R(o,d)||(d==="opacity"?1:0)),p&&!~(S+"").trim().indexOf(" ")?ys(o,d,S,p)+p:S},ar={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Fr={clearProps:function(o,d,p,M,S){if(S.data!=="isFromStart"){var P=o._pt=new ie(o._pt,d,p,0,0,ka);return P.u=M,P.pr=-10,P.tween=S,o._props.push(p),1}}},ns=[1,0,0,1,0,0],Vo={},Ms=function(o,d){var p=o._gsap||new Oo(o);if("x"in p&&!d&&!p.uncache)return p;var M,S,P,E,k,X,mt,yt,lt,Pt,Qt,te,we,jt,se,Ht,Yt,oe,$t,Gt,fe,Xe,_n,jn,qn,gi,wi,Je,Li,zi,js,Or,_r=o.style,Y0=p.scaleX<0,Hl="deg",vr=getComputedStyle(o),lh=ii(o,Bi)||"0";return M=S=P=X=mt=yt=lt=Pt=Qt=0,E=k=1,p.svg=!(!o.getCTM||!sn(o)),vr.translate&&(vr.translate==="none"&&vr.scale==="none"&&vr.rotate==="none"||(_r[Xn]=(vr.translate!=="none"?"translate3d("+(vr.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(vr.rotate!=="none"?"rotate("+vr.rotate+") ":"")+(vr.scale!=="none"?"scale("+vr.scale.split(" ").join(",")+") ":"")+(vr[Xn]!=="none"?vr[Xn]:"")),_r.scale=_r.rotate=_r.translate="none"),jt=Xi(o,p.svg),p.svg&&(jn=p.uncache?(qn=o.getBBox(),lh=p.xOrigin-qn.x+"px "+(p.yOrigin-qn.y)+"px",""):!d&&o.getAttribute("data-svg-origin"),gn(o,jn||lh,!!jn||p.originIsAbsolute,p.smooth!==!1,jt)),te=p.xOrigin||0,we=p.yOrigin||0,jt!==ns&&(oe=jt[0],$t=jt[1],Gt=jt[2],fe=jt[3],M=Xe=jt[4],S=_n=jt[5],jt.length===6?(E=Math.sqrt(oe*oe+$t*$t),k=Math.sqrt(fe*fe+Gt*Gt),X=oe||$t?Wn($t,oe)*Si:0,(lt=Gt||fe?Wn(Gt,fe)*Si+X:0)&&(k*=Math.abs(Math.cos(lt*Zn))),p.svg&&(M-=te-(te*oe+we*Gt),S-=we-(te*$t+we*fe))):(Or=jt[6],zi=jt[7],wi=jt[8],Je=jt[9],Li=jt[10],js=jt[11],M=jt[12],S=jt[13],P=jt[14],mt=(se=Wn(Or,Li))*Si,se&&(jn=Xe*(Ht=Math.cos(-se))+wi*(Yt=Math.sin(-se)),qn=_n*Ht+Je*Yt,gi=Or*Ht+Li*Yt,wi=Xe*-Yt+wi*Ht,Je=_n*-Yt+Je*Ht,Li=Or*-Yt+Li*Ht,js=zi*-Yt+js*Ht,Xe=jn,_n=qn,Or=gi),yt=(se=Wn(-Gt,Li))*Si,se&&(Ht=Math.cos(-se),js=fe*(Yt=Math.sin(-se))+js*Ht,oe=jn=oe*Ht-wi*Yt,$t=qn=$t*Ht-Je*Yt,Gt=gi=Gt*Ht-Li*Yt),X=(se=Wn($t,oe))*Si,se&&(jn=oe*(Ht=Math.cos(se))+$t*(Yt=Math.sin(se)),qn=Xe*Ht+_n*Yt,$t=$t*Ht-oe*Yt,_n=_n*Ht-Xe*Yt,oe=jn,Xe=qn),mt&&359.9<Math.abs(mt)+Math.abs(X)&&(mt=X=0,yt=180-yt),E=C(Math.sqrt(oe*oe+$t*$t+Gt*Gt)),k=C(Math.sqrt(_n*_n+Or*Or)),se=Wn(Xe,_n),lt=2e-4<Math.abs(se)?se*Si:0,Qt=js?1/(js<0?-js:js):0),p.svg&&(jn=o.getAttribute("transform"),p.forceCSS=o.setAttribute("transform","")||!ci(ii(o,Xn)),jn&&o.setAttribute("transform",jn))),90<Math.abs(lt)&&Math.abs(lt)<270&&(Y0?(E*=-1,lt+=X<=0?180:-180,X+=X<=0?180:-180):(k*=-1,lt+=lt<=0?180:-180)),d=d||p.uncache,p.x=M-((p.xPercent=M&&(!d&&p.xPercent||(Math.round(o.offsetWidth/2)===Math.round(-M)?-50:0)))?o.offsetWidth*p.xPercent/100:0)+"px",p.y=S-((p.yPercent=S&&(!d&&p.yPercent||(Math.round(o.offsetHeight/2)===Math.round(-S)?-50:0)))?o.offsetHeight*p.yPercent/100:0)+"px",p.z=P+"px",p.scaleX=C(E),p.scaleY=C(k),p.rotation=C(X)+Hl,p.rotationX=C(mt)+Hl,p.rotationY=C(yt)+Hl,p.skewX=lt+Hl,p.skewY=Pt+Hl,p.transformPerspective=Qt+"px",(p.zOrigin=parseFloat(lh.split(" ")[2])||!d&&p.zOrigin||0)&&(_r[Bi]=ea(lh)),p.xOffset=p.yOffset=0,p.force3D=qe.force3D,p.renderTransform=p.svg?$d:xa?Vl:kl,p.uncache=0,p},ea=function(o){return(o=o.split(" "))[0]+" "+o[1]},kl=function(o,d){d.z="0px",d.rotationY=d.rotationX="0deg",d.force3D=0,Vl(o,d)},$i="0deg",Vs="0px",gr=") ",Vl=function(o,d){var p=d||this,M=p.xPercent,S=p.yPercent,P=p.x,E=p.y,k=p.z,X=p.rotation,mt=p.rotationY,yt=p.rotationX,lt=p.skewX,Pt=p.skewY,Qt=p.scaleX,te=p.scaleY,we=p.transformPerspective,jt=p.force3D,se=p.target,Ht=p.zOrigin,Yt="",oe=jt==="auto"&&o&&o!==1||jt===!0;if(Ht&&(yt!==$i||mt!==$i)){var $t,Gt=parseFloat(mt)*Zn,fe=Math.sin(Gt),Xe=Math.cos(Gt);Gt=parseFloat(yt)*Zn,$t=Math.cos(Gt),P=As(se,P,fe*$t*-Ht),E=As(se,E,-Math.sin(Gt)*-Ht),k=As(se,k,Xe*$t*-Ht+Ht)}we!==Vs&&(Yt+="perspective("+we+gr),(M||S)&&(Yt+="translate("+M+"%, "+S+"%) "),!oe&&P===Vs&&E===Vs&&k===Vs||(Yt+=k!==Vs||oe?"translate3d("+P+", "+E+", "+k+") ":"translate("+P+", "+E+gr),X!==$i&&(Yt+="rotate("+X+gr),mt!==$i&&(Yt+="rotateY("+mt+gr),yt!==$i&&(Yt+="rotateX("+yt+gr),lt===$i&&Pt===$i||(Yt+="skew("+lt+", "+Pt+gr),Qt===1&&te===1||(Yt+="scale("+Qt+", "+te+gr),se.style[Xn]=Yt||"translate(0, 0)"},$d=function(o,d){var p,M,S,P,E,k=d||this,X=k.xPercent,mt=k.yPercent,yt=k.x,lt=k.y,Pt=k.rotation,Qt=k.skewX,te=k.skewY,we=k.scaleX,jt=k.scaleY,se=k.target,Ht=k.xOrigin,Yt=k.yOrigin,oe=k.xOffset,$t=k.yOffset,Gt=k.forceCSS,fe=parseFloat(yt),Xe=parseFloat(lt);Pt=parseFloat(Pt),Qt=parseFloat(Qt),(te=parseFloat(te))&&(Qt+=te=parseFloat(te),Pt+=te),Pt||Qt?(Pt*=Zn,Qt*=Zn,p=Math.cos(Pt)*we,M=Math.sin(Pt)*we,S=Math.sin(Pt-Qt)*-jt,P=Math.cos(Pt-Qt)*jt,Qt&&(te*=Zn,E=Math.tan(Qt-te),S*=E=Math.sqrt(1+E*E),P*=E,te&&(E=Math.tan(te),p*=E=Math.sqrt(1+E*E),M*=E)),p=C(p),M=C(M),S=C(S),P=C(P)):(p=we,P=jt,M=S=0),(fe&&!~(yt+"").indexOf("px")||Xe&&!~(lt+"").indexOf("px"))&&(fe=ys(se,"x",yt,"px"),Xe=ys(se,"y",lt,"px")),(Ht||Yt||oe||$t)&&(fe=C(fe+Ht-(Ht*p+Yt*S)+oe),Xe=C(Xe+Yt-(Ht*M+Yt*P)+$t)),(X||mt)&&(E=se.getBBox(),fe=C(fe+X/100*E.width),Xe=C(Xe+mt/100*E.height)),E="matrix("+p+","+M+","+S+","+P+","+fe+","+Xe+")",se.setAttribute("transform",E),Gt&&(se.style[Xn]=E)};N("padding,margin,Width,Radius",function(h,o){var d="Right",p="Bottom",M="Left",S=(o<3?["Top",d,p,M]:["Top"+M,"Top"+d,p+d,p+M]).map(function(P){return o<2?h+P:"border"+P+h});Fr[1<o?"border"+h:h]=function(P,E,k,X,mt){var yt,lt;if(arguments.length<4)return yt=S.map(function(Pt){return Ks(P,Pt,k)}),(lt=yt.join(" ")).split(yt[0]).length===5?yt[0]:lt;yt=(X+"").split(" "),lt={},S.forEach(function(Pt,Qt){return lt[Pt]=yt[Qt]=yt[Qt]||yt[(Qt-1)/2|0]}),P.init(E,lt,mt)}});var xo,yo,Gl,Ga={name:"css",register:qs,targetTest:function(o){return o.style&&o.nodeType},init:function(o,d,p,M,S){var P,E,k,X,mt,yt,lt,Pt,Qt,te,we,jt,se,Ht,Yt,oe,$t,Gt=this._props,fe=o.style,Xe=p.vars.startAt;for(lt in Cs||qs(),this.styles=this.styles||Lr(o),oe=this.styles.props,this.tween=p,d)if(lt!=="autoRound"&&(E=d[lt],!Ye[lt]||!fo(lt,d,p,M,o,S))){if(mt=typeof E,yt=Fr[lt],mt==="function"&&(mt=typeof(E=E.call(p,M,o,S))),mt==="string"&&~E.indexOf("random(")&&(E=De(E)),yt)yt(this,o,lt,E,p)&&(Yt=1);else if(lt.substr(0,2)==="--")P=(getComputedStyle(o).getPropertyValue(lt)+"").trim(),E+="",Ar.lastIndex=0,Ar.test(P)||(Pt=it(P),(Qt=it(E))?Pt!==Qt&&(P=ys(o,lt,P,Qt)+Qt):Pt&&(E+=Pt)),this.add(fe,"setProperty",P,E,M,S,0,0,lt),Gt.push(lt),oe.push(lt,0,fe[lt]);else if(mt!=="undefined"){if(Xe&&lt in Xe?(P=typeof Xe[lt]=="function"?Xe[lt].call(p,M,o,S):Xe[lt],n(P)&&~P.indexOf("random(")&&(P=De(P)),it(P+"")||P==="auto"||(P+=qe.units[lt]||it(Ks(o,lt))||""),(P+"").charAt(1)==="="&&(P=Ks(o,lt))):P=Ks(o,lt),X=parseFloat(P),(te=mt==="string"&&E.charAt(1)==="="&&E.substr(0,2))&&(E=E.substr(2)),k=parseFloat(E),lt in bi&&(lt==="autoAlpha"&&(X===1&&Ks(o,"visibility")==="hidden"&&k&&(X=0),oe.push("visibility",0,fe.visibility),Ys(this,fe,"visibility",X?"inherit":"hidden",k?"inherit":"hidden",!k)),lt!=="scale"&&lt!=="transform"&&~(lt=bi[lt]).indexOf(",")&&(lt=lt.split(",")[0])),we=lt in Qn){if(this.styles.save(lt),$t=E,mt==="string"&&E.substring(0,6)==="var(--"){if((E=ii(o,E.substring(4,E.indexOf(")")))).substring(0,5)==="calc("){var _n=o.style.perspective;o.style.perspective=E,E=ii(o,"perspective"),_n?o.style.perspective=_n:Fi(o,"perspective")}k=parseFloat(E)}if(jt||((se=o._gsap).renderTransform&&!d.parseTransform||Ms(o,d.parseTransform),Ht=d.smoothOrigin!==!1&&se.smooth,(jt=this._pt=new ie(this._pt,fe,Xn,0,1,se.renderTransform,se,0,-1)).dep=1),lt==="scale")this._pt=new ie(this._pt,se,"scaleY",se.scaleY,(te?D(se.scaleY,te+k):k)-se.scaleY||0,Rr),this._pt.u=0,Gt.push("scaleY",lt),lt+="X";else{if(lt==="transformOrigin"){oe.push(Bi,0,fe[Bi]),E=vo(E),se.svg?gn(o,E,0,Ht,0,this):((Qt=parseFloat(E.split(" ")[2])||0)!==se.zOrigin&&Ys(this,se,"zOrigin",se.zOrigin,Qt),Ys(this,fe,lt,ea(P),ea(E)));continue}if(lt==="svgOrigin"){gn(o,E,1,Ht,0,this);continue}if(lt in Vo){Nr(this,se,lt,X,te?D(X,te+E):E);continue}if(lt==="smoothOrigin"){Ys(this,se,"smooth",se.smooth,E);continue}if(lt==="force3D"){se[lt]=E;continue}if(lt==="transform"){es(this,E,o);continue}}}else lt in fe||(lt=$s(lt)||lt);if(we||(k||k===0)&&(X||X===0)&&!Kn.test(E)&&lt in fe)k=k||0,(Pt=(P+"").substr((X+"").length))!==(Qt=it(E)||(lt in qe.units?qe.units[lt]:Pt))&&(X=ys(o,lt,P,Qt)),this._pt=new ie(this._pt,we?se:fe,lt,X,(te?D(X,te+k):k)-X,we||Qt!=="px"&&lt!=="zIndex"||d.autoRound===!1?Rr:Ei),this._pt.u=Qt||0,we&&$t!==E?(this._pt.b=P,this._pt.e=$t,this._pt.r=er):Pt!==Qt&&Qt!=="%"&&(this._pt.b=P,this._pt.r=Pr);else if(lt in fe)_o.call(this,o,lt,P,te?te+E:E);else if(lt in o)this.add(o,lt,P||o[lt],te?te+E:E,M,S);else if(lt!=="parseTransform"){g(lt,E);continue}we||(lt in fe?oe.push(lt,0,fe[lt]):typeof o[lt]=="function"?oe.push(lt,2,o[lt]()):oe.push(lt,1,P||o[lt])),Gt.push(lt)}}Yt&&kt(this)},render:function(o,d){if(d.tween._time||!rr())for(var p=d._pt;p;)p.r(o,p.d),p=p._next;else d.styles.revert()},get:Ks,aliases:bi,getSetter:function(o,d,p){var M=bi[d];return M&&M.indexOf(",")<0&&(d=M),d in Qn&&d!==Bi&&(o._gsap.x||Ks(o,"x"))?p&&Ur===p?d==="scale"?vs:Ir:(Ur=p||{})&&(d==="scale"?xs:nr):o.style&&!a(o.style[d])?Hi:~d.indexOf("-")?nn:zo(o,d)},core:{_removeProperty:Fi,_getMatrix:Xi}};pi.utils.checkPrefix=$s,pi.core.getStyleSaver=Lr,Gl=N((xo="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(yo="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(h){Qn[h]=1}),N(yo,function(h){qe.units[h]="deg",Vo[h]=1}),bi[Gl[13]]=xo+","+yo,N("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(h){var o=h.split(":");bi[o[1]]=Gl[o[0]]}),N("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(h){qe.units[h]="px"}),pi.registerPlugin(Ga);var Kd=pi.registerPlugin(Ga)||pi,q0=Kd.core.Tween;i.Back=be,i.Bounce=Ue,i.CSSPlugin=Ga,i.Circ=Pn,i.Cubic=Ai,i.Elastic=Ii,i.Expo=Rn,i.Linear=Zs,i.Power0=Rt,i.Power1=Qr,i.Power2=Va,i.Power3=qi,i.Power4=ks,i.Quad=Js,i.Quart=ya,i.Quint=Ce,i.Sine=Tn,i.SteppedEase=ke,i.Strong=ei,i.TimelineLite=Ji,i.TimelineMax=Ji,i.TweenLite=Ui,i.TweenMax=q0,i.default=Kd,i.gsap=Kd,typeof window>"u"||window!==i?Object.defineProperty(i,"__esModule",{value:!0}):delete i.default})});var w0=Wp((Ud,b0)=>{/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */(function(i,t){typeof Ud=="object"&&typeof b0<"u"?t(Ud):typeof define=="function"&&define.amd?define(["exports"],t):t((i=i||self).window=i.window||{})})(Ud,function(i){"use strict";function t(F,U){for(var z=0;z<U.length;z++){var nt=U[z];nt.enumerable=nt.enumerable||!1,nt.configurable=!0,"value"in nt&&(nt.writable=!0),Object.defineProperty(F,nt.key,nt)}}function e(){return y||typeof window<"u"&&(y=window.gsap)&&y.registerPlugin&&y}function n(F,U){return~st.indexOf(F)&&st[st.indexOf(F)+1][U]}function s(F){return!!~O.indexOf(F)}function r(F,U,z,nt,ct){return F.addEventListener(U,z,{passive:nt!==!1,capture:!!ct})}function a(F,U,z,nt){return F.removeEventListener(U,z,!!nt)}function l(){return G&&G.isPressed||J.cache++}function c(F,U){function z(nt){if(nt||nt===0){ht&&R.history.scrollRestoration!=="manual"&&(R.history.scrollRestoration="manual");var ct=G&&G.isPressed;nt=z.v=Math.round(nt)||(G&&G.iOS?1:0),F(nt),z.cacheID=J.cache,ct&&gt("ss",nt)}else(U||J.cache!==z.cacheID||gt("ref"))&&(z.cacheID=J.cache,z.v=F());return z.v+z.offset}return z.offset=0,F&&z}function u(F,U){return(U&&U._ctx&&U._ctx.selector||y.utils.toArray)(F)[0]||(typeof F=="string"&&y.config().nullTargetWarn!==!1?console.warn("Element not found:",F):null)}function f(F,U){var z=U.s,nt=U.sc;s(F)&&(F=N.scrollingElement||C);var ct=J.indexOf(F),Lt=nt===Wt.sc?1:2;~ct||(ct=J.push(F)-1),J[ct+Lt]||r(F,"scroll",l);var kt=J[ct+Lt],ie=kt||(J[ct+Lt]=c(n(F,z),!0)||(s(F)?nt:c(function(Ne){return arguments.length?F[z]=Ne:F[z]})));return ie.target=F,kt||(ie.smooth=y.getProperty(F,"scrollBehavior")==="smooth"),ie}function _(F,U,z){function nt(hn,Sn){var We=$();Sn||Ne<We-kt?(Lt=ct,ct=hn,ie=kt,kt=We):z?ct+=hn:ct=Lt+(hn-Lt)/(We-ie)*(kt-ie)}var ct=F,Lt=F,kt=$(),ie=kt,Ne=U||50,ze=Math.max(500,3*Ne);return{update:nt,reset:function(){Lt=ct=z?0:ct,ie=kt=0},getVelocity:function(Sn){var We=ie,bn=Lt,li=$();return!Sn&&Sn!==0||Sn===ct||nt(Sn),kt===ie||ze<li-ie?0:(ct+(z?bn:-bn))/((z?li:kt)-We)*1e3}}}function g(F,U){return U&&!F._gsapAllow&&F.cancelable!==!1&&F.preventDefault(),F.changedTouches?F.changedTouches[0]:F}function m(F){var U=Math.max.apply(Math,F),z=Math.min.apply(Math,F);return Math.abs(U)>=Math.abs(z)?U:z}function x(){(I=y.core.globals().ScrollTrigger)&&I.core&&(function(){var U=I.core,z=U.bridge||{},nt=U._scrollers,ct=U._proxies;nt.push.apply(nt,J),ct.push.apply(ct,st),J=nt,st=ct,gt=function(kt,ie){return z[kt](ie)}})()}function w(F){return y=F||e(),!v&&y&&typeof document<"u"&&document.body&&(R=window,C=(N=document).documentElement,B=N.body,O=[R,N,C,B],y.utils.clamp,Q=y.core.context||function(){},b="onpointerenter"in B?"pointer":"mouse",D=re.isTouch=R.matchMedia&&R.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in R||0<navigator.maxTouchPoints||0<navigator.msMaxTouchPoints?2:0,Z=re.eventTypes=("ontouchstart"in C?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in C?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ht=0},500),v=1),I||x(),v}var y,v,R,N,C,B,D,b,I,O,G,Z,Q,ht=1,W=[],J=[],st=[],$=Date.now,gt=function(U,z){return z},at="scrollLeft",wt="scrollTop",Et={s:at,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:c(function(F){return arguments.length?R.scrollTo(F,Wt.sc()):R.pageXOffset||N[at]||C[at]||B[at]||0})},Wt={s:wt,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Et,sc:c(function(F){return arguments.length?R.scrollTo(Et.sc(),F):R.pageYOffset||N[wt]||C[wt]||B[wt]||0})};Et.op=Wt,J.cache=0;var re=(xt.prototype.init=function(U){v||w(y)||console.warn("Please gsap.registerPlugin(Observer)"),I||x();var z=U.tolerance,nt=U.dragMinimum,ct=U.type,Lt=U.target,kt=U.lineHeight,ie=U.debounce,Ne=U.preventDefault,ze=U.onStop,hn=U.onStopDelay,Sn=U.ignore,We=U.wheelSpeed,bn=U.event,li=U.onDragStart,gs=U.onDragEnd,Cn=U.onDrag,fi=U.onPress,Pi=U.onRelease,Vi=U.onRight,Dn=U.onLeft,In=U.onUp,Gi=U.onDown,hs=U.onChangeX,Es=U.onChangeY,pi=U.onChange,Rr=U.onToggleX,ts=U.onToggleY,Pr=U.onHover,er=U.onHoverEnd,Ei=U.onMove,_s=U.ignoreCheck,mi=U.isNormalizer,Hi=U.onGestureStart,nn=U.onGestureEnd,Ir=U.onWheel,vs=U.onEnable,xs=U.onDisable,nr=U.onClick,pr=U.scrollSpeed,ir=U.capture,Kr=U.allowClicks,Lr=U.lockAxis,sr=U.onLockAxis;function ii(){return Js=$()}function qs(Ce,ei){return(Nt.event=Ce)&&Sn&&(function(be,ke){for(var Ue=ke.length;Ue--;)if(ke[Ue]===be||ke[Ue].contains(be))return!0;return!1})(Ce.target,Sn)||ei&&Qr&&Ce.pointerType!=="touch"||_s&&_s(Ce,ei)}function Dr(){var Ce=Nt.deltaX=m(ks),ei=Nt.deltaY=m(Zs),Ii=Math.abs(Ce)>=z,be=Math.abs(ei)>=z;pi&&(Ii||be)&&pi(Nt,Ce,ei,ks,Zs),Ii&&(Vi&&0<Nt.deltaX&&Vi(Nt),Dn&&Nt.deltaX<0&&Dn(Nt),hs&&hs(Nt),Rr&&Nt.deltaX<0!=Oi<0&&Rr(Nt),Oi=Nt.deltaX,ks[0]=ks[1]=ks[2]=0),be&&(Gi&&0<Nt.deltaY&&Gi(Nt),In&&Nt.deltaY<0&&In(Nt),Es&&Es(Nt),ts&&Nt.deltaY<0!=Cs<0&&ts(Nt),Cs=Nt.deltaY,Zs[0]=Zs[1]=Zs[2]=0),(Nr||As)&&(Ei&&Ei(Nt),As&&(li&&As===1&&li(Nt),Cn&&Cn(Nt),As=0),Nr=!1),es&&!(es=!1)&&sr&&sr(Nt),Ze&&(Ir(Nt),Ze=!1),Xi=0}function jr(Ce,ei,Ii){ks[Ii]+=Ce,Zs[Ii]+=ei,Nt._vx.update(Ce),Nt._vy.update(ei),ie?Xi=Xi||requestAnimationFrame(Dr):Dr()}function Wi(Ce,ei){Lr&&!Vn&&(Nt.axis=Vn=Math.abs(Ce)>Math.abs(ei)?"x":"y",es=!0),Vn!=="y"&&(ks[2]+=Ce,Nt._vx.update(Ce,!0)),Vn!=="x"&&(Zs[2]+=ei,Nt._vy.update(ei,!0)),ie?Xi=Xi||requestAnimationFrame(Dr):Dr()}function sn(Ce){if(!qs(Ce,1)){var ei=(Ce=g(Ce,Ne)).clientX,Ii=Ce.clientY,be=ei-Nt.x,ke=Ii-Nt.y,Ue=Nt.isDragging;Nt.x=ei,Nt.y=Ii,(Ue||(be||ke)&&(Math.abs(Nt.startX-ei)>=nt||Math.abs(Nt.startY-Ii)>=nt))&&(As=As||(Ue?2:1),Ue||(Nt.isDragging=!0),Wi(be,ke))}}function Fi(Ce){return Ce.touches&&1<Ce.touches.length&&(Nt.isGesturing=!0)&&Hi(Ce,Nt.isDragging)}function Ys(){return(Nt.isGesturing=!1)||nn(Nt)}function ys(Ce){if(!qs(Ce)){var ei=Ur(),Ii=rr();jr((ei-xa)*pr,(Ii-Rt)*pr,1),xa=ei,Rt=Ii,ze&&gn.restart(!0)}}function _o(Ce){if(!qs(Ce)){Ce=g(Ce,Ne),Ir&&(Ze=!0);var ei=(Ce.deltaMode===1?kt:Ce.deltaMode===2?R.innerHeight:1)*We;jr(Ce.deltaX*ei,Ce.deltaY*ei,0),ze&&!mi&&gn.restart(!0)}}function vo(Ce){if(!qs(Ce)){var ei=Ce.clientX,Ii=Ce.clientY,be=ei-Nt.x,ke=Ii-Nt.y;Nt.x=ei,Nt.y=Ii,Nr=!0,ze&&gn.restart(!0),(be||ke)&&Wi(be,ke)}}function ka(Ce){Nt.event=Ce,Pr(Nt)}function ci(Ce){Nt.event=Ce,er(Nt)}function va(Ce){return qs(Ce)||g(Ce,Ne)&&nr(Nt)}this.target=Lt=u(Lt)||C,this.vars=U,Sn=Sn&&y.utils.toArray(Sn),z=z||1e-9,nt=nt||0,We=We||1,pr=pr||1,ct=ct||"wheel,touch,pointer",ie=ie!==!1,kt=kt||parseFloat(R.getComputedStyle(B).lineHeight)||22;var Xi,gn,As,Nr,Ze,es,Vn,Nt=this,Oi=0,Cs=0,us=U.passive||!Ne&&U.passive!==!1,Ur=f(Lt,Et),rr=f(Lt,Wt),xa=Ur(),Rt=rr(),Qr=~ct.indexOf("touch")&&!~ct.indexOf("pointer")&&Z[0]==="pointerdown",Va=s(Lt),qi=Lt.ownerDocument||N,ks=[0,0,0],Zs=[0,0,0],Js=0,Ai=Nt.onPress=function(Ce){qs(Ce,1)||Ce&&Ce.button||(Nt.axis=Vn=null,gn.pause(),Nt.isPressed=!0,Ce=g(Ce),Oi=Cs=0,Nt.startX=Nt.x=Ce.clientX,Nt.startY=Nt.y=Ce.clientY,Nt._vx.reset(),Nt._vy.reset(),r(mi?Lt:qi,Z[1],sn,us,!0),Nt.deltaX=Nt.deltaY=0,fi&&fi(Nt))},ya=Nt.onRelease=function(Ce){if(!qs(Ce,1)){a(mi?Lt:qi,Z[1],sn,!0);var ei=!isNaN(Nt.y-Nt.startY),Ii=Nt.isDragging,be=Ii&&(3<Math.abs(Nt.x-Nt.startX)||3<Math.abs(Nt.y-Nt.startY)),ke=g(Ce);!be&&ei&&(Nt._vx.reset(),Nt._vy.reset(),Ne&&Kr&&y.delayedCall(.08,function(){if(300<$()-Js&&!Ce.defaultPrevented){if(Ce.target.click)Ce.target.click();else if(qi.createEvent){var Ue=qi.createEvent("MouseEvents");Ue.initMouseEvent("click",!0,!0,R,1,ke.screenX,ke.screenY,ke.clientX,ke.clientY,!1,!1,!1,!1,0,null),Ce.target.dispatchEvent(Ue)}}})),Nt.isDragging=Nt.isGesturing=Nt.isPressed=!1,ze&&Ii&&!mi&&gn.restart(!0),As&&Dr(),gs&&Ii&&gs(Nt),Pi&&Pi(Nt,be)}};gn=Nt._dc=y.delayedCall(hn||.25,function(){Nt._vx.reset(),Nt._vy.reset(),gn.pause(),ze&&ze(Nt)}).pause(),Nt.deltaX=Nt.deltaY=0,Nt._vx=_(0,50,!0),Nt._vy=_(0,50,!0),Nt.scrollX=Ur,Nt.scrollY=rr,Nt.isDragging=Nt.isGesturing=Nt.isPressed=!1,Q(this),Nt.enable=function(Ce){return Nt.isEnabled||(r(Va?qi:Lt,"scroll",l),0<=ct.indexOf("scroll")&&r(Va?qi:Lt,"scroll",ys,us,ir),0<=ct.indexOf("wheel")&&r(Lt,"wheel",_o,us,ir),(0<=ct.indexOf("touch")&&D||0<=ct.indexOf("pointer"))&&(r(Lt,Z[0],Ai,us,ir),r(qi,Z[2],ya),r(qi,Z[3],ya),Kr&&r(Lt,"click",ii,!0,!0),nr&&r(Lt,"click",va),Hi&&r(qi,"gesturestart",Fi),nn&&r(qi,"gestureend",Ys),Pr&&r(Lt,b+"enter",ka),er&&r(Lt,b+"leave",ci),Ei&&r(Lt,b+"move",vo)),Nt.isEnabled=!0,Nt.isDragging=Nt.isGesturing=Nt.isPressed=Nr=As=!1,Nt._vx.reset(),Nt._vy.reset(),xa=Ur(),Rt=rr(),Ce&&Ce.type&&Ai(Ce),vs&&vs(Nt)),Nt},Nt.disable=function(){Nt.isEnabled&&(W.filter(function(Ce){return Ce!==Nt&&s(Ce.target)}).length||a(Va?qi:Lt,"scroll",l),Nt.isPressed&&(Nt._vx.reset(),Nt._vy.reset(),a(mi?Lt:qi,Z[1],sn,!0)),a(Va?qi:Lt,"scroll",ys,ir),a(Lt,"wheel",_o,ir),a(Lt,Z[0],Ai,ir),a(qi,Z[2],ya),a(qi,Z[3],ya),a(Lt,"click",ii,!0),a(Lt,"click",va),a(qi,"gesturestart",Fi),a(qi,"gestureend",Ys),a(Lt,b+"enter",ka),a(Lt,b+"leave",ci),a(Lt,b+"move",vo),Nt.isEnabled=Nt.isPressed=Nt.isDragging=!1,xs&&xs(Nt))},Nt.kill=Nt.revert=function(){Nt.disable();var Ce=W.indexOf(Nt);0<=Ce&&W.splice(Ce,1),G===Nt&&(G=0)},W.push(Nt),mi&&s(Lt)&&(G=Nt),Nt.enable(bn)},(function(U,z,nt){return z&&t(U.prototype,z),nt&&t(U,nt),U})(xt,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),xt);function xt(F){this.init(F)}re.version="3.15.1",re.create=function(F){return new re(F)},re.register=w,re.getAll=function(){return W.slice()},re.getById=function(F){return W.filter(function(U){return U.vars.id===F})[0]},e()&&y.registerPlugin(re);function Zt(F,U,z){var nt=xe(F)&&(F.substr(0,6)==="clamp("||-1<F.indexOf("max"));return(z["_"+U+"Clamp"]=nt)?F.substr(6,F.length-7):F}function le(F,U){return!U||xe(F)&&F.substr(0,6)==="clamp("?F:"clamp("+F+")"}function me(){return qe=1}function ce(){return qe=0}function Se(F){return F}function rn(F){return Math.round(1e5*F)/1e5||0}function Oe(){return typeof window<"u"}function It(){return ut||Oe()&&(ut=window.gsap)&&ut.registerPlugin&&ut}function Ft(F){return!!~_e.indexOf(F)}function it(F){return(F==="Height"?he:Dt["inner"+F])||ye["client"+F]||Jt["client"+F]}function vt(F){return n(F,"getBoundingClientRect")||(Ft(F)?function(){return za.width=Dt.innerWidth,za.height=he,za}:function(){return Os(F)})}function At(F,U){var z=U.s,nt=U.d2,ct=U.d,Lt=U.a;return Math.max(0,(z="scroll"+nt)&&(Lt=n(F,z))?Lt()-vt(F)()[ct]:Ft(F)?(ye[z]||Jt[z])-it(nt):F[z]-F["offset"+nt])}function Vt(F,U){for(var z=0;z<Un.length;z+=3)U&&!~U.indexOf(Un[z+1])||F(Un[z],Un[z+1],Un[z+2])}function zt(F){return typeof F=="function"}function Ee(F){return typeof F=="number"}function de(F){return typeof F=="object"}function Fe(F,U,z){return F&&F.progress(U?0:1)&&z&&F.pause()}function Ge(F,U,z){if(F.enabled){var nt=F._ctx?F._ctx.add(function(){return U(F,z)}):U(F,z);nt&&nt.totalTime&&(F.callbackAnimation=nt)}}function De(F){return Dt.getComputedStyle(F.nodeType===Node.DOCUMENT_NODE?F.scrollingElement:F)}function K(F,U){for(var z in U)z in F||(F[z]=U[z]);return F}function un(F,U){var z=U.d2;return F["offset"+z]||F["client"+z]||0}function tn(F){var U,z=[],nt=F.labels,ct=F.duration();for(U in nt)z.push(nt[U]/ct);return z}function Bn(F){var U=ut.utils.snap(F),z=Array.isArray(F)&&F.slice(0).sort(function(nt,ct){return nt-ct});return z?function(nt,ct,Lt){var kt;if(Lt===void 0&&(Lt=.001),!ct)return U(nt);if(0<ct){for(nt-=Lt,kt=0;kt<z.length;kt++)if(z[kt]>=nt)return z[kt];return z[kt-1]}for(kt=z.length,nt+=Lt;kt--;)if(z[kt]<=nt)return z[kt];return z[0]}:function(nt,ct,Lt){Lt===void 0&&(Lt=.001);var kt=U(nt);return!ct||Math.abs(kt-nt)<Lt||kt-nt<0==ct<0?kt:U(ct<0?nt-F:nt+F)}}function Kt(F,U,z,nt){return z.split(",").forEach(function(ct){return F(U,ct,nt)})}function ln(F,U,z,nt,ct){return F.addEventListener(U,z,{passive:!nt,capture:!!ct})}function ge(F,U,z,nt){return F.removeEventListener(U,z,!!nt)}function He(F,U,z){(z=z&&z.wheelHandler)&&(F(U,"wheel",z),F(U,"touchmove",z))}function V(F,U){if(xe(F)){var z=F.indexOf("="),nt=~z?(F.charAt(z-1)+1)*parseFloat(F.substr(z+1)):0;~z&&(F.indexOf("%")>z&&(nt*=U/100),F=F.substr(0,z-1)),F=nt+(F in cs?cs[F]*U:~F.indexOf("%")?parseFloat(F)*U/100:parseFloat(F)||0)}return F}function A(F,U,z,nt,ct,Lt,kt,ie){var Ne=ct.startColor,ze=ct.endColor,hn=ct.fontSize,Sn=ct.indent,We=ct.fontWeight,bn=Ut.createElement("div"),li=Ft(z)||n(z,"pinType")==="fixed",gs=F.indexOf("scroller")!==-1,Cn=li?Jt:z.tagName==="IFRAME"?z.contentDocument.body:z,fi=F.indexOf("start")!==-1,Pi=fi?Ne:ze,Vi="border-color:"+Pi+";font-size:"+hn+";color:"+Pi+";font-weight:"+We+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return Vi+="position:"+((gs||ie)&&li?"fixed;":"absolute;"),!gs&&!ie&&li||(Vi+=(nt===Wt?Fn:ls)+":"+(Lt+parseFloat(Sn))+"px;"),kt&&(Vi+="box-sizing:border-box;text-align:left;width:"+kt.offsetWidth+"px;"),bn._isStart=fi,bn.setAttribute("class","gsap-marker-"+F+(U?" marker-"+U:"")),bn.style.cssText=Vi,bn.innerText=U||U===0?F+"-"+U:F,Cn.children[0]?Cn.insertBefore(bn,Cn.children[0]):Cn.appendChild(bn),bn._offset=bn["offset"+nt.op.d2],Cr(bn,0,nt,fi),bn}function pt(){return 34<mn()-Ye&&(ve=ve||requestAnimationFrame(fr))}function Xt(){xi&&xi.isPressed&&!(xi.startX>Jt.clientWidth)||(J.cache++,xi?ve=ve||requestAnimationFrame(fr):fr(),Ye||Bs("scrollStart"),Ye=mn())}function Ot(){L=Dt.innerWidth,ri=Dt.innerHeight}function ne(F){J.cache++,F!==!0&&(dn||Er||Ut.fullscreenElement||Ut.webkitFullscreenElement||tr&&L===Dt.innerWidth&&!(Math.abs(Dt.innerHeight-ri)>.25*Dt.innerHeight))||Ve.restart(!0)}function qt(){return ge(An,"scrollEnd",qt)||kn(!0)}function Mt(F){for(var U=0;U<ms.length;U+=5)(!F||ms[U+4]&&ms[U+4].query===F)&&(ms[U].style.cssText=ms[U+1],ms[U].getBBox&&ms[U].setAttribute("transform",ms[U+2]||""),ms[U+3].uncache=1)}function Tt(){J.cache++,J.forEach(function(F){return zt(F)&&(F.rec=F())})}function ee(F,U){var z;for(fn=0;fn<Ae.length;fn++)!(z=Ae[fn])||U&&z._ctx!==U||(F?z.kill(1):z.revert(!0,!0));Te=!0,U&&Mt(U),U||Bs("revert")}function T(F,U){J.cache++,!U&&Be||J.forEach(function(z){return zt(z)&&z.cacheID++&&(z.rec=0)}),xe(F)&&(dt=F,Dt.history.scrollRestoration!==F&&(Dt.history.scrollRestoration=F))}function H(){Jt.appendChild(ft),he=!xi&&ft.offsetHeight||Dt.innerHeight,Jt.removeChild(ft)}function q(F){return $e(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(U){return U.style.display=F?"none":"block"})}function et(F,U,z,nt){if(!F._gsap.swappedIn){for(var ct,Lt=Ji.length,kt=U.style,ie=F.style;Lt--;)kt[ct=Ji[Lt]]=z[ct];kt.position=z.position==="absolute"?"absolute":"relative",z.display==="inline"&&(kt.display="inline-block"),ie[ls]=ie[Fn]="auto",kt.flexBasis=z.flexBasis||"auto",kt.overflow="visible",kt.boxSizing="border-box",kt[ti]=un(F,Et)+en,kt[ps]=un(F,Wt)+en,kt[Mn]=ie[On]=ie.top=ie.left="0",zs(nt),ie[ti]=ie.maxWidth=z[ti],ie[ps]=ie.maxHeight=z[ps],ie[Mn]=z[Mn],F.parentNode!==U&&(F.parentNode.insertBefore(U,F),U.appendChild(F)),F._gsap.swappedIn=!0}}function Y(F){for(var U=fo.length,z=F.style,nt=[],ct=0;ct<U;ct++)nt.push(fo[ct],z[fo[ct]]);return nt.t=F,nt}function rt(F,U,z,nt,ct,Lt,kt,ie,Ne,ze,hn,Sn,We,bn){zt(F)&&(F=F(ie)),xe(F)&&F.substr(0,3)==="max"&&(F=Sn+(F.charAt(4)==="="?V("0"+F.substr(3),z):0));var li,gs,Cn,fi=We?We.time():0;if(We&&We.seek(0),isNaN(F)||(F=+F),Ee(F))We&&(F=ut.utils.mapRange(We.scrollTrigger.start,We.scrollTrigger.end,0,Sn,F)),kt&&Cr(kt,z,nt,!0);else{zt(U)&&(U=U(ie));var Pi,Vi,Dn,In,Gi=(F||"0").split(" ");Cn=u(U,ie)||Jt,(Pi=Os(Cn)||{})&&(Pi.left||Pi.top)||De(Cn).display!=="none"||(In=Cn.style.display,Cn.style.display="block",Pi=Os(Cn),In?Cn.style.display=In:Cn.style.removeProperty("display")),Vi=V(Gi[0],Pi[nt.d]),Dn=V(Gi[1]||"0",z),F=Pi[nt.p]-Ne[nt.p]-ze+Vi+ct-Dn,kt&&Cr(kt,Dn,nt,z-Dn<20||kt._isStart&&20<Dn),z-=z-Dn}if(bn&&(ie[bn]=F||-.001,F<0&&(F=0)),Lt){var hs=F+z,Es=Lt._isStart;li="scroll"+nt.d2,Cr(Lt,hs,nt,Es&&20<hs||!Es&&(hn?Math.max(Jt[li],ye[li]):Lt.parentNode[li])<=hs+1),hn&&(Ne=Os(kt),hn&&(Lt.style[nt.op.p]=Ne[nt.op.p]-nt.op.m-Lt._offset+en))}return We&&Cn&&(li=Os(Cn),We.seek(Sn),gs=Os(Cn),We._caScrollDist=li[nt.p]-gs[nt.p],F=F/We._caScrollDist*Sn),We&&We.seek(fi),We?F:Math.round(F)}function _t(F,U,z,nt){if(F.parentNode!==U){var ct,Lt,kt=F.style;if(U===Jt){for(ct in F._stOrig=kt.cssText,Lt=De(F))+ct||Bl.test(ct)||!Lt[ct]||typeof kt[ct]!="string"||ct==="0"||(kt[ct]=Lt[ct]);kt.top=z,kt.left=nt}else kt.cssText=F._stOrig;ut.core.getCache(F).uncache=1,U.appendChild(F)}}function Ct(F,U,z){var nt=U,ct=nt;return function(Lt){var kt=Math.round(F());return kt!==nt&&kt!==ct&&3<Math.abs(kt-nt)&&3<Math.abs(kt-ct)&&(Lt=kt,z&&z()),ct=nt,nt=Math.round(Lt)}}function ot(F,U,z){var nt={};nt[U.p]="+="+z,ut.set(F,nt)}function bt(F,U){function z(Lt,kt,ie,Ne,ze){var hn=z.tween,Sn=kt.onComplete,We={};ie=ie||nt();var bn=Ct(nt,ie,function(){hn.kill(),z.tween=0});return ze=Ne&&ze||0,Ne=Ne||Lt-ie,hn&&hn.kill(),kt[ct]=Lt,kt.inherit=!1,(kt.modifiers=We)[ct]=function(){return bn(ie+Ne*hn.ratio+ze*hn.ratio*hn.ratio)},kt.onUpdate=function(){J.cache++,z.tween&&fr()},kt.onComplete=function(){z.tween=0,Sn&&Sn.call(hn)},hn=z.tween=ut.to(F,kt)}var nt=f(F,U),ct="_scroll"+U.p2;return(F[ct]=nt).wheelHandler=function(){return z.tween&&z.tween.kill()&&(z.tween=0)},ln(F,"wheel",nt.wheelHandler),An.isTouch&&ln(F,"touchmove",nt.wheelHandler),z}var ut,Bt,Dt,Ut,ye,Jt,_e,Ve,$e,Pe,pe,an,dn,qe,zn,fn,cn,Zi,Un,Qi,Ni,Er,xi,tr,ri,L,j,St,dt,ft,he,Te,ue,Me,ve,Be,wn,Le,xn=1,mn=Date.now,Jn=mn(),Ye=0,yi=0,xe=function(U){return typeof U=="string"},ui=Math.abs,Fn="right",ls="bottom",ti="width",ps="height",Ts="Right",Mi="Left",yn="Top",di="Bottom",Mn="padding",On="margin",Hn="Width",Xs="Height",en="px",Os=function(U,z){var nt=z&&De(U)[zn]!=="matrix(1, 0, 0, 1, 0, 0)"&&ut.to(U,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),ct=U.getBoundingClientRect?U.getBoundingClientRect():U.scrollingElement.getBoundingClientRect();return nt&&nt.progress(0).kill(),ct},Ar={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Fo={toggleActions:"play",anticipatePin:0},cs={top:0,left:0,center:.5,bottom:1,right:1},Cr=function(U,z,nt,ct){var Lt={display:"block"},kt=nt[ct?"os2":"p2"],ie=nt[ct?"p2":"os2"];U._isFlipped=ct,Lt[nt.a+"Percent"]=ct?-100:0,Lt[nt.a]=ct?"1px":0,Lt["border"+kt+Hn]=1,Lt["border"+ie+Hn]=0,Lt[nt.p]=z+"px",ut.set(U,Lt)},Ae=[],Ol={},_a={},qd=[],Bs=function(U){return _a[U]&&_a[U].map(function(z){return z()})||qd},ms=[],Jr=0,kn=function(U,z){if(ye=Ut.documentElement,Jt=Ut.body,_e=[Dt,Ut,ye,Jt],!Ye||U||Te){H(),Be=An.isRefreshing=!0,Te||Tt();var nt=Bs("refreshInit");Qi&&An.sort(),z||ee(),J.forEach(function(ct){zt(ct)&&(ct.smooth&&(ct.target.style.scrollBehavior="auto"),ct(0))}),Ae.slice(0).forEach(function(ct){return ct.refresh()}),Te=!1,Ae.forEach(function(ct){if(ct._subPinOffset&&ct.pin){var Lt=ct.vars.horizontal?"offsetWidth":"offsetHeight",kt=ct.pin[Lt];ct.revert(!0,1),ct.adjustPinSpacing(ct.pin[Lt]-kt),ct.refresh()}}),ue=1,q(!0),Ae.forEach(function(ct){var Lt=At(ct.scroller,ct._dir),kt=ct.vars.end==="max"||ct._endClamp&&ct.end>Lt,ie=ct._startClamp&&ct.start>=Lt;(kt||ie)&&ct.setPositions(ie?Lt-1:ct.start,kt?Math.max(ie?Lt:ct.start+1,Lt):ct.end,!0)}),q(!1),ue=0,nt.forEach(function(ct){return ct&&ct.render&&ct.render(-1)}),J.forEach(function(ct){zt(ct)&&(ct.smooth&&requestAnimationFrame(function(){return ct.target.style.scrollBehavior="smooth"}),ct.rec&&ct(ct.rec))}),T(dt,1),Ve.pause(),Jr++,fr(Be=2),Ae.forEach(function(ct){return zt(ct.vars.onRefresh)&&ct.vars.onRefresh(ct)}),Be=An.isRefreshing=!1,Bs("refresh")}else ln(An,"scrollEnd",qt)},Oo=0,$r=1,fr=function(U){if(U===2||!Be&&!Te){An.isUpdating=!0,Le&&Le.update(0);var z=Ae.length,nt=mn(),ct=50<=nt-Jn,Lt=z&&Ae[0].scroll();if($r=Lt<Oo?-1:1,Be||(Oo=Lt),ct&&(Ye&&!qe&&200<nt-Ye&&(Ye=0,Bs("scrollEnd")),pe=Jn,Jn=nt),$r<0){for(fn=z;0<fn--;)Ae[fn]&&Ae[fn].update(0,ct);$r=1}else for(fn=0;fn<z;fn++)Ae[fn]&&Ae[fn].update(0,ct);An.isUpdating=!1}ve=0},Ji=["left","top",ls,Fn,On+di,On+Ts,On+yn,On+Mi,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],fo=Ji.concat([ti,ps,"boxSizing","max"+Hn,"max"+Xs,"position",On,Mn,Mn+yn,Mn+Ts,Mn+di,Mn+Mi]),Yd=/([A-Z])/g,zs=function(U){if(U){var z,nt,ct=U.t.style,Lt=U.length,kt=0;for((U.t._gsap||ut.core.getCache(U.t)).uncache=1;kt<Lt;kt+=2)nt=U[kt+1],z=U[kt],nt?ct[z]=nt:ct[z]&&ct.removeProperty(z.replace(Yd,"-$1").toLowerCase())}},za={left:0,top:0},Bl=/(webkit|moz|length|cssText|inset)/i,An=(oi.prototype.init=function(U,z){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),yi){var nt,ct,Lt,kt,ie,Ne,ze,hn,Sn,We,bn,li,gs,Cn,fi,Pi,Vi,Dn,In,Gi,hs,Es,pi,Rr,ts,Pr,er,Ei,_s,mi,Hi,nn,Ir,vs,xs,nr,pr,ir,Kr,Lr=(U=K(xe(U)||Ee(U)||U.nodeType?{trigger:U}:U,Fo)).onUpdate,sr=U.toggleClass,ii=U.id,qs=U.onToggle,Dr=U.onRefresh,jr=U.scrub,Wi=U.trigger,sn=U.pin,Fi=U.pinSpacing,Ys=U.invalidateOnRefresh,ys=U.anticipatePin,_o=U.onScrubComplete,vo=U.onSnapComplete,ka=U.once,ci=U.snap,va=U.pinReparent,Xi=U.pinSpacer,gn=U.containerAnimation,As=U.fastScrollEnd,Nr=U.preventOverlaps,Ze=U.horizontal||U.containerAnimation&&U.horizontal!==!1?Et:Wt,es=!jr&&jr!==0,Vn=u(U.scroller||Dt),Nt=ut.core.getCache(Vn),Oi=Ft(Vn),Cs=("pinType"in U?U.pinType:n(Vn,"pinType")||Oi&&"fixed")==="fixed",us=[U.onEnter,U.onLeave,U.onEnterBack,U.onLeaveBack],Ur=es&&U.toggleActions.split(" "),rr="markers"in U?U.markers:Fo.markers,xa=Oi?0:parseFloat(De(Vn)["border"+Ze.p2+Hn])||0,Rt=this,Qr=U.onRefreshInit&&function(){return U.onRefreshInit(Rt)},Va=(function(ke,Ue,Tn){var Rn=Tn.d,Pn=Tn.d2,Qn=Tn.a;return(Qn=n(ke,"getBoundingClientRect"))?function(){return Qn()[Rn]}:function(){return(Ue?it(Pn):ke["client"+Pn])||0}})(Vn,Oi,Ze),qi=(function(ke,Ue){return!Ue||~st.indexOf(ke)?vt(ke):function(){return za}})(Vn,Oi),ks=0,Zs=0,Js=0,Ai=f(Vn,Ze);if(Rt._startClamp=Rt._endClamp=!1,Rt._dir=Ze,ys*=45,Rt.scroller=Vn,Rt.scroll=gn?gn.time.bind(gn):Ai,kt=Ai(),Te&&Ai.rec==null&&(Ai.rec=kt),Rt.vars=U,z=z||U.animation,"refreshPriority"in U&&(Qi=1,U.refreshPriority===-9999&&(Le=Rt)),Nt.tweenScroll=Nt.tweenScroll||{top:bt(Vn,Wt),left:bt(Vn,Et)},Rt.tweenTo=nt=Nt.tweenScroll[Ze.p],Rt.scrubDuration=function(be){(Ir=Ee(be)&&be)?nn?nn.duration(be):nn=ut.to(z,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ir,paused:!0,onComplete:function(){return _o&&_o(Rt)}}):(nn&&nn.progress(1).kill(),nn=0)},z&&(z.vars.lazy=!1,z._initted&&!Rt.isReverted||z.vars.immediateRender!==!1&&U.immediateRender!==!1&&z.duration()&&z.render(0,!0,!0),Rt.animation=z.pause(),(z.scrollTrigger=Rt).scrubDuration(jr),mi=0,ii=ii||z.vars.id),ci&&(de(ci)&&!ci.push||(ci={snapTo:ci}),"scrollBehavior"in Jt.style&&ut.set(Oi?[Jt,ye]:Vn,{scrollBehavior:"auto"}),J.forEach(function(be){return zt(be)&&be.target===(Oi?Ut.scrollingElement||ye:Vn)&&(be.smooth=!1)}),Lt=zt(ci.snapTo)?ci.snapTo:ci.snapTo==="labels"?(function(ke){return function(Ue){return ut.utils.snap(tn(ke),Ue)}})(z):ci.snapTo==="labelsDirectional"?(function(ke){return function(Ue,Tn){return Bn(tn(ke))(Ue,Tn.direction)}})(z):ci.directional!==!1?function(be,ke){return Bn(ci.snapTo)(be,mn()-Zs<500?0:ke.direction)}:ut.utils.snap(ci.snapTo),vs=ci.duration||{min:.1,max:2},vs=de(vs)?Pe(vs.min,vs.max):Pe(vs,vs),xs=ut.delayedCall(ci.delay||Ir/2||.1,function(){var be=Ai(),ke=mn()-Zs<500,Ue=nt.tween;if(!(ke||Math.abs(Rt.getVelocity())<10)||Ue||qe||ks===be)Rt.isActive&&ks!==be&&xs.restart(!0);else{var Tn,Rn,Pn=(be-Ne)/Cn,Qn=z&&!es?z.totalProgress():Pn,Si=ke?0:(Qn-Hi)/(mn()-pe)*1e3||0,Zn=ut.utils.clamp(-Pn,1-Pn,ui(Si/2)*Si/.185),Wn=Pn+(ci.inertia===!1?0:Zn),hi=ci.onStart,mr=ci.onInterrupt,Kn=ci.onComplete;if(Tn=Lt(Wn,Rt),Ee(Tn)||(Tn=Wn),Rn=Math.max(0,Math.round(Ne+Tn*Cn)),be<=ze&&Ne<=be&&Rn!==be){if(Ue&&!Ue._initted&&Ue.data<=ui(Rn-be))return;ci.inertia===!1&&(Zn=Tn-Pn),nt(Rn,{duration:vs(ui(.185*Math.max(ui(Wn-Qn),ui(Tn-Qn))/Si/.05||0)),ease:ci.ease||"power3",data:ui(Rn-be),onInterrupt:function(){return xs.restart(!0)&&mr&&Ge(Rt,mr)},onComplete:function(){Rt.update(),ks=Ai(),z&&!es&&(nn?nn.resetTo("totalProgress",Tn,z._tTime/z._tDur):z.progress(Tn)),mi=Hi=z&&!es?z.totalProgress():Rt.progress,vo&&vo(Rt),Kn&&Ge(Rt,Kn)}},be,Zn*Cn,Rn-be-Zn*Cn),hi&&Ge(Rt,hi,nt.tween)}}}).pause()),ii&&(Ol[ii]=Rt),Kr=(Kr=(Wi=Rt.trigger=u(Wi||sn!==!0&&sn))&&Wi._gsap&&Wi._gsap.stRevert)&&Kr(Rt),sn=sn===!0?Wi:u(sn),xe(sr)&&(sr={targets:Wi,className:sr}),sn&&(Fi===!1||Fi===On||(Fi=!(!Fi&&sn.parentNode&&sn.parentNode.style&&De(sn.parentNode).display==="flex")&&Mn),Rt.pin=sn,(ct=ut.core.getCache(sn)).spacer?fi=ct.pinState:(Xi&&((Xi=u(Xi))&&!Xi.nodeType&&(Xi=Xi.current||Xi.nativeElement),ct.spacerIsNative=!!Xi,Xi&&(ct.spacerState=Y(Xi))),ct.spacer=Dn=Xi||Ut.createElement("div"),Dn.classList.add("pin-spacer"),ii&&Dn.classList.add("pin-spacer-"+ii),ct.pinState=fi=Y(sn)),U.force3D!==!1&&ut.set(sn,{force3D:!0}),Rt.spacer=Dn=ct.spacer,_s=De(sn),Rr=_s[Fi+Ze.os2],Gi=ut.getProperty(sn),hs=ut.quickSetter(sn,Ze.a,en),et(sn,Dn,_s),Vi=Y(sn)),rr){li=de(rr)?K(rr,Ar):Ar,We=A("scroller-start",ii,Vn,Ze,li,0),bn=A("scroller-end",ii,Vn,Ze,li,0,We),In=We["offset"+Ze.op.d2];var ya=u(n(Vn,"content")||Vn);hn=this.markerStart=A("start",ii,ya,Ze,li,In,0,gn),Sn=this.markerEnd=A("end",ii,ya,Ze,li,In,0,gn),gn&&(ir=ut.quickSetter([hn,Sn],Ze.a,en)),Cs||st.length&&n(Vn,"fixedMarkers")===!0||((function(ke){var Ue=De(ke).position;ke.style.position=Ue==="absolute"||Ue==="fixed"?Ue:"relative"})(Oi?Jt:Vn),ut.set([We,bn],{force3D:!0}),Pr=ut.quickSetter(We,Ze.a,en),Ei=ut.quickSetter(bn,Ze.a,en))}if(gn){var Ce=gn.vars.onUpdate,ei=gn.vars.onUpdateParams;gn.eventCallback("onUpdate",function(){Rt.update(0,0,1),Ce&&Ce.apply(gn,ei||[])})}if(Rt.previous=function(){return Ae[Ae.indexOf(Rt)-1]},Rt.next=function(){return Ae[Ae.indexOf(Rt)+1]},Rt.revert=function(be,ke){if(!ke)return Rt.kill(!0);var Ue=be!==!1||!Rt.enabled,Tn=dn;Ue!==Rt.isReverted&&(Ue&&(nr=Math.max(Ai(),Rt.scroll.rec||0),Js=Rt.progress,pr=z&&z.progress()),hn&&[hn,Sn,We,bn].forEach(function(Rn){return Rn.style.display=Ue?"none":"block"}),Ue&&(dn=Rt).update(Ue),!sn||va&&Rt.isActive||(Ue?(function(Pn,Qn,Si){zs(Si);var Zn=Pn._gsap;if(Zn.spacerIsNative)zs(Zn.spacerState);else if(Pn._gsap.swappedIn){var Wn=Qn.parentNode;Wn&&(Wn.insertBefore(Pn,Qn),Wn.removeChild(Qn))}Pn._gsap.swappedIn=!1})(sn,Dn,fi):et(sn,Dn,De(sn),ts)),Ue||Rt.update(Ue),dn=Tn,Rt.isReverted=Ue)},Rt.refresh=function(be,ke,Ue,Tn){if(!dn&&Rt.enabled||ke)if(sn&&be&&Ye)ln(oi,"scrollEnd",qt);else{!Be&&Qr&&Qr(Rt),dn=Rt,nt.tween&&!Ue&&(nt.tween.kill(),nt.tween=0),nn&&nn.pause(),Ys&&z&&(z.revert({kill:!1}).invalidate(),z.getChildren?z.getChildren(!0,!0,!1).forEach(function(Vs){return Vs.vars.immediateRender&&Vs.render(0,!0,!0)}):z.vars.immediateRender&&z.render(0,!0,!0)),Rt.isReverted||Rt.revert(!0,!0),Rt._subPinOffset=!1;var Rn,Pn,Qn,Si,Zn,Wn,hi,mr,Kn,bi,Xn,Bi,ta,$s=Va(),zl=qi(),ko=gn?gn.duration():At(Vn,Ze),Ks=Cn<=.01||!Cn,ar=0,Fr=Tn||0,ns=de(Ue)?Ue.end:U.end,Vo=U.endTrigger||Wi,Ms=de(Ue)?Ue.start:U.start||(U.start!==0&&Wi?sn?"0 0":"0 100%":0),ea=Rt.pinnedContainer=U.pinnedContainer&&u(U.pinnedContainer,Rt),kl=Wi&&Math.max(0,Ae.indexOf(Rt))||0,$i=kl;for(rr&&de(Ue)&&(Bi=ut.getProperty(We,Ze.p),ta=ut.getProperty(bn,Ze.p));0<$i--;)(Wn=Ae[$i]).end||Wn.refresh(0,1)||(dn=Rt),!(hi=Wn.pin)||hi!==Wi&&hi!==sn&&hi!==ea||Wn.isReverted||((bi=bi||[]).unshift(Wn),Wn.revert(!0,!0)),Wn!==Ae[$i]&&(kl--,$i--);for(zt(Ms)&&(Ms=Ms(Rt)),Ms=Zt(Ms,"start",Rt),Ne=rt(Ms,Wi,$s,Ze,Ai(),hn,We,Rt,zl,xa,Cs,ko,gn,Rt._startClamp&&"_startClamp")||(sn?-.001:0),zt(ns)&&(ns=ns(Rt)),xe(ns)&&!ns.indexOf("+=")&&(~ns.indexOf(" ")?ns=(xe(Ms)?Ms.split(" ")[0]:"")+ns:(ar=V(ns.substr(2),$s),ns=xe(Ms)?Ms:(gn?ut.utils.mapRange(0,gn.duration(),gn.scrollTrigger.start,gn.scrollTrigger.end,Ne):Ne)+ar,Vo=Wi)),ns=Zt(ns,"end",Rt),ze=Math.max(Ne,rt(ns||(Vo?"100% 0":ko),Vo,$s,Ze,Ai()+ar,Sn,bn,Rt,zl,xa,Cs,ko,gn,Rt._endClamp&&"_endClamp"))||-.001,ar=0,$i=kl;$i--;)(hi=(Wn=Ae[$i]||{}).pin)&&Wn.start-Wn._pinPush<=Ne&&!gn&&0<Wn.end&&(Rn=Wn.end-(Rt._startClamp?Math.max(0,Wn.start):Wn.start),(hi===Wi&&Wn.start-Wn._pinPush<Ne||hi===ea)&&isNaN(Ms)&&(ar+=Rn*(1-Wn.progress)),hi===sn&&(Fr+=Rn));if(Ne+=ar,ze+=ar,Rt._startClamp&&(Rt._startClamp+=ar),Rt._endClamp&&!Be&&(Rt._endClamp=ze||-.001,ze=Math.min(ze,At(Vn,Ze))),Cn=ze-Ne||(Ne-=.01)&&.001,Ks&&(Js=ut.utils.clamp(0,1,ut.utils.normalize(Ne,ze,nr))),Rt._pinPush=Fr,hn&&ar&&((Rn={})[Ze.a]="+="+ar,ea&&(Rn[Ze.p]="-="+Ai()),ut.set([hn,Sn],Rn)),!sn||ue&&Rt.end>=At(Vn,Ze)){if(Wi&&Ai()&&!gn)for(Pn=Wi.parentNode;Pn&&Pn!==Jt;)Pn._pinOffset&&(Ne-=Pn._pinOffset,ze-=Pn._pinOffset),Pn=Pn.parentNode}else Rn=De(sn),Si=Ze===Wt,Qn=Ai(),Es=parseFloat(Gi(Ze.a))+Fr,!ko&&1<ze&&(Xn={style:Xn=(Oi?Ut.scrollingElement||ye:Vn).style,value:Xn["overflow"+Ze.a.toUpperCase()]},Oi&&De(Jt)["overflow"+Ze.a.toUpperCase()]!=="scroll"&&(Xn.style["overflow"+Ze.a.toUpperCase()]="scroll")),et(sn,Dn,Rn),Vi=Y(sn),Pn=Os(sn,!0),mr=Cs&&f(Vn,Si?Et:Wt)(),Fi?((ts=[Fi+Ze.os2,Cn+Fr+en]).t=Dn,($i=Fi===Mn?un(sn,Ze)+Cn+Fr:0)&&(ts.push(Ze.d,$i+en),Dn.style.flexBasis!=="auto"&&(Dn.style.flexBasis=$i+en)),zs(ts),ea&&Ae.forEach(function(Vs){Vs.pin===ea&&Vs.vars.pinSpacing!==!1&&(Vs._subPinOffset=!0)}),Cs&&Ai(nr)):($i=un(sn,Ze))&&Dn.style.flexBasis!=="auto"&&(Dn.style.flexBasis=$i+en),Cs&&((Zn={top:Pn.top+(Si?Qn-Ne:mr)+en,left:Pn.left+(Si?mr:Qn-Ne)+en,boxSizing:"border-box",position:"fixed"})[ti]=Zn.maxWidth=Math.ceil(Pn.width)+en,Zn[ps]=Zn.maxHeight=Math.ceil(Pn.height)+en,Zn[On]=Zn[On+yn]=Zn[On+Ts]=Zn[On+di]=Zn[On+Mi]="0",Zn[Mn]=Rn[Mn],Zn[Mn+yn]=Rn[Mn+yn],Zn[Mn+Ts]=Rn[Mn+Ts],Zn[Mn+di]=Rn[Mn+di],Zn[Mn+Mi]=Rn[Mn+Mi],Pi=(function(gr,Vl,$d){for(var xo,yo=[],Gl=gr.length,Ga=$d?8:0;Ga<Gl;Ga+=2)xo=gr[Ga],yo.push(xo,xo in Vl?Vl[xo]:gr[Ga+1]);return yo.t=gr.t,yo})(fi,Zn,va),Be&&Ai(0)),z?(Kn=z._initted,Ni(1),z.render(z.duration(),!0,!0),pi=Gi(Ze.a)-Es+Cn+Fr,er=1<Math.abs(Cn-pi),Cs&&er&&Pi.splice(Pi.length-2,2),z.render(0,!0,!0),Kn||z.invalidate(!0),z.parent||z.totalTime(z.totalTime()),Ni(0)):pi=Cn,Xn&&(Xn.value?Xn.style["overflow"+Ze.a.toUpperCase()]=Xn.value:Xn.style.removeProperty("overflow-"+Ze.a));bi&&bi.forEach(function(Vs){return Vs.revert(!1,!0)}),Rt.start=Ne,Rt.end=ze,kt=ie=Be?nr:Ai(),gn||Be||Te||(kt<nr&&Ai(nr),Rt.scroll.rec=0),Rt.revert(!1,!0),Zs=mn(),xs&&(ks=-1,xs.restart(!0)),dn=0,z&&es&&(z._initted||pr)&&z.progress()!==pr&&z.progress(pr||0,!0).render(z.time(),!0,!0),(Ks||Js!==Rt.progress||gn||Ys||z&&!z._initted)&&(z&&!es&&(z._initted||Js||z.vars.immediateRender!==!1)&&z.totalProgress(gn&&Ne<-.001&&!Js?ut.utils.normalize(Ne,ze,0):Js,!0),Rt.progress=Ks||(kt-Ne)/Cn===Js?0:Js),sn&&Fi&&(Dn._pinOffset=Math.round(Rt.progress*pi)),nn&&nn.invalidate(),isNaN(Bi)||(Bi-=ut.getProperty(We,Ze.p),ta-=ut.getProperty(bn,Ze.p),ot(We,Ze,Bi),ot(hn,Ze,Bi-(Tn||0)),ot(bn,Ze,ta),ot(Sn,Ze,ta-(Tn||0))),Ks&&!Be&&Rt.update(),!Dr||Be||gs||(gs=!0,Dr(Rt),gs=!1)}},Rt.getVelocity=function(){return(Ai()-ie)/(mn()-pe)*1e3||0},Rt.endAnimation=function(){Fe(Rt.callbackAnimation),z&&(nn?nn.progress(1):z.paused()?es||Fe(z,Rt.direction<0,1):Fe(z,z.reversed()))},Rt.labelToScroll=function(be){return z&&z.labels&&(Ne||Rt.refresh()||Ne)+z.labels[be]/z.duration()*Cn||0},Rt.getTrailing=function(be){var ke=Ae.indexOf(Rt),Ue=0<Rt.direction?Ae.slice(0,ke).reverse():Ae.slice(ke+1);return(xe(be)?Ue.filter(function(Tn){return Tn.vars.preventOverlaps===be}):Ue).filter(function(Tn){return 0<Rt.direction?Tn.end<=Ne:Tn.start>=ze})},Rt.update=function(be,ke,Ue){if(!gn||Ue||be){var Tn,Rn,Pn,Qn,Si,Zn,Wn,hi=Be===!0?nr:Rt.scroll(),mr=be?0:(hi-Ne)/Cn,Kn=mr<0?0:1<mr?1:mr||0,bi=Rt.progress;if(ke&&(ie=kt,kt=gn?Ai():hi,ci&&(Hi=mi,mi=z&&!es?z.totalProgress():Kn)),ys&&sn&&!dn&&!xn&&Ye&&(!Kn&&Ne<hi+(hi-ie)/(mn()-pe)*ys?Kn=1e-4:Kn===1&&ze>hi+(hi-ie)/(mn()-pe)*ys&&(Kn=.9999)),Kn!==bi&&Rt.enabled){if(Qn=(Si=(Tn=Rt.isActive=!!Kn&&Kn<1)!=(!!bi&&bi<1))||!!Kn!=!!bi,Rt.direction=bi<Kn?1:-1,Rt.progress=Kn,Qn&&!dn&&(Rn=Kn&&!bi?0:Kn===1?1:bi===1?2:3,es&&(Pn=!Si&&Ur[Rn+1]!=="none"&&Ur[Rn+1]||Ur[Rn],Wn=z&&(Pn==="complete"||Pn==="reset"||Pn in z))),Nr&&(Si||Wn)&&(Wn||jr||!z)&&(zt(Nr)?Nr(Rt):Rt.getTrailing(Nr).forEach(function($s){return $s.endAnimation()})),es||(!nn||dn||xn?z&&z.totalProgress(Kn,!(!dn||!Zs&&!be)):(nn._dp._time-nn._start!==nn._time&&nn.render(nn._dp._time-nn._start),nn.resetTo?nn.resetTo("totalProgress",Kn,z._tTime/z._tDur):(nn.vars.totalProgress=Kn,nn.invalidate().restart()))),sn)if(be&&Fi&&(Dn.style[Fi+Ze.os2]=Rr),Cs){if(Qn){if(Zn=!be&&bi<Kn&&hi<ze+1&&hi+1>=At(Vn,Ze),va)if(be||!Tn&&!Zn)_t(sn,Dn);else{var Xn=Os(sn,!0),Bi=hi-Ne;_t(sn,Jt,Xn.top+(Ze===Wt?Bi:0)+en,Xn.left+(Ze===Wt?0:Bi)+en)}zs(Tn||Zn?Pi:Vi),er&&Kn<1&&Tn||hs(Es+(Kn!==1||Zn?0:pi))}}else hs(rn(Es+pi*Kn));!ci||nt.tween||dn||xn||xs.restart(!0),sr&&(Si||ka&&Kn&&(Kn<1||!Me))&&$e(sr.targets).forEach(function($s){return $s.classList[Tn||ka?"add":"remove"](sr.className)}),!Lr||es||be||Lr(Rt),Qn&&!dn?(es&&(Wn&&(Pn==="complete"?z.pause().totalProgress(1):Pn==="reset"?z.restart(!0).pause():Pn==="restart"?z.restart(!0):z[Pn]()),Lr&&Lr(Rt)),!Si&&Me||(qs&&Si&&Ge(Rt,qs),us[Rn]&&Ge(Rt,us[Rn]),ka&&(Kn===1?Rt.kill(!1,1):us[Rn]=0),Si||us[Rn=Kn===1?1:3]&&Ge(Rt,us[Rn])),As&&!Tn&&Math.abs(Rt.getVelocity())>(Ee(As)?As:2500)&&(Fe(Rt.callbackAnimation),nn?nn.progress(1):Fe(z,Pn==="reverse"?1:!Kn,1))):es&&Lr&&!dn&&Lr(Rt)}if(Ei){var ta=gn?hi/gn.duration()*(gn._caScrollDist||0):hi;Pr(ta+(We._isFlipped?1:0)),Ei(ta)}ir&&ir(-hi/gn.duration()*(gn._caScrollDist||0))}},Rt.enable=function(be,ke){Rt.enabled||(Rt.enabled=!0,ln(Vn,"resize",ne),Oi||ln(Vn,"scroll",Xt),Qr&&ln(oi,"refreshInit",Qr),be!==!1&&(Rt.progress=Js=0,kt=ie=ks=Ai()),ke!==!1&&Rt.refresh())},Rt.getTween=function(be){return be&&nt?nt.tween:nn},Rt.setPositions=function(be,ke,Ue,Tn){if(gn){var Rn=gn.scrollTrigger,Pn=gn.duration(),Qn=Rn.end-Rn.start;be=Rn.start+Qn*be/Pn,ke=Rn.start+Qn*ke/Pn}Rt.refresh(!1,!1,{start:le(be,Ue&&!!Rt._startClamp),end:le(ke,Ue&&!!Rt._endClamp)},Tn),Rt.update()},Rt.adjustPinSpacing=function(be){if(ts&&be){var ke=ts.indexOf(Ze.d)+1;ts[ke]=parseFloat(ts[ke])+be+en,ts[1]=parseFloat(ts[1])+be+en,zs(ts)}},Rt.disable=function(be,ke){if(be!==!1&&Rt.revert(!0,!0),Rt.enabled&&(Rt.enabled=Rt.isActive=!1,ke||nn&&nn.pause(),nr=0,ct&&(ct.uncache=1),Qr&&ge(oi,"refreshInit",Qr),xs&&(xs.pause(),nt.tween&&nt.tween.kill()&&(nt.tween=0)),!Oi)){for(var Ue=Ae.length;Ue--;)if(Ae[Ue].scroller===Vn&&Ae[Ue]!==Rt)return;ge(Vn,"resize",ne),Oi||ge(Vn,"scroll",Xt)}},Rt.kill=function(be,ke){Rt.disable(be,ke),nn&&!ke&&nn.kill(),ii&&delete Ol[ii];var Ue=Ae.indexOf(Rt);0<=Ue&&Ae.splice(Ue,1),Ue===fn&&0<$r&&fn--,Ue=0,Ae.forEach(function(Tn){return Tn.scroller===Rt.scroller&&(Ue=1)}),Ue||Be||Te||(Rt.scroll.rec=0),z&&(z.scrollTrigger=null,be&&z.revert({kill:!1}),ke||z.kill()),hn&&[hn,Sn,We,bn].forEach(function(Tn){return Tn.parentNode&&Tn.parentNode.removeChild(Tn)}),Le===Rt&&(Le=0),sn&&(ct&&(ct.uncache=1),Ue=0,Ae.forEach(function(Tn){return Tn.pin===sn&&Ue++}),Ue||(ct.spacer=0)),U.onKill&&U.onKill(Rt)},Ae.push(Rt),Rt.enable(!1,!1),Kr&&Kr(Rt),z&&z.add&&!Cn){var Ii=Rt.update;Rt.update=function(){Rt.update=Ii,J.cache++,Ne||ze||Rt.refresh()},ut.delayedCall(.01,Rt.update),Cn=.01,Ne=ze=0}else Rt.refresh();sn&&(function(){if(wn!==Jr){var ke=wn=Jr;requestAnimationFrame(function(){return ke===Jr&&kn(!0)})}})()}else this.update=this.refresh=this.kill=Se},oi.register=function(U){return Bt||(ut=U||It(),Oe()&&window.document&&oi.enable(),Bt=yi),Bt},oi.defaults=function(U){if(U)for(var z in U)Fo[z]=U[z];return Fo},oi.disable=function(U,z){yi=0,Ae.forEach(function(ct){return ct[z?"kill":"disable"](U)}),ge(Dt,"wheel",Xt),ge(Ut,"scroll",Xt),clearInterval(an),ge(Ut,"touchcancel",Se),ge(Jt,"touchstart",Se),Kt(ge,Ut,"pointerdown,touchstart,mousedown",me),Kt(ge,Ut,"pointerup,touchend,mouseup",ce),Ve.kill(),Vt(ge);for(var nt=0;nt<J.length;nt+=3)He(ge,J[nt],J[nt+1]),He(ge,J[nt],J[nt+2])},oi.enable=function(){if(Dt=window,Ut=document,ye=Ut.documentElement,Jt=Ut.body,ut)if($e=ut.utils.toArray,Pe=ut.utils.clamp,St=ut.core.context||Se,Ni=ut.core.suppressOverwrites||Se,dt=Dt.history.scrollRestoration||"auto",Oo=Dt.pageYOffset||0,ut.core.globals("ScrollTrigger",oi),Jt){yi=1,(ft=document.createElement("div")).style.height="100vh",ft.style.position="absolute",H(),(function ie(){return yi&&requestAnimationFrame(ie)})(),re.register(ut),oi.isTouch=re.isTouch,j=re.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),tr=re.isTouch===1,ln(Dt,"wheel",Xt),_e=[Dt,Ut,ye,Jt],ut.matchMedia?(oi.matchMedia=function(ie){var Ne,ze=ut.matchMedia();for(Ne in ie)ze.add(Ne,ie[Ne]);return ze},ut.addEventListener("matchMediaInit",function(){Tt(),ee()}),ut.addEventListener("matchMediaRevert",function(){return Mt()}),ut.addEventListener("matchMedia",function(){kn(0,1),Bs("matchMedia")}),ut.matchMedia().add("(orientation: portrait)",function(){return Ot(),Ot})):console.warn("Requires GSAP 3.11.0 or later"),Ot(),ln(Ut,"scroll",Xt);var U,z,nt=Jt.hasAttribute("style"),ct=Jt.style,Lt=ct.borderTopStyle,kt=ut.core.Animation.prototype;for(kt.revert||Object.defineProperty(kt,"revert",{value:function(){return this.time(-.01,!0)}}),ct.borderTopStyle="solid",U=Os(Jt),Wt.m=Math.round(U.top+Wt.sc())||0,Et.m=Math.round(U.left+Et.sc())||0,Lt?ct.borderTopStyle=Lt:ct.removeProperty("border-top-style"),nt||(Jt.setAttribute("style",""),Jt.removeAttribute("style")),an=setInterval(pt,250),ut.delayedCall(.5,function(){return xn=0}),ln(Ut,"touchcancel",Se),ln(Jt,"touchstart",Se),Kt(ln,Ut,"pointerdown,touchstart,mousedown",me),Kt(ln,Ut,"pointerup,touchend,mouseup",ce),zn=ut.utils.checkPrefix("transform"),fo.push(zn),Bt=mn(),Ve=ut.delayedCall(.2,kn).pause(),Un=[Ut,"visibilitychange",function(){var ie=Dt.innerWidth,Ne=Dt.innerHeight;Ut.hidden?(cn=ie,Zi=Ne):cn===ie&&Zi===Ne||ne()},Ut,"DOMContentLoaded",kn,Dt,"load",kn,Dt,"resize",ne],Vt(ln),Ae.forEach(function(ie){return ie.enable(0,1)}),z=0;z<J.length;z+=3)He(ge,J[z],J[z+1]),He(ge,J[z],J[z+2])}else Ut&&Ut.addEventListener("DOMContentLoaded",function ie(){oi.enable(),Ut.removeEventListener("DOMContentLoaded",ie)})},oi.config=function(U){"limitCallbacks"in U&&(Me=!!U.limitCallbacks);var z=U.syncInterval;z&&clearInterval(an)||(an=z)&&setInterval(pt,z),"ignoreMobileResize"in U&&(tr=oi.isTouch===1&&U.ignoreMobileResize),"autoRefreshEvents"in U&&(Vt(ge)||Vt(ln,U.autoRefreshEvents||"none"),Er=(U.autoRefreshEvents+"").indexOf("resize")===-1)},oi.scrollerProxy=function(U,z){var nt=u(U),ct=J.indexOf(nt),Lt=Ft(nt);~ct&&J.splice(ct,Lt?6:2),z&&(Lt?st.unshift(Dt,z,Jt,z,ye,z):st.unshift(nt,z))},oi.clearMatchMedia=function(U){Ae.forEach(function(z){return z._ctx&&z._ctx.query===U&&z._ctx.kill(!0,!0)})},oi.isInViewport=function(U,z,nt){var ct=(xe(U)?u(U):U).getBoundingClientRect(),Lt=ct[nt?ti:ps]*z||0;return nt?0<ct.right-Lt&&ct.left+Lt<Dt.innerWidth:0<ct.bottom-Lt&&ct.top+Lt<Dt.innerHeight},oi.positionInViewport=function(U,z,nt){xe(U)&&(U=u(U));var ct=U.getBoundingClientRect(),Lt=ct[nt?ti:ps],kt=z==null?Lt/2:z in cs?cs[z]*Lt:~z.indexOf("%")?parseFloat(z)*Lt/100:parseFloat(z)||0;return nt?(ct.left+kt)/Dt.innerWidth:(ct.top+kt)/Dt.innerHeight},oi.killAll=function(U){if(Ae.slice(0).forEach(function(nt){return nt.vars.id!=="ScrollSmoother"&&nt.kill()}),U!==!0){var z=_a.killAll||[];_a={},z.forEach(function(nt){return nt()})}},oi);function oi(F,U){Bt||oi.register(ut)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),St(this),this.init(F,U)}An.version="3.15.1",An.saveStyles=function(F){return F?$e(F).forEach(function(U){if(U&&U.style){var z=ms.indexOf(U);0<=z&&ms.splice(z,5),ms.push(U,U.style.cssText,U.getBBox&&U.getAttribute("transform"),ut.core.getCache(U),St())}}):ms},An.revert=function(F,U){return ee(!F,U)},An.create=function(F,U){return new An(F,U)},An.refresh=function(F){return F?ne(!0):(Bt||An.register())&&kn(!0)},An.update=function(F){return++J.cache&&fr(F===!0?2:0)},An.clearScrollMemory=T,An.maxScroll=function(F,U){return At(F,U?Et:Wt)},An.getScrollFunc=function(F,U){return f(u(F),U?Et:Wt)},An.getById=function(F){return Ol[F]},An.getAll=function(){return Ae.filter(function(F){return F.vars.id!=="ScrollSmoother"})},An.isScrolling=function(){return!!Ye},An.snapDirectional=Bn,An.addEventListener=function(F,U){var z=_a[F]||(_a[F]=[]);~z.indexOf(U)||z.push(U)},An.removeEventListener=function(F,U){var z=_a[F],nt=z&&z.indexOf(U);0<=nt&&z.splice(nt,1)},An.batch=function(F,U){function z(Ne,ze){var hn=[],Sn=[],We=ut.delayedCall(kt,function(){ze(hn,Sn),hn=[],Sn=[]}).pause();return function(bn){hn.length||We.restart(!0),hn.push(bn.trigger),Sn.push(bn),ie<=hn.length&&We.progress(1)}}var nt,ct=[],Lt={},kt=U.interval||.016,ie=U.batchMax||1e9;for(nt in U)Lt[nt]=nt.substr(0,2)==="on"&&zt(U[nt])&&nt!=="onRefreshInit"?z(0,U[nt]):U[nt];return zt(ie)&&(ie=ie(),ln(An,"refresh",function(){return ie=U.batchMax()})),$e(F).forEach(function(Ne){var ze={};for(nt in Lt)ze[nt]=Lt[nt];ze.trigger=Ne,ct.push(An.create(ze))}),ct};function po(F,U,z,nt){return nt<U?F(nt):U<0&&F(0),nt<z?(nt-U)/(z-U):z<0?U/(U-z):1}function mo(F,U){U===!0?F.style.removeProperty("touch-action"):F.style.touchAction=U===!0?"auto":U?"pan-"+U+(re.isTouch?" pinch-zoom":""):"none",F===ye&&mo(Jt,U)}function Ui(F){var U,z=F.event,nt=F.target,ct=F.axis,Lt=(z.changedTouches?z.changedTouches[0]:z).target,kt=Lt._gsap||ut.core.getCache(Lt),ie=mn();if(!kt._isScrollT||2e3<ie-kt._isScrollT){for(;Lt&&Lt!==Jt&&(Lt.scrollHeight<=Lt.clientHeight&&Lt.scrollWidth<=Lt.clientWidth||!go[(U=De(Lt)).overflowY]&&!go[U.overflowX]);)Lt=Lt.parentNode;kt._isScroll=Lt&&Lt!==nt&&!Ft(Lt)&&(go[(U=De(Lt)).overflowY]||go[U.overflowX]),kt._isScrollT=ie}!kt._isScroll&&ct!=="x"||(z.stopPropagation(),z._gsapAllow=!0)}function oh(F,U,z,nt){return re.create({target:F,capture:!0,debounce:!1,lockAxis:!0,type:U,onWheel:nt=nt&&Ui,onPress:nt,onDrag:nt,onScroll:nt,onEnable:function(){return z&&ln(Ut,re.eventTypes[0],zo,!1,!0)},onDisable:function(){return ge(Ut,re.eventTypes[0],zo,!0)}})}function Zd(F){function U(){return Ne=!1}function z(){kt=At(fi,Wt),er=Pe(j?1:0,kt),bn&&(Pr=Pe(0,At(fi,Et))),ie=Jr}function nt(){Dn._gsap.y=rn(parseFloat(Dn._gsap.y)+In.offset)+"px",Dn.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(Dn._gsap.y)+", 0, 1)",In.offset=In.cacheID=0}function ct(){z(),ze.isActive()&&ze.vars.scrollY>kt&&(In()>kt?ze.progress(1)&&In(kt):ze.resetTo("scrollY",kt))}de(F)||(F={}),F.preventDefault=F.isNormalizer=F.allowClicks=!0,F.type||(F.type="wheel,touch"),F.debounce=!!F.debounce,F.id=F.id||"normalizer";var Lt,kt,ie,Ne,ze,hn,Sn,We,bn=F.normalizeScrollX,li=F.momentum,gs=F.allowNestedScroll,Cn=F.onRelease,fi=u(F.target)||ye,Pi=ut.core.globals().ScrollSmoother,Vi=Pi&&Pi.get(),Dn=j&&(F.content&&u(F.content)||Vi&&F.content!==!1&&!Vi.smooth()&&Vi.content()),In=f(fi,Wt),Gi=f(fi,Et),hs=1,Es=(re.isTouch&&Dt.visualViewport?Dt.visualViewport.scale*Dt.visualViewport.width:Dt.outerWidth)/Dt.innerWidth,pi=0,Rr=zt(li)?function(){return li(Lt)}:function(){return li||2.8},ts=oh(fi,F.type,!0,gs),Pr=Se,er=Se;return Dn&&ut.set(Dn,{y:"+=0"}),F.ignoreCheck=function(Ei){return j&&Ei.type==="touchmove"&&(function(){if(Ne){requestAnimationFrame(U);var mi=rn(Lt.deltaY/2),Hi=er(In.v-mi);if(Dn&&Hi!==In.v+In.offset){In.offset=Hi-In.v;var nn=rn((parseFloat(Dn&&Dn._gsap.y)||0)-In.offset);Dn.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+nn+", 0, 1)",Dn._gsap.y=nn+"px",In.cacheID=J.cache,fr()}return!0}In.offset&&nt(),Ne=!0})()||1.05<hs&&Ei.type!=="touchstart"||Lt.isGesturing||Ei.touches&&1<Ei.touches.length},F.onPress=function(){Ne=!1;var Ei=hs;hs=rn((Dt.visualViewport&&Dt.visualViewport.scale||1)/Es),ze.pause(),Ei!==hs&&mo(fi,1.01<hs||!bn&&"x"),hn=Gi(),Sn=In(),z(),ie=Jr},F.onRelease=F.onGestureStart=function(Ei,_s){if(In.offset&&nt(),_s){J.cache++;var mi,Hi,nn=Rr();bn&&(Hi=(mi=Gi())+.05*nn*-Ei.velocityX/.227,nn*=po(Gi,mi,Hi,At(fi,Et)),ze.vars.scrollX=Pr(Hi)),Hi=(mi=In())+.05*nn*-Ei.velocityY/.227,nn*=po(In,mi,Hi,At(fi,Wt)),ze.vars.scrollY=er(Hi),ze.invalidate().duration(nn).play(.01),(j&&ze.vars.scrollY>=kt||kt-1<=mi)&&ut.to({},{onUpdate:ct,duration:nn})}else We.restart(!0);Cn&&Cn(Ei)},F.onWheel=function(){ze._ts&&ze.pause(),1e3<mn()-pi&&(ie=0,pi=mn())},F.onChange=function(Ei,_s,mi,Hi,nn){if(Jr!==ie&&z(),_s&&bn&&Gi(Pr(Hi[2]===_s?hn+(Ei.startX-Ei.x):Gi()+_s-Hi[1])),mi){In.offset&&nt();var Ir=nn[2]===mi,vs=Ir?Sn+Ei.startY-Ei.y:In()+mi-nn[1],xs=er(vs);Ir&&vs!==xs&&(Sn+=xs-vs),In(xs)}(mi||_s)&&fr()},F.onEnable=function(){mo(fi,!bn&&"x"),An.addEventListener("refresh",ct),ln(Dt,"resize",ct),In.smooth&&(In.target.style.scrollBehavior="auto",In.smooth=Gi.smooth=!1),ts.enable()},F.onDisable=function(){mo(fi,!0),ge(Dt,"resize",ct),An.removeEventListener("refresh",ct),ts.kill()},F.lockAxis=F.lockAxis!==!1,((Lt=new re(F)).iOS=j)&&!In()&&In(1),j&&ut.ticker.add(Se),We=Lt._dc,ze=ut.to(Lt,{ease:"power4",paused:!0,inherit:!1,scrollX:bn?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ct(In,In(),function(){return ze.pause()})},onUpdate:fr,onComplete:We.vars.onComplete}),Lt}var Bo,go={auto:1,scroll:1},Jd=/(input|label|select|textarea)/i,zo=function(U){var z=Jd.test(U.target.tagName);(z||Bo)&&(U._gsapAllow=!0,Bo=z)};An.sort=function(F){if(zt(F))return Ae.sort(F);var U=Dt.pageYOffset||0;return An.getAll().forEach(function(z){return z._sortY=z.trigger?U+z.trigger.getBoundingClientRect().top:z.start+Dt.innerHeight}),Ae.sort(F||function(z,nt){return-1e6*(z.vars.refreshPriority||0)+(z.vars.containerAnimation?1e6:z._sortY)-((nt.vars.containerAnimation?1e6:nt._sortY)+-1e6*(nt.vars.refreshPriority||0))})},An.observe=function(F){return new re(F)},An.normalizeScroll=function(F){if(F===void 0)return xi;if(F===!0&&xi)return xi.enable();if(F===!1)return xi&&xi.kill(),void(xi=F);var U=F instanceof re?F:Zd(F);return xi&&xi.target===U.target&&xi.kill(),Ft(U.target)&&(xi=U),U},An.core={_getVelocityProp:_,_inputObserver:oh,_scrollers:J,_proxies:st,bridge:{ss:function(){Ye||Bs("scrollStart"),Ye=mn()},ref:function(){return dn}}},It()&&ut.registerPlugin(An),i.ScrollTrigger=An,i.default=An,typeof window>"u"||window!==i?Object.defineProperty(i,"__esModule",{value:!0}):delete i.default})});var jd="1.3.30";function ch(i,t,e){return Math.max(i,Math.min(t,e))}function K0(i,t,e){return(1-e)*i+e*t}function Xp(i,t,e,n){return K0(i,t,1-Math.exp(-e*n))}function qp(i,t){return(i%t+t)%t}var j0=.05,hh=class{constructor(){Ie(this,"isRunning",!1);Ie(this,"value",0);Ie(this,"from",0);Ie(this,"to",0);Ie(this,"currentTime",0);Ie(this,"lerp");Ie(this,"duration");Ie(this,"easing");Ie(this,"onUpdate")}advance(t){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=t;let n=ch(0,this.currentTime/this.duration,1);e=n>=1;let s=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=Xp(this.value,this.to,this.lerp*60,t),Math.abs(this.to-this.value)<j0&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:n,duration:s,easing:r,onStart:a,onUpdate:l}){this.from=this.value=t,this.to=e,this.lerp=n,this.duration=s,this.easing=r,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=l}};function Yp(i,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,i.apply(this,n)},t)}}var uh=class{constructor(t,e,{autoResize:n=!0,debounce:s=250}={}){Ie(this,"wrapper",t);Ie(this,"content",e);Ie(this,"width",0);Ie(this,"height",0);Ie(this,"scrollHeight",0);Ie(this,"scrollWidth",0);Ie(this,"debouncedResize");Ie(this,"wrapperResizeObserver");Ie(this,"contentResizeObserver");Ie(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ie(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ie(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});n&&(this.debouncedResize=Yp(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}};var Go=class{constructor(){Ie(this,"events",{})}emit(t,...e){let n=this.events[t]||[];for(let s=0,r=n.length;s<r;s++)n[s]?.(...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{this.events[t]=this.events[t]?.filter(n=>e!==n)}}off(t,e){this.events[t]=this.events[t]?.filter(n=>e!==n)}destroy(){this.events={}}};var Q0=100/6,Ha={passive:!1};function Zp(i,t){return i===1?Q0:i===2?t:1}var dh=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){Ie(this,"element",t);Ie(this,"options",e);Ie(this,"touchStart",{x:0,y:0});Ie(this,"lastDelta",{x:0,y:0});Ie(this,"window",{width:0,height:0});Ie(this,"emitter",new Go);Ie(this,"onTouchStart",t=>{let{clientX:e,clientY:n}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})});Ie(this,"onTouchMove",t=>{let{clientX:e,clientY:n}=t.targetTouches?t.targetTouches[0]:t,s=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:s,y:r},this.emitter.emit("scroll",{deltaX:s,deltaY:r,event:t})});Ie(this,"onTouchEnd",t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})});Ie(this,"onWheel",t=>{let{deltaX:e,deltaY:n,deltaMode:s}=t,r=Zp(s,this.window.width),a=Zp(s,this.window.height);e*=r,n*=a,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:t})});Ie(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ha),this.element.addEventListener("touchstart",this.onTouchStart,Ha),this.element.addEventListener("touchmove",this.onTouchMove,Ha),this.element.addEventListener("touchend",this.onTouchEnd,Ha)}on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ha),this.element.removeEventListener("touchstart",this.onTouchStart,Ha),this.element.removeEventListener("touchmove",this.onTouchMove,Ha),this.element.removeEventListener("touchend",this.onTouchEnd,Ha)}};var Jp=i=>Math.min(1,1.001-2**(-10*i)),Wl=new WeakMap,fh=class i{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:l=1.7,duration:c,easing:u,lerp:f=.1,infinite:_=!1,orientation:g="vertical",gestureOrientation:m=g==="horizontal"?"both":"vertical",touchMultiplier:x=1,wheelMultiplier:w=1,autoResize:y=!0,prevent:v,virtualScroll:R,overscroll:N=!0,autoRaf:C=!1,anchors:B=!1,autoToggle:D=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:O=I,stopInertiaOnNavigate:G=!1,respectReducedMotion:Z=!0}={}){Ie(this,"_isScrolling",!1);Ie(this,"_isStopped",!1);Ie(this,"_isLocked",!1);Ie(this,"_isManuallyLocked",!1);Ie(this,"_preventNextNativeScrollEvent",!1);Ie(this,"_resetVelocityTimeout",null);Ie(this,"_rafId",null);Ie(this,"_isDraggingSelection",!1);Ie(this,"nestedInstances",new Set);Ie(this,"_nestedSweepFrame",0);Ie(this,"_adopter",null);Ie(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ie(this,"isTouching");Ie(this,"isIos");Ie(this,"time",0);Ie(this,"userData",{});Ie(this,"lastVelocity",0);Ie(this,"velocity",0);Ie(this,"direction",0);Ie(this,"options");Ie(this,"targetScroll");Ie(this,"animatedScroll");Ie(this,"animate",new hh);Ie(this,"emitter",new Go);Ie(this,"dimensions");Ie(this,"virtualScroll");Ie(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Ie(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ie(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Ie(this,"onClick",t=>{let s=t.composedPath().filter(a=>a instanceof HTMLAnchorElement&&a.href).map(a=>new URL(a.href)),r=new URL(window.location.href);if(this.options.anchors){let a=s.find(l=>r.host===l.host&&r.pathname===l.pathname&&l.hash);if(a){let l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,c=decodeURIComponent(a.hash);this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&s.some(l=>r.host===l.host&&r.pathname!==l.pathname)){this.internalReset();return}});Ie(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Ie(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:e,deltaY:n,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:n,event:s}),s.ctrlKey||s.lenisStopPropagation)return;let r=s.type.includes("touch"),a=s.type.includes("wheel");if(r&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";let l=e===0&&n===0;if(this.options.syncTouch&&r&&s.type==="touchstart"&&l&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&e===0,f=this.options.allowNestedScroll==="smooth";if(l||u&&!f)return;let _=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&_!==(this.isHorizontal?"horizontal":"vertical"))return;let g=s.composedPath();g=g.slice(0,g.indexOf(this.rootElement));let m=this.options.prevent,x=D=>typeof m=="function"&&m?.(D)||D.hasAttribute?.("data-lenis-prevent")||_==="vertical"&&D.hasAttribute?.("data-lenis-prevent-vertical")||_==="horizontal"&&D.hasAttribute?.("data-lenis-prevent-horizontal")||r&&D.hasAttribute?.("data-lenis-prevent-touch")||a&&D.hasAttribute?.("data-lenis-prevent-wheel"),w=g.find(D=>D instanceof HTMLElement&&(x(D)||this.options.allowNestedScroll&&this.hasNestedScroll(D,{deltaX:e,deltaY:n})));if(w){f&&(a&&this.options.smoothWheel||r&&this.options.syncTouch)&&!g.slice(g.indexOf(w)).some(D=>D instanceof HTMLElement&&x(D))&&this.isNestedAdoptable(w)&&this.adoptNestedScroller(w,t);return}if(u)return;let y=this.options.syncTouch&&r||this.options.smoothWheel&&a,v=!y&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!v){s.cancelable&&s.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let R=n;this.options.gestureOrientation==="both"?R=Math.abs(n)>Math.abs(e)?n:e:this.options.gestureOrientation==="horizontal"&&(R=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?R:n)>0||this.animatedScroll===this.limit&&(this._adopter?R:n)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();let N=r&&this.options.syncTouch,B=r&&s.type==="touchend";B&&(R=Math.sign(R)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+R,{programmatic:!1,...N?{lerp:B?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ie(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ie(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=jd,window.lenis||(window.lenis={}),window.lenis.version=jd,g==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof c=="number"&&typeof u!="function"?u=Jp:typeof u=="function"&&typeof c!="number"&&(c=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:l,duration:c,easing:u,lerp:f,infinite:_,gestureOrientation:m,orientation:g,touchMultiplier:x,wheelMultiplier:w,autoResize:y,prevent:v,virtualScroll:R,overscroll:N,autoRaf:C,anchors:B,autoToggle:D,allowNestedScroll:b,naiveDimensions:O,stopInertiaOnNavigate:G,respectReducedMotion:Z},this.dimensions=new uh(t,e,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new dh(n,{touchMultiplier:x,wheelMultiplier:w}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Wl.set(this.rootElement,this)}static get(t){return Wl.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Wl.get(this.rootElement)===this&&Wl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=t.targetTouches[0]??t.changedTouches[0];if(!n)return!1;let s=e.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],l=40,c=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=l,u=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=l;return c||u}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:l=r?this.options.duration:void 0,easing:c=r?this.options.easing:void 0,onStart:u,onComplete:f,force:_=!1,userData:g}={}){if(this.prefersReducedMotion&&(r?n=!0:(a=1,l=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!_)return;let m=t,x=e;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let w=null;if(typeof m=="string"?(w=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),w||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(w=m),w){if(this.options.wrapper!==window){let B=this.rootElement.getBoundingClientRect();x-=this.isHorizontal?B.left:B.top}let y=w.getBoundingClientRect(),v=getComputedStyle(w),R=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),N=getComputedStyle(this.rootElement),C=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);m=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(R)?0:R)-(Number.isNaN(C)?0:C)}}if(typeof m=="number"){if(m+=x,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let w=m-this.animatedScroll;w>this.limit/2?m-=this.limit:w<-this.limit/2&&(m+=this.limit)}}else m=ch(0,m,this.limit);if(m===this.targetScroll){u?.(this),f?.(this);return}if(this.userData=g??{},n){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),f?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=m),typeof l=="number"&&typeof c!="function"?c=Jp:typeof c=="function"&&typeof l!="number"&&(l=1),this.animate.fromTo(this.animatedScroll,m,{duration:l,easing:c,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",u?.(this)},onUpdate:(w,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=w-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=w,this.setScroll(this.scroll),r&&(this.targetScroll=w),y||this.emit(),y&&(this.internalReset(),this.emit(),f?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Wl.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let n=getComputedStyle(t),s=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,a=s&&!r?"horizontal":"vertical",l=window.lenis?.horizontal,c=new i({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=l),this.nestedInstances.add(c),e.event.type.includes("touch")&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){let s=Date.now();t._lenis||(t._lenis={});let r=t._lenis,a,l,c,u,f,_,g,m,x,w;if(s-(r.time??0)>2e3){r.time=Date.now();let I=window.getComputedStyle(t);if(r.computedStyle=I,a=["auto","overlay","scroll"].includes(I.overflowX),l=["auto","overlay","scroll"].includes(I.overflowY),f=["auto"].includes(I.overscrollBehaviorX),_=["auto"].includes(I.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=l,!(a||l))return!1;g=t.scrollWidth,m=t.scrollHeight,x=t.clientWidth,w=t.clientHeight,c=g>x,u=m>w,r.isScrollableX=c,r.isScrollableY=u,r.scrollWidth=g,r.scrollHeight=m,r.clientWidth=x,r.clientHeight=w,r.hasOverscrollBehaviorX=f,r.hasOverscrollBehaviorY=_}else c=r.isScrollableX,u=r.isScrollableY,a=r.hasOverflowX,l=r.hasOverflowY,g=r.scrollWidth,m=r.scrollHeight,x=r.clientWidth,w=r.clientHeight,f=r.hasOverscrollBehaviorX,_=r.hasOverscrollBehaviorY;if(!(a&&c||l&&u))return!1;let y=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",v,R,N,C,B,D;if(y==="horizontal")v=Math.round(t.scrollLeft),R=g-x,N=e,C=a,B=c,D=f;else if(y==="vertical")v=Math.round(t.scrollTop),R=m-w,N=n,C=l,B=u,D=_;else return!1;return!D&&(v>=R||v<=0)?!0:(N>0?v<R:v>0)&&C&&B}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?qp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fm=0,zf=1,Om=2;var Ao=1,Bm=2,wl=3,eo=0,Ss=1,Ns=2,Co=0,Tl=1,ha=2,kf=3,Vf=4,El=5;var Wr=100,zm=101,km=102,Vm=103,Gm=104,Al=200,no=201,Hm=202,Wm=203,Ro=204,Gf=205,Xm=206,qm=207,Ym=208,Zm=209,Jm=210,$m=211,Km=212,jm=213,Qm=214,$h=0,Kh=1,jh=2,ll=3,Qh=4,tu=5,eu=6,nu=7,Hf=0,tg=1,eg=2,ua=0,Wf=1,Xf=2,qf=3,Gc=4,Yf=5,Zf=6,Jf=7;var $f=300,Po=301,Cl=302,Fu=303,Ou=304,iu=1e3,sa=1001,su=1002,fs=1003,ng=1004;var Hc=1005;var Hs=1006,Bu=1007;var Na=1008;var Qs=1009,Kf=1010,jf=1011,Rl=1012,zu=1013,Xr=1014,br=1015,qr=1016,ku=1017,Vu=1018,Io=1020,Qf=35902,tp=35899,ep=1021,np=1022,Yr=1023,Aa=1026,Ua=1027,Gu=1028,Hu=1029,io=1030,Wu=1031;var Xu=1033,Wc=33776,Xc=33777,qc=33778,Yc=33779,qu=35840,Yu=35841,Zu=35842,Ju=35843,$u=36196,Ku=37492,ju=37496,Qu=37488,td=37489,Zc=37490,ed=37491,nd=37808,id=37809,sd=37810,rd=37811,ad=37812,od=37813,ld=37814,cd=37815,hd=37816,ud=37817,dd=37818,fd=37819,pd=37820,md=37821,gd=36492,_d=36494,vd=36495,xd=36283,yd=36284,Jc=36285,Md=36286;var rc=2300,ru=2301,Yh=2302,Af=2303,Cf=2400,Rf=2401,Pf=2402;var ig=3200;var Sd=0,sg=1,Fa="",Is="srgb",ac="srgb-linear",oc="linear",si="srgb";var Zh=7680;var rg=519,ag=512,og=513,lg=514,ip=515,cg=516,hg=517,sp=518,rp=519,ap=35044;var op="300 es",yr=2e3,cl=2001;function t_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function e_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ug(){let i=lc("canvas");return i.style.display="block",i}var $p={},hl=null;function cc(...i){let t="THREE."+i.shift();hl?hl("log",t,...i):console.log(t,...i)}function dg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=dg(i);let t="THREE."+i.shift();if(hl)hl("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function on(...i){i=dg(i);let t="THREE."+i.shift();if(hl)hl("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function nc(...i){let t=i.join(" ");t in $p||($p[t]=!0,Ke(...i))}function fg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pg={[$h]:$h,[jh]:eu,[Qh]:Qh,[ll]:tu,[Kh]:Kh,[eu]:jh,[nu]:nu,[tu]:ll},ra=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jh=Math.PI/180,au=180/Math.PI;function so(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rs[i&255]+Rs[i>>8&255]+Rs[i>>16&255]+Rs[i>>24&255]+"-"+Rs[t&255]+Rs[t>>8&255]+"-"+Rs[t>>16&15|64]+Rs[t>>24&255]+"-"+Rs[e&63|128]+Rs[e>>8&255]+"-"+Rs[e>>16&255]+Rs[e>>24&255]+Rs[n&255]+Rs[n>>8&255]+Rs[n>>16&255]+Rs[n>>24&255]).toLowerCase()}function Gn(i,t,e){return Math.max(t,Math.min(e,i))}function n_(i,t){return(i%t+t)%t}function Qd(i,t,e){return(1-e)*i+e*t}function mg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gg(i,t){if(t.constructor===Float32Array)return i;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _g(i,t){if(t.constructor===Float32Array)return i;let e=bd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var fp=class fp{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gn(this.x,t.x,e.x),this.y=Gn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gn(this.x,t,e),this.y=Gn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;var ae=fp,aa=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],u=n[s+1],f=n[s+2],_=n[s+3],g=r[a+0],m=r[a+1],x=r[a+2],w=r[a+3];if(_!==w||c!==g||u!==m||f!==x){let y=c*g+u*m+f*x+_*w;y<0&&(g=-g,m=-m,x=-x,w=-w,y=-y);let v=1-l;if(y<.9995){let R=Math.acos(y),N=Math.sin(R);v=Math.sin(v*R)/N,l=Math.sin(l*R)/N,c=c*v+g*l,u=u*v+m*l,f=f*v+x*l,_=_*v+w*l}else{c=c*v+g*l,u=u*v+m*l,f=f*v+x*l,_=_*v+w*l;let R=1/Math.sqrt(c*c+u*u+f*f+_*_);c*=R,u*=R,f*=R,_*=R}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],u=n[s+2],f=n[s+3],_=r[a],g=r[a+1],m=r[a+2],x=r[a+3];return t[e]=l*x+f*_+c*m-u*g,t[e+1]=c*x+f*g+u*_-l*m,t[e+2]=u*x+f*m+l*g-c*_,t[e+3]=f*x-l*_-c*g-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(s/2),_=l(r/2),g=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=g*f*_+u*m*x,this._y=u*m*_-g*f*x,this._z=u*f*x+g*m*_,this._w=u*f*_-g*m*x;break;case"YXZ":this._x=g*f*_+u*m*x,this._y=u*m*_-g*f*x,this._z=u*f*x-g*m*_,this._w=u*f*_+g*m*x;break;case"ZXY":this._x=g*f*_-u*m*x,this._y=u*m*_+g*f*x,this._z=u*f*x+g*m*_,this._w=u*f*_-g*m*x;break;case"ZYX":this._x=g*f*_-u*m*x,this._y=u*m*_+g*f*x,this._z=u*f*x-g*m*_,this._w=u*f*_+g*m*x;break;case"YZX":this._x=g*f*_+u*m*x,this._y=u*m*_+g*f*x,this._z=u*f*x-g*m*_,this._w=u*f*_-g*m*x;break;case"XZY":this._x=g*f*_-u*m*x,this._y=u*m*_-g*f*x,this._z=u*f*x+g*m*_,this._w=u*f*_+g*m*x;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],u=e[2],f=e[6],_=e[10],g=n+l+_;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>l&&n>_){let m=2*Math.sqrt(1+n-l-_);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(l>_){let m=2*Math.sqrt(1+l-n-_);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+_-n-l);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+a*l+s*u-r*c,this._y=s*f+a*c+r*l-n*u,this._z=r*f+a*u+n*c-s*l,this._w=a*f-n*l-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pp=class pp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,u=2*(a*s-l*n),f=2*(l*e-r*s),_=2*(r*n-a*e);return this.x=e+c*u+a*_-l*f,this.y=n+c*f+l*u-r*_,this.z=s+c*_+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gn(this.x,t.x,e.x),this.y=Gn(this.y,t.y,e.y),this.z=Gn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gn(this.x,t,e),this.y=Gn(this.y,t,e),this.z=Gn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tf.copy(this).projectOnVector(t),this.sub(tf)}reflect(t){return this.sub(tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pp.prototype.isVector3=!0;var tt=pp,tf=new tt,Kp=new aa,mp=class mp{constructor(t,e,n,s,r,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,u)}set(t,e,n,s,r,a,l,c,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],f=n[4],_=n[7],g=n[2],m=n[5],x=n[8],w=s[0],y=s[3],v=s[6],R=s[1],N=s[4],C=s[7],B=s[2],D=s[5],b=s[8];return r[0]=a*w+l*R+c*B,r[3]=a*y+l*N+c*D,r[6]=a*v+l*C+c*b,r[1]=u*w+f*R+_*B,r[4]=u*y+f*N+_*D,r[7]=u*v+f*C+_*b,r[2]=g*w+m*R+x*B,r[5]=g*y+m*N+x*D,r[8]=g*v+m*C+x*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-n*r*f+n*l*c+s*r*u-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8],_=f*a-l*u,g=l*c-f*r,m=u*r-a*c,x=e*_+n*g+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=_*w,t[1]=(s*u-f*n)*w,t[2]=(l*n-s*a)*w,t[3]=g*w,t[4]=(f*e-s*c)*w,t[5]=(s*r-l*e)*w,t[6]=m*w,t[7]=(n*c-u*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*l)+a+t,-s*u,s*c,-s*(-u*a+c*l)+l+e,0,0,1),this}scale(t,e){return nc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ef.makeScale(t,e)),this}rotate(t){return nc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ef.makeRotation(-t)),this}translate(t,e){return nc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mp.prototype.isMatrix3=!0;var vn=mp,ef=new vn,jp=new vn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qp=new vn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i_(){let i={enabled:!0,workingColorSpace:ac,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===si&&(s.r=Ea(s.r),s.g=Ea(s.g),s.b=Ea(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===si&&(s.r=ol(s.r),s.g=ol(s.g),s.b=ol(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fa?oc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ac]:{primaries:t,whitePoint:n,transfer:oc,toXYZ:jp,fromXYZ:Qp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Is},outputColorSpaceConfig:{drawingBufferColorSpace:Is}},[Is]:{primaries:t,whitePoint:n,transfer:si,toXYZ:jp,fromXYZ:Qp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Is}}}),i}var Yn=i_();function Ea(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ol(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ho,ou=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ho===void 0&&(Ho=lc("canvas")),Ho.width=t.width,Ho.height=t.height;let s=Ho.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ho}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ea(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ea(e[n]/255)*255):e[n]=Ea(e[n]);return{data:e,width:t.width,height:t.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},s_=0,ul=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=so(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(nf(s[a].image)):r.push(nf(s[a]))}else r=nf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ou.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var r_=0,sf=new tt,Ws=class i extends ra{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=sa,s=sa,r=Hs,a=Na,l=Yr,c=Qs,u=i.DEFAULT_ANISOTROPY,f=Fa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=so(),this.name="",this.source=new ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case iu:t.x=t.x-Math.floor(t.x);break;case sa:t.x=t.x<0?0:1;break;case su:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case iu:t.y=t.y-Math.floor(t.y);break;case sa:t.y=t.y<0?0:1;break;case su:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ws.DEFAULT_IMAGE=null;Ws.DEFAULT_MAPPING=$f;Ws.DEFAULT_ANISOTROPY=1;var gp=class gp{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],f=c[4],_=c[8],g=c[1],m=c[5],x=c[9],w=c[2],y=c[6],v=c[10];if(Math.abs(f-g)<.01&&Math.abs(_-w)<.01&&Math.abs(x-y)<.01){if(Math.abs(f+g)<.1&&Math.abs(_+w)<.1&&Math.abs(x+y)<.1&&Math.abs(u+m+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(u+1)/2,C=(m+1)/2,B=(v+1)/2,D=(f+g)/4,b=(_+w)/4,I=(x+y)/4;return N>C&&N>B?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=D/n,r=b/n):C>B?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=D/s,r=I/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=b/r,s=I/r),this.set(n,s,r,e),this}let R=Math.sqrt((y-x)*(y-x)+(_-w)*(_-w)+(g-f)*(g-f));return Math.abs(R)<.001&&(R=1),this.x=(y-x)/R,this.y=(_-w)/R,this.z=(g-f)/R,this.w=Math.acos((u+m+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gn(this.x,t.x,e.x),this.y=Gn(this.y,t.y,e.y),this.z=Gn(this.z,t.z,e.z),this.w=Gn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gn(this.x,t,e),this.y=Gn(this.y,t,e),this.z=Gn(this.z,t,e),this.w=Gn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Gn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gp.prototype.isVector4=!0;var _i=gp,lu=class extends ra{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hs,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _i(0,0,t,e),this.scissorTest=!1,this.viewport=new _i(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ws({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Hs,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ul(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class extends lu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hc=class extends Ws{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fs,this.minFilter=fs,this.wrapR=sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cu=class extends Ws{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fs,this.minFilter=fs,this.wrapR=sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Uu=class Uu{constructor(t,e,n,s,r,a,l,c,u,f,_,g,m,x,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,u,f,_,g,m,x,w,y)}set(t,e,n,s,r,a,l,c,u,f,_,g,m,x,w,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=c,v[2]=u,v[6]=f,v[10]=_,v[14]=g,v[3]=m,v[7]=x,v[11]=w,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wo.setFromMatrixColumn(t,0).length(),r=1/Wo.setFromMatrixColumn(t,1).length(),a=1/Wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s),f=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let g=a*f,m=a*_,x=l*f,w=l*_;e[0]=c*f,e[4]=-c*_,e[8]=u,e[1]=m+x*u,e[5]=g-w*u,e[9]=-l*c,e[2]=w-g*u,e[6]=x+m*u,e[10]=a*c}else if(t.order==="YXZ"){let g=c*f,m=c*_,x=u*f,w=u*_;e[0]=g+w*l,e[4]=x*l-m,e[8]=a*u,e[1]=a*_,e[5]=a*f,e[9]=-l,e[2]=m*l-x,e[6]=w+g*l,e[10]=a*c}else if(t.order==="ZXY"){let g=c*f,m=c*_,x=u*f,w=u*_;e[0]=g-w*l,e[4]=-a*_,e[8]=x+m*l,e[1]=m+x*l,e[5]=a*f,e[9]=w-g*l,e[2]=-a*u,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let g=a*f,m=a*_,x=l*f,w=l*_;e[0]=c*f,e[4]=x*u-m,e[8]=g*u+w,e[1]=c*_,e[5]=w*u+g,e[9]=m*u-x,e[2]=-u,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let g=a*c,m=a*u,x=l*c,w=l*u;e[0]=c*f,e[4]=w-g*_,e[8]=x*_+m,e[1]=_,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=m*_+x,e[10]=g-w*_}else if(t.order==="XZY"){let g=a*c,m=a*u,x=l*c,w=l*u;e[0]=c*f,e[4]=-_,e[8]=u*f,e[1]=g*_+w,e[5]=a*f,e[9]=m*_-x,e[2]=x*_-m,e[6]=l*f,e[10]=w*_+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a_,t,o_)}lookAt(t,e,n){let s=this.elements;return or.subVectors(t,e),or.lengthSq()===0&&(or.z=1),or.normalize(),Wa.crossVectors(n,or),Wa.lengthSq()===0&&(Math.abs(n.z)===1?or.x+=1e-4:or.z+=1e-4,or.normalize(),Wa.crossVectors(n,or)),Wa.normalize(),ph.crossVectors(or,Wa),s[0]=Wa.x,s[4]=ph.x,s[8]=or.x,s[1]=Wa.y,s[5]=ph.y,s[9]=or.y,s[2]=Wa.z,s[6]=ph.z,s[10]=or.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],f=n[1],_=n[5],g=n[9],m=n[13],x=n[2],w=n[6],y=n[10],v=n[14],R=n[3],N=n[7],C=n[11],B=n[15],D=s[0],b=s[4],I=s[8],O=s[12],G=s[1],Z=s[5],Q=s[9],ht=s[13],W=s[2],J=s[6],st=s[10],$=s[14],gt=s[3],at=s[7],wt=s[11],Et=s[15];return r[0]=a*D+l*G+c*W+u*gt,r[4]=a*b+l*Z+c*J+u*at,r[8]=a*I+l*Q+c*st+u*wt,r[12]=a*O+l*ht+c*$+u*Et,r[1]=f*D+_*G+g*W+m*gt,r[5]=f*b+_*Z+g*J+m*at,r[9]=f*I+_*Q+g*st+m*wt,r[13]=f*O+_*ht+g*$+m*Et,r[2]=x*D+w*G+y*W+v*gt,r[6]=x*b+w*Z+y*J+v*at,r[10]=x*I+w*Q+y*st+v*wt,r[14]=x*O+w*ht+y*$+v*Et,r[3]=R*D+N*G+C*W+B*gt,r[7]=R*b+N*Z+C*J+B*at,r[11]=R*I+N*Q+C*st+B*wt,r[15]=R*O+N*ht+C*$+B*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],u=t[13],f=t[2],_=t[6],g=t[10],m=t[14],x=t[3],w=t[7],y=t[11],v=t[15],R=c*m-u*g,N=l*m-u*_,C=l*g-c*_,B=a*m-u*f,D=a*g-c*f,b=a*_-l*f;return e*(w*R-y*N+v*C)-n*(x*R-y*B+v*D)+s*(x*N-w*B+v*b)-r*(x*C-w*D+y*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-n*(r*f-l*c)+s*(r*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],u=t[7],f=t[8],_=t[9],g=t[10],m=t[11],x=t[12],w=t[13],y=t[14],v=t[15],R=e*l-n*a,N=e*c-s*a,C=e*u-r*a,B=n*c-s*l,D=n*u-r*l,b=s*u-r*c,I=f*w-_*x,O=f*y-g*x,G=f*v-m*x,Z=_*y-g*w,Q=_*v-m*w,ht=g*v-m*y,W=R*ht-N*Q+C*Z+B*G-D*O+b*I;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/W;return t[0]=(l*ht-c*Q+u*Z)*J,t[1]=(s*Q-n*ht-r*Z)*J,t[2]=(w*b-y*D+v*B)*J,t[3]=(g*D-_*b-m*B)*J,t[4]=(c*G-a*ht-u*O)*J,t[5]=(e*ht-s*G+r*O)*J,t[6]=(y*C-x*b-v*N)*J,t[7]=(f*b-g*C+m*N)*J,t[8]=(a*Q-l*G+u*I)*J,t[9]=(n*G-e*Q-r*I)*J,t[10]=(x*D-w*C+v*R)*J,t[11]=(_*C-f*D-m*R)*J,t[12]=(l*O-a*Z-c*I)*J,t[13]=(e*Z-n*O+s*I)*J,t[14]=(w*N-x*B-y*R)*J,t[15]=(f*B-_*N+g*R)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*c,u*c+s*l,0,u*l+s*c,f*l+n,f*c-s*a,0,u*c-s*l,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,u=r+r,f=a+a,_=l+l,g=r*u,m=r*f,x=r*_,w=a*f,y=a*_,v=l*_,R=c*u,N=c*f,C=c*_,B=n.x,D=n.y,b=n.z;return s[0]=(1-(w+v))*B,s[1]=(m+C)*B,s[2]=(x-N)*B,s[3]=0,s[4]=(m-C)*D,s[5]=(1-(g+v))*D,s[6]=(y+R)*D,s[7]=0,s[8]=(x+N)*b,s[9]=(y-R)*b,s[10]=(1-(g+w))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wo.set(s[0],s[1],s[2]).length(),l=Wo.set(s[4],s[5],s[6]).length(),c=Wo.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Br.copy(this);let u=1/a,f=1/l,_=1/c;return Br.elements[0]*=u,Br.elements[1]*=u,Br.elements[2]*=u,Br.elements[4]*=f,Br.elements[5]*=f,Br.elements[6]*=f,Br.elements[8]*=_,Br.elements[9]*=_,Br.elements[10]*=_,e.setFromRotationMatrix(Br),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=yr,c=!1){let u=this.elements,f=2*r/(e-t),_=2*r/(n-s),g=(e+t)/(e-t),m=(n+s)/(n-s),x,w;if(c)x=r/(a-r),w=a*r/(a-r);else if(l===yr)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(l===cl)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=g,u[12]=0,u[1]=0,u[5]=_,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=w,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=yr,c=!1){let u=this.elements,f=2/(e-t),_=2/(n-s),g=-(e+t)/(e-t),m=-(n+s)/(n-s),x,w;if(c)x=1/(a-r),w=a/(a-r);else if(l===yr)x=-2/(a-r),w=-(a+r)/(a-r);else if(l===cl)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=g,u[1]=0,u[5]=_,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=x,u[14]=w,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Uu.prototype.isMatrix4=!0;var ni=Uu,Wo=new tt,Br=new ni,a_=new tt(0,0,0),o_=new tt(1,1,1),Wa=new tt,ph=new tt,or=new tt,tm=new ni,em=new aa,Ca=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],u=s[5],f=s[9],_=s[2],g=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Gn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return em.setFromEuler(this),this.setFromQuaternion(em,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ca.DEFAULT_ORDER="XYZ";var uc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l_=0,nm=new tt,Xo=new aa,Ma=new ni,mh=new tt,Xl=new tt,c_=new tt,h_=new aa,im=new tt(1,0,0),sm=new tt(0,1,0),rm=new tt(0,0,1),am={type:"added"},u_={type:"removed"},qo={type:"childadded",child:null},rf={type:"childremoved",child:null},Ti=class i extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Ca,n=new aa,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ni},normalMatrix:{value:new vn}}),this.matrix=new ni,this.matrixWorld=new ni,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(im,t)}rotateY(t){return this.rotateOnAxis(sm,t)}rotateZ(t){return this.rotateOnAxis(rm,t)}translateOnAxis(t,e){return nm.copy(t).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(im,t)}translateY(t){return this.translateOnAxis(sm,t)}translateZ(t){return this.translateOnAxis(rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mh.copy(t):mh.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(Xl,mh,this.up):Ma.lookAt(mh,Xl,this.up),this.quaternion.setFromRotationMatrix(Ma),s&&(Ma.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(Ma),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(on("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(am),qo.child=t,this.dispatchEvent(qo),qo.child=null):on("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u_),rf.child=t,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(am),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,t,c_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,h_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let _=c[u];r(t.shapes,_)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),f=a(t.images),_=a(t.shapes),g=a(t.skeletons),m=a(t.animations),x=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ti.DEFAULT_UP=new tt(0,1,0);Ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},dl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let w of t.hand.values()){let y=e.getJointPose(w,n),v=this._getHandJoint(u,w);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let f=u.joints["index-finger-tip"],_=u.joints["thumb-tip"],g=f.position.distanceTo(_.position),m=.02,x=.005;u.inputState.pinching&&g>m+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&g<=m-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xa={h:0,s:0,l:0},gh={h:0,s:0,l:0};function af(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var je=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Is){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yn.workingColorSpace){if(t=n_(t,1),e=Gn(e,0,1),n=Gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=af(a,r,t+1/3),this.g=af(a,r,t),this.b=af(a,r,t-1/3)}return Yn.colorSpaceToWorking(this,s),this}setStyle(t,e=Is){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Is){let n=vg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}copyLinearToSRGB(t){return this.r=ol(t.r),this.g=ol(t.g),this.b=ol(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Is){return Yn.workingToColorSpace(Ps.copy(this),t),Math.round(Gn(Ps.r*255,0,255))*65536+Math.round(Gn(Ps.g*255,0,255))*256+Math.round(Gn(Ps.b*255,0,255))}getHexString(t=Is){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yn.workingColorSpace){Yn.workingToColorSpace(Ps.copy(this),e);let n=Ps.r,s=Ps.g,r=Ps.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,u,f=(l+a)/2;if(l===a)c=0,u=0;else{let _=a-l;switch(u=f<=.5?_/(a+l):_/(2-a-l),a){case n:c=(s-r)/_+(s<r?6:0);break;case s:c=(r-n)/_+2;break;case r:c=(n-s)/_+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Yn.workingColorSpace){return Yn.workingToColorSpace(Ps.copy(this),e),t.r=Ps.r,t.g=Ps.g,t.b=Ps.b,t}getStyle(t=Is){Yn.workingToColorSpace(Ps.copy(this),t);let e=Ps.r,n=Ps.g,s=Ps.b;return t!==Is?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xa),this.setHSL(Xa.h+t,Xa.s+e,Xa.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xa),t.getHSL(gh);let n=Qd(Xa.h,gh.h,e),s=Qd(Xa.s,gh.s,e),r=Qd(Xa.l,gh.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ps=new je;je.NAMES=vg;var oa=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ca,this.environmentIntensity=1,this.environmentRotation=new Ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zr=new tt,Sa=new tt,of=new tt,ba=new tt,Yo=new tt,Zo=new tt,om=new tt,lf=new tt,cf=new tt,hf=new tt,uf=new _i,df=new _i,ff=new _i,ia=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zr.subVectors(t,e),s.cross(zr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zr.subVectors(s,e),Sa.subVectors(n,e),of.subVectors(t,e);let a=zr.dot(zr),l=zr.dot(Sa),c=zr.dot(of),u=Sa.dot(Sa),f=Sa.dot(of),_=a*u-l*l;if(_===0)return r.set(0,0,0),null;let g=1/_,m=(u*c-l*f)*g,x=(a*f-l*c)*g;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,ba)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ba.x),c.addScaledVector(a,ba.y),c.addScaledVector(l,ba.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return uf.setScalar(0),df.setScalar(0),ff.setScalar(0),uf.fromBufferAttribute(t,e),df.fromBufferAttribute(t,n),ff.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uf,r.x),a.addScaledVector(df,r.y),a.addScaledVector(ff,r.z),a}static isFrontFacing(t,e,n,s){return zr.subVectors(n,e),Sa.subVectors(t,e),zr.cross(Sa).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zr.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),zr.cross(Sa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Yo.subVectors(s,n),Zo.subVectors(r,n),lf.subVectors(t,n);let c=Yo.dot(lf),u=Zo.dot(lf);if(c<=0&&u<=0)return e.copy(n);cf.subVectors(t,s);let f=Yo.dot(cf),_=Zo.dot(cf);if(f>=0&&_<=f)return e.copy(s);let g=c*_-f*u;if(g<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(Yo,a);hf.subVectors(t,r);let m=Yo.dot(hf),x=Zo.dot(hf);if(x>=0&&m<=x)return e.copy(r);let w=m*u-c*x;if(w<=0&&u>=0&&x<=0)return l=u/(u-x),e.copy(n).addScaledVector(Zo,l);let y=f*x-m*_;if(y<=0&&_-f>=0&&m-x>=0)return om.subVectors(r,s),l=(_-f)/(_-f+(m-x)),e.copy(s).addScaledVector(om,l);let v=1/(y+w+g);return a=w*v,l=g*v,e.copy(n).addScaledVector(Yo,a).addScaledVector(Zo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},la=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,kr):kr.fromBufferAttribute(r,a),kr.applyMatrix4(t.matrixWorld),this.expandByPoint(kr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_h.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_h.copy(n.boundingBox)),_h.applyMatrix4(t.matrixWorld),this.union(_h)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kr),kr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ql),vh.subVectors(this.max,ql),Jo.subVectors(t.a,ql),$o.subVectors(t.b,ql),Ko.subVectors(t.c,ql),qa.subVectors($o,Jo),Ya.subVectors(Ko,$o),Mo.subVectors(Jo,Ko);let e=[0,-qa.z,qa.y,0,-Ya.z,Ya.y,0,-Mo.z,Mo.y,qa.z,0,-qa.x,Ya.z,0,-Ya.x,Mo.z,0,-Mo.x,-qa.y,qa.x,0,-Ya.y,Ya.x,0,-Mo.y,Mo.x,0];return!pf(e,Jo,$o,Ko,vh)||(e=[1,0,0,0,1,0,0,0,1],!pf(e,Jo,$o,Ko,vh))?!1:(xh.crossVectors(qa,Ya),e=[xh.x,xh.y,xh.z],pf(e,Jo,$o,Ko,vh))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wa=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],kr=new tt,_h=new la,Jo=new tt,$o=new tt,Ko=new tt,qa=new tt,Ya=new tt,Mo=new tt,ql=new tt,vh=new tt,xh=new tt,So=new tt;function pf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){So.fromArray(i,r);let l=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),c=t.dot(So),u=e.dot(So),f=n.dot(So);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}var Ki=new tt,yh=new ae,f_=0,Mr=class extends ra{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ap,this.updateRanges=[],this.gpuType=br,this.version=0,this._normalizationScale=t!==void 0?bd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yh.fromBufferAttribute(this,e),yh.applyMatrix3(t),this.setXY(e,yh.x,yh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix3(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix4(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.applyNormalMatrix(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ki.fromBufferAttribute(this,e),Ki.transformDirection(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_g(t,this.array)}};var dc=class extends Mr{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fc=class extends Mr{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Mr{constructor(t,e,n){super(new Float32Array(t),e,n)}},p_=new la,Yl=new tt,mf=new tt,ca=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):p_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yl.subVectors(t,this.center);let e=Yl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yl.copy(t.center).add(mf)),this.expandByPoint(Yl.copy(t.center).sub(mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},m_=0,xr=new ni,gf=new Ti,jo=new tt,lr=new la,Zl=new la,ds=new tt,vi=class i extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t_(t)?fc:dc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new vn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xr.makeRotationFromQuaternion(t),this.applyMatrix4(xr),this}rotateX(t){return xr.makeRotationX(t),this.applyMatrix4(xr),this}rotateY(t){return xr.makeRotationY(t),this.applyMatrix4(xr),this}rotateZ(t){return xr.makeRotationZ(t),this.applyMatrix4(xr),this}translate(t,e,n){return xr.makeTranslation(t,e,n),this.applyMatrix4(xr),this}scale(t,e,n){return xr.makeScale(t,e,n),this.applyMatrix4(xr),this}lookAt(t){return gf.lookAt(t),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new la);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];lr.setFromBufferAttribute(r),this.morphTargetsRelative?(ds.addVectors(this.boundingBox.min,lr.min),this.boundingBox.expandByPoint(ds),ds.addVectors(this.boundingBox.max,lr.max),this.boundingBox.expandByPoint(ds)):(this.boundingBox.expandByPoint(lr.min),this.boundingBox.expandByPoint(lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){on("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(lr.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Zl.setFromBufferAttribute(l),this.morphTargetsRelative?(ds.addVectors(lr.min,Zl.min),lr.expandByPoint(ds),ds.addVectors(lr.max,Zl.max),lr.expandByPoint(ds)):(lr.expandByPoint(Zl.min),lr.expandByPoint(Zl.max))}lr.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ds.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ds));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)ds.fromBufferAttribute(l,u),c&&(jo.fromBufferAttribute(t,u),ds.add(jo)),s=Math.max(s,n.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&on('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){on("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mr(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let O=0;O<n.count;O++)l[O]=new tt,c[O]=new tt;let f=new tt,_=new tt,g=new tt,m=new ae,x=new ae,w=new ae,y=new tt,v=new tt;function R(O,G,Z){u[O]=u[G]=u[Z]=1,f.fromBufferAttribute(n,O),_.fromBufferAttribute(n,G),g.fromBufferAttribute(n,Z),m.fromBufferAttribute(r,O),x.fromBufferAttribute(r,G),w.fromBufferAttribute(r,Z),_.sub(f),g.sub(f),x.sub(m),w.sub(m);let Q=1/(x.x*w.y-w.x*x.y);isFinite(Q)&&(y.copy(_).multiplyScalar(w.y).addScaledVector(g,-x.y).multiplyScalar(Q),v.copy(g).multiplyScalar(x.x).addScaledVector(_,-w.x).multiplyScalar(Q),l[O].add(y),l[G].add(y),l[Z].add(y),c[O].add(v),c[G].add(v),c[Z].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let O=0,G=N.length;O<G;++O){let Z=N[O],Q=Z.start,ht=Z.count;for(let W=Q,J=Q+ht;W<J;W+=3)R(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let C=new tt,B=new tt,D=new tt,b=new tt;function I(O){D.fromBufferAttribute(s,O),b.copy(D);let G=l[O];C.copy(G),C.sub(D.multiplyScalar(D.dot(G))).normalize(),B.crossVectors(b,G);let Q=B.dot(c[O])<0?-1:1;a.setXYZW(O,C.x,C.y,C.z,Q)}for(let O=0,G=n.count;O<G;++O)u[O]&&I(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mr(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);let s=new tt,r=new tt,a=new tt,l=new tt,c=new tt,u=new tt,f=new tt,_=new tt;if(t)for(let g=0,m=t.count;g<m;g+=3){let x=t.getX(g+0),w=t.getX(g+1),y=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,y),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),l.add(f),c.add(f),u.add(f),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let g=0,m=e.count;g<m;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),n.setXYZ(g+0,f.x,f.y,f.z),n.setXYZ(g+1,f.x,f.y,f.z),n.setXYZ(g+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ds.fromBufferAttribute(t,e),ds.normalize(),t.setXYZ(e,ds.x,ds.y,ds.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,_=l.normalized,g=new u.constructor(c.length*f),m=0,x=0;for(let w=0,y=c.length;w<y;w++){l.isInterleavedBufferAttribute?m=c[w]*l.data.stride+l.offset:m=c[w]*f;for(let v=0;v<f;v++)g[x++]=u[m++]}return new Mr(g,f,_)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],u=t(c,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,_=u.length;f<_;f++){let g=u[f],m=t(g,n);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let _=0,g=u.length;_<g;_++){let m=u[_];f.push(m.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],_=r[u];for(let g=0,m=_.length;g<m;g++)f.push(_[g].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let _=a[u];this.addGroup(_.start,_.count,_.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=so()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=so()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gs=new tt,pc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bd(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix4(t),this.setXYZ(e,Gs.x,Gs.y,Gs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyNormalMatrix(t),this.setXYZ(e,Gs.x,Gs.y,Gs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.transformDirection(t),this.setXYZ(e,Gs.x,Gs.y,Gs.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){cc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mr(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){cc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gg(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_g(t,this.data.array)}},_f=new tt,g_=new tt,__=new vn,Vr=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_f.subVectors(n,e).cross(g_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_f),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||__.getNormalMatrix(t),s=this.coplanarPoint(_f).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v_=0,Gr=class extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Tl,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Gf,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zh,this.stencilZFail=Zh,this.stencilZPass=Zh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new je().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vr().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fl=class extends Gr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qo,Jl=new tt,tl=new tt,el=new tt,nl=new ae,$l=new ae,xg=new ni,Mh=new tt,Kl=new tt,Sh=new tt,cm=new ae,vf=new ae,hm=new ae,mc=class extends Ti{constructor(t=new fl){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new vi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hu(e,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new pc(n,3,0,!1)),Qo.setAttribute("uv",new pc(n,2,3,!1))}this.geometry=Qo,this.material=t,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&on('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tl.setFromMatrixScale(this.matrixWorld),xg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),el.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tl.multiplyScalar(-el.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;bh(Mh.set(-.5,-.5,0),el,a,tl,s,r),bh(Kl.set(.5,-.5,0),el,a,tl,s,r),bh(Sh.set(.5,.5,0),el,a,tl,s,r),cm.set(0,0),vf.set(1,0),hm.set(1,1);let l=t.ray.intersectTriangle(Mh,Kl,Sh,!1,Jl);if(l===null&&(bh(Kl.set(-.5,.5,0),el,a,tl,s,r),vf.set(0,1),l=t.ray.intersectTriangle(Mh,Sh,Kl,!1,Jl),l===null))return;let c=t.ray.origin.distanceTo(Jl);c<t.near||c>t.far||e.push({distance:c,point:Jl.clone(),uv:ia.getInterpolation(Jl,Mh,Kl,Sh,cm,vf,hm,new ae),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function bh(i,t,e,n,s,r){nl.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($l.x=r*nl.x-s*nl.y,$l.y=s*nl.x+r*nl.y):$l.copy(nl),i.copy(t),i.x+=$l.x,i.y+=$l.y,i.applyMatrix4(xg)}var Ta=new tt,xf=new tt,wh=new tt,Th=new tt,pl=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ta)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ta.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ta.copy(this.origin).addScaledVector(this.direction,e),Ta.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xf.copy(t).add(e).multiplyScalar(.5),wh.copy(e).sub(t).normalize(),Th.copy(this.origin).sub(xf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wh),l=Th.dot(this.direction),c=-Th.dot(wh),u=Th.lengthSq(),f=Math.abs(1-a*a),_,g,m,x;if(f>0)if(_=a*c-l,g=a*l-c,x=r*f,_>=0)if(g>=-x)if(g<=x){let w=1/f;_*=w,g*=w,m=_*(_+a*g+2*l)+g*(a*_+g+2*c)+u}else g=r,_=Math.max(0,-(a*g+l)),m=-_*_+g*(g+2*c)+u;else g=-r,_=Math.max(0,-(a*g+l)),m=-_*_+g*(g+2*c)+u;else g<=-x?(_=Math.max(0,-(-a*r+l)),g=_>0?-r:Math.min(Math.max(-r,-c),r),m=-_*_+g*(g+2*c)+u):g<=x?(_=0,g=Math.min(Math.max(-r,-c),r),m=g*(g+2*c)+u):(_=Math.max(0,-(a*r+l)),g=_>0?r:Math.min(Math.max(-r,-c),r),m=-_*_+g*(g+2*c)+u);else g=a>0?-r:r,_=Math.max(0,-(a*g+l)),m=-_*_+g*(g+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(xf).addScaledVector(wh,g),m}intersectSphere(t,e){if(t.radius<0)return null;Ta.subVectors(t.center,this.origin);let n=Ta.dot(this.direction),s=Ta.dot(Ta)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,u=1/this.direction.x,f=1/this.direction.y,_=1/this.direction.z,g=this.origin;return u>=0?(n=(t.min.x-g.x)*u,s=(t.max.x-g.x)*u):(n=(t.max.x-g.x)*u,s=(t.min.x-g.x)*u),f>=0?(r=(t.min.y-g.y)*f,a=(t.max.y-g.y)*f):(r=(t.max.y-g.y)*f,a=(t.min.y-g.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(l=(t.min.z-g.z)*_,c=(t.max.z-g.z)*_):(l=(t.max.z-g.z)*_,c=(t.min.z-g.z)*_),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ta)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,_=t.x-a.x,g=t.y-a.y,m=t.z-a.z,x=e.x-a.x,w=e.y-a.y,y=e.z-a.z,v=n.x-a.x,R=n.y-a.y,N=n.z-a.z,C=Math.abs(c),B=Math.abs(u),D=Math.abs(f),b,I,O,G,Z,Q,ht,W,J,st,$,gt;if(C>=B&&C>=D?(O=c,Q=_,J=x,gt=v,c>=0?(b=u,I=f,G=g,Z=m,ht=w,W=y,st=R,$=N):(b=f,I=u,G=m,Z=g,ht=y,W=w,st=N,$=R)):B>=D?(O=u,Q=g,J=w,gt=R,u>=0?(b=f,I=c,G=m,Z=_,ht=y,W=x,st=N,$=v):(b=c,I=f,G=_,Z=m,ht=x,W=y,st=v,$=N)):(O=f,Q=m,J=y,gt=N,f>=0?(b=c,I=u,G=_,Z=g,ht=x,W=w,st=v,$=R):(b=u,I=c,G=g,Z=_,ht=w,W=x,st=R,$=v)),O===0)return null;let at=b/O,wt=I/O,Et=1/O,Wt=G-at*Q,re=Z-wt*Q,xt=ht-at*J,Zt=W-wt*J,le=st-at*gt,me=$-wt*gt,ce=le*Zt-me*xt,Se=Wt*me-re*le,rn=xt*re-Zt*Wt;if(s){if(ce<0||Se<0||rn<0)return null}else if((ce<0||Se<0||rn<0)&&(ce>0||Se>0||rn>0))return null;let Oe=ce+Se+rn;if(Oe===0)return null;let It=Et*(ce*Q+Se*J+rn*gt);return(Oe>0?It<0:It>0)?null:this.at(It/Oe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ca,this.combine=Hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},um=new ni,bo=new pl,Eh=new ca,dm=new tt,Ah=new tt,Ch=new tt,Rh=new tt,yf=new tt,Ph=new tt,fm=new tt,Ih=new tt,En=class extends Ti{constructor(t=new vi,e=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Ph.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let f=l[c],_=r[c];f!==0&&(yf.fromBufferAttribute(_,t),a?Ph.addScaledVector(yf,f):Ph.addScaledVector(yf.sub(e),f))}e.add(Ph)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eh.copy(n.boundingSphere),Eh.applyMatrix4(r),bo.copy(t.ray).recast(t.near),!(Eh.containsPoint(bo.origin)===!1&&(bo.intersectSphere(Eh,dm)===null||bo.origin.distanceToSquared(dm)>(t.far-t.near)**2))&&(um.copy(r).invert(),bo.copy(t.ray).applyMatrix4(um),!(n.boundingBox!==null&&bo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,_=r.attributes.normal,g=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,w=g.length;x<w;x++){let y=g[x],v=a[y.materialIndex],R=Math.max(y.start,m.start),N=Math.min(l.count,Math.min(y.start+y.count,m.start+m.count));for(let C=R,B=N;C<B;C+=3){let D=l.getX(C),b=l.getX(C+1),I=l.getX(C+2);s=Lh(this,v,t,n,u,f,_,D,b,I),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let y=x,v=w;y<v;y+=3){let R=l.getX(y),N=l.getX(y+1),C=l.getX(y+2);s=Lh(this,a,t,n,u,f,_,R,N,C),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,w=g.length;x<w;x++){let y=g[x],v=a[y.materialIndex],R=Math.max(y.start,m.start),N=Math.min(c.count,Math.min(y.start+y.count,m.start+m.count));for(let C=R,B=N;C<B;C+=3){let D=C,b=C+1,I=C+2;s=Lh(this,v,t,n,u,f,_,D,b,I),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),w=Math.min(c.count,m.start+m.count);for(let y=x,v=w;y<v;y+=3){let R=y,N=y+1,C=y+2;s=Lh(this,a,t,n,u,f,_,R,N,C),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function x_(i,t,e,n,s,r,a,l){let c;if(t.side===Ss?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===eo,l),c===null)return null;Ih.copy(l),Ih.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Ih);return u<e.near||u>e.far?null:{distance:u,point:Ih.clone(),object:i}}function Lh(i,t,e,n,s,r,a,l,c,u){i.getVertexPosition(l,Ah),i.getVertexPosition(c,Ch),i.getVertexPosition(u,Rh);let f=x_(i,t,e,n,Ah,Ch,Rh,fm);if(f){let _=new tt;ia.getBarycoord(fm,Ah,Ch,Rh,_),s&&(f.uv=ia.getInterpolatedAttribute(s,l,c,u,_,new ae)),r&&(f.uv1=ia.getInterpolatedAttribute(r,l,c,u,_,new ae)),a&&(f.normal=ia.getInterpolatedAttribute(a,l,c,u,_,new tt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let g={a:l,b:c,c:u,normal:new tt,materialIndex:0};ia.getNormal(Ah,Ch,Rh,g.normal),f.face=g,f.barycoord=_}return f}var gc=class extends Ws{constructor(t=null,e=1,n=1,s,r,a,l,c,u=fs,f=fs,_,g){super(null,a,l,c,u,f,s,r,_,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _c=class extends Mr{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},il=new ni,pm=new ni,Dh=[],mm=new la,y_=new ni,jl=new En,Ql=new ca,Ja=class extends En{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _c(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new la),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,il),mm.copy(t.boundingBox).applyMatrix4(il),this.boundingBox.union(mm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ca),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,il),Ql.copy(t.boundingSphere).applyMatrix4(il),this.boundingSphere.union(Ql)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jl.geometry=this.geometry,jl.material=this.material,jl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ql.copy(this.boundingSphere),Ql.applyMatrix4(n),t.ray.intersectsSphere(Ql)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,il),pm.multiplyMatrices(n,il),jl.matrixWorld=pm,jl.raycast(t,Dh);for(let a=0,l=Dh.length;a<l;a++){let c=Dh[a];c.instanceId=r,c.object=this,e.push(c)}Dh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _c(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(s*this.count),s,this.count,Gu,br));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wo=new ca,M_=new ae(.5,.5),Nh=new tt,$a=class{constructor(t=new Vr,e=new Vr,n=new Vr,s=new Vr,r=new Vr,a=new Vr){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yr,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],u=r[3],f=r[4],_=r[5],g=r[6],m=r[7],x=r[8],w=r[9],y=r[10],v=r[11],R=r[12],N=r[13],C=r[14],B=r[15];if(s[0].setComponents(u-a,m-f,v-x,B-R).normalize(),s[1].setComponents(u+a,m+f,v+x,B+R).normalize(),s[2].setComponents(u+l,m+_,v+w,B+N).normalize(),s[3].setComponents(u-l,m-_,v-w,B-N).normalize(),n)s[4].setComponents(c,g,y,C).normalize(),s[5].setComponents(u-c,m-g,v-y,B-C).normalize();else if(s[4].setComponents(u-c,m-g,v-y,B-C).normalize(),e===yr)s[5].setComponents(u+c,m+g,v+y,B+C).normalize();else if(e===cl)s[5].setComponents(c,g,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(t){wo.center.set(0,0,0);let e=M_.distanceTo(t.center);return wo.radius=.7071067811865476+e,wo.applyMatrix4(t.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nh.x=s.normal.x>0?t.max.x:t.min.x,Nh.y=s.normal.y>0?t.max.y:t.min.y,Nh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gm=new ni,uu=class i{constructor(){this.coordinateSystem=yr,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $a),n[s].setFromProjectionMatrix(gm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $a),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ml=class extends Gr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},du=new tt,fu=new tt,_m=new ni,tc=new pl,Uh=new ca,Mf=new tt,vm=new tt,pu=class extends Ti{constructor(t=new vi,e=new ml){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)du.fromBufferAttribute(e,s-1),fu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=du.distanceTo(fu);t.setAttribute("lineDistance",new Qe(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uh.copy(n.boundingSphere),Uh.applyMatrix4(s),Uh.radius+=r,t.ray.intersectsSphere(Uh)===!1)return;_m.copy(s).invert(),tc.copy(t.ray).applyMatrix4(_m);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=m,y=x-1;w<y;w+=u){let v=f.getX(w),R=f.getX(w+1),N=Fh(this,t,tc,c,v,R,w);N&&e.push(N)}if(this.isLineLoop){let w=f.getX(x-1),y=f.getX(m),v=Fh(this,t,tc,c,w,y,x-1);v&&e.push(v)}}else{let m=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count);for(let w=m,y=x-1;w<y;w+=u){let v=Fh(this,t,tc,c,w,w+1,w);v&&e.push(v)}if(this.isLineLoop){let w=Fh(this,t,tc,c,x-1,m,x-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Fh(i,t,e,n,s,r,a){let l=i.geometry.attributes.position;if(du.fromBufferAttribute(l,s),fu.fromBufferAttribute(l,r),e.distanceSqToSegment(du,fu,Mf,vm)>n)return;Mf.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Mf);if(!(u<t.near||u>t.far))return{distance:u,point:vm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var xm=new tt,ym=new tt,vc=class extends pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xm.fromBufferAttribute(e,s),ym.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xm.distanceTo(ym);t.setAttribute("lineDistance",new Qe(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mu=class extends Gr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mm=new ni,If=new pl,Oh=new ca,Bh=new tt,Ra=class extends Ti{constructor(t=new vi,e=new mu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oh.copy(n.boundingSphere),Oh.applyMatrix4(s),Oh.radius+=r,t.ray.intersectsSphere(Oh)===!1)return;Mm.copy(s).invert(),If.copy(t.ray).applyMatrix4(Mm);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=n.index,_=n.attributes.position;if(u!==null){let g=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=g,w=m;x<w;x++){let y=u.getX(x);Bh.fromBufferAttribute(_,y),Sm(Bh,y,c,s,t,e,this)}}else{let g=Math.max(0,a.start),m=Math.min(_.count,a.start+a.count);for(let x=g,w=m;x<w;x++)Bh.fromBufferAttribute(_,x),Sm(Bh,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Sm(i,t,e,n,s,r,a){let l=If.distanceSqToPoint(i);if(l<e){let c=new tt;If.closestPointToPoint(i,c),c.applyMatrix4(n);let u=s.ray.origin.distanceTo(c);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xc=class extends Ws{constructor(t=[],e=Po,n,s,r,a,l,c,u,f){super(t,e,n,s,r,a,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yc=class extends Ws{constructor(t,e,n,s,r,a,l,c,u){super(t,e,n,s,r,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pa=class extends Ws{constructor(t,e,n=Xr,s,r,a,l=fs,c=fs,u,f=Aa,_=1){if(f!==Aa&&f!==Ua)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:_};super(g,s,r,a,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ul(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mc=class extends Pa{constructor(t,e=Xr,n=Po,s,r,a=fs,l=fs,c,u=Aa){let f={width:t,height:t,depth:1},_=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,c,u),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sc=class extends Ws{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gl=class i extends vi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],f=[],_=[],g=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(_,2));function x(w,y,v,R,N,C,B,D,b,I,O){let G=C/b,Z=B/I,Q=C/2,ht=B/2,W=D/2,J=b+1,st=I+1,$=0,gt=0,at=new tt;for(let wt=0;wt<st;wt++){let Et=wt*Z-ht;for(let Wt=0;Wt<J;Wt++){let re=Wt*G-Q;at[w]=re*R,at[y]=Et*N,at[v]=W,u.push(at.x,at.y,at.z),at[w]=0,at[y]=0,at[v]=D>0?1:-1,f.push(at.x,at.y,at.z),_.push(Wt/b),_.push(1-wt/I),$+=1}}for(let wt=0;wt<I;wt++)for(let Et=0;Et<b;Et++){let Wt=g+Et+J*wt,re=g+Et+J*(wt+1),xt=g+(Et+1)+J*(wt+1),Zt=g+(Et+1)+J*wt;c.push(Wt,re,Zt),c.push(re,xt,Zt),gt+=6}l.addGroup(m,gt,O),m+=gt,g+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bc=class i extends vi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],u=new tt,f=new ae;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let _=0,g=3;_<=e;_++,g+=3){let m=n+_/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(a[g]/t+1)/2,f.y=(a[g+1]/t+1)/2,c.push(f.x,f.y)}for(let _=1;_<=e;_++)r.push(_,_+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ka=class i extends vi{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],_=[],g=[],m=[],x=0,w=[],y=n/2,v=0;R(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(f),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(m,2));function R(){let C=new tt,B=new tt,D=0,b=(e-t)/n;for(let I=0;I<=r;I++){let O=[],G=I/r,Z=G*(e-t)+t;for(let Q=0;Q<=s;Q++){let ht=Q/s,W=ht*c+l,J=Math.sin(W),st=Math.cos(W);B.x=Z*J,B.y=-G*n+y,B.z=Z*st,_.push(B.x,B.y,B.z),C.set(J,b,st).normalize(),g.push(C.x,C.y,C.z),m.push(ht,1-G),O.push(x++)}w.push(O)}for(let I=0;I<s;I++)for(let O=0;O<r;O++){let G=w[O][I],Z=w[O+1][I],Q=w[O+1][I+1],ht=w[O][I+1];(t>0||O!==0)&&(f.push(G,Z,ht),D+=3),(e>0||O!==r-1)&&(f.push(Z,Q,ht),D+=3)}u.addGroup(v,D,0),v+=D}function N(C){let B=x,D=new ae,b=new tt,I=0,O=C===!0?t:e,G=C===!0?1:-1;for(let Q=1;Q<=s;Q++)_.push(0,y*G,0),g.push(0,G,0),m.push(.5,.5),x++;let Z=x;for(let Q=0;Q<=s;Q++){let W=Q/s*c+l,J=Math.cos(W),st=Math.sin(W);b.x=O*st,b.y=y*G,b.z=O*J,_.push(b.x,b.y,b.z),g.push(0,G,0),D.x=J*.5+.5,D.y=st*.5*G+.5,m.push(D.x,D.y),x++}for(let Q=0;Q<s;Q++){let ht=B+Q,W=Z+Q;C===!0?f.push(W,W+1,ht):f.push(W+1,W,ht),I+=3}u.addGroup(v,I,C===!0?1:2),v+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zh=new tt,kh=new tt,Sf=new tt,Vh=new ia,wc=class extends vi{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Jh*e),a=t.getIndex(),l=t.getAttribute("position"),c=a?a.count:l.count,u=[0,0,0],f=["a","b","c"],_=new Array(3),g=new Map,m=[];for(let x=0;x<c;x+=3){a?(u[0]=a.getX(x),u[1]=a.getX(x+1),u[2]=a.getX(x+2)):(u[0]=x,u[1]=x+1,u[2]=x+2);let{a:w,b:y,c:v}=Vh;if(w.fromBufferAttribute(l,u[0]),y.fromBufferAttribute(l,u[1]),v.fromBufferAttribute(l,u[2]),Vh.getNormal(Sf),_[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,_[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,_[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let R=0;R<3;R++){let N=(R+1)%3,C=_[R],B=_[N],D=Vh[f[R]],b=Vh[f[N]],I=`${C}_${B}`,O=`${B}_${C}`,G=g.get(O);G?(Sf.dot(G.normal)<=r&&(m.push(D.x,D.y,D.z),m.push(b.x,b.y,b.z)),g.set(O,null)):g.has(I)||g.set(I,{index0:u[R],index1:u[N],normal:Sf.clone()})}}for(let x of g.values())if(x){let{index0:w,index1:y}=x;zh.fromBufferAttribute(l,w),kh.fromBufferAttribute(l,y),m.push(zh.x,zh.y,zh.z),m.push(kh.x,kh.y,kh.z)}this.setAttribute("position",new Qe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},hr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,u;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),u=n[s]-a,u<0)l=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],g=n[s+1]-f,m=(a-f)/g;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new ae:new tt);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new tt,s=[],r=[],a=[],l=new tt,c=new ni;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new tt)}r[0]=new tt,a[0]=new tt;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),_=Math.abs(s[0].y),g=Math.abs(s[0].z);f<=u&&(u=f,n.set(1,0,0)),_<=u&&(u=_,n.set(0,1,0)),g<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Gn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,x))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Gn(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_l=class extends hr{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ae){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=c-this.aX,m=u-this.aY;c=g*f-m*_+this.aX,u=g*_+m*f+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gu=class extends _l{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lp(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,u){s(a,l,u*(l-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,u,f,_){let g=(a-r)/u-(l-r)/(u+f)+(l-a)/f,m=(l-a)/f-(c-a)/(f+_)+(c-l)/_;g*=f,m*=f,s(a,l,g,m)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var bm=new tt,wm=new tt,bf=new lp,wf=new lp,Tf=new lp,Ia=class extends hr{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new tt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(wm.subVectors(s[0],s[1]).add(s[0]),u=wm);let _=s[l%r],g=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(bm.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=bm),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(u.distanceToSquared(_),m),w=Math.pow(_.distanceToSquared(g),m),y=Math.pow(g.distanceToSquared(f),m);w<1e-4&&(w=1),x<1e-4&&(x=w),y<1e-4&&(y=w),bf.initNonuniformCatmullRom(u.x,_.x,g.x,f.x,x,w,y),wf.initNonuniformCatmullRom(u.y,_.y,g.y,f.y,x,w,y),Tf.initNonuniformCatmullRom(u.z,_.z,g.z,f.z,x,w,y)}else this.curveType==="catmullrom"&&(bf.initCatmullRom(u.x,_.x,g.x,f.x,this.tension),wf.initCatmullRom(u.y,_.y,g.y,f.y,this.tension),Tf.initCatmullRom(u.z,_.z,g.z,f.z,this.tension));return n.set(bf.calc(c),wf.calc(c),Tf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new tt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tm(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function S_(i,t){let e=1-i;return e*e*t}function b_(i,t){return 2*(1-i)*i*t}function w_(i,t){return i*i*t}function ic(i,t,e,n){return S_(i,t)+b_(i,e)+w_(i,n)}function T_(i,t){let e=1-i;return e*e*e*t}function E_(i,t){let e=1-i;return 3*e*e*i*t}function A_(i,t){return 3*(1-i)*i*i*t}function C_(i,t){return i*i*i*t}function sc(i,t,e,n,s){return T_(i,t)+E_(i,e)+A_(i,n)+C_(i,s)}var Tc=class extends hr{constructor(t=new ae,e=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(sc(t,s.x,r.x,a.x,l.x),sc(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_u=class extends hr{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(sc(t,s.x,r.x,a.x,l.x),sc(t,s.y,r.y,a.y,l.y),sc(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends hr{constructor(t=new ae,e=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ae){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ae){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vu=class extends hr{constructor(t=new tt,e=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends hr{constructor(t=new ae,e=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ic(t,s.x,r.x,a.x),ic(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cc=class extends hr{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ic(t,s.x,r.x,a.x),ic(t,s.y,r.y,a.y),ic(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends hr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ae){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],_=s[a>s.length-3?s.length-1:a+2];return n.set(Tm(l,c.x,u.x,f.x,_.x),Tm(l,c.y,u.y,f.y,_.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ae().fromArray(s))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:Ia,CubicBezierCurve:Tc,CubicBezierCurve3:_u,EllipseCurve:_l,LineCurve:Ec,LineCurve3:vu,QuadraticBezierCurve:Ac,QuadraticBezierCurve3:Cc,SplineCurve:Rc}),yu=class extends hr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),u=c===0?0:1-a/c;return l.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let u=0;u<c.length;u++){let f=c[u];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pc=class extends yu{constructor(t){super(),this.type="Path",this.currentPoint=new ae,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ec(this.currentPoint.clone(),new ae(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ac(this.currentPoint.clone(),new ae(t,e),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Tc(this.currentPoint.clone(),new ae(t,e),new ae(n,s),new ae(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Rc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,e+f,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let u=new _l(t,e,n,s,r,a,l,c);if(this.curves.length>0){let _=u.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vl=class extends Pc{constructor(t){super(t),this.uuid=so(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pc().fromJSON(s))}return this}};function R_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,u;if(n&&(r=N_(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let f=l,_=c;for(let g=e;g<s;g+=e){let m=i[g],x=i[g+1];m<l&&(l=m),x<c&&(c=x),m>f&&(f=m),x>_&&(_=x)}u=Math.max(f-l,_-c),u=u!==0?32767/u:0}return Ic(r,a,e,l,c,u,0),a}function yg(i,t,e,n,s){let r;if(s===X_(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Em(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Em(a/n|0,i[a],i[a+1],r);return r&&xl(r,r.next)&&(Dc(r),r=r.next),r}function Eo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xl(e,e.next)||ki(e.prev,e,e.next)===0)){if(Dc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ic(i,t,e,n,s,r,a){if(!i)return;!a&&r&&z_(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(r?I_(i,n,s,r):P_(i)){t.push(c.i,i.i,u.i),Dc(i),i=u.next,l=u.next;continue}if(i=u,i===l){a?a===1?(i=L_(Eo(i),t),Ic(i,t,e,n,s,r,2)):a===2&&D_(i,t,e,n,s,r):Ic(Eo(i),t,e,n,s,r,1);break}}}function P_(i){let t=i.prev,e=i,n=i.next;if(ki(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(s,r,a),_=Math.min(l,c,u),g=Math.max(s,r,a),m=Math.max(l,c,u),x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=g&&x.y>=_&&x.y<=m&&ec(s,l,r,c,a,u,x.x,x.y)&&ki(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function I_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ki(s,r,a)>=0)return!1;let l=s.x,c=r.x,u=a.x,f=s.y,_=r.y,g=a.y,m=Math.min(l,c,u),x=Math.min(f,_,g),w=Math.max(l,c,u),y=Math.max(f,_,g),v=Lf(m,x,t,e,n),R=Lf(w,y,t,e,n),N=i.prevZ,C=i.nextZ;for(;N&&N.z>=v&&C&&C.z<=R;){if(N.x>=m&&N.x<=w&&N.y>=x&&N.y<=y&&N!==s&&N!==a&&ec(l,f,c,_,u,g,N.x,N.y)&&ki(N.prev,N,N.next)>=0||(N=N.prevZ,C.x>=m&&C.x<=w&&C.y>=x&&C.y<=y&&C!==s&&C!==a&&ec(l,f,c,_,u,g,C.x,C.y)&&ki(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;N&&N.z>=v;){if(N.x>=m&&N.x<=w&&N.y>=x&&N.y<=y&&N!==s&&N!==a&&ec(l,f,c,_,u,g,N.x,N.y)&&ki(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;C&&C.z<=R;){if(C.x>=m&&C.x<=w&&C.y>=x&&C.y<=y&&C!==s&&C!==a&&ec(l,f,c,_,u,g,C.x,C.y)&&ki(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function L_(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xl(n,s)&&Sg(n,e,e.next,s)&&Lc(n,s)&&Lc(s,n)&&(t.push(n.i,e.i,s.i),Dc(e),Dc(e.next),e=i=s),e=e.next}while(e!==i);return Eo(e)}function D_(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&G_(a,l)){let c=bg(a,l);a=Eo(a,a.next),c=Eo(c,c.next),Ic(a,t,e,n,s,r,0),Ic(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function N_(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,u=yg(i,l,c,n,!1);u===u.next&&(u.steiner=!0),s.push(V_(u))}s.sort(U_);for(let r=0;r<s.length;r++)e=F_(s[r],e);return e}function U_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function F_(i,t){let e=O_(i,t);if(!e)return t;let n=bg(e,i);return Eo(n,n.next),Eo(e,e.next)}function O_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(xl(i,e))return e;do{if(xl(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=n&&_>r&&(r=_,a=e.x<e.next.x?e:e.next,_===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,u=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Mg(s<u?n:r,s,c,u,s<u?r:n,s,e.x,e.y)){let _=Math.abs(s-e.y)/(n-e.x);Lc(e,i)&&(_<f||_===f&&(e.x>a.x||e.x===a.x&&B_(a,e)))&&(a=e,f=_)}e=e.next}while(e!==l);return a}function B_(i,t){return ki(i.prev,i,t.prev)<0&&ki(t.next,i,i.next)<0}function z_(i,t,e,n){let s=i;do s.z===0&&(s.z=Lf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k_(s)}function k_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let u=0;u<e&&(l++,a=a.nextZ,!!a);u++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Lf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function V_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mg(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function ec(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Mg(i,t,e,n,s,r,a,l)}function G_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H_(i,t)&&(Lc(i,t)&&Lc(t,i)&&W_(i,t)&&(ki(i.prev,i,t.prev)||ki(i,t.prev,t))||xl(i,t)&&ki(i.prev,i,i.next)>0&&ki(t.prev,t,t.next)>0)}function ki(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xl(i,t){return i.x===t.x&&i.y===t.y}function Sg(i,t,e,n){let s=Hh(ki(i,t,e)),r=Hh(ki(i,t,n)),a=Hh(ki(e,n,i)),l=Hh(ki(e,n,t));return!!(s!==r&&a!==l||s===0&&Gh(i,e,t)||r===0&&Gh(i,n,t)||a===0&&Gh(e,i,n)||l===0&&Gh(e,t,n))}function Gh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hh(i){return i>0?1:i<0?-1:0}function H_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lc(i,t){return ki(i.prev,i,i.next)<0?ki(i,t,i.next)>=0&&ki(i,i.prev,t)>=0:ki(i,t,i.prev)<0||ki(i,i.next,t)<0}function W_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bg(i,t){let e=Df(i.i,i.x,i.y),n=Df(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Em(i,t,e,n){let s=Df(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Df(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Nf=class{static triangulate(t,e,n=2){return R_(t,e,n)}},To=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Am(t),Cm(n,t);let a=t.length;e.forEach(Am);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Cm(n,e[c]);let l=Nf.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Am(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nc=class i extends vi{constructor(t=new vl([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let u=t[l];a(u)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(l){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,_=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:q_,N,C=!1,B,D,b,I;if(v){N=v.getSpacedPoints(f),C=!0,g=!1;let it=v.isCatmullRomCurve3?v.closed:!1;B=v.computeFrenetFrames(f,it),D=new tt,b=new tt,I=new tt}g||(y=0,m=0,x=0,w=0);let O=l.extractPoints(u),G=O.shape,Z=O.holes;if(!To.isClockWise(G)){G=G.reverse();for(let it=0,vt=Z.length;it<vt;it++){let At=Z[it];To.isClockWise(At)&&(Z[it]=At.reverse())}}function ht(it){let At=10000000000000001e-36,Vt=it[0];for(let zt=1;zt<=it.length;zt++){let Ee=zt%it.length,de=it[Ee],Fe=de.x-Vt.x,Ge=de.y-Vt.y,De=Fe*Fe+Ge*Ge,K=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(Vt.x),Math.abs(Vt.y)),un=At*K*K;if(De<=un){it.splice(Ee,1),zt--;continue}Vt=de}}ht(G),Z.forEach(ht);let W=Z.length,J=G;for(let it=0;it<W;it++){let vt=Z[it];G=G.concat(vt)}function st(it,vt,At){return vt||on("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(vt,At)}let $=G.length;function gt(it,vt,At){let Vt,zt,Ee,de=it.x-vt.x,Fe=it.y-vt.y,Ge=At.x-it.x,De=At.y-it.y,K=de*de+Fe*Fe,un=de*De-Fe*Ge;if(Math.abs(un)>Number.EPSILON){let tn=Math.sqrt(K),Bn=Math.sqrt(Ge*Ge+De*De),Kt=vt.x-Fe/tn,ln=vt.y+de/tn,ge=At.x-De/Bn,He=At.y+Ge/Bn,V=((ge-Kt)*De-(He-ln)*Ge)/(de*De-Fe*Ge);Vt=Kt+de*V-it.x,zt=ln+Fe*V-it.y;let A=Vt*Vt+zt*zt;if(A<=2)return new ae(Vt,zt);Ee=Math.sqrt(A/2)}else{let tn=!1;de>Number.EPSILON?Ge>Number.EPSILON&&(tn=!0):de<-Number.EPSILON?Ge<-Number.EPSILON&&(tn=!0):Math.sign(Fe)===Math.sign(De)&&(tn=!0),tn?(Vt=-Fe,zt=de,Ee=Math.sqrt(K)):(Vt=de,zt=Fe,Ee=Math.sqrt(K/2))}return new ae(Vt/Ee,zt/Ee)}let at=[];for(let it=0,vt=J.length,At=vt-1,Vt=it+1;it<vt;it++,At++,Vt++)At===vt&&(At=0),Vt===vt&&(Vt=0),at[it]=gt(J[it],J[At],J[Vt]);let wt=[],Et,Wt=at.concat();for(let it=0,vt=W;it<vt;it++){let At=Z[it];Et=[];for(let Vt=0,zt=At.length,Ee=zt-1,de=Vt+1;Vt<zt;Vt++,Ee++,de++)Ee===zt&&(Ee=0),de===zt&&(de=0),Et[Vt]=gt(At[Vt],At[Ee],At[de]);wt.push(Et),Wt=Wt.concat(Et)}let re;if(y===0)re=To.triangulateShape(J,Z);else{let it=[],vt=[];for(let At=0;At<y;At++){let Vt=At/y,zt=m*Math.cos(Vt*Math.PI/2),Ee=x*Math.sin(Vt*Math.PI/2)+w;for(let de=0,Fe=J.length;de<Fe;de++){let Ge=st(J[de],at[de],Ee);Se(Ge.x,Ge.y,-zt),Vt===0&&it.push(Ge)}for(let de=0,Fe=W;de<Fe;de++){let Ge=Z[de];Et=wt[de];let De=[];for(let K=0,un=Ge.length;K<un;K++){let tn=st(Ge[K],Et[K],Ee);Se(tn.x,tn.y,-zt),Vt===0&&De.push(tn)}Vt===0&&vt.push(De)}}re=To.triangulateShape(it,vt)}let xt=re.length,Zt=x+w;for(let it=0;it<$;it++){let vt=g?st(G[it],Wt[it],Zt):G[it];C?(b.copy(B.normals[0]).multiplyScalar(vt.x),D.copy(B.binormals[0]).multiplyScalar(vt.y),I.copy(N[0]).add(b).add(D),Se(I.x,I.y,I.z)):Se(vt.x,vt.y,0)}for(let it=1;it<=f;it++)for(let vt=0;vt<$;vt++){let At=g?st(G[vt],Wt[vt],Zt):G[vt];C?(b.copy(B.normals[it]).multiplyScalar(At.x),D.copy(B.binormals[it]).multiplyScalar(At.y),I.copy(N[it]).add(b).add(D),Se(I.x,I.y,I.z)):Se(At.x,At.y,_/f*it)}for(let it=y-1;it>=0;it--){let vt=it/y,At=m*Math.cos(vt*Math.PI/2),Vt=x*Math.sin(vt*Math.PI/2)+w;for(let zt=0,Ee=J.length;zt<Ee;zt++){let de=st(J[zt],at[zt],Vt);Se(de.x,de.y,_+At)}for(let zt=0,Ee=Z.length;zt<Ee;zt++){let de=Z[zt];Et=wt[zt];for(let Fe=0,Ge=de.length;Fe<Ge;Fe++){let De=st(de[Fe],Et[Fe],Vt);C?Se(De.x,De.y+N[f-1].y,N[f-1].x+At):Se(De.x,De.y,_+At)}}}le(),me();function le(){let it=s.length/3;if(g){let vt=0,At=$*vt;for(let Vt=0;Vt<xt;Vt++){let zt=re[Vt];rn(zt[2]+At,zt[1]+At,zt[0]+At)}vt=f+y*2,At=$*vt;for(let Vt=0;Vt<xt;Vt++){let zt=re[Vt];rn(zt[0]+At,zt[1]+At,zt[2]+At)}}else{for(let vt=0;vt<xt;vt++){let At=re[vt];rn(At[2],At[1],At[0])}for(let vt=0;vt<xt;vt++){let At=re[vt];rn(At[0]+$*f,At[1]+$*f,At[2]+$*f)}}n.addGroup(it,s.length/3-it,0)}function me(){let it=s.length/3,vt=0;ce(J,vt),vt+=J.length;for(let At=0,Vt=Z.length;At<Vt;At++){let zt=Z[At];ce(zt,vt),vt+=zt.length}n.addGroup(it,s.length/3-it,1)}function ce(it,vt){let At=it.length;for(;--At>=0;){let Vt=At,zt=At-1;zt<0&&(zt=it.length-1);for(let Ee=0,de=f+y*2;Ee<de;Ee++){let Fe=$*Ee,Ge=$*(Ee+1),De=vt+Vt+Fe,K=vt+zt+Fe,un=vt+zt+Ge,tn=vt+Vt+Ge;Oe(De,K,un,tn)}}}function Se(it,vt,At){c.push(it),c.push(vt),c.push(At)}function rn(it,vt,At){It(it),It(vt),It(At);let Vt=s.length/3,zt=R.generateTopUV(n,s,Vt-3,Vt-2,Vt-1);Ft(zt[0]),Ft(zt[1]),Ft(zt[2])}function Oe(it,vt,At,Vt){It(it),It(vt),It(Vt),It(vt),It(At),It(Vt);let zt=s.length/3,Ee=R.generateSideWallUV(n,s,zt-6,zt-3,zt-2,zt-1);Ft(Ee[0]),Ft(Ee[1]),Ft(Ee[3]),Ft(Ee[1]),Ft(Ee[2]),Ft(Ee[3])}function It(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function Ft(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xu[s.type]().fromJSON(s)),new i(n,t.options)}},q_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],u=t[s*3],f=t[s*3+1];return[new ae(r,a),new ae(l,c),new ae(u,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],u=t[n*3],f=t[n*3+1],_=t[n*3+2],g=t[s*3],m=t[s*3+1],x=t[s*3+2],w=t[r*3],y=t[r*3+1],v=t[r*3+2];return Math.abs(l-f)<Math.abs(a-u)?[new ae(a,1-c),new ae(u,1-_),new ae(g,1-x),new ae(w,1-v)]:[new ae(l,1-c),new ae(f,1-_),new ae(m,1-x),new ae(y,1-v)]}};function Y_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Uc=class i extends vi{constructor(t=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Gn(s,0,Math.PI*2);let r=[],a=[],l=[],c=[],u=[],f=1/e,_=new tt,g=new ae,m=new tt,x=new tt,w=new tt,y=0,v=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:y=t[R+1].x-t[R].x,v=t[R+1].y-t[R].y,m.x=v*1,m.y=-y,m.z=v*0,w.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:w.normalize(),c.push(w.x,w.y,w.z);break;default:y=t[R+1].x-t[R].x,v=t[R+1].y-t[R].y,m.x=v*1,m.y=-y,m.z=v*0,x.copy(m),m.x+=w.x,m.y+=w.y,m.z+=w.z,m.normalize(),c.push(m.x,m.y,m.z),w.copy(x)}for(let R=0;R<=e;R++){let N=n+R*f*s,C=Math.sin(N),B=Math.cos(N);for(let D=0;D<=t.length-1;D++){_.x=t[D].x*C,_.y=t[D].y,_.z=t[D].x*B,a.push(_.x,_.y,_.z),g.x=R/e,g.y=D/(t.length-1),l.push(g.x,g.y);let b=c[3*D+0]*C,I=c[3*D+1],O=c[3*D+0]*B;u.push(b,I,O)}}for(let R=0;R<e;R++)for(let N=0;N<t.length-1;N++){let C=N+R*t.length,B=C,D=C+t.length,b=C+t.length+1,I=C+1;r.push(B,D,I),r.push(b,I,D)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2)),this.setAttribute("normal",new Qe(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ds=class i extends vi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),u=l+1,f=c+1,_=t/l,g=e/c,m=[],x=[],w=[],y=[];for(let v=0;v<f;v++){let R=v*g-a;for(let N=0;N<u;N++){let C=N*_-r;x.push(C,-R,0),w.push(0,0,1),y.push(N/l),y.push(1-v/c)}}for(let v=0;v<c;v++)for(let R=0;R<l;R++){let N=R+u*v,C=R+u*(v+1),B=R+1+u*(v+1),D=R+1+u*v;m.push(N,C,D),m.push(C,B,D)}this.setIndex(m),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(w,3)),this.setAttribute("uv",new Qe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sr=class i extends vi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),u=0,f=[],_=new tt,g=new tt,m=[],x=[],w=[],y=[];for(let v=0;v<=n;v++){let R=[],N=v/n,C=a+N*l,B=t*Math.cos(C),D=Math.sqrt(t*t-B*B),b=0;v===0&&a===0?b=.5/e:v===n&&c===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){let O=I/e,G=s+O*r;_.x=-D*Math.cos(G),_.y=B,_.z=D*Math.sin(G),x.push(_.x,_.y,_.z),g.copy(_).normalize(),w.push(g.x,g.y,g.z),y.push(O+b,1-N),R.push(u++)}f.push(R)}for(let v=0;v<n;v++)for(let R=0;R<e;R++){let N=f[v][R+1],C=f[v][R],B=f[v+1][R],D=f[v+1][R+1];(v!==0||a>0)&&m.push(N,C,D),(v!==n-1||c<Math.PI)&&m.push(C,B,D)}this.setIndex(m),this.setAttribute("position",new Qe(x,3)),this.setAttribute("normal",new Qe(w,3)),this.setAttribute("uv",new Qe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yl=class i extends vi{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],u=[],f=[],_=[],g=new tt,m=new tt,x=new tt;for(let w=0;w<=n;w++){let y=a+w/n*l;for(let v=0;v<=s;v++){let R=v/s*r;m.x=(t+e*Math.cos(y))*Math.cos(R),m.y=(t+e*Math.cos(y))*Math.sin(R),m.z=e*Math.sin(y),u.push(m.x,m.y,m.z),g.x=t*Math.cos(R),g.y=t*Math.sin(R),x.subVectors(m,g).normalize(),f.push(x.x,x.y,x.z),_.push(v/s),_.push(w/n)}}for(let w=1;w<=n;w++)for(let y=1;y<=s;y++){let v=(s+1)*w+y-1,R=(s+1)*(w-1)+y-1,N=(s+1)*(w-1)+y,C=(s+1)*w+y;c.push(v,R,C),c.push(R,N,C)}this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var La=class i extends vi{constructor(t=new Cc(new tt(-1,-1,0),new tt(-1,1,0),new tt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new tt,c=new tt,u=new ae,f=new tt,_=[],g=[],m=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(m,2));function w(){for(let N=0;N<e;N++)y(N);y(r===!1?e:0),R(),v()}function y(N){f=t.getPointAt(N/e,f);let C=a.normals[N],B=a.binormals[N];for(let D=0;D<=s;D++){let b=D/s*Math.PI*2,I=Math.sin(b),O=-Math.cos(b);c.x=O*C.x+I*B.x,c.y=O*C.y+I*B.y,c.z=O*C.z+I*B.z,c.normalize(),g.push(c.x,c.y,c.z),l.x=f.x+n*c.x,l.y=f.y+n*c.y,l.z=f.z+n*c.z,_.push(l.x,l.y,l.z)}}function v(){for(let N=1;N<=e;N++)for(let C=1;C<=s;C++){let B=(s+1)*(N-1)+(C-1),D=(s+1)*N+(C-1),b=(s+1)*N+C,I=(s+1)*(N-1)+C;x.push(B,D,I),x.push(D,b,I)}}function R(){for(let N=0;N<=e;N++)for(let C=0;C<=s;C++)u.x=N/e,u.y=C/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rm(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rm(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Us(i){let t={};for(let e=0;e<i.length;e++){let n=Lo(i[e]);for(let s in n)t[s]=n[s]}return t}function Rm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cp(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yn.workingColorSpace}var wg={clone:Lo,merge:Us},J_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,is=class extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J_,this.fragmentShader=$_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lo(t.uniforms),this.uniformsGroups=Z_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _i().fromArray(s.value);break;case"m3":this.uniforms[n].value=new vn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ni().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mu=class extends is{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fc=class extends Gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ca,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Su=class extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bu=class extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wh(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ja=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wu=class extends ja{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Rf:r=t,l=2*e-n;break;case Pf:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rf:a=t,c=2*n-e;break;case Pf:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),w=x*x,y=w*x,v=-g*y+2*g*w-g*x,R=(1+g)*y+(-1.5-2*g)*w+(-.5+g)*x+1,N=(-1-m)*y+(1.5+m)*w+.5*x,C=m*y-m*w;for(let B=0;B!==l;++B)r[B]=v*a[f+B]+R*a[u+B]+N*a[c+B]+C*a[_+B];return r}},Tu=class extends ja{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(s-e),_=1-f;for(let g=0;g!==l;++g)r[g]=a[u+g]*_+a[c+g]*f;return r}},Eu=class extends ja{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Au=class extends ja{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,_=this.outTangents;if(!f||!_){let x=(n-e)/(s-e),w=1-x;for(let y=0;y!==l;++y)r[y]=a[u+y]*w+a[c+y]*x;return r}let g=l*2,m=t-1;for(let x=0;x!==l;++x){let w=a[u+x],y=a[c+x],v=m*g+x*2,R=_[v],N=_[v+1],C=t*g+x*2,B=f[C],D=f[C+1],b=j_(n,e,R,B,s);r[x]=Tg(b,w,N,D,y)}return r}};function Tg(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function K_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function j_(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Tg(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=K_(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var ur=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sl(e,this.TimeBufferType),this.values=sl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sl(t.times,Array),values:sl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wh(t.settings)&&(n.settings={inTangents:sl(t.settings.inTangents,Array),outTangents:sl(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Au(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rc:e=this.InterpolantFactoryMethodDiscrete;break;case ru:e=this.InterpolantFactoryMethodLinear;break;case Yh:e=this.InterpolantFactoryMethodSmooth;break;case Af:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rc;case this.InterpolantFactoryMethodLinear:return ru;case this.InterpolantFactoryMethodSmooth:return Yh;case this.InterpolantFactoryMethodBezier:return Af}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wh(this.settings)&&(Pm(this.settings.inTangents,t),Pm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wh(this.settings)&&(Im(this.settings.inTangents,t),Im(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(on("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(on("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){on("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){on("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&e_(s))for(let l=0,c=s.length;l!==c;++l){let u=s[l];if(isNaN(u)){on("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yh,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)c=!0;else{let _=l*n,g=_-n,m=_+n;for(let x=0;x!==n;++x){let w=e[_+x];if(w!==e[g+x]||w!==e[m+x]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let _=l*n,g=a*n;for(let m=0;m!==n;++m)e[g+m]=e[_+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Im(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ur.prototype.ValueTypeName="";ur.prototype.TimeBufferType=Float32Array;ur.prototype.ValueBufferType=Float32Array;ur.prototype.DefaultInterpolation=ru;var Qa=class extends ur{constructor(t,e,n){super(t,e,n)}};Qa.prototype.ValueTypeName="bool";Qa.prototype.ValueBufferType=Array;Qa.prototype.DefaultInterpolation=rc;Qa.prototype.InterpolantFactoryMethodLinear=void 0;Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}};Cu.prototype.ValueTypeName="color";var Ru=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}};Ru.prototype.ValueTypeName="number";var Pu=class extends ja{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)aa.slerpFlat(r,0,a,u-l,a,u,c);return r}},Oc=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pu(this.times,this.values,this.getValueSize(),t)}};Oc.prototype.ValueTypeName="quaternion";Oc.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends ur{constructor(t,e,n){super(t,e,n)}};to.prototype.ValueTypeName="string";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=rc;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends ur{constructor(t,e,n,s){super(t,e,n,s)}};Iu.prototype.ValueTypeName="vector";var Lu=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,_){return u.push(f,_),this},this.removeHandler=function(f){let _=u.indexOf(f);return _!==-1&&u.splice(_,2),this},this.getHandler=function(f){for(let _=0,g=u.length;_<g;_+=2){let m=u[_],x=u[_+1];if(m.global&&(m.lastIndex=0),m.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eg=new Lu,Du=class{constructor(t){this.manager=t!==void 0?t:Eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Du.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ml=class extends Ti{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new je(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bc=class extends Ml{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ef=new ni,Lm=new tt,Dm=new tt,zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Qs,this.map=null,this.mapPass=null,this.matrix=new ni,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lm),Dm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ef.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ef,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===cl||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Ef)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xh=new tt,qh=new aa,na=new tt,kc=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ni,this.projectionMatrix=new ni,this.projectionMatrixInverse=new ni,this.coordinateSystem=yr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xh,qh,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,na.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Xh,qh,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xh,qh,na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Za=new tt,Nm=new ae,Um=new ae,Ls=class extends kc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=au*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return au*2*Math.atan(Math.tan(Jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Za.x,Za.y).multiplyScalar(-t/Za.z),Za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Za.x,Za.y).multiplyScalar(-t/Za.z)}getViewSize(t,e){return this.getViewBounds(t,Nm,Um),e.subVectors(Um,Nm)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uf=class extends zc{constructor(){super(new Ls(90,1,.5,500)),this.isPointLightShadow=!0}},Sl=class extends Ml{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Da=class extends kc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ff=class extends zc{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vc=class extends Ml{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.target=new Ti,this.shadow=new Ff}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rl=-90,al=1,bl=class extends Ti{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ls(rl,al,t,e);s.layers=this.layers,this.add(s);let r=new Ls(rl,al,t,e);r.layers=this.layers,this.add(r);let a=new Ls(rl,al,t,e);a.layers=this.layers,this.add(a);let l=new Ls(rl,al,t,e);l.layers=this.layers,this.add(l);let c=new Ls(rl,al,t,e);c.layers=this.layers,this.add(c);let u=new Ls(rl,al,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let u of e)this.remove(u);if(t===yr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,u,f]=this.children,_=t.getRenderTarget(),g=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(_,g,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Nu=class extends Ls{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hp="\\[\\]\\.:\\/",Q_=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",tv="[^"+hp.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",up),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),rv=new RegExp("^"+ev+nv+iv+sv+"$"),av=["material","materials","bones","map"],Of=class{constructor(t,e,n){let s=n||Ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(t){let e=rv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){on("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){on("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){on("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){on("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){on("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){on("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;on("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){on("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ci.Composite=Of;Ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ci.prototype.GetterByBindingType=[Ci.prototype._getValue_direct,Ci.prototype._getValue_array,Ci.prototype._getValue_arrayElement,Ci.prototype._getValue_toArray];Ci.prototype.SetterByBindingTypeAndVersioning=[[Ci.prototype._setValue_direct,Ci.prototype._setValue_direct_setNeedsUpdate,Ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_array,Ci.prototype._setValue_array_setNeedsUpdate,Ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_arrayElement,Ci.prototype._setValue_arrayElement_setNeedsUpdate,Ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ci.prototype._setValue_fromArray,Ci.prototype._setValue_fromArray_setNeedsUpdate,Ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var _p=class _p{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_p.prototype.isMatrix2=!0;var Bf=_p;function dp(i,t,e,n){let s=ov(n);switch(e){case ep:return i*t;case Gu:return i*t/s.components*s.byteLength;case Hu:return i*t/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case Wu:return i*t*2/s.components*s.byteLength;case np:return i*t*3/s.components*s.byteLength;case Yr:return i*t*4/s.components*s.byteLength;case Xu:return i*t*4/s.components*s.byteLength;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yu:case Ju:return Math.max(i,16)*Math.max(t,8)/4;case qu:case Zu:return Math.max(i,8)*Math.max(t,8)/2;case $u:case Ku:case Qu:case td:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ju:case Zc:case ed:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case id:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sd:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rd:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ad:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case od:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ld:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cd:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hd:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ud:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dd:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fd:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pd:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case md:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gd:case _d:case vd:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xd:case yd:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case Md:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ov(i){switch(i){case Qs:case Kf:return{byteLength:1,components:1};case Rl:case jf:case qr:return{byteLength:2,components:1};case ku:case Vu:return{byteLength:2,components:4};case Xr:case zu:case br:return{byteLength:4,components:1};case Qf:case tp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zg(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cv(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,_=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:_}}function n(l,c,u){let f=c.array,_=c.updateRanges;if(i.bindBuffer(u,l),_.length===0)i.bufferSubData(u,0,f);else{_.sort((m,x)=>m.start-x.start);let g=0;for(let m=1;m<_.length;m++){let x=_[g],w=_[m];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++g,_[g]=w)}_.length=g+1;for(let m=0,x=_.length;m<x;m++){let w=_[m];i.bufferSubData(u,w.start*f.BYTES_PER_ELEMENT,f,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:r,update:a}}var hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$v=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ex=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ox=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,by=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ey=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,By=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nn={alphahash_fragment:hv,alphahash_pars_fragment:uv,alphamap_fragment:dv,alphamap_pars_fragment:fv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:_v,batching_pars_vertex:vv,batching_vertex:xv,begin_vertex:yv,beginnormal_vertex:Mv,bsdfs:Sv,iridescence_fragment:bv,bumpmap_pars_fragment:wv,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Cv,color_fragment:Rv,color_pars_fragment:Pv,color_pars_vertex:Iv,color_vertex:Lv,common:Dv,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Uv,displacementmap_vertex:Fv,emissivemap_fragment:Ov,emissivemap_pars_fragment:Bv,colorspace_fragment:zv,colorspace_pars_fragment:kv,envmap_fragment:Vv,envmap_common_pars_fragment:Gv,envmap_pars_fragment:Hv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:ex,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:Zv,fog_pars_fragment:Jv,gradientmap_pars_fragment:$v,lightmap_pars_fragment:Kv,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Qv,lights_pars_begin:tx,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ax,lights_physical_pars_fragment:ox,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:hx,lightprobes_pars_fragment:ux,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:_x,map_particle_fragment:vx,map_particle_pars_fragment:xx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Sx,morphcolor_vertex:bx,morphnormal_vertex:wx,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ex,normal_fragment_begin:Ax,normal_fragment_maps:Cx,normal_pars_fragment:Rx,normal_pars_vertex:Px,normal_vertex:Ix,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:zx,project_vertex:kx,dithering_fragment:Vx,dithering_pars_fragment:Gx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:$x,skinning_vertex:Kx,skinnormal_vertex:jx,specularmap_fragment:Qx,specularmap_pars_fragment:ty,tonemapping_fragment:ey,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:ly,background_vert:cy,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:_y,distance_frag:vy,equirect_vert:xy,equirect_frag:yy,linedashed_vert:My,linedashed_frag:Sy,meshbasic_vert:by,meshbasic_frag:wy,meshlambert_vert:Ty,meshlambert_frag:Ey,meshmatcap_vert:Ay,meshmatcap_frag:Cy,meshnormal_vert:Ry,meshnormal_frag:Py,meshphong_vert:Iy,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:By,shadow_vert:zy,shadow_frag:ky,sprite_vert:Vy,sprite_frag:Gy},Re={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vn}},envmap:{envMap:{value:null},envMapRotation:{value:new vn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vn},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0},uvTransform:{value:new vn}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vn},alphaMap:{value:null},alphaMapTransform:{value:new vn},alphaTest:{value:0}}},fa={basic:{uniforms:Us([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Nn.meshbasic_vert,fragmentShader:Nn.meshbasic_frag},lambert:{uniforms:Us([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Nn.meshlambert_vert,fragmentShader:Nn.meshlambert_frag},phong:{uniforms:Us([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nn.meshphong_vert,fragmentShader:Nn.meshphong_frag},standard:{uniforms:Us([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nn.meshphysical_vert,fragmentShader:Nn.meshphysical_frag},toon:{uniforms:Us([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new je(0)}}]),vertexShader:Nn.meshtoon_vert,fragmentShader:Nn.meshtoon_frag},matcap:{uniforms:Us([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Nn.meshmatcap_vert,fragmentShader:Nn.meshmatcap_frag},points:{uniforms:Us([Re.points,Re.fog]),vertexShader:Nn.points_vert,fragmentShader:Nn.points_frag},dashed:{uniforms:Us([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nn.linedashed_vert,fragmentShader:Nn.linedashed_frag},depth:{uniforms:Us([Re.common,Re.displacementmap]),vertexShader:Nn.depth_vert,fragmentShader:Nn.depth_frag},normal:{uniforms:Us([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Nn.meshnormal_vert,fragmentShader:Nn.meshnormal_frag},sprite:{uniforms:Us([Re.sprite,Re.fog]),vertexShader:Nn.sprite_vert,fragmentShader:Nn.sprite_frag},background:{uniforms:{uvTransform:{value:new vn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nn.background_vert,fragmentShader:Nn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vn}},vertexShader:Nn.backgroundCube_vert,fragmentShader:Nn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nn.cube_vert,fragmentShader:Nn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nn.equirect_vert,fragmentShader:Nn.equirect_frag},distance:{uniforms:Us([Re.common,Re.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nn.distance_vert,fragmentShader:Nn.distance_frag},shadow:{uniforms:Us([Re.lights,Re.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Nn.shadow_vert,fragmentShader:Nn.shadow_frag}};fa.physical={uniforms:Us([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vn},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new vn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vn},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vn},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vn},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vn},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vn}}]),vertexShader:Nn.meshphysical_vert,fragmentShader:Nn.meshphysical_frag};var wd={r:0,b:0,g:0},Hy=new ni,Jg=new vn;Jg.set(-1,0,0,0,1,0,0,0,1);function Wy(i,t,e,n,s,r){let a=new je(0),l=s===!0?0:1,c,u,f=null,_=0,g=null;function m(R){let N=R.isScene===!0?R.background:null;if(N&&N.isTexture){let C=R.backgroundBlurriness>0;N=t.get(N,C)}return N}function x(R){let N=!1,C=m(R);C===null?y(a,l):C&&C.isColor&&(y(C,1),N=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,N){let C=m(N);C&&C.isCubeTexture?(u===void 0&&(u=new En(new gl(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Lo(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,D,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(N.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Jg),u.material.toneMapped=Yn.getTransfer(C.colorSpace)!==si,(f!==C||_!==C.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,_=C.version,g=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new En(new Ds(2,2),new is({name:"BackgroundMaterial",uniforms:Lo(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.toneMapped=Yn.getTransfer(C.colorSpace)!==si,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||_!==C.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,f=C,_=C.version,g=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function y(R,N){R.getRGB(wd,cp(i)),e.buffers.color.setClear(wd.r,wd.g,wd.b,N,r)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,N=1){a.set(R),l=N,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,y(a,l)},render:x,addToRenderList:w,dispose:v}}function Xy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function l(Z,Q,ht,W,J){let st=!1,$=_(Z,W,ht,Q);r!==$&&(r=$,u(r.object)),st=m(Z,W,ht,J),st&&x(Z,W,ht,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,C(Z,Q,ht,W),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function u(Z){return i.bindVertexArray(Z)}function f(Z){return i.deleteVertexArray(Z)}function _(Z,Q,ht,W){let J=W.wireframe===!0,st=n[Q.id];st===void 0&&(st={},n[Q.id]=st);let $=Z.isInstancedMesh===!0?Z.id:0,gt=st[$];gt===void 0&&(gt={},st[$]=gt);let at=gt[ht.id];at===void 0&&(at={},gt[ht.id]=at);let wt=at[J];return wt===void 0&&(wt=g(c()),at[J]=wt),wt}function g(Z){let Q=[],ht=[],W=[];for(let J=0;J<e;J++)Q[J]=0,ht[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ht,attributeDivisors:W,object:Z,attributes:{},index:null}}function m(Z,Q,ht,W){let J=r.attributes,st=Q.attributes,$=0,gt=ht.getAttributes();for(let at in gt)if(gt[at].location>=0){let Et=J[at],Wt=st[at];if(Wt===void 0&&(at==="instanceMatrix"&&Z.instanceMatrix&&(Wt=Z.instanceMatrix),at==="instanceColor"&&Z.instanceColor&&(Wt=Z.instanceColor)),Et===void 0||Et.attribute!==Wt||Wt&&Et.data!==Wt.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function x(Z,Q,ht,W){let J={},st=Q.attributes,$=0,gt=ht.getAttributes();for(let at in gt)if(gt[at].location>=0){let Et=st[at];Et===void 0&&(at==="instanceMatrix"&&Z.instanceMatrix&&(Et=Z.instanceMatrix),at==="instanceColor"&&Z.instanceColor&&(Et=Z.instanceColor));let Wt={};Wt.attribute=Et,Et&&Et.data&&(Wt.data=Et.data),J[at]=Wt,$++}r.attributes=J,r.attributesNum=$,r.index=W}function w(){let Z=r.newAttributes;for(let Q=0,ht=Z.length;Q<ht;Q++)Z[Q]=0}function y(Z){v(Z,0)}function v(Z,Q){let ht=r.newAttributes,W=r.enabledAttributes,J=r.attributeDivisors;ht[Z]=1,W[Z]===0&&(i.enableVertexAttribArray(Z),W[Z]=1),J[Z]!==Q&&(i.vertexAttribDivisor(Z,Q),J[Z]=Q)}function R(){let Z=r.newAttributes,Q=r.enabledAttributes;for(let ht=0,W=Q.length;ht<W;ht++)Q[ht]!==Z[ht]&&(i.disableVertexAttribArray(ht),Q[ht]=0)}function N(Z,Q,ht,W,J,st,$){$===!0?i.vertexAttribIPointer(Z,Q,ht,J,st):i.vertexAttribPointer(Z,Q,ht,W,J,st)}function C(Z,Q,ht,W){w();let J=W.attributes,st=ht.getAttributes(),$=Q.defaultAttributeValues;for(let gt in st){let at=st[gt];if(at.location>=0){let wt=J[gt];if(wt===void 0&&(gt==="instanceMatrix"&&Z.instanceMatrix&&(wt=Z.instanceMatrix),gt==="instanceColor"&&Z.instanceColor&&(wt=Z.instanceColor)),wt!==void 0){let Et=wt.normalized,Wt=wt.itemSize,re=t.get(wt);if(re===void 0)continue;let xt=re.buffer,Zt=re.type,le=re.bytesPerElement,me=Zt===i.INT||Zt===i.UNSIGNED_INT||wt.gpuType===zu;if(wt.isInterleavedBufferAttribute){let ce=wt.data,Se=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,rn=wt.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Oe=0;Oe<at.locationSize;Oe++)v(at.location+Oe,ce.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Oe=0;Oe<at.locationSize;Oe++)y(at.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Oe=0;Oe<at.locationSize;Oe++)N(at.location+Oe,Wt/at.locationSize,Zt,Et,Se*le,(rn+Wt/at.locationSize*Oe)*le,me)}else{if(wt.isInstancedBufferAttribute){for(let ce=0;ce<at.locationSize;ce++)v(at.location+ce,wt.meshPerAttribute);Z.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let ce=0;ce<at.locationSize;ce++)y(at.location+ce);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let ce=0;ce<at.locationSize;ce++)N(at.location+ce,Wt/at.locationSize,Zt,Et,Wt*le,Wt/at.locationSize*ce*le,me)}}else if($!==void 0){let Et=$[gt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(at.location,Et);break;case 3:i.vertexAttrib3fv(at.location,Et);break;case 4:i.vertexAttrib4fv(at.location,Et);break;default:i.vertexAttrib1fv(at.location,Et)}}}}R()}function B(){O();for(let Z in n){let Q=n[Z];for(let ht in Q){let W=Q[ht];for(let J in W){let st=W[J];for(let $ in st)f(st[$].object),delete st[$];delete W[J]}}delete n[Z]}}function D(Z){if(n[Z.id]===void 0)return;let Q=n[Z.id];for(let ht in Q){let W=Q[ht];for(let J in W){let st=W[J];for(let $ in st)f(st[$].object),delete st[$];delete W[J]}}delete n[Z.id]}function b(Z){for(let Q in n){let ht=n[Q];for(let W in ht){let J=ht[W];if(J[Z.id]===void 0)continue;let st=J[Z.id];for(let $ in st)f(st[$].object),delete st[$];delete J[Z.id]}}}function I(Z){for(let Q in n){let ht=n[Q],W=Z.isInstancedMesh===!0?Z.id:0,J=ht[W];if(J!==void 0){for(let st in J){let $=J[st];for(let gt in $)f($[gt].object),delete $[gt];delete J[st]}delete ht[W],Object.keys(ht).length===0&&delete n[Q]}}}function O(){G(),a=!0,r!==s&&(r=s,u(r.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:G,dispose:B,releaseStatesOfGeometry:D,releaseStatesOfObject:I,releaseStatesOfProgram:b,initAttributes:w,enableAttribute:y,disableUnusedAttributes:R}}function qy(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Yy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Yr&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){let I=b===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Qs&&b!==br&&!I&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(Ke("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:m,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:R,maxVaryings:N,maxFragmentUniforms:C,maxSamples:B,samples:D}}function Zy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vr,l=new vn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let m=_.length!==0||g||n!==0||s;return s=g,n=_.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,g){e=f(_,g,0)},this.setState=function(_,g,m){let x=_.clippingPlanes,w=_.clipIntersection,y=_.clipShadows,v=i.get(_);if(!s||x===null||x.length===0||r&&!y)r?f(null):u();else{let R=r?0:n,N=R*4,C=v.clippingState||null;c.value=C,C=f(x,g,N,m);for(let B=0;B!==N;++B)C[B]=e[B];v.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(_,g,m,x){let w=_!==null?_.length:0,y=null;if(w!==0){if(y=c.value,x!==!0||y===null){let v=m+w*4,R=g.matrixWorldInverse;l.getNormalMatrix(R),(y===null||y.length<v)&&(y=new Float32Array(v));for(let N=0,C=m;N!==w;++N,C+=4)a.copy(_[N]).applyMatrix4(R,l),a.normal.toArray(y,C),y[C+3]=a.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,y}}var jc=class extends cr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gl(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:Lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ss,blending:Co});r.uniforms.tEquirect.value=e;let a=new En(s,r),l=e.minFilter;return e.minFilter===Na&&(e.minFilter=Hs),new bl(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ag=256,Jy=3,$y=20,$g=256,Kg=16,Ky=3,jy=new tt,Qy=new je,Il=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bl(1,10,null),this._boxMesh=new En(new gl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=jy}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let _=c.autoClear,g=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(Qy));let y=new bl(n,s,f);return y.position.copy(l),y.update(c,t),c.autoClear=_,c.autoClearColor=g,c.autoClearDepth=m,c.autoClearStencil=x,t.background=w,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ag,mg(t))}_fromTexture(t,e){t.mapping===Po||t.mapping===Cl?this._setSize(t.image.length===0?Ag:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cg(t,!1,!1),n=Math.log2(t)-Jy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Po||t.mapping===Cl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=eM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kg);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/($g*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cg(i,t,e){return new jc(i,{minFilter:Na,generateMipmaps:t,type:qr,colorSpace:ac,depthBuffer:e})}function Qc(i,t,e){return new is({name:i,uniforms:t,vertexShader:Nn.cube_vert,fragmentShader:e,side:Ss,blending:Co,depthTest:!1,depthWrite:!1})}function tM(){return Qc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$g}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eM(){return Qc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nM(){return Qc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$y}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rg(){return Qc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pg(){return Qc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,m=!1){return g==null?null:m?a(g):r(g)}function r(g){if(g&&g.isTexture){let m=g.mapping;if(m===Fu||m===Ou)if(t.has(g)){let x=t.get(g).texture;return l(x,g.mapping)}else{let x=g.image;if(x&&x.height>0){let w=new jc(x.height);return w.fromEquirectangularTexture(i,g),t.set(g,w),g.addEventListener("dispose",u),l(w.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let m=g.mapping,x=m===Fu||m===Ou,w=m===Po||m===Cl;if(x||w){let y=e.get(g),v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new Il(i)),y=x?n.fromEquirectangular(g,y):n.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),y.texture;if(y!==void 0)return y.texture;{let R=g.image;return x&&R&&R.height>0||w&&R&&c(R)?(n===null&&(n=new Il(i)),y=x?n.fromEquirectangular(g):n.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,e.set(g,y),g.addEventListener("dispose",f),y.texture):null}}}return g}function l(g,m){return m===Fu?g.mapping=Po:m===Ou&&(g.mapping=Cl),g}function c(g){let m=0,x=6;for(let w=0;w<x;w++)g[w]!==void 0&&m++;return m===x}function u(g){let m=g.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(g){let m=g.target;m.removeEventListener("dispose",f);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function sM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nc("WebGLRenderer: "+n+" extension not supported."),s}}}function rM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let y in x.attributes)t.remove(x.attributes[y]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(t.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function u(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",l),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function f(x){let w=x.attributes;for(let y in w)t.update(w[y],i.ARRAY_BUFFER)}function _(x){let w=x.index,y=x.attributes.position,v=0;if(y===void 0)return;let R=w!==null?w.array.length:y.array.length/3-1,N=y.count>=65535?fc:dc,C=new N(Math.ceil(R/3)*6,1),B=C.array;if(w!==null){let b=w.array;v=w.version;for(let I=0,O=0;I<R;I+=3){let G=b[I+0],Z=b[I+1],Q=b[I+2];B[O++]=G,B[O++]=Z,B[O++]=Z,B[O++]=Q,B[O++]=Q,B[O++]=G}}else{v=y.version;for(let b=0,I=0;b<R;b+=3){let O=b+0,G=b+1,Z=b+2;B[I++]=O,B[I++]=G,B[I++]=G,B[I++]=Z,B[I++]=Z,B[I++]=O}}C.version=v;let D=r.get(x);D&&t.remove(D),r.set(x,C)}function g(x){let w=r.get(x);if(w){let y=x.index;y!==null&&w.version<y.version&&_(x)}else _(x);return r.get(x)}function m(){for(let x in s){let w=s[x].deref();w!==void 0&&c(w)}}return{get:u,update:f,getWireframeAttribute:g,dispose:m}}function aM(i,t,e){let n;function s(_){n=_}let r,a;function l(_){r=_.type,a=_.bytesPerElement}function c(_,g){i.drawElements(n,g,r,_*a),e.update(g,n,1)}function u(_,g,m){m!==0&&(i.drawElementsInstanced(n,g,r,_*a,m),e.update(g,n,m))}function f(_,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,_,0,m);let w=0;for(let y=0;y<m;y++)w+=g[y];e.update(w,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function oM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:on("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lM(i,t,e){let n=new WeakMap,s=new _i;function r(a,l,c){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,_=f!==void 0?f.length:0,g=n.get(l);if(g===void 0||g.count!==_){let O=function(){b.dispose(),n.delete(l),l.removeEventListener("dispose",O)};g!==void 0&&g.texture.dispose();let m=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,w=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],N=0;m===!0&&(N=1),x===!0&&(N=2),w===!0&&(N=3);let C=l.attributes.position.count*N,B=1;C>t.maxTextureSize&&(B=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let D=new Float32Array(C*B*4*_),b=new hc(D,C,B,_);b.type=br,b.needsUpdate=!0;let I=N*4;for(let G=0;G<_;G++){let Z=y[G],Q=v[G],ht=R[G],W=C*B*4*G;for(let J=0;J<Z.count;J++){let st=J*I;m===!0&&(s.fromBufferAttribute(Z,J),D[W+st+0]=s.x,D[W+st+1]=s.y,D[W+st+2]=s.z,D[W+st+3]=0),x===!0&&(s.fromBufferAttribute(Q,J),D[W+st+4]=s.x,D[W+st+5]=s.y,D[W+st+6]=s.z,D[W+st+7]=0),w===!0&&(s.fromBufferAttribute(ht,J),D[W+st+8]=s.x,D[W+st+9]=s.y,D[W+st+10]=s.z,D[W+st+11]=ht.itemSize===4?s.w:1)}}g={count:_,texture:b,size:new ae(C,B)},n.set(l,g),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let w=0;w<u.length;w++)m+=u[w];let x=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function cM(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,_=u.geometry,g=t.get(u,_);if(r.get(g)!==f&&(t.update(g),r.set(g,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return g}function l(){r=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var hM={[Wf]:"LINEAR_TONE_MAPPING",[Xf]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Zf]:"AGX_TONE_MAPPING",[Jf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function uM(i,t,e,n,s,r){let a=new cr(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new vi;f.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let _=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new En(f,_),m=new Da(-1,1,1,-1,0,1),x=null,w=null,y=!1,v,R=null,N=[],C=!1;this.setSize=function(B,D){a.setSize(B,D),l!==null&&l.setSize(B,D),c!==null&&c.setSize(B,D);for(let b=0;b<N.length;b++){let I=N[b];I.setSize&&I.setSize(B,D)}},this.setEffects=function(B){N=B,C=N.length>0&&N[0].isRenderPass===!0;let D=a.width,b=a.height;N.length>0&&l===null&&(l=new cr(D,b,{type:qr,depthBuffer:!1,stencilBuffer:!1}),c=new cr(D,b,{type:qr,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&N.some(O=>O.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&u===null&&(u=new Pa(D,b),r===!0&&(u.format=Ua,u.type=Io)),a.dispose(),a.depthTexture=I?u:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let O=0;O<N.length;O++){let G=N[O];G.setSize&&G.setSize(D,b),I&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(u)}},this.begin=function(B,D){if(y||B.toneMapping===ua&&N.length===0)return!1;if(R=D,D!==null){let b=D.width,I=D.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return C===!1&&B.setRenderTarget(a),v=B.toneMapping,B.toneMapping=ua,!0},this.hasRenderPass=function(){return C},this.end=function(B,D){B.toneMapping=v,y=!0;let b=a,I=l;for(let O=0;O<N.length;O++){let G=N[O];G.enabled!==!1&&(G.render(B,I,b,D),G.needsSwap!==!1&&(b=I,I=I===l?c:l))}if(x!==B.outputColorSpace||w!==B.toneMapping){x=B.outputColorSpace,w=B.toneMapping,_.defines={},Yn.getTransfer(x)===si&&(_.defines.SRGB_TRANSFER="");let O=hM[w];O&&(_.defines[O]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=b.texture,B.setRenderTarget(R),B.render(g,m),R=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),_.dispose()}}var jg=new Ws,Qg=new Pa(1,1),t0=new Mc(1),e0=new hc,n0=new cu,i0=new xc,Ig=[],Lg=[],Dg=new Float32Array(16),Ng=new Float32Array(9),Ug=new Float32Array(4);function Ll(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ig[s];if(r===void 0&&(r=new Float32Array(s),Ig[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function ss(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rs(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ad(i,t){let e=Lg[t];e===void 0&&(e=new Int32Array(t),Lg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ss(e,t))return;i.uniform2fv(this.addr,t),rs(e,t)}}function pM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ss(e,t))return;i.uniform3fv(this.addr,t),rs(e,t)}}function mM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ss(e,t))return;i.uniform4fv(this.addr,t),rs(e,t)}}function gM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ss(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rs(e,t)}else{if(ss(e,n))return;Ug.set(n),i.uniformMatrix2fv(this.addr,!1,Ug),rs(e,n)}}function _M(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ss(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rs(e,t)}else{if(ss(e,n))return;Ng.set(n),i.uniformMatrix3fv(this.addr,!1,Ng),rs(e,n)}}function vM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ss(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rs(e,t)}else{if(ss(e,n))return;Dg.set(n),i.uniformMatrix4fv(this.addr,!1,Dg),rs(e,n)}}function xM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ss(e,t))return;i.uniform2iv(this.addr,t),rs(e,t)}}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ss(e,t))return;i.uniform3iv(this.addr,t),rs(e,t)}}function SM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ss(e,t))return;i.uniform4iv(this.addr,t),rs(e,t)}}function bM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ss(e,t))return;i.uniform2uiv(this.addr,t),rs(e,t)}}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ss(e,t))return;i.uniform3uiv(this.addr,t),rs(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ss(e,t))return;i.uniform4uiv(this.addr,t),rs(e,t)}}function Cd(i){return i.version===0&&(i.compareFunction=rp,i.needsUpdate=!0),i}function AM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cd(Qg):r=jg,e.setTexture2D(t||r,s)}function CM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||n0,s)}function RM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cd(t0):r=i0,e.setTextureCube(t||r,s)}function PM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||e0,s)}function IM(i){switch(i){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return _M;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return bM;case 36294:return wM;case 36295:return TM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return RM;case 36289:case 36303:case 36311:case 36292:return PM}}function LM(i,t){i.uniform1fv(this.addr,t)}function DM(i,t){let e=Ll(t,this.size,2);i.uniform2fv(this.addr,e)}function NM(i,t){let e=Ll(t,this.size,3);i.uniform3fv(this.addr,e)}function UM(i,t){let e=Ll(t,this.size,4);i.uniform4fv(this.addr,e)}function FM(i,t){let e=Ll(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function OM(i,t){let e=Ll(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function BM(i,t){let e=Ll(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zM(i,t){i.uniform1iv(this.addr,t)}function kM(i,t){i.uniform2iv(this.addr,t)}function VM(i,t){i.uniform3iv(this.addr,t)}function GM(i,t){i.uniform4iv(this.addr,t)}function HM(i,t){i.uniform1uiv(this.addr,t)}function WM(i,t){i.uniform2uiv(this.addr,t)}function XM(i,t){i.uniform3uiv(this.addr,t)}function qM(i,t){i.uniform4uiv(this.addr,t)}function YM(i,t,e){let n=this.cache,s=t.length,r=Ad(e,s);ss(n,r)||(i.uniform1iv(this.addr,r),rs(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cd(Qg):a=jg;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ZM(i,t,e){let n=this.cache,s=t.length,r=Ad(e,s);ss(n,r)||(i.uniform1iv(this.addr,r),rs(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||n0,r[a])}function JM(i,t,e){let n=this.cache,s=t.length,r=Ad(e,s);ss(n,r)||(i.uniform1iv(this.addr,r),rs(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cd(t0):a=i0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function $M(i,t,e){let n=this.cache,s=t.length,r=Ad(e,s);ss(n,r)||(i.uniform1iv(this.addr,r),rs(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||e0,r[a])}function KM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return UM;case 35674:return FM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return kM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return HM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return $M}}var yp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=IM(e.type)}},Mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=KM(e.type)}},Sp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},vp=/(\w+)(\])?(\[|\.)?/g;function Fg(i,t){i.seq.push(t),i.map[t.id]=t}function jM(i,t,e){let n=i.name,s=n.length;for(vp.lastIndex=0;;){let r=vp.exec(n),a=vp.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===s){Fg(e,u===void 0?new yp(l,i,t):new Mp(l,i,t));break}else{let _=e.map[l];_===void 0&&(_=new Sp(l),Fg(e,_)),e=_}}}var Pl=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);jM(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Og(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var QM=37297,tS=0;function eS(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Bg=new vn;function nS(i){Yn._getMatrix(Bg,Yn.workingColorSpace,i);let t=`mat3( ${Bg.elements.map(e=>e.toFixed(4))} )`;switch(Yn.getTransfer(i)){case oc:return[t,"LinearTransferOETF"];case si:return[t,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+eS(i.getShaderSource(t),l)}else return r}function iS(i,t){let e=nS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sS={[Wf]:"Linear",[Xf]:"Reinhard",[qf]:"Cineon",[Gc]:"ACESFilmic",[Zf]:"AgX",[Jf]:"Neutral",[Yf]:"Custom"};function rS(i,t){let e=sS[t];return e===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Td=new tt;function aS(){Yn.getLuminanceCoefficients(Td);let i=Td.x.toFixed(4),t=Td.y.toFixed(4),e=Td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kc).join(`
`)}function lS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Kc(i){return i!==""}function kg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hS=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(i){return i.replace(hS,uS)}function uS(i,t){let e=Nn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bp(e)}var dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(i){return i.replace(dS,fS)}function fS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hg(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pS={[Ao]:"SHADOWMAP_TYPE_PCF",[wl]:"SHADOWMAP_TYPE_VSM"};function mS(i){return pS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gS={[Cl]:"ENVMAP_MODE_REFRACTION"};function _S(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vS={[Hf]:"ENVMAP_BLENDING_MULTIPLY",[tg]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};function xS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vS[i.combine]||"ENVMAP_BLENDING_NONE"}function yS(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=mS(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=_S(e),_=xS(e),g=oS(e),m=lS(r),x=s.createProgram(),w,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Kc).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Kc).join(`
`),y.length>0&&(y+=`
`)):(w=[Hg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kc).join(`
`),y=[Hg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ua?"#define TONE_MAPPING":"",e.toneMapping!==ua?Nn.tonemapping_pars_fragment:"",e.toneMapping!==ua?rS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nn.colorspace_pars_fragment,iS("linearToOutputTexel",e.outputColorSpace),aS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kc).join(`
`)),a=bp(a),a=kg(a,e),a=Vg(a,e),l=bp(l),l=kg(l,e),l=Vg(l,e),a=Gg(a),l=Gg(l),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",e.glslVersion===op?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===op?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let R=v+w+a,N=v+y+l,C=Og(s,s.VERTEX_SHADER,R),B=Og(s,s.FRAGMENT_SHADER,N);s.attachShader(x,C),s.attachShader(x,B),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(G){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(x)||"",Q=s.getShaderInfoLog(C)||"",ht=s.getShaderInfoLog(B)||"",W=Z.trim(),J=Q.trim(),st=ht.trim(),$=!0,gt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,B);else{let at=zg(s,C,"vertex"),wt=zg(s,B,"fragment");on("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+W+`
`+at+`
`+wt)}else W!==""?Ke("WebGLProgram: Program Info Log:",W):(J===""||st==="")&&(gt=!1);gt&&(G.diagnostics={runnable:$,programLog:W,vertexShader:{log:J,prefix:w},fragmentShader:{log:st,prefix:y}})}s.deleteShader(C),s.deleteShader(B),b=new Pl(s,x),I=cS(s,x)}let b;this.getUniforms=function(){return b===void 0&&D(this),b};let I;this.getAttributes=function(){return I===void 0&&D(this),I};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,QM)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tS++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=B,this}var MS=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tp(t),e.set(t,n)),n}},Tp=class{constructor(t){this.id=MS++,this.code=t,this.usedTimes=0}};function SS(i){return i===io||i===Zc||i===Jc}function bS(i,t,e,n,s,r){let a=new uc,l=new wp,c=new Set,u=[],f=new Map,_=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,I,O,G,Z,Q){let ht=G.fog,W=Z.geometry,J=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,$=t.get(b.envMap||J,st),gt=g[b.type],at=n.precision;b.precision!==null&&(at=n.getMaxPrecision(b.precision),at!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",at,"instead."));let wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Et=wt!==void 0?wt.length:0,Wt=0;W.morphAttributes.position!==void 0&&(Wt=1),W.morphAttributes.normal!==void 0&&(Wt=2),W.morphAttributes.color!==void 0&&(Wt=3);let re,xt,Zt,le;if(gt){let Bt=fa[gt];re=Bt.vertexShader,xt=Bt.fragmentShader}else{re=b.vertexShader,xt=b.fragmentShader;let Bt=l.getVertexShaderStage(b),Dt=l.getFragmentShaderStage(b);l.update(b,Bt,Dt),Zt=Bt.id,le=Dt.id}let me=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Se=Z.isInstancedMesh===!0,rn=Z.isBatchedMesh===!0,Oe=!!b.map,It=!!b.matcap,Ft=!!$,it=Ft&&$.isPMREMTexture===!0,vt=!!b.aoMap,At=!!b.lightMap,Vt=!!b.bumpMap&&b.wireframe===!1,zt=!!b.normalMap,Ee=!!b.displacementMap,de=!!b.emissiveMap,Fe=!!b.metalnessMap,Ge=!!b.roughnessMap,De=b.anisotropy>0,K=b.clearcoat>0,un=b.diffuseRoughness>0,tn=b.dispersion>0,Bn=b.retroreflectivity>0,Kt=b.iridescence>0,ln=b.sheen>0,ge=b.transmission>0,He=De&&!!b.anisotropyMap,V=K&&!!b.clearcoatMap,A=K&&!!b.clearcoatNormalMap,pt=K&&!!b.clearcoatRoughnessMap,Xt=un&&!!b.diffuseRoughnessMap,Ot=Kt&&!!b.iridescenceMap,ne=Kt&&!!b.iridescenceThicknessMap,qt=ln&&!!b.sheenColorMap,Mt=ln&&!!b.sheenRoughnessMap,Tt=!!b.specularMap,ee=!!b.specularColorMap,T=!!b.specularIntensityMap,H=ge&&!!b.transmissionMap,q=ge&&!!b.thicknessMap,et=!!b.gradientMap,Y=!!b.alphaMap,rt=b.alphaTest>0,_t=!!b.alphaHash,Ct=!!b.extensions,ot=ua;b.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ot=i.toneMapping);let bt=it?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ut={shaderID:gt,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:xt,defines:b.defines,customVertexShaderID:Zt,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:at,batching:rn,batchingColor:rn&&Z._colorsTexture!==null,instancing:Se,instancingColor:Se&&Z.instanceColor!==null,instancingMorph:Se&&Z.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Yn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:It,envMap:Ft,envMapMode:Ft&&$.mapping,envMapPMREM:it,envMapMaxLod:it?bt.length-1:null,envMapSize:it?bt[0].width:null,aoMap:vt,lightMap:At,bumpMap:Vt,normalMap:zt,displacementMap:Ee,emissiveMap:de,normalMapObjectSpace:zt&&b.normalMapType===sg,normalMapTangentSpace:zt&&b.normalMapType===Sd,packedNormalMap:zt&&b.normalMapType===Sd&&SS(b.normalMap.format),metalnessMap:Fe,roughnessMap:Ge,anisotropy:De,anisotropyMap:He,clearcoat:K,clearcoatMap:V,clearcoatNormalMap:A,clearcoatRoughnessMap:pt,diffuseRoughness:un,diffuseRoughnessMap:Xt,dispersion:tn,retroreflection:Bn,iridescence:Kt,iridescenceMap:Ot,iridescenceThicknessMap:ne,sheen:ln,sheenColorMap:qt,sheenRoughnessMap:Mt,specularMap:Tt,specularColorMap:ee,specularIntensityMap:T,transmission:ge,transmissionMap:H,thicknessMap:q,gradientMap:et,opaque:b.transparent===!1&&b.blending===Tl&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:rt,alphaHash:_t,combine:b.combine,mapUv:Oe&&m(b.map.channel),aoMapUv:vt&&m(b.aoMap.channel),lightMapUv:At&&m(b.lightMap.channel),bumpMapUv:Vt&&m(b.bumpMap.channel),normalMapUv:zt&&m(b.normalMap.channel),displacementMapUv:Ee&&m(b.displacementMap.channel),emissiveMapUv:de&&m(b.emissiveMap.channel),metalnessMapUv:Fe&&m(b.metalnessMap.channel),roughnessMapUv:Ge&&m(b.roughnessMap.channel),anisotropyMapUv:He&&m(b.anisotropyMap.channel),clearcoatMapUv:V&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Xt&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:Ot&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&m(b.sheenRoughnessMap.channel),specularMapUv:Tt&&m(b.specularMap.channel),specularColorMapUv:ee&&m(b.specularColorMap.channel),specularIntensityMapUv:T&&m(b.specularIntensityMap.channel),transmissionMapUv:H&&m(b.transmissionMap.channel),thicknessMapUv:q&&m(b.thicknessMap.channel),alphaMapUv:Y&&m(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(zt||De),vertexNormals:!!W.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(Oe||Y),fog:!!ht,useFog:b.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||W.attributes.normal===void 0&&zt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ce,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Wt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:Q.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&Yn.getTransfer(b.map.colorSpace)===si,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&Yn.getTransfer(b.emissiveMap.colorSpace)===si,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ns,flipSided:b.side===Ss,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||rn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function w(b){let I=[];if(b.shaderID?I.push(b.shaderID):(I.push(b.customVertexShaderID),I.push(b.customFragmentShaderID)),b.defines!==void 0)for(let O in b.defines)I.push(O),I.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(y(I,b),v(I,b),I.push(i.outputColorSpace)),I.push(b.customProgramCacheKey),I.join()}function y(b,I){b.push(I.precision),b.push(I.outputColorSpace),b.push(I.envMapMode),b.push(I.envMapPMREM),b.push(I.envMapMaxLod),b.push(I.envMapSize),b.push(I.mapUv),b.push(I.alphaMapUv),b.push(I.lightMapUv),b.push(I.aoMapUv),b.push(I.bumpMapUv),b.push(I.normalMapUv),b.push(I.displacementMapUv),b.push(I.emissiveMapUv),b.push(I.metalnessMapUv),b.push(I.roughnessMapUv),b.push(I.anisotropyMapUv),b.push(I.clearcoatMapUv),b.push(I.clearcoatNormalMapUv),b.push(I.clearcoatRoughnessMapUv),b.push(I.diffuseRoughnessMapUv),b.push(I.iridescenceMapUv),b.push(I.iridescenceThicknessMapUv),b.push(I.sheenColorMapUv),b.push(I.sheenRoughnessMapUv),b.push(I.specularMapUv),b.push(I.specularColorMapUv),b.push(I.specularIntensityMapUv),b.push(I.transmissionMapUv),b.push(I.thicknessMapUv),b.push(I.combine),b.push(I.fogExp2),b.push(I.sizeAttenuation),b.push(I.morphTargetsCount),b.push(I.numSunLights),b.push(I.numDirLights),b.push(I.numPointLights),b.push(I.numSpotLights),b.push(I.numSpotLightMaps),b.push(I.numHemiLights),b.push(I.numRectAreaLights),b.push(I.numSunLightShadows),b.push(I.numDirLightShadows),b.push(I.numPointLightShadows),b.push(I.numSpotLightShadows),b.push(I.numSpotLightShadowsWithMaps),b.push(I.numLightProbes),b.push(I.numLightProbeGrids),b.push(I.shadowMapType),b.push(I.toneMapping),b.push(I.numClippingPlanes),b.push(I.numClipIntersection),b.push(I.depthPacking)}function v(b,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function R(b){let I=g[b.type],O;if(I){let G=fa[I];O=wg.clone(G.uniforms)}else O=b.uniforms;return O}function N(b,I){let O=f.get(I);return O!==void 0?++O.usedTimes:(O=new yS(i,I,b,s),u.push(O),f.set(I,O)),O}function C(b){if(--b.usedTimes===0){let I=u.indexOf(b);u[I]=u[u.length-1],u.pop(),f.delete(b.cacheKey),b.destroy()}}function B(b){l.remove(b)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:R,acquireProgram:N,releaseProgram:C,releaseShaderCache:B,programs:u,dispose:D}}function wS(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function TS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let m=0;return g.isInstancedMesh&&(m+=2),g.isSkinnedMesh&&(m+=1),m}function l(g,m,x,w,y,v){let R=i[t];return R===void 0?(R={id:g.id,object:g,geometry:m,material:x,materialVariant:a(g),groupOrder:w,renderOrder:g.renderOrder,z:y,group:v},i[t]=R):(R.id=g.id,R.object=g,R.geometry=m,R.material=x,R.materialVariant=a(g),R.groupOrder=w,R.renderOrder=g.renderOrder,R.z=y,R.group=v),t++,R}function c(g,m,x,w,y,v,R){R.reversedDepth===!0&&(y=-y);let N=l(g,m,x,w,y,v);x.transmission>0?n.push(N):x.transparent===!0?s.push(N):e.push(N)}function u(g,m,x,w,y,v){let R=l(g,m,x,w,y,v);x.transmission>0?n.unshift(R):x.transparent===!0?s.unshift(R):e.unshift(R)}function f(g,m){e.length>1&&e.sort(g||TS),n.length>1&&n.sort(m||Wg),s.length>1&&s.sort(m||Wg)}function _(){for(let g=t,m=i.length;g<m;g++){let x=i[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:_,sort:f}}function ES(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xg,i.set(n,[a])):s>=r.length?(a=new Xg,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function AS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new je};break;case"SpotLight":e={position:new tt,direction:new tt,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new je,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new je,groundColor:new je};break;case"RectAreaLight":e={color:new je,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function CS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var RS=0;function PS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function IS(i){let t=new AS,e=CS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new tt);let s=new tt,r=new ni,a=new ni;function l(u){let f=0,_=0,g=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let m=0,x=0,w=0,y=0,v=0,R=0,N=0,C=0,B=0,D=0,b=0,I=0,O=0,G=0;u.sort(PS);for(let Q=0,ht=u.length;Q<ht;Q++){let W=u[Q],J=W.color,st=W.intensity,$=W.distance,gt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===io?gt=W.shadow.map.texture:gt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)f+=J.r*st,_+=J.g*st,g+=J.b*st;else if(W.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(W.sh.coefficients[at],st);G++}else if(W.isSunLight){let at=t.get(W);if(at.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let wt=W.shadow,Et=e.get(W);Et.shadowIntensity=wt.intensity,Et.shadowBias=wt.bias,Et.shadowNormalBias=wt.normalBias,Et.shadowRadius=wt.radius,Et.shadowMapSize.copy(wt.mapSize).multiply(wt.getFrameExtents()),n.sunShadow[x]=Et,n.sunShadowMap[x]=gt;let Wt=wt.getViewportCount();for(let re=0;re<Wt;re++)n.sunShadowMatrix[w+re]=wt.getMatrix(re),n.sunShadowCascade[w+re]=wt._cascadeData[re];w+=Wt,x++}n.sun[m]=at,m++}else if(W.isDirectionalLight){let at=t.get(W);if(at.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let wt=W.shadow,Et=e.get(W);Et.shadowIntensity=wt.intensity,Et.shadowBias=wt.bias,Et.shadowNormalBias=wt.normalBias,Et.shadowRadius=wt.radius,Et.shadowMapSize=wt.mapSize,n.directionalShadow[y]=Et,n.directionalShadowMap[y]=gt,n.directionalShadowMatrix[y]=W.shadow.matrix,B++}n.directional[y]=at,y++}else if(W.isSpotLight){let at=t.get(W);at.position.setFromMatrixPosition(W.matrixWorld),at.color.copy(J).multiplyScalar(st),at.distance=$,at.coneCos=Math.cos(W.angle),at.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),at.decay=W.decay,n.spot[R]=at;let wt=W.shadow;if(W.map&&(n.spotLightMap[I]=W.map,I++,wt.updateMatrices(W),W.castShadow&&O++),n.spotLightMatrix[R]=wt.matrix,W.castShadow){let Et=e.get(W);Et.shadowIntensity=wt.intensity,Et.shadowBias=wt.bias,Et.shadowNormalBias=wt.normalBias,Et.shadowRadius=wt.radius,Et.shadowMapSize=wt.mapSize,n.spotShadow[R]=Et,n.spotShadowMap[R]=gt,b++}R++}else if(W.isRectAreaLight){let at=t.get(W);at.color.copy(J).multiplyScalar(st),at.halfWidth.set(W.width*.5,0,0),at.halfHeight.set(0,W.height*.5,0),n.rectArea[N]=at,N++}else if(W.isPointLight){let at=t.get(W);if(at.color.copy(W.color).multiplyScalar(W.intensity),at.distance=W.distance,at.decay=W.decay,W.castShadow){let wt=W.shadow,Et=e.get(W);Et.shadowIntensity=wt.intensity,Et.shadowBias=wt.bias,Et.shadowNormalBias=wt.normalBias,Et.shadowRadius=wt.radius,Et.shadowMapSize=wt.mapSize,Et.shadowCameraNear=wt.camera.near,Et.shadowCameraFar=wt.camera.far,n.pointShadow[v]=Et,n.pointShadowMap[v]=gt,n.pointShadowMatrix[v]=W.shadow.matrix,D++}n.point[v]=at,v++}else if(W.isHemisphereLight){let at=t.get(W);at.skyColor.copy(W.color).multiplyScalar(st),at.groundColor.copy(W.groundColor).multiplyScalar(st),n.hemi[C]=at,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=_,n.ambient[2]=g;let Z=n.hash;(Z.sunLength!==m||Z.directionalLength!==y||Z.pointLength!==v||Z.spotLength!==R||Z.rectAreaLength!==N||Z.hemiLength!==C||Z.numSunShadows!==x||Z.numDirectionalShadows!==B||Z.numPointShadows!==D||Z.numSpotShadows!==b||Z.numSpotMaps!==I||Z.numLightProbes!==G)&&(n.sun.length=m,n.directional.length=y,n.spot.length=R,n.rectArea.length=N,n.point.length=v,n.hemi.length=C,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.directionalShadowMatrix.length=B,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+I-O,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=G,Z.sunLength=m,Z.directionalLength=y,Z.pointLength=v,Z.spotLength=R,Z.rectAreaLength=N,Z.hemiLength=C,Z.numSunShadows=x,Z.numDirectionalShadows=B,Z.numPointShadows=D,Z.numSpotShadows=b,Z.numSpotMaps=I,Z.numLightProbes=G,n.version=RS++)}function c(u,f){let _=0,g=0,m=0,x=0,w=0,y=0,v=f.matrixWorldInverse;for(let R=0,N=u.length;R<N;R++){let C=u[R];if(C.isSunLight){let B=n.sun[_];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(v),_++}else if(C.isDirectionalLight){let B=n.directional[g];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(v),g++}else if(C.isSpotLight){let B=n.spot[x];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(v),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(v),x++}else if(C.isRectAreaLight){let B=n.rectArea[w];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(v),a.identity(),r.copy(C.matrixWorld),r.premultiply(v),a.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let B=n.point[m];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(v),m++}else if(C.isHemisphereLight){let B=n.hemi[y];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(v),y++}}}return{setup:l,setupView:c,state:n}}function qg(i){let t=new IS(i),e=[],n=[],s=[];function r(_){f.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function l(_){n.push(_)}function c(){t.setup(e),s.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function u(_){t.setupView(e,_)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function LS(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new qg(i),t.set(s,[l])):r>=a.length?(l=new qg(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var DS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,US=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],FS=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Yg=new ni,$c=new tt,xp=new tt;function OS(i,t,e){let n=new $a,s=new ae,r=new ae,a=new _i,l=new Su,c=new bu,u={},f=e.maxTextureSize,_={[eo]:Ss,[Ss]:eo,[Ns]:Ns},g=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:DS,fragmentShader:NS}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let x=new vi;x.setAttribute("position",new Mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new En(x,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let v=this.type;this.render=function(D,b,I){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===Bm&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ao);let O=i.getRenderTarget(),G=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Co),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let ht=v!==this.type;ht&&b.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=D.length;W<J;W++){let st=D[W],$=st.shadow;if($===void 0){Ke("WebGLShadowMap:",st,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let gt=$.getFrameExtents();s.multiply(gt),r.copy($.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/gt.x),s.x=r.x*gt.x,$.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/gt.y),s.y=r.y*gt.y,$.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=at,$.map===null||ht===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===wl){if(st.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new cr(s.x,s.y,{format:io,type:qr,minFilter:Hs,magFilter:Hs,generateMipmaps:!1}),$.map.texture.name=st.name+".shadowMap",$.map.depthTexture=new Pa(s.x,s.y,br),$.map.depthTexture.name=st.name+".shadowMapDepth",$.map.depthTexture.format=Aa,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fs,$.map.depthTexture.magFilter=fs}else st.isPointLight?($.map=new jc(s.x),$.map.depthTexture=new Mc(s.x,Xr)):($.map=new cr(s.x,s.y),$.map.depthTexture=new Pa(s.x,s.y,Xr)),$.map.depthTexture.name=st.name+".shadowMap",$.map.depthTexture.format=Aa,this.type===Ao?($.map.depthTexture.compareFunction=at?sp:ip,$.map.depthTexture.minFilter=Hs,$.map.depthTexture.magFilter=Hs):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fs,$.map.depthTexture.magFilter=fs);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let wt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();st.isPointLight!==!0&&$.updateMatrices(st,I);let Et=($.camera.layers.mask&4294967294)!==0?$.camera.layers:I.layers;for(let Wt=0;Wt<wt;Wt++){let re=$.getCamera(Wt);if(st.isPointLight){let xt=$.camera,Zt=$.matrix,le=st.distance||xt.far;le!==xt.far&&(xt.far=le,xt.updateProjectionMatrix()),$c.setFromMatrixPosition(st.matrixWorld),xt.position.copy($c),xp.copy(xt.position),xp.add(US[Wt]),xt.up.copy(FS[Wt]),xt.lookAt(xp),xt.updateMatrixWorld(),Zt.makeTranslation(-$c.x,-$c.y,-$c.z),Yg.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Yg,xt.coordinateSystem,xt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Wt),i.clear();else{Wt===0&&(i.setRenderTarget($.map),i.clear());let xt=$.getViewport(Wt);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),Q.viewport(a)}n=$.getFrustum(Wt),C(b,I,re,st,Et,this.type)}$.isPointLightShadow!==!0&&this.type===wl&&R($,I),$.needsUpdate=!1}v=this.type,y.needsUpdate=!1,i.setRenderTarget(O,G,Z)};function R(D,b){let I=t.update(w);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null?D.mapPass=new cr(s.x,s.y,{format:io,type:qr}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(b,null,I,g,w,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value.set(D.map.width,D.map.height),m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(b,null,I,m,w,null)}function N(D,b,I,O){let G=null,Z=I.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Z!==void 0)G=Z;else if(G=I.isPointLight===!0?c:l,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let Q=G.uuid,ht=b.uuid,W=u[Q];W===void 0&&(W={},u[Q]=W);let J=W[ht];J===void 0&&(J=G.clone(),W[ht]=J,b.addEventListener("dispose",B)),G=J}if(G.visible=b.visible,G.wireframe=b.wireframe,O===wl?G.side=b.shadowSide!==null?b.shadowSide:b.side:G.side=b.shadowSide!==null?b.shadowSide:_[b.side],G.alphaMap=b.alphaMap,G.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,G.map=b.map,G.clipShadows=b.clipShadows,G.clippingPlanes=b.clippingPlanes,G.clipIntersection=b.clipIntersection,G.displacementMap=b.displacementMap,G.displacementScale=b.displacementScale,G.displacementBias=b.displacementBias,G.wireframeLinewidth=b.wireframeLinewidth,G.linewidth=b.linewidth,I.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let Q=i.properties.get(G);Q.light=I}return G}function C(D,b,I,O,G,Z){if(D.visible===!1)return;if(D.layers.test(G)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Z===wl)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,D.matrixWorld);let W=t.update(D),J=D.material;if(Array.isArray(J)){let st=W.groups;for(let $=0,gt=st.length;$<gt;$++){let at=st[$],wt=J[at.materialIndex];if(wt&&wt.visible){let Et=N(D,wt,O,Z);D.onBeforeShadow(i,D,b,I,W,Et,at),i.renderBufferDirect(I,null,W,Et,D,at),D.onAfterShadow(i,D,b,I,W,Et,at)}}}else if(J.visible){let st=N(D,J,O,Z);D.onBeforeShadow(i,D,b,I,W,st,null),i.renderBufferDirect(I,null,W,st,D,null),D.onAfterShadow(i,D,b,I,W,st,null)}}let ht=D.children;for(let W=0,J=ht.length;W<J;W++)C(ht[W],b,I,O,G,Z)}function B(D){D.target.removeEventListener("dispose",B);for(let I in u){let O=u[I],G=D.target.uuid;G in O&&(O[G].dispose(),delete O[G])}}}function BS(i,t){function e(){let T=!1,H=new _i,q=null,et=new _i(0,0,0,0);return{setMask:function(Y){q!==Y&&!T&&(i.colorMask(Y,Y,Y,Y),q=Y)},setLocked:function(Y){T=Y},setClear:function(Y,rt,_t,Ct,ot){ot===!0&&(Y*=Ct,rt*=Ct,_t*=Ct),H.set(Y,rt,_t,Ct),et.equals(H)===!1&&(i.clearColor(Y,rt,_t,Ct),et.copy(H))},reset:function(){T=!1,q=null,et.set(-1,0,0,0)}}}function n(){let T=!1,H=!1,q=null,et=null,Y=null;return{setReversed:function(rt){if(H!==rt){let _t=t.get("EXT_clip_control");rt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),H=rt;let Ct=Y;Y=null,this.setClear(Ct)}},getReversed:function(){return H},setTest:function(rt){rt?ce(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(rt){q!==rt&&!T&&(i.depthMask(rt),q=rt)},setFunc:function(rt){if(H&&(rt=pg[rt]),et!==rt){switch(rt){case $h:i.depthFunc(i.NEVER);break;case Kh:i.depthFunc(i.ALWAYS);break;case jh:i.depthFunc(i.LESS);break;case ll:i.depthFunc(i.LEQUAL);break;case Qh:i.depthFunc(i.EQUAL);break;case tu:i.depthFunc(i.GEQUAL);break;case eu:i.depthFunc(i.GREATER);break;case nu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=rt}},setLocked:function(rt){T=rt},setClear:function(rt){Y!==rt&&(Y=rt,H&&(rt=1-rt),i.clearDepth(rt))},reset:function(){T=!1,q=null,et=null,Y=null,H=!1}}}function s(){let T=!1,H=null,q=null,et=null,Y=null,rt=null,_t=null,Ct=null,ot=null;return{setTest:function(bt){T||(bt?ce(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(bt){H!==bt&&!T&&(i.stencilMask(bt),H=bt)},setFunc:function(bt,ut,Bt){(q!==bt||et!==ut||Y!==Bt)&&(i.stencilFunc(bt,ut,Bt),q=bt,et=ut,Y=Bt)},setOp:function(bt,ut,Bt){(rt!==bt||_t!==ut||Ct!==Bt)&&(i.stencilOp(bt,ut,Bt),rt=bt,_t=ut,Ct=Bt)},setLocked:function(bt){T=bt},setClear:function(bt){ot!==bt&&(i.clearStencil(bt),ot=bt)},reset:function(){T=!1,H=null,q=null,et=null,Y=null,rt=null,_t=null,Ct=null,ot=null}}}let r=new e,a=new n,l=new s,c={},u=new WeakMap,f={},_={},g={},m=new WeakMap,x=[],w=null,y=!1,v=null,R=null,N=null,C=null,B=null,D=null,b=null,I=new je(0,0,0),O=0,G=!1,Z=null,Q=null,ht=null,W=null,J=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,gt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(gt=parseFloat(/^WebGL (\d)/.exec(at)[1]),$=gt>=1):at.indexOf("OpenGL ES")!==-1&&(gt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),$=gt>=2);let wt=null,Et={},Wt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),xt=new _i().fromArray(Wt),Zt=new _i().fromArray(re);function le(T,H,q,et){let Y=new Uint8Array(4),rt=i.createTexture();i.bindTexture(T,rt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<q;_t++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(H+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return rt}let me={};me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ll),Vt(!1),zt(zf),ce(i.CULL_FACE),vt(Co);function ce(T){f[T]!==!0&&(i.enable(T),f[T]=!0)}function Se(T){f[T]!==!1&&(i.disable(T),f[T]=!1)}function rn(T,H){return g[T]!==H?(i.bindFramebuffer(T,H),g[T]=H,T===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=H),T===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=H),!0):!1}function Oe(T,H){let q=x,et=!1;if(T){q=m.get(H),q===void 0&&(q=[],m.set(H,q));let Y=T.textures;if(q.length!==Y.length||q[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,_t=Y.length;rt<_t;rt++)q[rt]=i.COLOR_ATTACHMENT0+rt;q.length=Y.length,et=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,et=!0);et&&i.drawBuffers(q)}function It(T){return w!==T?(i.useProgram(T),w=T,!0):!1}let Ft={[Wr]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[km]:i.FUNC_REVERSE_SUBTRACT};Ft[Vm]=i.MIN,Ft[Gm]=i.MAX;let it={[Al]:i.ZERO,[no]:i.ONE,[Hm]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[Jm]:i.SRC_ALPHA_SATURATE,[Ym]:i.DST_COLOR,[Xm]:i.DST_ALPHA,[Wm]:i.ONE_MINUS_SRC_COLOR,[Gf]:i.ONE_MINUS_SRC_ALPHA,[Zm]:i.ONE_MINUS_DST_COLOR,[qm]:i.ONE_MINUS_DST_ALPHA,[$m]:i.CONSTANT_COLOR,[Km]:i.ONE_MINUS_CONSTANT_COLOR,[jm]:i.CONSTANT_ALPHA,[Qm]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(T,H,q,et,Y,rt,_t,Ct,ot,bt){if(T===Co){y===!0&&(Se(i.BLEND),y=!1);return}if(y===!1&&(ce(i.BLEND),y=!0),T!==El){if(T!==v||bt!==G){if((R!==Wr||B!==Wr)&&(i.blendEquation(i.FUNC_ADD),R=Wr,B=Wr),bt)switch(T){case Tl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:on("WebGLState: Invalid blending: ",T);break}else switch(T){case Tl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:on("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vf:on("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:on("WebGLState: Invalid blending: ",T);break}N=null,C=null,D=null,b=null,I.set(0,0,0),O=0,v=T,G=bt}return}Y=Y||H,rt=rt||q,_t=_t||et,(H!==R||Y!==B)&&(i.blendEquationSeparate(Ft[H],Ft[Y]),R=H,B=Y),(q!==N||et!==C||rt!==D||_t!==b)&&(i.blendFuncSeparate(it[q],it[et],it[rt],it[_t]),N=q,C=et,D=rt,b=_t),(Ct.equals(I)===!1||ot!==O)&&(i.blendColor(Ct.r,Ct.g,Ct.b,ot),I.copy(Ct),O=ot),v=T,G=!1}function At(T,H){T.side===Ns?Se(i.CULL_FACE):ce(i.CULL_FACE);let q=T.side===Ss;H&&(q=!q),Vt(q),T.blending===Tl&&T.transparent===!1?vt(Co):vt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let et=T.stencilWrite;l.setTest(et),et&&(l.setMask(T.stencilWriteMask),l.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),l.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),de(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(T){Z!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),Z=T)}function zt(T){T!==Fm?(ce(i.CULL_FACE),T!==Q&&(T===zf?i.cullFace(i.BACK):T===Om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),Q=T}function Ee(T){T!==ht&&($&&i.lineWidth(T),ht=T)}function de(T,H,q){T?(ce(i.POLYGON_OFFSET_FILL),(W!==H||J!==q)&&(W=H,J=q,a.getReversed()&&(H=-H,q=-q),i.polygonOffset(H,q))):Se(i.POLYGON_OFFSET_FILL)}function Fe(T){T?ce(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Ge(T){T===void 0&&(T=i.TEXTURE0+st-1),wt!==T&&(i.activeTexture(T),wt=T)}function De(T,H,q){q===void 0&&(wt===null?q=i.TEXTURE0+st-1:q=wt);let et=Et[q];et===void 0&&(et={type:void 0,texture:void 0},Et[q]=et),(et.type!==T||et.texture!==H)&&(wt!==q&&(i.activeTexture(q),wt=q),i.bindTexture(T,H||me[T]),et.type=T,et.texture=H)}function K(){let T=Et[wt];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function un(){try{i.compressedTexImage2D(...arguments)}catch(T){on("WebGLState:",T)}}function tn(){try{i.compressedTexImage3D(...arguments)}catch(T){on("WebGLState:",T)}}function Bn(){try{i.texSubImage2D(...arguments)}catch(T){on("WebGLState:",T)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(T){on("WebGLState:",T)}}function ln(){try{i.compressedTexSubImage2D(...arguments)}catch(T){on("WebGLState:",T)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(T){on("WebGLState:",T)}}function He(){try{i.texStorage2D(...arguments)}catch(T){on("WebGLState:",T)}}function V(){try{i.texStorage3D(...arguments)}catch(T){on("WebGLState:",T)}}function A(){try{i.texImage2D(...arguments)}catch(T){on("WebGLState:",T)}}function pt(){try{i.texImage3D(...arguments)}catch(T){on("WebGLState:",T)}}function Xt(T){return _[T]!==void 0?_[T]:i.getParameter(T)}function Ot(T,H){_[T]!==H&&(i.pixelStorei(T,H),_[T]=H)}function ne(T){xt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),xt.copy(T))}function qt(T){Zt.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Zt.copy(T))}function Mt(T,H){let q=u.get(H);q===void 0&&(q=new WeakMap,u.set(H,q));let et=q.get(T);et===void 0&&(et=i.getUniformBlockIndex(H,T.name),i.uniformBlockBinding(H,et,et),q.set(T,et))}function Tt(T,H,q){let Y=u.get(H).get(T);c[Y]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,q),c[Y]=q)}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},_={},wt=null,Et={},g={},c={},m=new WeakMap,x=[],w=null,y=!1,v=null,R=null,N=null,C=null,B=null,D=null,b=null,I=new je(0,0,0),O=0,G=!1,Z=null,Q=null,ht=null,W=null,J=null,xt.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ce,disable:Se,bindFramebuffer:rn,drawBuffers:Oe,useProgram:It,setBlending:vt,setMaterial:At,setFlipSided:Vt,setCullFace:zt,setLineWidth:Ee,setPolygonOffset:de,setScissorTest:Fe,activeTexture:Ge,bindTexture:De,unbindTexture:K,compressedTexImage2D:un,compressedTexImage3D:tn,texImage2D:A,texImage3D:pt,pixelStorei:Ot,getParameter:Xt,updateUBOMapping:Mt,uniformBlockBinding:Tt,texStorage2D:He,texStorage3D:V,texSubImage2D:Bn,texSubImage3D:Kt,compressedTexSubImage2D:ln,compressedTexSubImage3D:ge,scissor:ne,viewport:qt,reset:ee}}function zS(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ae,f=new WeakMap,_=new Set,g,m=new WeakMap,x=new Set,w=new FinalizationRegistry(V=>x.delete(V)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(V,A){return y?new OffscreenCanvas(V,A):lc("canvas")}function R(V,A,pt){let Xt=1,Ot=He(V);if((Ot.width>pt||Ot.height>pt)&&(Xt=pt/Math.max(Ot.width,Ot.height)),Xt<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ne=Math.floor(Xt*Ot.width),qt=Math.floor(Xt*Ot.height);g===void 0&&(g=v(ne,qt));let Mt=A?v(ne,qt):g;return Mt.width=ne,Mt.height=qt,Mt.getContext("2d").drawImage(V,0,0,ne,qt),Ke("WebGLRenderer: Texture has been resized from ("+Ot.width+"x"+Ot.height+") to ("+ne+"x"+qt+")."),Mt}else return"data"in V&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Ot.width+"x"+Ot.height+")."),V;return V}function N(V){return V.generateMipmaps}function C(V){i.generateMipmap(V)}function B(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(V,A,pt,Xt,Ot,ne=!1){if(V!==null){if(i[V]!==void 0)return i[V];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let qt;Xt&&(qt=t.get("EXT_texture_norm16"),qt||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=A;if(A===i.RED&&(pt===i.FLOAT&&(Mt=i.R32F),pt===i.HALF_FLOAT&&(Mt=i.R16F),pt===i.UNSIGNED_BYTE&&(Mt=i.R8),pt===i.UNSIGNED_SHORT&&qt&&(Mt=qt.R16_EXT),pt===i.SHORT&&qt&&(Mt=qt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Mt=i.R8UI),pt===i.UNSIGNED_SHORT&&(Mt=i.R16UI),pt===i.UNSIGNED_INT&&(Mt=i.R32UI),pt===i.BYTE&&(Mt=i.R8I),pt===i.SHORT&&(Mt=i.R16I),pt===i.INT&&(Mt=i.R32I)),A===i.RG&&(pt===i.FLOAT&&(Mt=i.RG32F),pt===i.HALF_FLOAT&&(Mt=i.RG16F),pt===i.UNSIGNED_BYTE&&(Mt=i.RG8),pt===i.UNSIGNED_SHORT&&qt&&(Mt=qt.RG16_EXT),pt===i.SHORT&&qt&&(Mt=qt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),pt===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),pt===i.UNSIGNED_INT&&(Mt=i.RG32UI),pt===i.BYTE&&(Mt=i.RG8I),pt===i.SHORT&&(Mt=i.RG16I),pt===i.INT&&(Mt=i.RG32I)),A===i.RGB_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),pt===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),pt===i.UNSIGNED_INT&&(Mt=i.RGB32UI),pt===i.BYTE&&(Mt=i.RGB8I),pt===i.SHORT&&(Mt=i.RGB16I),pt===i.INT&&(Mt=i.RGB32I)),A===i.RGBA_INTEGER&&(pt===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),pt===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),pt===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),pt===i.BYTE&&(Mt=i.RGBA8I),pt===i.SHORT&&(Mt=i.RGBA16I),pt===i.INT&&(Mt=i.RGBA32I)),A===i.RGB&&(pt===i.UNSIGNED_SHORT&&qt&&(Mt=qt.RGB16_EXT),pt===i.SHORT&&qt&&(Mt=qt.RGB16_SNORM_EXT),pt===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),pt===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),A===i.RGBA){let Tt=ne?oc:Yn.getTransfer(Ot);pt===i.FLOAT&&(Mt=i.RGBA32F),pt===i.HALF_FLOAT&&(Mt=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(Mt=Tt===si?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT&&qt&&(Mt=qt.RGBA16_EXT),pt===i.SHORT&&qt&&(Mt=qt.RGBA16_SNORM_EXT),pt===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function b(V,A){let pt;return V?A===null||A===Xr||A===Io?pt=i.DEPTH24_STENCIL8:A===br?pt=i.DEPTH32F_STENCIL8:A===Rl&&(pt=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xr||A===Io?pt=i.DEPTH_COMPONENT24:A===br?pt=i.DEPTH_COMPONENT32F:A===Rl&&(pt=i.DEPTH_COMPONENT16),pt}function I(V,A){return N(V)===!0||V.isFramebufferTexture&&V.minFilter!==fs&&V.minFilter!==Hs?Math.log2(Math.max(A.width,A.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?A.mipmaps.length:1}function O(V){let A=new WeakRef(V);n.get(V).__ref=A,x.add(A),w.register(V,A,A)}function G(V){let A=n.get(V).__ref;A!==void 0&&(x.delete(A),w.unregister(A))}function Z(V){ht(V.target)}function Q(V){W(V.target)}function ht(V){V.removeEventListener("dispose",Z),G(V),st(V),V.isVideoTexture&&f.delete(V),V.isHTMLTexture&&_.delete(V)}function W(V){V.removeEventListener("dispose",Q),G(V),gt(V)}function J(){for(let V of x){let A=V.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):ht(A))}x.clear(),_.clear()}function st(V){let A=n.get(V);if(A.__webglInit===void 0)return;let pt=V.source,Xt=m.get(pt);if(Xt){let Ot=Xt[A.__cacheKey];Ot.usedTimes--,Ot.usedTimes===0&&$(V),Object.keys(Xt).length===0&&m.delete(pt)}n.remove(V)}function $(V){let A=n.get(V);i.deleteTexture(A.__webglTexture);let pt=V.source,Xt=m.get(pt);delete Xt[A.__cacheKey],a.memory.textures--}function gt(V){let A=n.get(V);A.__depthDisposeCallback&&A.__depthDisposeCallback();let pt=V.depthTexture;if(pt&&pt.renderTarget===V&&ht(pt),V.isWebGLCubeRenderTarget)for(let Ot=0;Ot<6;Ot++){if(Array.isArray(A.__webglFramebuffer[Ot]))for(let ne=0;ne<A.__webglFramebuffer[Ot].length;ne++)i.deleteFramebuffer(A.__webglFramebuffer[Ot][ne]);else i.deleteFramebuffer(A.__webglFramebuffer[Ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let Ot=0;Ot<A.__webglFramebuffer.length;Ot++)i.deleteFramebuffer(A.__webglFramebuffer[Ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Ot=0;Ot<A.__webglColorRenderbuffer.length;Ot++)A.__webglColorRenderbuffer[Ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Xt=V.textures;for(let Ot=0,ne=Xt.length;Ot<ne;Ot++){let qt=n.get(Xt[Ot]);qt.__webglTexture&&(i.deleteTexture(qt.__webglTexture),a.memory.textures--),n.remove(Xt[Ot])}n.remove(V)}let at=0;function wt(){at=0}function Et(){return at}function Wt(V){at=V}function re(){let V=at;return V>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,V}function xt(V){let A=[];return A.push(V.wrapS),A.push(V.wrapT),A.push(V.wrapR||0),A.push(V.magFilter),A.push(V.minFilter),A.push(V.anisotropy),A.push(V.internalFormat),A.push(V.format),A.push(V.type),A.push(V.generateMipmaps),A.push(V.mipmapsAutoUpdate),A.push(V.premultiplyAlpha),A.push(V.flipY),A.push(V.unpackAlignment),A.push(V.colorSpace),A.join()}function Zt(V,A){let pt=n.get(V);if(V.isVideoTexture&&ln(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&pt.__version!==V.version){let Xt=V.image;if(Xt===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Xt.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{At(pt,V,A);return}}else V.isExternalTexture&&(pt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+A)}function le(V,A){let pt=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&pt.__version!==V.version){At(pt,V,A);return}else V.isExternalTexture&&(pt.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+A)}function me(V,A){let pt=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&pt.__version!==V.version){At(pt,V,A);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+A)}function ce(V,A){let pt=n.get(V);if(V.version>0&&pt.__version!==V.version){Vt(pt,V,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+A)}let Se={[iu]:i.REPEAT,[sa]:i.CLAMP_TO_EDGE,[su]:i.MIRRORED_REPEAT},rn={[fs]:i.NEAREST,[ng]:i.NEAREST_MIPMAP_NEAREST,[Hc]:i.NEAREST_MIPMAP_LINEAR,[Hs]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[Na]:i.LINEAR_MIPMAP_LINEAR},Oe={[ag]:i.NEVER,[rp]:i.ALWAYS,[og]:i.LESS,[ip]:i.LEQUAL,[lg]:i.EQUAL,[sp]:i.GEQUAL,[cg]:i.GREATER,[hg]:i.NOTEQUAL};function It(V,A){if(A.type===br&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Hs||A.magFilter===Bu||A.magFilter===Hc||A.magFilter===Na||A.minFilter===Hs||A.minFilter===Bu||A.minFilter===Hc||A.minFilter===Na)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Se[A.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Se[A.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Se[A.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,rn[A.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,rn[A.minFilter]),A.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fs||A.minFilter!==Hc&&A.minFilter!==Na||A.type===br&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ft(V,A){let pt=!1;V.__webglInit===void 0&&(V.__webglInit=!0,A.addEventListener("dispose",Z),O(A));let Xt=A.source,Ot=m.get(Xt);Ot===void 0&&(Ot={},m.set(Xt,Ot));let ne=xt(A);if(ne!==V.__cacheKey){Ot[ne]===void 0&&(Ot[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),Ot[ne].usedTimes++;let qt=Ot[V.__cacheKey];qt!==void 0&&(Ot[V.__cacheKey].usedTimes--,qt.usedTimes===0&&$(A)),V.__cacheKey=ne,V.__webglTexture=Ot[ne].texture}return pt}function it(V,A,pt){return Math.floor(Math.floor(V/pt)/A)}function vt(V,A,pt,Xt){let ne=V.updateRanges;if(ne.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,pt,Xt,A.data);else{ne.sort((T,H)=>T.start-H.start);let qt=0;for(let T=1;T<ne.length;T++){let H=ne[qt],q=ne[T],et=H.start+H.count,Y=it(q.start,A.width,4),rt=it(H.start,A.width,4);q.start<=et+1&&Y===rt&&it(q.start+q.count-1,A.width,4)===Y?H.count=Math.max(H.count,q.start+q.count-H.start):(++qt,ne[qt]=q)}ne.length=qt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ee=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let T=0,H=ne.length;T<H;T++){let q=ne[T],et=Math.floor(q.start/4),Y=Math.ceil(q.count/4),rt=et%A.width,_t=Math.floor(et/A.width),Ct=Y,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,rt,_t,Ct,ot,pt,Xt,A.data)}V.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function At(V,A,pt){let Xt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Xt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Xt=i.TEXTURE_3D);let Ot=Ft(V,A),ne=A.source;e.bindTexture(Xt,V.__webglTexture,i.TEXTURE0+pt);let qt=n.get(ne);if(ne.version!==qt.__version||Ot===!0){if(e.activeTexture(i.TEXTURE0+pt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ot=Yn.getPrimaries(Yn.workingColorSpace),bt=A.colorSpace===Fa?null:Yn.getPrimaries(A.colorSpace),ut=A.colorSpace===Fa||ot===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Tt=R(A.image,!1,s.maxTextureSize);Tt=ge(A,Tt);let ee=r.convert(A.format,A.colorSpace),T=r.convert(A.type),H=D(A.internalFormat,ee,T,A.normalized,A.colorSpace,A.isVideoTexture);It(Xt,A);let q,et=A.mipmaps,Y=A.isVideoTexture!==!0,rt=qt.__version===void 0||Ot===!0,_t=ne.dataReady,Ct=I(A,Tt);if(A.isDepthTexture)H=b(A.format===Ua,A.type),rt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,H,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,H,Tt.width,Tt.height,0,ee,T,null));else if(A.isDataTexture)if(et.length>0){Y&&rt&&e.texStorage2D(i.TEXTURE_2D,Ct,H,et[0].width,et[0].height);for(let ot=0,bt=et.length;ot<bt;ot++)q=et[ot],Y?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,q.width,q.height,ee,T,q.data):e.texImage2D(i.TEXTURE_2D,ot,H,q.width,q.height,0,ee,T,q.data);A.generateMipmaps=!1}else Y?(rt&&e.texStorage2D(i.TEXTURE_2D,Ct,H,Tt.width,Tt.height),_t&&vt(A,Tt,ee,T)):e.texImage2D(i.TEXTURE_2D,0,H,Tt.width,Tt.height,0,ee,T,Tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,H,et[0].width,et[0].height,Tt.depth);for(let ot=0,bt=et.length;ot<bt;ot++)if(q=et[ot],A.format!==Yr)if(ee!==null)if(Y){if(_t)if(A.layerUpdates.size>0){let ut=dp(q.width,q.height,A.format,A.type);for(let Bt of A.layerUpdates){let Dt=q.data.subarray(Bt*ut/q.data.BYTES_PER_ELEMENT,(Bt+1)*ut/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Bt,q.width,q.height,1,ee,Dt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,Tt.depth,ee,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,H,q.width,q.height,Tt.depth,0,q.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,Tt.depth,ee,T,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,H,q.width,q.height,Tt.depth,0,ee,T,q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Y&&rt&&e.texStorage2D(i.TEXTURE_2D,Ct,H,et[0].width,et[0].height);for(let ot=0,bt=et.length;ot<bt;ot++)q=et[ot],A.format!==Yr?ee!==null?Y?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,q.width,q.height,ee,q.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,H,q.width,q.height,0,q.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,q.width,q.height,ee,T,q.data):e.texImage2D(i.TEXTURE_2D,ot,H,q.width,q.height,0,ee,T,q.data)}else if(A.isDataArrayTexture)if(Y){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,H,Tt.width,Tt.height,Tt.depth),_t)if(A.layerUpdates.size>0){let ot=dp(Tt.width,Tt.height,A.format,A.type);for(let bt of A.layerUpdates){let ut=Tt.data.subarray(bt*ot/Tt.data.BYTES_PER_ELEMENT,(bt+1)*ot/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,Tt.width,Tt.height,1,ee,T,ut)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,ee,T,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Tt.width,Tt.height,Tt.depth,0,ee,T,Tt.data);else if(A.isData3DTexture)Y?(rt&&e.texStorage3D(i.TEXTURE_3D,Ct,H,Tt.width,Tt.height,Tt.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,ee,T,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,H,Tt.width,Tt.height,Tt.depth,0,ee,T,Tt.data);else if(A.isFramebufferTexture){if(rt)if(Y)e.texStorage2D(i.TEXTURE_2D,Ct,H,Tt.width,Tt.height);else{let ot=Tt.width,bt=Tt.height;for(let ut=0;ut<Ct;ut++)e.texImage2D(i.TEXTURE_2D,ut,H,ot,bt,0,ee,T,null),ot>>=1,bt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),Tt.parentNode!==ot){ot.appendChild(Tt),_.add(A),ot.onpaint=bt=>{let ut=bt.changedElements;for(let Bt of _)ut.includes(Bt.image)&&(Bt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let ut=i.RGBA,Bt=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Bt,Dt,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(Y&&rt){let ot=He(et[0]);e.texStorage2D(i.TEXTURE_2D,Ct,H,ot.width,ot.height)}for(let ot=0,bt=et.length;ot<bt;ot++)q=et[ot],Y?_t&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ee,T,q):e.texImage2D(i.TEXTURE_2D,ot,H,ee,T,q);A.generateMipmaps=!1}else if(Y){if(rt){let ot=He(Tt);e.texStorage2D(i.TEXTURE_2D,Ct,H,ot.width,ot.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,T,Tt)}else e.texImage2D(i.TEXTURE_2D,0,H,ee,T,Tt);N(A)&&A.mipmapsAutoUpdate===!0&&C(Xt),qt.__version=ne.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function Vt(V,A,pt){if(A.image.length!==6)return;let Xt=Ft(V,A),Ot=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+pt);let ne=n.get(Ot);if(Ot.version!==ne.__version||Xt===!0){e.activeTexture(i.TEXTURE0+pt);let qt=Yn.getPrimaries(Yn.workingColorSpace),Mt=A.colorSpace===Fa?null:Yn.getPrimaries(A.colorSpace),Tt=A.colorSpace===Fa||qt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ee=A.isCompressedTexture||A.image[0].isCompressedTexture,T=A.image[0]&&A.image[0].isDataTexture,H=[];for(let Bt=0;Bt<6;Bt++)!ee&&!T?H[Bt]=R(A.image[Bt],!0,s.maxCubemapSize):H[Bt]=T?A.image[Bt].image:A.image[Bt],H[Bt]=ge(A,H[Bt]);let q=H[0],et=r.convert(A.format,A.colorSpace),Y=r.convert(A.type),rt=D(A.internalFormat,et,Y,A.normalized,A.colorSpace),_t=A.isVideoTexture!==!0,Ct=ne.__version===void 0||Xt===!0,ot=Ot.dataReady,bt=I(A,q);It(i.TEXTURE_CUBE_MAP,A);let ut;if(A.isDepthTexture){if(rt=b(A.format===Ua,A.type),Ct)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,q.width,q.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,rt,q.width,q.height,0,et,Y,null)}else if(ee){_t&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,rt,q.width,q.height);for(let Bt=0;Bt<6;Bt++){ut=H[Bt].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){let Ut=ut[Dt];A.format!==Yr?et!==null?_t?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt,0,0,Ut.width,Ut.height,et,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt,rt,Ut.width,Ut.height,0,Ut.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt,0,0,Ut.width,Ut.height,et,Y,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt,rt,Ut.width,Ut.height,0,et,Y,Ut.data)}}}else{if(ut=A.mipmaps,_t&&Ct){ut.length>0&&bt++;let Bt=He(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,rt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(T){_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,H[Bt].width,H[Bt].height,et,Y,H[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,rt,H[Bt].width,H[Bt].height,0,et,Y,H[Bt].data);for(let Dt=0;Dt<ut.length;Dt++){let ye=ut[Dt].image[Bt].image;_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt+1,0,0,ye.width,ye.height,et,Y,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt+1,rt,ye.width,ye.height,0,et,Y,ye.data)}}else{_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,et,Y,H[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,rt,et,Y,H[Bt]);for(let Dt=0;Dt<ut.length;Dt++){let Ut=ut[Dt];_t?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt+1,0,0,et,Y,Ut.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Dt+1,rt,et,Y,Ut.image[Bt])}}}N(A)&&A.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),ne.__version=Ot.version,A.onUpdate&&A.onUpdate(A)}V.__version=A.version}function zt(V,A,pt,Xt,Ot,ne){let qt=r.convert(pt.format,pt.colorSpace),Mt=r.convert(pt.type),Tt=D(pt.internalFormat,qt,Mt,pt.normalized,pt.colorSpace),ee=n.get(A),T=n.get(pt);if(T.__renderTarget=A,!ee.__hasExternalTextures){let H=Math.max(1,A.width>>ne),q=Math.max(1,A.height>>ne);Ot===i.TEXTURE_3D||Ot===i.TEXTURE_2D_ARRAY?e.texImage3D(Ot,ne,Tt,H,q,A.depth,0,qt,Mt,null):e.texImage2D(Ot,ne,Tt,H,q,0,qt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),Kt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,Ot,T.__webglTexture,0,Bn(A)):(Ot===i.TEXTURE_2D||Ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Xt,Ot,T.__webglTexture,ne),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(V,A,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,V),A.depthBuffer){let Xt=A.depthTexture,Ot=Xt&&Xt.isDepthTexture?Xt.type:null,ne=b(A.stencilBuffer,Ot),qt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Kt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bn(A),ne,A.width,A.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bn(A),ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,V)}else{let Xt=A.textures;for(let Ot=0;Ot<Xt.length;Ot++){let ne=Xt[Ot],qt=r.convert(ne.format,ne.colorSpace),Mt=r.convert(ne.type),Tt=D(ne.internalFormat,qt,Mt,ne.normalized,ne.colorSpace);Kt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bn(A),Tt,A.width,A.height):pt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bn(A),Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(V,A,pt){let Xt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ot=n.get(A.depthTexture);Ot.__renderTarget=A;let ne=Xt?A.depthTexture.image[0]:A.depthTexture.image;(!Ot.__webglTexture||ne.width!==A.width||ne.height!==A.height)&&(ne.width=A.width,ne.height=A.height,A.depthTexture.needsUpdate=!0),Xt?ce(A.depthTexture,0):Zt(A.depthTexture,0);let qt=Ot.__webglTexture,Mt=Bn(A),Tt=Xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+pt:i.TEXTURE_2D,ee=A.depthTexture.format===Ua?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Aa)Kt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Tt,qt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,ee,Tt,qt,0);else if(A.depthTexture.format===Ua)Kt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Tt,qt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,ee,Tt,qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(V){let A=n.get(V),pt=V.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==V.depthTexture){let Xt=V.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Xt){let Ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Xt.removeEventListener("dispose",Ot)};Xt.addEventListener("dispose",Ot),A.__depthDisposeCallback=Ot}A.__boundDepthTexture=Xt}if(V.depthTexture&&!A.__autoAllocateDepthBuffer)if(pt)for(let Xt=0;Xt<6;Xt++)de(A.__webglFramebuffer[Xt],V,Xt);else V.texture.mipmaps.length>0?de(A.__webglFramebuffer[0],V,0):de(A.__webglFramebuffer,V,0);else if(pt){A.__webglDepthbuffer=[];for(let Xt=0;Xt<6;Xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Xt]),A.__webglDepthbuffer[Xt]===void 0)A.__webglDepthbuffer[Xt]=i.createRenderbuffer(),Ee(A.__webglDepthbuffer[Xt],V,!1);else{let Ot=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[Xt];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,ne)}}else if(V.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ee(A.__webglDepthbuffer,V,!1);else{let Ot=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,ne)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(V,A,pt){let Xt=n.get(V);A!==void 0&&zt(Xt.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Fe(V)}function De(V){let A=V.texture,pt=n.get(V),Xt=n.get(A);V.addEventListener("dispose",Q),O(V);let Ot=V.textures,ne=V.isWebGLCubeRenderTarget===!0,qt=Ot.length>1;if(qt||(Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture()),Xt.__version=A.version,a.memory.textures++),ne){pt.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(A.mipmaps.length>0){pt.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)pt.__webglFramebuffer[Mt][Tt]=i.createFramebuffer()}else pt.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)pt.__webglFramebuffer[Mt]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Mt=0,Tt=Ot.length;Mt<Tt;Mt++){let ee=n.get(Ot[Mt]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(V.samples>0&&Kt(V)===!1){pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let Mt=0;Mt<Ot.length;Mt++){let Tt=Ot[Mt];pt.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt]);let ee=r.convert(Tt.format,Tt.colorSpace),T=r.convert(Tt.type),H=D(Tt.internalFormat,ee,T,Tt.normalized,Tt.colorSpace,V.isXRRenderTarget===!0),q=Bn(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,H,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(pt.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){e.bindTexture(i.TEXTURE_CUBE_MAP,Xt.__webglTexture),It(i.TEXTURE_CUBE_MAP,A);for(let Mt=0;Mt<6;Mt++)if(A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)zt(pt.__webglFramebuffer[Mt][Tt],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else zt(pt.__webglFramebuffer[Mt],V,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);N(A)?C(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(qt){for(let Mt=0,Tt=Ot.length;Mt<Tt;Mt++){let ee=Ot[Mt],T=n.get(ee),H=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(H=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,T.__webglTexture),It(H,ee),zt(pt.__webglFramebuffer,V,ee,i.COLOR_ATTACHMENT0+Mt,H,0),N(ee)&&C(H)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Mt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Xt.__webglTexture),It(Mt,A),A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)zt(pt.__webglFramebuffer[Tt],V,A,i.COLOR_ATTACHMENT0,Mt,Tt);else zt(pt.__webglFramebuffer,V,A,i.COLOR_ATTACHMENT0,Mt,0);N(A)?C(Mt):A.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}V.depthBuffer&&Fe(V)}function K(V){let A=V.textures;for(let pt=0,Xt=A.length;pt<Xt;pt++){let Ot=A[pt];if(N(Ot)&&Ot.mipmapsAutoUpdate===!0){let ne=B(V),qt=n.get(Ot).__webglTexture;e.bindTexture(ne,qt),C(ne),e.unbindTexture()}}}let un=[];function tn(V){if(V.samples>0){if(Kt(V)===!1){let A=V.textures,pt=V.width,Xt=V.height,Ot=i.COLOR_BUFFER_BIT,ne=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(V),Mt=A.length>1;if(Mt)for(let ee=0;ee<A.length;ee++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let ee=0;ee<A.length;ee++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Ot|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Ot|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[ee]);let T=n.get(A[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,pt,Xt,0,0,pt,Xt,Ot,i.NEAREST),c===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+ee),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&un.push(ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let ee=0;ee<A.length;ee++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,qt.__webglColorRenderbuffer[ee]);let T=n.get(A[ee]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,T,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&c){let A=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Bn(V){return Math.min(s.maxSamples,V.samples)}function Kt(V){let A=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ln(V){let A=a.render.frame;f.get(V)!==A&&(f.set(V,A),V.update())}function ge(V,A){let pt=V.colorSpace,Xt=V.format,Ot=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||pt!==ac&&pt!==Fa&&(Yn.getTransfer(pt)===si?(Xt!==Yr||Ot!==Qs)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):on("WebGLTextures: Unsupported texture color space:",pt)),A}function He(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(u.width=V.naturalWidth||V.width,u.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(u.width=V.displayWidth,u.height=V.displayHeight):(u.width=V.width,u.height=V.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=wt,this.getTextureUnits=Et,this.setTextureUnits=Wt,this.setTexture2D=Zt,this.setTexture2DArray=le,this.setTexture3D=me,this.setTextureCube=ce,this.rebindTextures=Ge,this.setupRenderTarget=De,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Kt,this.dispose=J}function kS(i,t){function e(n,s=Fa){let r,a=Yn.getTransfer(s);if(n===Qs)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kf)return i.BYTE;if(n===jf)return i.SHORT;if(n===Rl)return i.UNSIGNED_SHORT;if(n===zu)return i.INT;if(n===Xr)return i.UNSIGNED_INT;if(n===br)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===ep)return i.ALPHA;if(n===np)return i.RGB;if(n===Yr)return i.RGBA;if(n===Aa)return i.DEPTH_COMPONENT;if(n===Ua)return i.DEPTH_STENCIL;if(n===Gu)return i.RED;if(n===Hu)return i.RED_INTEGER;if(n===io)return i.RG;if(n===Wu)return i.RG_INTEGER;if(n===Xu)return i.RGBA_INTEGER;if(n===Wc||n===Xc||n===qc||n===Yc)if(a===si)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qu||n===Yu||n===Zu||n===Ju)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$u||n===Ku||n===ju||n===Qu||n===td||n===Zc||n===ed)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$u||n===Ku)return a===si?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ju)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qu)return r.COMPRESSED_R11_EAC;if(n===td)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zc)return r.COMPRESSED_RG11_EAC;if(n===ed)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nd||n===id||n===sd||n===rd||n===ad||n===od||n===ld||n===cd||n===hd||n===ud||n===dd||n===fd||n===pd||n===md)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===id)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ad)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===od)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ld)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ud)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pd)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===md)return a===si?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gd||n===_d||n===vd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gd)return a===si?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_d)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===yd||n===Jc||n===Md)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xd)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Md)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ep=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new is({vertexShader:VS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new En(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends ra{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,u=null,f=null,_=null,g=null,m=null,x=null,w=typeof XRWebGLBinding<"u",y=new Ep,v={},R=e.getContextAttributes(),N=null,C=null,B=[],D=[],b=new ae,I=null,O=null,G=new Ls;G.viewport=new _i;let Z=new Ls;Z.viewport=new _i;let Q=[G,Z],ht=new Nu,W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Zt=B[xt];return Zt===void 0&&(Zt=new dl,B[xt]=Zt),Zt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Zt=B[xt];return Zt===void 0&&(Zt=new dl,B[xt]=Zt),Zt.getGripSpace()},this.getHand=function(xt){let Zt=B[xt];return Zt===void 0&&(Zt=new dl,B[xt]=Zt),Zt.getHandSpace()};function st(xt){let Zt=D.indexOf(xt.inputSource);if(Zt===-1)return;let le=B[Zt];le!==void 0&&(le.update(xt.inputSource,xt.frame,u||a),le.dispatchEvent({type:xt.type,data:xt.inputSource}))}function $(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",gt);for(let xt=0;xt<B.length;xt++){let Zt=D[xt];Zt!==null&&(D[xt]=null,B[xt].disconnect(Zt))}W=null,J=null,y.reset();for(let xt in v)delete v[xt];if(t.setRenderTarget(N),m=null,g=null,_=null,s=null,C=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(b.width,b.height,!1),O!==null){let xt=O.camera;xt.fov=O.fov,xt.zoom=O.zoom,xt.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(xt){u=xt},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return _===null&&w&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",$),s.addEventListener("inputsourceschange",gt),R.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(b),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,ce=null;R.depth&&(ce=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,le=R.stencil?Ua:Aa,me=R.stencil?Io:Xr);let Se={colorFormat:e.RGBA8,depthFormat:ce,scaleFactor:r};_=this.getBinding(),g=_.createProjectionLayer(Se),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new cr(g.textureWidth,g.textureHeight,{format:Yr,type:Qs,depthTexture:new Pa(g.textureWidth,g.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let le={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,le),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new cr(m.framebufferWidth,m.framebufferHeight,{format:Yr,type:Qs,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(l),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function gt(xt){for(let Zt=0;Zt<xt.removed.length;Zt++){let le=xt.removed[Zt],me=D.indexOf(le);me>=0&&(D[me]=null,B[me].disconnect(le))}for(let Zt=0;Zt<xt.added.length;Zt++){let le=xt.added[Zt],me=D.indexOf(le);if(me===-1){for(let Se=0;Se<B.length;Se++)if(Se>=D.length){D.push(le),me=Se;break}else if(D[Se]===null){D[Se]=le,me=Se;break}if(me===-1)break}let ce=B[me];ce&&ce.connect(le)}}function at(xt,Zt){Zt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Zt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Zt=xt.near,le=xt.far;y.texture!==null&&(y.depthNear>0&&(Zt=y.depthNear),y.depthFar>0&&(le=y.depthFar)),ht.near=Z.near=G.near=Zt,ht.far=Z.far=G.far=le,(W!==ht.near||J!==ht.far)&&(s.updateRenderState({depthNear:ht.near,depthFar:ht.far}),W=ht.near,J=ht.far),ht.layers.mask=xt.layers.mask|6,G.layers.mask=ht.layers.mask&-5,Z.layers.mask=ht.layers.mask&-3;let me=xt.parent,ce=ht.cameras;at(ht,me);for(let Se=0;Se<ce.length;Se++)at(ce[Se],me);ht.projectionMatrix.copy(G.projectionMatrix),ht.projectionMatrixInverse.copy(G.projectionMatrixInverse),O===null&&xt.isPerspectiveCamera&&(O={camera:xt,fov:xt.fov,zoom:xt.zoom}),wt(xt,ht,me)};function wt(xt,Zt,le){le===null?xt.matrix.copy(Zt.matrixWorld):(xt.matrix.copy(le.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Zt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Zt.projectionMatrix),xt.projectionMatrixInverse.copy(Zt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=au*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return ht},this.getFoveation=function(){if(!(g===null&&m===null))return c},this.setFoveation=function(xt){c=xt,g!==null&&(g.fixedFoveation=xt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=xt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ht)},this.getCameraTexture=function(xt){return v[xt]};let Et=null;function Wt(xt,Zt){if(f=Zt.getViewerPose(u||a),x=Zt,f!==null){let le=f.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let me=!1;le.length!==ht.cameras.length&&(ht.cameras.length=0,me=!0);for(let Oe=0;Oe<le.length;Oe++){let It=le[Oe],Ft=null;if(m!==null)Ft=m.getViewport(It);else{let vt=_.getViewSubImage(g,It);Ft=vt.viewport,Oe===0&&(t.setRenderTargetTextures(C,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(C))}let it=Q[Oe];it===void 0&&(it=new Ls,it.layers.enable(Oe),it.viewport=new _i,Q[Oe]=it),it.matrix.fromArray(It.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(It.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Oe===0&&(ht.matrix.copy(it.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale)),me===!0&&ht.cameras.push(it)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){_=n.getBinding();let Oe=_.getDepthInformation(le[0]);Oe&&Oe.isValid&&Oe.texture&&y.init(Oe,s.renderState)}if(ce&&ce.includes("camera-access")&&w){t.state.unbindTexture(),_=n.getBinding();for(let Oe=0;Oe<le.length;Oe++){let It=le[Oe].camera;if(It){let Ft=v[It];Ft||(Ft=new Sc,v[It]=Ft);let it=_.getCameraImage(It);Ft.sourceTexture=it}}}}for(let le=0;le<B.length;le++){let me=D[le],ce=B[le];me!==null&&ce!==void 0&&ce.update(me,Zt,u||a)}Et&&Et(xt,Zt),Zt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Zt}),x=null}let re=new Zg;re.setAnimationLoop(Wt),this.setAnimationLoop=function(xt){Et=xt},this.dispose=function(){}}},HS=new ni,s0=new vn;s0.set(-1,0,0,0,1,0,0,0,1);function WS(i,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function n(y,v){v.color.getRGB(y.fogColor.value,cp(i)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,R,N,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(y,v):v.isMeshLambertMaterial?(r(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(y,v),_(y,v)):v.isMeshPhongMaterial?(r(y,v),f(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(y,v),g(y,v),v.isMeshPhysicalMaterial&&m(y,v,C)):v.isMeshMatcapMaterial?(r(y,v),x(y,v)):v.isMeshDepthMaterial?r(y,v):v.isMeshDistanceMaterial?(r(y,v),w(y,v)):v.isMeshNormalMaterial?r(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&l(y,v)):v.isPointsMaterial?c(y,v,R,N):v.isSpriteMaterial?u(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Ss&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Ss&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let R=t.get(v),N=R.envMap,C=R.envMapRotation;N&&(y.envMap.value=N,y.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(s0),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function l(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function c(y,v,R,N){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*R,y.scale.value=N*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function u(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function _(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function m(y,v,R){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ss&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,v){v.matcap&&(y.matcap.value=v.matcap)}function w(y,v){let R=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XS(i,t,e,n){let s={},r={};function a(R,N){let C=N.program;n.uniformBlockBinding(R,C,s[R.id])}function l(R,N){let C=s[R.id];C===void 0&&(x(R),C=c(R),s[R.id]=C,R.addEventListener("dispose",y));let B=N.program;n.updateUBOMapping(R,B);let D=t.render.frame;r[R.id]!==D&&(u(R),r[R.id]=D)}function c(R){let N=i.createBuffer(),C=R.__size,B=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,B),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function u(R){let N=s[R.id],C=R.uniforms,B=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let D=0,b=C.length;D<b;D++){let I=C[D];if(Array.isArray(I))for(let O=0,G=I.length;O<G;O++)f(I[O],D,O,B);else f(I,D,0,B)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,N,C,B){if(g(R,N,C,B)===!0){let D=R.__offset,b=R.value;if(Array.isArray(b)){let I=0;for(let O=0;O<b.length;O++){let G=b[O],Z=w(G,!0);_(G,R.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(b,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}function _(R,N,C){typeof R=="number"||typeof R=="boolean"?N[C]=R:R.isMatrix3?(N[C]=R.elements[0],N[C+1]=R.elements[1],N[C+2]=R.elements[2],N[C+3]=0,N[C+4]=R.elements[3],N[C+5]=R.elements[4],N[C+6]=R.elements[5],N[C+7]=0,N[C+8]=R.elements[6],N[C+9]=R.elements[7],N[C+10]=R.elements[8],N[C+11]=0):ArrayBuffer.isView(R)?N.set(R.subarray(0,N.length-C),C):R.toArray(N,C)}function g(R,N,C,B){let D=R.value,b=N+"_"+C;if(Array.isArray(D)){B[b]===void 0&&(B[b]=[]);let I=B[b],O=!1;for(let G=0;G<D.length;G++)m(D[G],I,G)===!0&&(O=!0);return O}return m(D,B,b)}function m(R,N,C){if(N[C]===void 0)return typeof R=="number"||typeof R=="boolean"?N[C]=R:ArrayBuffer.isView(R)?N[C]=R.slice():N[C]=R.clone(),!0;{let B=N[C];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return N[C]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(B.equals(R)===!1)return B.copy(R),!0}}return!1}function x(R){let N=R.uniforms,C=0,B=16;for(let b=0,I=N.length;b<I;b++){let O=Array.isArray(N[b])?N[b]:[N[b]];for(let G=0,Z=O.length;G<Z;G++){let Q=O[G],ht=Array.isArray(Q.value)?Q.value:[Q.value],W=Array.isArray(N[b])||Array.isArray(Q.value),J=C;for(let $=0,gt=ht.length;$<gt;$++){let at=ht[$],wt=w(at,W),Et=C%B,Wt=Et%wt.boundary,re=Et+Wt;C+=Wt,re!==0&&B-re<wt.storage&&(C+=B-re),$===0&&(J=C),C+=wt.storage}let st=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new st((C-J)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=J}}let D=C%B;return D>0&&(C+=B-D),R.__size=C,R.__cache={},this}function w(R,N){let C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=16,C.storage=48):R.isMatrix4?(C.boundary=16,C.storage=64):R.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(C.boundary=16,C.storage=R.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",R),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function y(R){let N=R.target;N.removeEventListener("dispose",y),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function v(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:l,dispose:v}}var qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),da=null;function YS(){return da===null&&(da=new gc(qS,16,16,io,qr),da.name="DFG_LUT",da.minFilter=Hs,da.magFilter=Hs,da.wrapS=sa,da.wrapT=sa,da.generateMipmaps=!1,da.needsUpdate=!0),da}var Ed=class{constructor(t={}){let{canvas:e=ug(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:m=Qs}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=m,y=new Set([Xu,Wu,Hu]),v=new Set([Qs,Xr,Rl,Io,ku,Vu]),R=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},B=null,D=null,b=[],I=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ua,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,Z=!1,Q=null,ht=null,W=null,J=null;this._outputColorSpace=Is;let st=0,$=0,gt=null,at=-1,wt=null,Et=new _i,Wt=new _i,re=null,xt=new je(0),Zt=0,le=e.width,me=e.height,ce=1,Se=null,rn=null,Oe=new _i(0,0,le,me),It=new _i(0,0,le,me),Ft=!1,it=new $a,vt=new uu,At=!1,Vt=!1,zt=new ni,Ee=new tt,de=new _i,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function De(){return gt===null?ce:1}let K=n;function un(L,j){return e.getContext(L,j)}let tn,Bn,Kt,ln,ge,He,V,A,pt,Xt,Ot,ne,qt,Mt,Tt,ee,T,H,q,et,Y,rt,_t;try{let L={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),K===null){let j="webgl2";if(K=un(j,L),K===null)throw un(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(L){throw e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),on("WebGLRenderer: "+L.message),L}function Ct(){tn=new sM(K),tn.init(),Y=new kS(K,tn),Bn=new Yy(K,tn,t,Y),Kt=new BS(K,tn),Bn.reversedDepthBuffer&&g&&Kt.buffers.depth.setReversed(!0),ht=K.createFramebuffer(),W=K.createFramebuffer(),J=K.createFramebuffer(),ln=new oM(K),ge=new wS,He=new zS(K,tn,Kt,ge,Bn,Y,ln),V=new iM(G),A=new cv(K),rt=new Xy(K,A),pt=new rM(K,A,ln,rt),Xt=new cM(K,pt,A,rt,ln),H=new lM(K,Bn,He),Tt=new Zy(ge),Ot=new bS(G,V,tn,Bn,rt,Tt),ne=new WS(G,ge),qt=new ES,Mt=new LS(tn),T=new Wy(G,V,Kt,Xt,x,c),ee=new OS(G,Xt,Bn),_t=new XS(K,ln,Bn,Kt),q=new qy(K,tn,ln),et=new aM(K,tn,ln),ln.programs=Ot.programs,G.capabilities=Bn,G.extensions=tn,G.properties=ge,G.renderLists=qt,G.shadowMap=ee,G.state=Kt,G.info=ln}w!==Qs&&(O=new uM(w,e.width,e.height,l,s,r));let ot=new Ap(G,K);this.xr=ot,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let L=tn.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=tn.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(L){L!==void 0&&(ce=L,this.setSize(le,me,!1))},this.getSize=function(L){return L.set(le,me)},this.setSize=function(L,j,St=!0){if(ot.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}le=L,me=j,e.width=Math.floor(L*ce),e.height=Math.floor(j*ce),St===!0&&(e.style.width=L+"px",e.style.height=j+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(le*ce,me*ce).floor()},this.setDrawingBufferSize=function(L,j,St){le=L,me=j,ce=St,e.width=Math.floor(L*St),e.height=Math.floor(j*St),this.setViewport(0,0,L,j)},this.setEffects=function(L){if(w===Qs){on("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let j=0;j<L.length;j++)if(L[j].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Et)},this.getViewport=function(L){return L.copy(Oe)},this.setViewport=function(L,j,St,dt){L.isVector4?Oe.set(L.x,L.y,L.z,L.w):Oe.set(L,j,St,dt),Kt.viewport(Et.copy(Oe).multiplyScalar(De()).round())},this.getScissor=function(L){return L.copy(It)},this.setScissor=function(L,j,St,dt){L.isVector4?It.set(L.x,L.y,L.z,L.w):It.set(L,j,St,dt),Kt.scissor(Wt.copy(It).multiplyScalar(De()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(L){Kt.setScissorTest(Ft=L)},this.setOpaqueSort=function(L){Se=L},this.setTransparentSort=function(L){rn=L},this.getClearColor=function(L){return L.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,St=!0){let dt=0;if(L){let ft=!1;if(gt!==null){let he=gt.texture.format;ft=y.has(he)}if(ft){let he=gt.texture.type,Te=v.has(he),ue=T.getClearColor(),Me=T.getClearAlpha(),ve=ue.r,Be=ue.g,wn=ue.b;Te?(R[0]=ve,R[1]=Be,R[2]=wn,R[3]=Me,K.clearBufferuiv(K.COLOR,0,R)):(N[0]=ve,N[1]=Be,N[2]=wn,N[3]=Me,K.clearBufferiv(K.COLOR,0,N))}else dt|=K.COLOR_BUFFER_BIT}j&&(dt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(dt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),dt!==0&&K.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),Q=L},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),T.dispose(),qt.dispose(),Mt.dispose(),He.dispose(),ge.dispose(),V.dispose(),Xt.dispose(),pt.dispose(),rt.dispose(),_t.dispose(),Ot.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",$e),ot.removeEventListener("sessionend",Pe),pe.stop()};function bt(L){L.preventDefault(),cc("WebGLRenderer: Context Lost."),Z=!0}function ut(){cc("WebGLRenderer: Context Restored."),Z=!1;let L=ln.autoReset,j=ee.enabled,St=ee.autoUpdate,dt=ee.needsUpdate,ft=ee.type;Ct(),ln.autoReset=L,ee.enabled=j,ee.autoUpdate=St,ee.needsUpdate=dt,ee.type=ft}function Bt(L){on("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Dt(L){let j=L.target;j.removeEventListener("dispose",Dt),Ut(j)}function Ut(L){ye(L),ge.remove(L)}function ye(L){let j=ge.get(L).programs;j!==void 0&&(j.forEach(function(St){Ot.releaseProgram(St)}),L.isShaderMaterial&&Ot.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,St,dt,ft,he){j===null&&(j=Fe);let Te=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,ue=Er(L,j,St,dt,ft);Kt.setMaterial(dt,Te);let Me=St.index,ve=1;if(dt.wireframe===!0){if(Me=pt.getWireframeAttribute(St),Me===void 0)return;ve=2}let Be=St.drawRange,wn=St.attributes.position,Le=Be.start*ve,xn=(Be.start+Be.count)*ve;he!==null&&(Le=Math.max(Le,he.start*ve),xn=Math.min(xn,(he.start+he.count)*ve)),Me!==null?(Le=Math.max(Le,0),xn=Math.min(xn,Me.count)):wn!=null&&(Le=Math.max(Le,0),xn=Math.min(xn,wn.count));let mn=xn-Le;if(mn<0||mn===1/0)return;rt.setup(ft,dt,ue,St,Me);let Jn,Ye=q;if(Me!==null&&(Jn=A.get(Me),Ye=et,Ye.setIndex(Jn)),ft.isMesh)dt.wireframe===!0?(Kt.setLineWidth(dt.wireframeLinewidth*De()),Ye.setMode(K.LINES)):Ye.setMode(K.TRIANGLES);else if(ft.isLine){let yi=dt.linewidth;yi===void 0&&(yi=1),Kt.setLineWidth(yi*De()),ft.isLineSegments?Ye.setMode(K.LINES):ft.isLineLoop?Ye.setMode(K.LINE_LOOP):Ye.setMode(K.LINE_STRIP)}else ft.isPoints?Ye.setMode(K.POINTS):ft.isSprite&&Ye.setMode(K.TRIANGLES);if(ft.isBatchedMesh)if(tn.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let yi=ft._multiDrawStarts,xe=ft._multiDrawCounts,ui=ft._multiDrawCount,Fn=Me?A.get(Me).bytesPerElement:1,ls=ge.get(dt).currentProgram.getUniforms();for(let ti=0;ti<ui;ti++)ls.setValue(K,"_gl_DrawID",ti),Ye.render(yi[ti]/Fn,xe[ti])}else if(ft.isInstancedMesh)Ye.renderInstances(Le,mn,ft.count);else if(St.isInstancedBufferGeometry){let yi=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,xe=Math.min(St.instanceCount,yi);Ye.renderInstances(Le,mn,xe)}else Ye.render(Le,mn)};function Jt(L,j,St,dt){Q!==null&&L.isNodeMaterial&&Q.setObject(dt,L),At===!0&&Tt.setState(L,St,!1),L.transparent===!0&&L.side===Ns&&L.forceSinglePass===!1?(L.side=Ss,L.needsUpdate=!0,Zi(L,j,dt),L.side=eo,L.needsUpdate=!0,Zi(L,j,dt),L.side=Ns):Zi(L,j,dt)}this.compile=function(L,j,St=null){St===null&&(St=L),Q!==null&&Q.renderStart(L,j,St),D=Mt.get(St),D.init(j),I.push(D),St.traverseVisible(function(ft){ft.isLight&&ft.layers.test(j.layers)&&(D.pushLight(ft),ft.castShadow&&D.pushShadow(ft))}),L!==St&&L.traverseVisible(function(ft){ft.isLight&&ft.layers.test(j.layers)&&(D.pushLight(ft),ft.castShadow&&D.pushShadow(ft))}),D.setupLights(),Q!==null&&Q.updateLights(D.state.lightsArray),Vt=this.localClippingEnabled,At=Tt.init(this.clippingPlanes,Vt),At===!0&&Tt.setGlobalState(this.clippingPlanes,j),Q!==null&&ee.render(D.state.shadowsArray,St,j);let dt=new Set;return L.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let he=ft.material;if(he)if(Array.isArray(he))for(let Te=0;Te<he.length;Te++){let ue=he[Te];Jt(ue,St,j,ft),dt.add(ue)}else Jt(he,St,j,ft),dt.add(he)}),D=I.pop(),Q!==null&&Q.renderEnd(),dt},this.compileAsync=function(L,j,St=null){let dt=this.compile(L,j,St);return new Promise(ft=>{function he(){if(dt.forEach(function(Te){let Me=ge.get(Te).currentProgram;(Me===void 0||Me.isReady())&&dt.delete(Te)}),dt.size===0){ft(L);return}setTimeout(he,10)}tn.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let _e=null;function Ve(L){_e&&_e(L)}function $e(){pe.stop()}function Pe(){pe.start()}let pe=new Zg;pe.setAnimationLoop(Ve),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(L){_e=L,ot.setAnimationLoop(L),L===null?pe.stop():pe.start()},ot.addEventListener("sessionstart",$e),ot.addEventListener("sessionend",Pe),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){on("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;Q!==null&&Q.renderStart(L,j);let St=ot.enabled===!0&&ot.isPresenting===!0,dt=O!==null&&(gt===null||St)&&O.begin(G,gt);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(j),j=ot.getCamera()),L.isScene===!0&&L.onBeforeRender(G,L,j,gt),D=Mt.get(L,I.length),D.init(j),D.state.textureUnits=He.getTextureUnits(),I.push(D),zt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?vt.setFromArrayCamera(j):it.setFromProjectionMatrix(zt,yr,j.reversedDepth),Vt=this.localClippingEnabled,At=Tt.init(this.clippingPlanes,Vt),B=qt.get(L,b.length),B.init(),b.push(B),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Te=G.xr.getDepthSensingMesh();Te!==null&&an(Te,j,-1/0,G.sortObjects)}an(L,j,0,G.sortObjects),B.finish(),Q!==null&&Q.updateLights(D.state.lightsArray),G.sortObjects===!0&&B.sort(Se,rn),Ge=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ge&&T.addToRenderList(B,L),this.info.autoReset===!0&&this.info.reset(),At===!0&&Tt.beginShadows();let ft=D.state.shadowsArray;if(ee.render(ft,L,j),At===!0&&Tt.endShadows(),(dt&&O.hasRenderPass())===!1){let Te=B.opaque,ue=B.transmissive;if(D.setupLights(),j.isArrayCamera){let Me=j.cameras;if(ue.length>0)for(let ve=0,Be=Me.length;ve<Be;ve++){let wn=Me[ve];qe(Te,ue,L,wn)}Ge&&T.render(L);for(let ve=0,Be=Me.length;ve<Be;ve++){let wn=Me[ve];dn(B,L,wn,wn.viewport)}}else ue.length>0&&qe(Te,ue,L,j),Ge&&T.render(L),dn(B,L,j)}gt!==null&&$===0&&(He.updateMultisampleRenderTarget(gt),He.updateRenderTargetMipmap(gt)),dt&&O.end(G),L.isScene===!0&&L.onAfterRender(G,L,j),rt.resetDefaultState(),at=-1,wt=null,I.pop(),I.length>0?(D=I[I.length-1],He.setTextureUnits(D.state.textureUnits),At===!0&&Tt.setGlobalState(G.clippingPlanes,D.state.camera)):D=null,b.pop(),b.length>0?B=b[b.length-1]:B=null,Q!==null&&Q.renderEnd()};function an(L,j,St,dt){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)St=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)D.pushLight(L),L.castShadow&&D.pushShadow(L);else if(L.isSprite){let Te=j.isArrayCamera?vt:it;if(!L.frustumCulled||L.intersectsFrustum(Te)){dt&&de.setFromMatrixPosition(L.matrixWorld).applyMatrix4(zt);let ue=Xt.update(L),Me=L.material;Me.visible&&B.push(L,ue,Me,St,de.z,null,j)}}else if(L.isMesh||L.isLine||L.isPoints){let Te=j.isArrayCamera?vt:it;if(!L.frustumCulled||L.intersectsFrustum(Te)){let ue=Xt.update(L),Me=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),de.copy(L.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),de.copy(ue.boundingSphere.center)),de.applyMatrix4(L.matrixWorld).applyMatrix4(zt)),Array.isArray(Me)){let ve=ue.groups;for(let Be=0,wn=ve.length;Be<wn;Be++){let Le=ve[Be],xn=Me[Le.materialIndex];xn&&xn.visible&&B.push(L,ue,xn,St,de.z,Le,j)}}else Me.visible&&B.push(L,ue,Me,St,de.z,null,j)}}}let he=L.children;for(let Te=0,ue=he.length;Te<ue;Te++)an(he[Te],j,St,dt)}function dn(L,j,St,dt){let{opaque:ft,transmissive:he,transparent:Te}=L;D.setupLightsView(St),At===!0&&Tt.setGlobalState(G.clippingPlanes,St),dt&&Kt.viewport(Et.copy(dt)),ft.length>0&&zn(ft,j,St),he.length>0&&zn(he,j,St),Te.length>0&&zn(Te,j,St),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function qe(L,j,St,dt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[dt.id]===void 0){let Le=tn.has("EXT_color_buffer_half_float")||tn.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[dt.id]=new cr(1,1,{generateMipmaps:!0,type:Le?qr:Qs,minFilter:Na,samples:Math.max(4,Bn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yn.workingColorSpace})}let he=D.state.transmissionRenderTarget[dt.id],Te=dt.viewport||Et;he.setSize(Te.z*G.transmissionResolutionScale,Te.w*G.transmissionResolutionScale);let ue=G.getRenderTarget(),Me=G.getActiveCubeFace(),ve=G.getActiveMipmapLevel();G.setRenderTarget(he),G.getClearColor(xt),Zt=G.getClearAlpha(),Zt<1&&G.setClearColor(16777215,.5),G.clear(),Ge&&T.render(St);let Be=G.toneMapping;G.toneMapping=ua;let wn=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),D.setupLightsView(dt),At===!0&&Tt.setGlobalState(G.clippingPlanes,dt),zn(L,St,dt),He.updateMultisampleRenderTarget(he),He.updateRenderTargetMipmap(he),tn.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let xn=0,mn=j.length;xn<mn;xn++){let Jn=j[xn],{object:Ye,geometry:yi,material:xe,group:ui}=Jn;if(xe.side===Ns&&Ye.layers.test(dt.layers)){let Fn=xe.side;xe.side=Ss,xe.needsUpdate=!0,fn(Ye,St,dt,yi,xe,ui),xe.side=Fn,xe.needsUpdate=!0,Le=!0}}Le===!0&&(He.updateMultisampleRenderTarget(he),He.updateRenderTargetMipmap(he))}G.setRenderTarget(ue,Me,ve),G.setClearColor(xt,Zt),wn!==void 0&&(dt.viewport=wn),G.toneMapping=Be}function zn(L,j,St){let dt=j.isScene===!0?j.overrideMaterial:null;for(let ft=0,he=L.length;ft<he;ft++){let Te=L[ft],{object:ue,geometry:Me,group:ve}=Te,Be=Te.material;Be.allowOverride===!0&&dt!==null&&(Be=dt),ue.layers.test(St.layers)&&fn(ue,j,St,Me,Be,ve)}}function fn(L,j,St,dt,ft,he){Q!==null&&ft.isNodeMaterial&&Q.setObject(L,ft),L.onBeforeRender(G,j,St,dt,ft,he),L.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ft.onBeforeRender(G,j,St,dt,L,he),ft.transparent===!0&&ft.side===Ns&&ft.forceSinglePass===!1?(ft.side=Ss,ft.needsUpdate=!0,G.renderBufferDirect(St,j,dt,ft,L,he),ft.side=eo,ft.needsUpdate=!0,G.renderBufferDirect(St,j,dt,ft,L,he),ft.side=Ns):G.renderBufferDirect(St,j,dt,ft,L,he),L.onAfterRender(G,j,St,dt,ft,he)}function cn(L){let j=0;for(let St of L)St.texture!==null&&j++;return j}function Zi(L,j,St){j.isScene!==!0&&(j=Fe);let dt=ge.get(L),ft=D.state.lights,he=D.state.shadowsArray,Te=ft.state.version,ue=Ot.getParameters(L,ft.state,he,j,St,D.state.lightProbeGridArray),Me=Ot.getProgramCacheKey(ue),ve=dt.programs;dt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,dt.fog=j.fog;let Be=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;dt.envMap=V.get(L.envMap||dt.environment,Be),dt.envMapRotation=dt.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,ve===void 0&&(L.addEventListener("dispose",Dt),ve=new Map,dt.programs=ve,dt.programVariants=new Map);let wn=ve.get(Me);if(wn!==void 0){if(dt.currentProgram===wn&&dt.lightsStateVersion===Te)return Ni(L,ue),wn}else ue.uniforms=Ot.getUniforms(L),Q!==null&&L.isNodeMaterial&&Q.build(L,St,ue),L.onBeforeCompile(ue,G),wn=Ot.acquireProgram(ue,Me),ve.set(Me,wn),dt.uniforms=ue.uniforms;let Le=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Le.clippingPlanes=Tt.uniform),Ni(L,ue),dt.needsLights=tr(L),dt.lightsStateVersion=Te,dt.needsLights&&(Le.ambientLightColor.value=ft.state.ambient,Le.lightProbe.value=ft.state.probe,Le.sunLights.value=ft.state.sun,Le.sunLightShadows.value=ft.state.sunShadow,Le.directionalLights.value=ft.state.directional,Le.directionalLightShadows.value=ft.state.directionalShadow,Le.spotLights.value=ft.state.spot,Le.spotLightShadows.value=ft.state.spotShadow,Le.rectAreaLights.value=ft.state.rectArea,Le.ltc_1.value=ft.state.rectAreaLTC1,Le.ltc_2.value=ft.state.rectAreaLTC2,Le.pointLights.value=ft.state.point,Le.pointLightShadows.value=ft.state.pointShadow,Le.hemisphereLights.value=ft.state.hemi,Le.sunShadowMatrix.value=ft.state.sunShadowMatrix,Le.sunShadowCascade.value=ft.state.sunShadowCascade,Le.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Le.spotLightMatrix.value=ft.state.spotLightMatrix,Le.spotLightMap.value=ft.state.spotLightMap,Le.pointShadowMatrix.value=ft.state.pointShadowMatrix),dt.numLightProbeGrids=cn(D.state.lightProbeGridArray),dt.currentProgram=wn,dt.uniformsList=null,wn}function Un(L,j,St,dt,ft){let he=ge.get(L),Te=he.currentProgram.id+","+dt+","+ft,ue=he.programVariants.get(Te);return ue===void 0?(ue=Zi(L,j,St),he.programVariants.set(Te,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=dt,he.toneMapping=ft),ue}function Qi(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=Pl.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function Ni(L,j){let St=ge.get(L);St.outputColorSpace=j.outputColorSpace,St.batching=j.batching,St.batchingColor=j.batchingColor,St.instancing=j.instancing,St.instancingColor=j.instancingColor,St.instancingMorph=j.instancingMorph,St.skinning=j.skinning,St.morphTargets=j.morphTargets,St.morphNormals=j.morphNormals,St.morphColors=j.morphColors,St.morphTargetsCount=j.morphTargetsCount,St.numClippingPlanes=j.numClippingPlanes,St.numIntersection=j.numClipIntersection,St.vertexAlphas=j.vertexAlphas,St.vertexTangents=j.vertexTangents,St.toneMapping=j.toneMapping}function Er(L,j,St,dt,ft){j.isScene!==!0&&(j=Fe),He.resetTextureUnits();let he=j.fog,Te=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial?j.environment:null,ue=gt===null?G.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Yn.workingColorSpace,Me=dt.isMeshStandardMaterial||dt.isMeshLambertMaterial&&!dt.envMap||dt.isMeshPhongMaterial&&!dt.envMap,ve=V.get(dt.envMap||Te,Me),Be=dt.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,wn=!!St.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Le=!!St.morphAttributes.position,xn=!!St.morphAttributes.normal,mn=!!St.morphAttributes.color,Jn=ua;dt.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Jn=G.toneMapping);let Ye=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,yi=Ye!==void 0?Ye.length:0,xe=ge.get(dt),ui=D.state.lights;if(At===!0&&(Vt===!0||L!==wt)){let On=L===wt&&dt.id===at;Tt.setState(dt,L,On)}let Fn=!1,ls=!1;dt.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==ui.state.version||ft.isBatchedMesh&&xe.batching===!1||!ft.isBatchedMesh&&xe.batching===!0||ft.isBatchedMesh&&xe.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&xe.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&xe.instancing===!1||!ft.isInstancedMesh&&xe.instancing===!0||ft.isSkinnedMesh&&xe.skinning===!1||!ft.isSkinnedMesh&&xe.skinning===!0||ft.isInstancedMesh&&xe.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&xe.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&xe.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&xe.instancingMorph===!1&&ft.morphTexture!==null||xe.envMap!==ve||dt.fog===!0&&xe.fog!==he||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Tt.numPlanes||xe.numIntersection!==Tt.numIntersection)||xe.vertexAlphas!==Be||xe.vertexTangents!==wn||xe.morphTargets!==Le||xe.morphNormals!==xn||xe.morphColors!==mn||xe.morphTargetsCount!==yi||xe.numLightProbeGrids!==cn(D.state.lightProbeGridArray)?Fn=!0:(xe.outputColorSpace!==ue||xe.toneMapping!==Jn)&&(ls=!0):(Fn=!0,xe.__version=dt.version);let ti=xe.currentProgram;(Fn===!0||ls===!0)&&(ti=ls===!0?Un(dt,j,ft,ue,Jn):Zi(dt,j,ft),Q&&dt.isNodeMaterial&&Q.onUpdateProgram(dt,ti,xe));let ps=!1,Ts=!1,Mi=!1,yn=ti.getUniforms(),di=xe.uniforms;if(Kt.useProgram(ti.program)&&(ps=!0,Ts=!0,Mi=!0),dt.id!==at&&(at=dt.id,Ts=!0),ps||wt!==L){Kt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),yn.setValue(K,"projectionMatrix",L.projectionMatrix),yn.setValue(K,"viewMatrix",L.matrixWorldInverse);let Hn=yn.map.cameraPosition;Hn!==void 0&&Hn.setValue(K,Ee.setFromMatrixPosition(L.matrixWorld)),Bn.logarithmicDepthBuffer&&yn.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&yn.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),wt!==L&&(wt=L,Ts=!0,Mi=!0)}if(xe.needsLights&&(ui.state.sunShadowMap.length>0&&yn.setValue(K,"sunShadowMap",ui.state.sunShadowMap,He),ui.state.directionalShadowMap.length>0&&yn.setValue(K,"directionalShadowMap",ui.state.directionalShadowMap,He),ui.state.spotShadowMap.length>0&&yn.setValue(K,"spotShadowMap",ui.state.spotShadowMap,He),ui.state.pointShadowMap.length>0&&yn.setValue(K,"pointShadowMap",ui.state.pointShadowMap,He)),ft.isSkinnedMesh){yn.setOptional(K,ft,"bindMatrix"),yn.setOptional(K,ft,"bindMatrixInverse");let On=ft.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),yn.setValue(K,"boneTexture",On.boneTexture,He))}ft.isBatchedMesh&&(yn.setOptional(K,ft,"batchingTexture"),yn.setValue(K,"batchingTexture",ft._matricesTexture,He),yn.setOptional(K,ft,"batchingIdTexture"),yn.setValue(K,"batchingIdTexture",ft._indirectTexture,He),yn.setOptional(K,ft,"batchingColorTexture"),ft._colorsTexture!==null&&yn.setValue(K,"batchingColorTexture",ft._colorsTexture,He));let Mn=St.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&H.update(ft,St,ti),(Ts||xe.receiveShadow!==ft.receiveShadow)&&(xe.receiveShadow=ft.receiveShadow,yn.setValue(K,"receiveShadow",ft.receiveShadow)),(dt.isMeshStandardMaterial||dt.isMeshLambertMaterial||dt.isMeshPhongMaterial)&&dt.envMap===null&&j.environment!==null&&(di.envMapIntensity.value=j.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=YS()),Ts){if(yn.setValue(K,"toneMappingExposure",G.toneMappingExposure),xe.needsLights&&xi(di,Mi),he&&dt.fog===!0&&ne.refreshFogUniforms(di,he),ne.refreshMaterialUniforms(di,dt,ce,me,D.state.transmissionRenderTarget[L.id]),xe.needsLights&&xe.numLightProbeGrids>0){let On=C,Hn=0;for(let Xs of D.state.lightProbeGridArray)Xs.texture!==null&&(On.textures[Hn]=Xs.texture,On.min[Hn]=Xs.boundingBox.min,On.max[Hn]=Xs.boundingBox.max,On.resolution[Hn]=Xs.resolution,Hn++);for(let Xs in On)On[Xs].length=Hn;di.probesSH.value=On.textures,di.probesMin.value=On.min,di.probesMax.value=On.max,di.probesResolution.value=On.resolution}Pl.upload(K,Qi(xe),di,He)}if(dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Pl.upload(K,Qi(xe),di,He),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&yn.setValue(K,"center",ft.center),yn.setValue(K,"modelViewMatrix",ft.modelViewMatrix),yn.setValue(K,"normalMatrix",ft.normalMatrix),yn.setValue(K,"modelMatrix",ft.matrixWorld),dt.uniformsGroups!==void 0){let On=dt.uniformsGroups;for(let Hn=0,Xs=On.length;Hn<Xs;Hn++){let en=On[Hn];_t.update(en,ti),_t.bind(en,ti)}}return ti}function xi(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.sunLights.needsUpdate=j,L.sunLightShadows.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function tr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return gt},this.setRenderTargetTextures=function(L,j,St){let dt=ge.get(L);dt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),ge.get(L.texture).__webglTexture=j,ge.get(L.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:St,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let St=ge.get(L);St.__webglFramebuffer=j,St.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,St=0){gt=L,st=j,$=St;let dt=null,ft=!1,he=!1;if(L){let ue=ge.get(L);if(ue.__useDefaultFramebuffer!==void 0){Kt.bindFramebuffer(K.FRAMEBUFFER,ue.__webglFramebuffer),Et.copy(L.viewport),Wt.copy(L.scissor),re=L.scissorTest,Kt.viewport(Et),Kt.scissor(Wt),Kt.setScissorTest(re),at=-1;return}else if(ue.__webglFramebuffer===void 0)He.setupRenderTarget(L);else if(ue.__hasExternalTextures)He.rebindTextures(L,ge.get(L.texture).__webglTexture,ge.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Be=L.depthTexture;if(ue.__boundDepthTexture!==Be){if(Be!==null&&ge.has(Be)&&(L.width!==Be.image.width||L.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(L)}}let Me=L.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(he=!0);let ve=ge.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ve[j])?dt=ve[j][St]:dt=ve[j],ft=!0):L.samples>0&&He.useMultisampledRTT(L)===!1?dt=ge.get(L).__webglMultisampledFramebuffer:Array.isArray(ve)?dt=ve[St]:dt=ve,Et.copy(L.viewport),Wt.copy(L.scissor),re=L.scissorTest}else Et.copy(Oe).multiplyScalar(ce).floor(),Wt.copy(It).multiplyScalar(ce).floor(),re=Ft;if(St!==0&&(dt=ht),Kt.bindFramebuffer(K.FRAMEBUFFER,dt)&&Kt.drawBuffers(L,dt),Kt.viewport(Et),Kt.scissor(Wt),Kt.setScissorTest(re),ft){let ue=ge.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue.__webglTexture,St)}else if(he){let ue=j;for(let Me=0;Me<L.textures.length;Me++){let ve=ge.get(L.textures[Me]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Me,ve.__webglTexture,St,ue)}}else if(L!==null&&St!==0){let ue=ge.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ue.__webglTexture,St)}at=-1};function ri(L){let j=ge.get(L);return(j.__readFormat!==L.format||j.__readType!==L.type)&&(j.__readFormat=L.format,j.__readType=L.type,j.__formatReadable=Bn.textureFormatReadable(L.format),j.__typeReadable=Bn.textureTypeReadable(L.type)),j}this.readRenderTargetPixels=function(L,j,St,dt,ft,he,Te,ue=0){if(!(L&&L.isWebGLRenderTarget)){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ge.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me){Kt.bindFramebuffer(K.FRAMEBUFFER,Me);try{let ve=L.textures[ue],Be=ve.format,wn=ve.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ue);let Le=ri(ve);if(Le.__formatReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){on("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-dt&&St>=0&&St<=L.height-ft&&K.readPixels(j,St,dt,ft,Y.convert(Be),Y.convert(wn),he)}finally{let ve=gt!==null?ge.get(gt).__webglFramebuffer:null;Kt.bindFramebuffer(K.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(L,j,St,dt,ft,he,Te,ue=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ge.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te],Array.isArray(Me)&&(Me=Me[0])),Me)if(j>=0&&j<=L.width-dt&&St>=0&&St<=L.height-ft){Kt.bindFramebuffer(K.FRAMEBUFFER,Me);let ve=L.textures[ue],Be=ve.format,wn=ve.type;L.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ue);let Le=ri(ve);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,xn),K.bufferData(K.PIXEL_PACK_BUFFER,he.byteLength,K.STREAM_READ),K.readPixels(j,St,dt,ft,Y.convert(Be),Y.convert(wn),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let mn=gt!==null?ge.get(gt).__webglFramebuffer:null;Kt.bindFramebuffer(K.FRAMEBUFFER,mn);let Jn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await fg(K,Jn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,xn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,he),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(xn),K.deleteSync(Jn),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,St=0){let dt=Math.pow(2,-St),ft=Math.floor(L.image.width*dt),he=Math.floor(L.image.height*dt),Te=j!==null?j.x:0,ue=j!==null?j.y:0;He.setTexture2D(L,0),K.copyTexSubImage2D(K.TEXTURE_2D,St,0,0,Te,ue,ft,he),Kt.unbindTexture()},this.copyTextureToTexture=function(L,j,St=null,dt=null,ft=0,he=0){let Te,ue,Me,ve,Be,wn,Le,xn,mn,Jn=L.isCompressedTexture?L.mipmaps[he]:L.image;if(St!==null)Te=St.max.x-St.min.x,ue=St.max.y-St.min.y,Me=St.isBox3?St.max.z-St.min.z:1,ve=St.min.x,Be=St.min.y,wn=St.isBox3?St.min.z:0;else{let yn=Math.pow(2,-ft);Te=Math.floor(Jn.width*yn),ue=Math.floor(Jn.height*yn),L.isDataArrayTexture?Me=Jn.depth:L.isData3DTexture?Me=Math.floor(Jn.depth*yn):Me=1,ve=0,Be=0,wn=0}dt!==null?(Le=dt.x,xn=dt.y,mn=dt.z):(Le=0,xn=0,mn=0);let Ye=Y.convert(j.format),yi=Y.convert(j.type),xe;j.isData3DTexture?(He.setTexture3D(j,0),xe=K.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(He.setTexture2DArray(j,0),xe=K.TEXTURE_2D_ARRAY):(He.setTexture2D(j,0),xe=K.TEXTURE_2D),Kt.activeTexture(K.TEXTURE0),Kt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,j.flipY),Kt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Kt.pixelStorei(K.UNPACK_ALIGNMENT,j.unpackAlignment);let ui=Kt.getParameter(K.UNPACK_ROW_LENGTH),Fn=Kt.getParameter(K.UNPACK_IMAGE_HEIGHT),ls=Kt.getParameter(K.UNPACK_SKIP_PIXELS),ti=Kt.getParameter(K.UNPACK_SKIP_ROWS),ps=Kt.getParameter(K.UNPACK_SKIP_IMAGES);Kt.pixelStorei(K.UNPACK_ROW_LENGTH,Jn.width),Kt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Jn.height),Kt.pixelStorei(K.UNPACK_SKIP_PIXELS,ve),Kt.pixelStorei(K.UNPACK_SKIP_ROWS,Be),Kt.pixelStorei(K.UNPACK_SKIP_IMAGES,wn);let Ts=L.isDataArrayTexture||L.isData3DTexture,Mi=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let yn=ge.get(L),di=ge.get(j),Mn=ge.get(yn.__renderTarget),On=ge.get(di.__renderTarget);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Hn=0;Hn<Me;Hn++)Ts&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ge.get(L).__webglTexture,ft,wn+Hn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ge.get(j).__webglTexture,he,mn+Hn)),K.blitFramebuffer(ve,Be,ve+Te,Be+ue,Le,xn,Le+Te,xn+ue,K.DEPTH_BUFFER_BIT,K.NEAREST);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ft!==0||L.isRenderTargetTexture||ge.has(L)){let yn=ge.get(L),di=ge.get(j);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,W),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,J);for(let Mn=0;Mn<Me;Mn++)Ts?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,yn.__webglTexture,ft,wn+Mn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,yn.__webglTexture,ft),Mi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,di.__webglTexture,he,mn+Mn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,di.__webglTexture,he),ft!==0?K.blitFramebuffer(ve,Be,ve+Te,Be+ue,Le,xn,Le+Te,xn+ue,K.COLOR_BUFFER_BIT,K.NEAREST):Mi?K.copyTexSubImage3D(xe,he,Le,xn,mn+Mn,ve,Be,Te,ue):K.copyTexSubImage2D(xe,he,Le,xn,ve,Be,Te,ue);Kt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Kt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Mi?L.isDataTexture||L.isData3DTexture?K.texSubImage3D(xe,he,Le,xn,mn,Te,ue,Me,Ye,yi,Jn.data):j.isCompressedArrayTexture?K.compressedTexSubImage3D(xe,he,Le,xn,mn,Te,ue,Me,Ye,Jn.data):K.texSubImage3D(xe,he,Le,xn,mn,Te,ue,Me,Ye,yi,Jn):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,he,Le,xn,Te,ue,Ye,yi,Jn.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,he,Le,xn,Jn.width,Jn.height,Ye,Jn.data):K.texSubImage2D(K.TEXTURE_2D,he,Le,xn,Te,ue,Ye,yi,Jn);Kt.pixelStorei(K.UNPACK_ROW_LENGTH,ui),Kt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Fn),Kt.pixelStorei(K.UNPACK_SKIP_PIXELS,ls),Kt.pixelStorei(K.UNPACK_SKIP_ROWS,ti),Kt.pixelStorei(K.UNPACK_SKIP_IMAGES,ps),he===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&K.generateMipmap(xe),Kt.unbindTexture()},this.initRenderTarget=function(L){ge.get(L).__webglFramebuffer===void 0&&He.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?He.setTextureCube(L,0):L.isData3DTexture?He.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?He.setTexture2DArray(L,0):He.setTexture2D(L,0),Kt.unbindTexture()},this.resetState=function(){st=0,$=0,gt=null,Kt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yn._getUnpackColorSpace()}};var Cp=`
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`,r0=`
vec3 velvetT(float h,float slope,float lightX,float v,vec2 nap,vec3 sh,vec3 mid,vec3 sheen){
  vec3 N=normalize(vec3(-slope,0.,1.));
  vec3 L=normalize(vec3(-lightX*.8,.35,.62));
  float dif=pow(max(dot(N,L),0.),1.7);
  float graze=pow(1.-N.z,1.35);                       // velvet brightens where the nap turns away
  float ao=mix(.16,1.,smoothstep(-.95,.75,h));
  vec3 c=sh+mid*dif*ao+sheen*graze*ao*(.35+.65*max(dot(N,L),0.));
  float grain=noise(nap*vec2(900.,420.))-.5, streak=noise(nap*vec2(210.,5.))-.5, crush=noise(nap*vec2(14.,9.))-.5;
  c*=1.+grain*.22+streak*.16+crush*.12;
  return c;
}
vec3 maroon(float h,float slope,float lightX,float v,vec2 nap){return velvetT(h,slope,lightX,v,nap,vec3(.030,.001,.007),vec3(.34,.012,.052),vec3(.52,.04,.1));}
vec3 dusty(float h,float slope,float lightX,float v,vec2 nap){return velvetT(h,slope,lightX,v,nap,vec3(.038,.010,.008),vec3(.40,.245,.105),vec3(.62,.43,.21));}
vec3 braid(float t,float across){
  float twist=.5+.5*sin(t*620.+across*14.);
  vec3 g=mix(vec3(.23,.14,.045),vec3(.86,.69,.40),twist*.75+.1);
  return g*(.55+.45*sin(across*3.14159));
}`;function a0({mobile:i}){let t=new oa,e=new Da(-1,1,1,-1,-10,10),n={uOpen:{value:0},uTime:{value:0},uRest:{value:.17},uAspect:{value:1.7},uRays:{value:0},uLift:{value:0},uLight:{value:0},uGlit:{value:0},uCalm:{value:0},uPx:{value:1},uPoint:{value:new ae}},s={uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,side:Ns},r={blending:El,blendEquation:Wr,blendSrc:Ro,blendDst:no,blendSrcAlpha:Al,blendDstAlpha:no},a=w=>{let y=new En(new Ds(1,1,48,64),new is({...s,defines:{SIDE:w.toFixed(1)},vertexShader:`uniform float uOpen,uTime,uRest;varying vec2 vUv;varying float vW,vX,vO;
      void main(){
        float u=uv.x, v=uv.y;
        float o=clamp(uOpen*1.22-(1.-v)*.22,0.,1.);  o=o*o*(3.-2.*o);          // hem trails the header
        float tie=exp(-pow((v-.36)/.17,2.));                                   // drawn in by the tie-back
        float rest=uRest*(1.-.52*tie+.22*(1.-smoothstep(0.,.3,v)))*(1.-clamp(uOpen-1.,0.,1.)*1.6);
        float inner=mix(.012,-1.03+rest,o);
        float sway=sin(uTime*.55+v*3.1+SIDE)*.0045*(1.-v)+sin(o*3.14159)*.05*(1.-v)*(1.-v);
        float w=max(inner+1.05,0.);
        float x=-1.05+u*w+sway*u;
        vUv=uv; vW=w; vX=x; vO=o;
        gl_Position=vec4(x*-SIDE,v*2.06-1.03,0.,1.);
      }`,fragmentShader:`uniform float uTime,uAspect,uLight,uOpen;varying vec2 vUv;varying float vW,vX,vO;
      ${Cp}${r0}
      float fold(float u,float v){
        float n=uAspect<.9?5.:9.;
        float bend=sin(v*2.3+u*5.)*.55+noise(vec2(u*3.,v*1.6))*1.5-vO*sin(v*3.14159)*1.2*u;
        float a=u*n*6.2831+bend;
        float f=sin(a+.55*sin(a))*.78+sin(a*.47+2.1+v*1.3)*.3+sin(a*2.7+v*4.)*.06*(1.-v);
        return f*mix(1.,.72,smoothstep(.8,1.,v));
      }
      void main(){
        if(vW<.002)discard;
        float u=vUv.x,v=vUv.y,e=.0015;
        float h=fold(u,v);
        float amp=(uAspect<.9?.034:.026)*(1.+vO*.5);
        float slope=clamp((fold(u+e,v)-h)/e*amp/max(vW,.24),-3.4,3.4);
        vec3 c=dusty(h,slope*-SIDE,vX*-SIDE,v,vec2(u+SIDE,v));
        vec3 wine=maroon(h,slope*-SIDE,vX*-SIDE,v,vec2(u+SIDE,v));
        float edgeX=(1.-u)*vW;
        float hem=1.-smoothstep(.17,.176,v);                                   // maroon hem band
        float lead=1.-smoothstep(.092,.095,edgeX);                             // maroon leading border
        c=mix(c,wine,max(hem,lead));
        c=mix(c,wine*1.15,smoothstep(.52,.0,u)*.72);                            // deepening into the wings
        float spot=exp(-pow(vX*1.15,2.)*1.1)*smoothstep(-.1,.85,v);
        float key=mix(.62,1.38,spot)*mix(.62,1.,smoothstep(0.,.28,v))*(1.-.45*smoothstep(.72,1.,v));
        c*=key*uLight;
        c+=vec3(.13,.052,.018)*exp(-v*13.)*(.4+.6*max(h,0.))*uLight;          // warm footlights
        float edge=(1.-u)*vW;                                                  // distance from the leading edge
        if(edge<.017){c=braid(v,edge/.017)*(.5+.65*spot)*uLight;}
        else c*=mix(.42,1.,smoothstep(.017,.07,edge));
        if(v>.038&&v<.047)c=braid(u*vW*.9,(v-.038)/.009)*.8*uLight;
        if(v>.170&&v<.178)c=braid(u*vW*.9,(v-.170)/.008)*(.55+.5*spot)*uLight;
        if(edge>.092&&edge<.101)c=braid(v,(edge-.092)/.009)*(.45+.55*spot)*uLight;
        float alpha=1.;
        if(v<.036){float s=noise(vec2(u*vW*520.,3.));c=mix(vec3(.15,.085,.025),vec3(.76,.58,.3),s)*(.35+v*18.)*uLight;alpha=step(.012*noise(vec2(u*vW*240.,7.)),v);}
        gl_FragColor=vec4(c,alpha);
      }`}));return y.frustumCulled=!1,y},l=new En(new Ds(2,1,1,1),new is({...s,vertexShader:"uniform float uLift;varying vec2 p;void main(){float y=mix(.42,1.001,uv.y);p=vec2(uv.x*2.-1.,y);gl_Position=vec4(p.x,y+uLift*.62,0.,1.);}",fragmentShader:`uniform float uAspect,uLight,uTime;varying vec2 p;${Cp}${r0}
    void main(){
      float n=uAspect<.9?2.:4.;
      float s=fract((p.x+1.)*.5*n)*2.-1.;                      // one swag, -1..1
      float sag=1.-s*s;
      float low=.845-.10*sag;
      float shadow=smoothstep(low-.06,low,p.y);
      if(p.y<low-.017){gl_FragColor=vec4(0.,0.,0.,shadow*.45*step(low-.075,p.y));return;}
      float d=(p.y-low)/(1.-low);
      float a=pow(d,.72)*26.+noise(vec2(p.x*6.,d*3.))*1.3;
      float h=sin(a)*.8+sin(a*.5+s*2.)*.25;
      vec3 c=maroon(h,cos(a)*.9,p.x,.9,vec2(p.x,d*.4))*1.2;
      if(d>.13&&d<.34)c=dusty(h,cos(a)*.9,p.x,.9,vec2(p.x,d*.4))*1.05;
      if(abs(d-.13)<.012||abs(d-.34)<.012)c=braid(p.x*.9,.5)*.7;
      c=mix(c,c*.35,smoothstep(.82,1.,abs(s)));
      c*=(.65+.55*exp(-p.x*p.x*1.6))*uLight;
      if(p.y<low+.011)c=braid(p.x*.9,(p.y-low)/.011)*uLight;
      float al=1.;
      if(p.y<low){float f=noise(vec2(p.x*640.,2.));c=mix(vec3(.14,.08,.022),vec3(.74,.56,.28),f)*uLight*(.4+.6*smoothstep(low-.017,low,p.y));al=step(low-.017+.007*noise(vec2(p.x*300.,9.)),p.y);}
      gl_FragColor=vec4(c,al);
    }`})),c=new En(new Ds(2,2),new is({...s,...r,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}",fragmentShader:`uniform float uTime,uAspect,uRays;varying vec2 p;${Cp}
    void main(){
      vec2 q=vec2(p.x*max(uAspect,.75),p.y-1.38);
      float ang=atan(q.x,-q.y), len=length(q);
      float beam=pow(noise(vec2(ang*9.+uTime*.07,1.)),2.2)*.75+pow(noise(vec2(ang*23.-uTime*.11,4.)),3.)*.55;
      beam*=exp(-ang*ang*3.2)*exp(-len*.62)*smoothstep(.25,.9,len);
      float pool=exp(-(pow(q.x*1.5,2.)+pow((p.y+.97)*7.,2.)))*.5;
      float haze=.8+.4*noise(p*3.+vec2(0.,uTime*.05));
      gl_FragColor=vec4(vec3(1.,.77,.50)*(beam*.62+pool*.23)*haze*uRays,1.);
    }`})),u=i?1900:4200,f=[],_=[];for(let w=0;w<u;w++)f.push(Math.random()*2-1,Math.random()*2-1,Math.random()),_.push(Math.random(),Math.random(),Math.random());let g=new vi;g.setAttribute("position",new Qe(f,3)),g.setAttribute("seed",new Qe(_,3));let m=new Ra(g,new is({...s,...r,vertexShader:`attribute vec3 seed;uniform float uTime,uGlit,uCalm,uPx,uAspect;uniform vec2 uPoint;varying float k,vStar;varying vec3 vCol;
      void main(){
        float depth=position.z;                                   // 0 far, 1 near
        float t=uTime*(.5+depth);
        vec2 p=position.xy;
        p.x+=sin(t*(.13+seed.x*.3)+seed.y*40.)*(.015+.05*seed.z)+sin(t*(.7+seed.z)+seed.x*70.)*.006+(seed.x-.5)*t*.012;
        p.y+=cos(t*(.11+seed.y*.27)+seed.z*30.)*(.015+.045*seed.x)+(seed.y-.46)*t*.022;
        p+=uPoint*(.008+.05*depth*depth);
        p=mod(p+1.04,2.08)-1.04;
        float tw=pow(.5+.5*sin(uTime*(1.2+seed.z*3.4)+seed.x*90.),4.);
        vStar=step(.985,seed.z)*pow(.5+.5*sin(uTime*(.7+seed.y*1.6)+seed.x*50.),14.);
        float size=(1.1+pow(seed.y,3.)*3.4)*(.55+.9*depth)+vStar*17.;
        float centre=exp(-pow(p.x*(uAspect<.9?1.15:2.3),2.))*(1.-smoothstep(.55,.95,abs(p.y)));
        k=uGlit*(.16+.84*tw+vStar)*(.35+.65*depth)*(1.-uCalm*centre*.82);
        vCol=mix(vec3(.93,.66,.28),vec3(1.,.95,.8),clamp(seed.x*seed.x+vStar,0.,1.));
        gl_PointSize=size*uPx; gl_Position=vec4(p,0.,1.);
      }`,fragmentShader:`varying float k,vStar;varying vec3 vCol;
      void main(){vec2 q=gl_PointCoord-.5;float d=length(q);
        float a;
        if(vStar>.05){a=exp(-d*d*130.)+max(0.,1.-abs(q.x)*30.)*smoothstep(.5,0.,abs(q.y))*.8+max(0.,1.-abs(q.y)*30.)*smoothstep(.5,0.,abs(q.x))*.8;}
        else a=smoothstep(.5,.12,d);
        gl_FragColor=vec4(vCol,min(1.,a*k));}`})),x=[a(-1),a(1),l,c,m];return x.forEach((w,y)=>{w.renderOrder=y,w.frustumCulled=!1,t.add(w)}),{render(w,y,v,R,N){n.uPx.value=w.getPixelRatio()*(i?.92:1),n.uGlit.value=v.rays>.02?Math.max(v.rays,.75)*v.light:v.light*.6,n.uCalm.value=v.calm||0,N&&n.uPoint.value.set(N.x,N.y),n.uTime.value=y,n.uAspect.value=R,n.uRest.value=R<.9?.115:.2,n.uOpen.value=v.open,n.uRays.value=v.rays,n.uLight.value=v.light,n.uLift.value=v.lift,w.render(t,e)},dispose(){x.forEach(w=>{w.geometry.dispose(),w.material.dispose()})}}}var th=.95,Rp=3.6,Rd=["#ffc94d","#ff2d55","#ff7a1a","#ff5fd2","#8f6bff","#35d6ff","#4dffa6","#fff0c8","#ff4040","#ffe14d"];function o0({mobile:i}){let t=i?9:14,e=i?76:116,n=i?5:7,s=[],r=[],a=[];for(let O=0;O<t;O++)for(let G=0;G<e;G++){let Z=G/e*Math.PI*2*(1+G%2*.003)+Math.random()*.22,Q=Math.random(),ht=Math.random(),W=G%3===0?1:0;for(let J=0;J<n;J++)s.push(O),r.push(Z,Q),a.push(J,ht,G===0?1:0,W)}let l=new vi;l.setAttribute("position",new Qe(new Float32Array(s.length*3),3)),l.setAttribute("slot",new Qe(s,1)),l.setAttribute("dir",new Qe(r,2)),l.setAttribute("par",new Qe(a,4));let c=Array.from({length:t},()=>new _i(.5,.7,-99,.5)),u=Array.from({length:t},()=>new je),f=Array.from({length:t},()=>new je),_=Array.from({length:t},()=>new ae(.2,0)),g={uTime:{value:0},uAspect:{value:1.7},uPx:{value:800},uShot:{value:c},uA:{value:u},uB:{value:f},uKind:{value:_},uCalm:{value:new _i(.5,.5,.2,0)}},m=new is({uniforms:g,defines:{B:t,TRAIL:n,RISE:th.toFixed(2)},transparent:!0,depthTest:!1,depthWrite:!1,blending:El,blendEquation:Wr,blendSrc:Ro,blendDst:no,blendSrcAlpha:Al,blendDstAlpha:no,vertexShader:`
      attribute float slot; attribute vec2 dir; attribute vec4 par;
      uniform float uTime,uAspect,uPx; uniform vec4 uShot[B]; uniform vec3 uA[B]; uniform vec3 uB[B]; uniform vec2 uKind[B]; uniform vec4 uCalm;
      varying vec3 vCol; varying float vA;
      void main(){
        int i=int(slot+.5);
        vec4 sh=uShot[i]; float R=uKind[i].x, K=uKind[i].y;
        float lag=par.x, seed=par.y, rocket=par.z, inner=par.w;
        float willow=step(1.5,K)*step(K,2.5), ring=step(.5,K)*step(K,1.5), crack=step(2.5,K)*step(K,3.5), twin=step(3.5,K);
        float lt=uTime-sh.z-lag*mix(.045,.085,willow);
        float trail=1.-lag/float(TRAIL);
        vec2 c=vec2(sh.x*uAspect,sh.y), p=c; float a=0., sz=0.;
        vec3 col=uA[i];
        if(lt>0.&&lt<RISE){
          if(rocket>.5){
            float q=lt/RISE, e=1.-pow(1.-q,2.1);
            p=vec2(mix(sh.w*uAspect,c.x,q)+sin(lt*13.+sh.z*7.)*.006*(1.-q),mix(-.04,c.y,e));
            a=trail*trail*(1.-q*.35); sz=.015*(.3+.7*trail); col=mix(col,vec3(1.,.92,.7),.6);
          }
        } else {
          float life=2.35+willow*1.15+crack*.2;
          float et=lt-RISE;
          if(et>0.&&et<life){
            float rr=.86+.2*seed;
            float r=mix(sqrt(dir.y)*.85+.2,.92+.1*seed,ring);
            if(inner>.5&&ring<.5) r*=mix(.62,.42,twin);
            float drag=mix(2.5,1.7,willow);
            float reach=(1.-exp(-drag*et))/drag;
            vec2 d=vec2(cos(dir.x),sin(dir.x)*mix(1.,.62,ring));
            p=c+d*R*r*rr*reach*drag-vec2(0.,mix(.05,.075,willow)*et*et*(.8+.4*seed));
            float fade=pow(1.-et/life,mix(1.6,1.15,willow));
            float tw=mix(1.,.3+.7*step(.46,fract(et*(7.+seed*7.)+seed*9.)),max(crack,smoothstep(.55,1.5,et)));
            a=fade*tw*pow(trail,mix(1.7,.9,willow));
            sz=.0105*(.28+.72*trail)*(.65+.7*seed)*(1.+crack*.25);
            col=(inner>.5)?uB[i]:uA[i];
            col=mix(col,vec3(1.,.72,.25),willow*smoothstep(0.,.8,et));
            col=mix(col,vec3(1.),max(0.,.7-et*2.4));
            if(rocket>.5&&lag<.5&&et<.24){ a=(1.-et/.24)*.55; sz=.2*(R/.2); p=c; col=mix(uA[i],vec3(1.),.4); }
          }
        }
        // keep the area behind important text quiet
        vec2 q=vec2((p.x/uAspect-uCalm.x),(p.y-uCalm.y))/vec2(uCalm.z,uCalm.z*1.25);
        a*=1.-uCalm.w*exp(-pow(dot(q,q),2.));
        vA=a; vCol=col;
        gl_PointSize=a>.003?max(1.6,sz*uPx):0.;
        gl_Position=a>.003?vec4(p.x/uAspect*2.-1.,p.y*2.-1.,0.,1.):vec4(2.,2.,2.,1.);
      }`,fragmentShader:`
      varying vec3 vCol; varying float vA;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        float glow=exp(-d*d*5.2)+.55*smoothstep(.34,0.,d);
        gl_FragColor=vec4(vCol,min(1.,glow*vA*1.15)*smoothstep(1.,.8,d));
      }`}),x=new Ra(l,m);x.frustumCulled=!1;let w=new oa().add(x),y=new Da(-1,1,1,-1,-1,1),v=0,R=-1,N=-1,C=0,B={volley:0,show:0},D=(O,G)=>O+Math.random()*(G-O);function b(O,G,Z){let Q=C++,ht=g.uAspect.value<.9,W=[.14,.84,.36,.68,.5,.24,.92,.6,.08,.76][Q%10]+D(-.05,.05),J=Z?Q%2?D(.04,.24):D(.76,.96):W,st=[0,3,1,0,2,4,0,3,4,1][Q*3%10];c[O].set(J,D(.48,.9),v+G,J+D(-.2,.2)),u[O].set(st===2?"#ffd27a":Rd[Q%Rd.length]),f[O].set(Rd[(Q*7+3)%Rd.length]);let $=Q%4===0?1.45:Q%4===2?.7:1;_[O].set((ht?.15:.2)*$*D(.85,1.15),st)}function I(O,G){N=v+O;for(let Z=0;Z<t;Z++)b(Z,Z*G+D(0,.12));R=v+O+th+Rp+.5}return{update(O,G,Z){if(v+=O,g.uTime.value=v,g.uAspect.value=Z,G.show>B.show&&(B.show=G.show,I(4.6,.17)),G.volley>B.volley&&(B.volley=G.volley,I(7.5,.24)),G.stop&&(G.stop=!1,N=-1,c.forEach(Q=>{Q.z>v&&(Q.z=-99)}),R=Math.min(R,v+2.2)),v<N)for(let Q=0;Q<t;Q++)v-c[Q].z>th+2.5&&b(Q,D(0,.35));else if(G.sustain){for(let Q=0;Q<t*.6;Q++)v-c[Q].z>th+Rp&&b(Q,D(0,2.2),!0);R=v+th+Rp+2.5}return g.uCalm.value.set(.5,G.calmY??.5,Z<.9?.42:.17,G.sustain&&v>=N?.86:G.calm||0),v<R},render(O){g.uPx.value=O.domElement.height;let G=O.autoClear;O.autoClear=!1,O.render(w,y),O.autoClear=G},dispose(){l.dispose(),m.dispose()}}}var as=Math.PI*2,pn=(i,t)=>i+Math.random()*(t-i),Pp=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),wr=(i,t,e)=>{let n=Pp((e-i)/(t-i));return n*n*(3-2*n)},$n=(i,t,e)=>new tt(i,t,e);function l0(i,{mobile:t,reduced:e}){let n=new Ed({canvas:i,alpha:!0,antialias:!t,powerPreference:"high-performance"}),s=Math.min(devicePixelRatio||1,t?1.25:1.6);n.setPixelRatio(s),n.toneMapping=Gc,n.toneMappingExposure=.98,n.outputColorSpace=Is,t||(n.shadowMap.enabled=!0,n.shadowMap.type=Ao);let r=new oa,a=16.6,l=new Ls(28,1,.1,90);l.position.z=a;let c=null;function u(){let T=new oa,H=new Il(n),q=[],et=(Y,rt,_t,Ct,ot,bt,ut)=>{let Bt=new Hr({color:new je(rt).multiplyScalar(_t),side:ut??Ns}),Dt=new En(Y,Bt);Dt.position.set(Ct,ot,bt),Dt.lookAt(0,0,0),T.add(Dt),q.push(Y,Bt)};et(new Sr(20,24,16),"#4a3528",1,0,0,0,Ss),et(new Ds(12,8),"#fff1d6",3.2,0,12,6),et(new Ds(4,14),"#ffd9a0",2.4,-13,2,3),et(new Ds(4,14),"#cfe0ff",1.8,13,0,4),et(new Ds(10,2),"#ffffff",2,3,-8,11);for(let Y=0;Y<14;Y++)et(new Ds(.8,.8),"#fff6e0",5,pn(-14,14),pn(-6,12),pn(-14,14));c?.dispose(),c=H.fromScene(T,.04),r.environment=c.texture,q.forEach(Y=>Y.dispose()),H.dispose()}u();let f=new Bc("#fff4dc","#2a1a14",.75),_=new Vc("#fff0d0",1.6);_.position.set(3,5,6);let g=new Sl("#ffb64a",30,24,1.8),m=new Sl("#ffffff",12,24,1.8);r.add(f,_,g,m);let x=(T,H={})=>new Fc({color:T,roughness:.6,metalness:0,side:Ns,...H}),w=x("#c9a464",{metalness:.95,roughness:.38,envMapIntensity:.85}),y=x("#d8b777",{metalness:.85,roughness:.45}),v=x("#e3e8f2",{metalness:1,roughness:.22}),R=x("#ecd6ac",{metalness:.92,roughness:.3});function N(T,H,q){let et=document.createElement("canvas");et.width=T,et.height=H,q(et.getContext("2d"),T,H);let Y=new yc(et);return Y.colorSpace=Is,Y}let C=N(64,64,T=>{let H=T.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.25,"rgba(255,255,255,.55)"),H.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=H,T.fillRect(0,0,64,64)}),B=(T,H,q=.8)=>{let et=new mc(new fl({map:C,color:T,transparent:!0,opacity:q,blending:ha,depthWrite:!1}));return et.scale.setScalar(H),et};function D(T,H,{cup:q=.25,ruffle:et=0,point:Y=0,c0:rt="#e07800",c1:_t="#ffc928",nu:Ct=8,nv:ot=7}={}){let bt=[],ut=[],Bt=[],Dt=new je(rt),Ut=new je(_t),ye=new je;for(let _e=0;_e<=ot;_e++){let Ve=_e/ot,$e=H*Math.pow(Math.sin(Math.PI*(.08+Ve*(Y?.92:.74))),.8);for(let Pe=0;Pe<=Ct;Pe++){let pe=Pe/Ct*2-1,an=et*Ve*Ve*Math.sin(pe*11);if(bt.push(pe*$e,Ve*T+(Ve>.99?Math.cos(pe*9)*et*.8:0),q*T*(Ve*Ve*.7+pe*pe*.35)+an),ye.copy(Dt).lerp(Ut,wr(0,.85,Ve)),ut.push(ye.r,ye.g,ye.b),Pe<Ct&&_e<ot){let dn=_e*(Ct+1)+Pe;Bt.push(dn,dn+1,dn+Ct+1,dn+1,dn+Ct+2,dn+Ct+1)}}}let Jt=new vi;return Jt.setAttribute("position",new Qe(bt,3)),Jt.setAttribute("color",new Qe(ut,3)),Jt.setIndex(Bt),Jt.computeVertexNormals(),Jt}function b(T){let H=[],q=[],et=[],Y=[],rt=0,_t=new tt,Ct=new tt;for(let[bt,ut]of T){let Bt=bt.attributes.position,Dt=bt.attributes.normal,Ut=bt.attributes.color,ye=ut.clone().invert().transpose();for(let _e=0;_e<Bt.count;_e++)_t.fromBufferAttribute(Bt,_e).applyMatrix4(ut),Ct.fromBufferAttribute(Dt,_e).transformDirection(ye),H.push(_t.x,_t.y,_t.z),q.push(Ct.x,Ct.y,Ct.z),et.push(Ut.getX(_e),Ut.getY(_e),Ut.getZ(_e));let Jt=bt.index;for(let _e=0;_e<Jt.count;_e++)Y.push(Jt.getX(_e)+rt);rt+=Bt.count}let ot=new vi;return ot.setAttribute("position",new Qe(H,3)),ot.setAttribute("normal",new Qe(q,3)),ot.setAttribute("color",new Qe(et,3)),ot.setIndex(Y),ot}function I(T,H){let q=[],et=new Ti;return T.forEach(([Y,rt,_t,Ct,ot,bt],ut)=>{let Bt=D(rt,_t,{...H,...bt});for(let Dt=0;Dt<Y;Dt++)et.position.set(0,0,ot),et.rotation.set(0,0,Dt/Y*as+ut*.37+pn(-.08,.08),"ZXY"),et.rotation.x=Ct+pn(-.09,.09),et.scale.setScalar(pn(.92,1.08)),et.updateMatrix(),q.push([Bt,et.matrix.clone()])}),b(q)}let O=t?{nu:5,nv:4}:{nu:7,nv:5};function G(T=t?74:128,H=O){let q=[],et=new Ti,rt=[["#5e1c00","#e07a00"],["#6e2400","#f09000"],["#7a2e00","#f7a409"],["#521500","#cf6500"]].map(([_t,Ct])=>D(1,.38,{c0:_t,c1:Ct,ruffle:.075,cup:.2,...H}));for(let _t=0;_t<T;_t++){let Ct=(_t+.5)/T,ot=_t*2.39996,bt=Math.sqrt(1-Ct)*.5;et.position.set(Math.cos(ot)*bt,Math.sin(ot)*bt,Math.pow(Ct,.8)*.5-.04),et.rotation.set(0,0,ot-Math.PI/2+pn(-.22,.22),"ZXY"),et.rotation.x=.06+Math.pow(Ct,.85)*1.38+pn(-.17,.17),et.rotation.y=pn(-.3,.3),et.scale.setScalar((.56-Ct*.3)*pn(.85,1.14)),et.updateMatrix(),q.push([rt[(_t*7+(Ct>.7?1:0))%4],et.matrix.clone()])}return b(q)}let Z=(T="#8f8a62",H="#fffcf2")=>I([[7,1,.37,.22,0],[7,.82,.34,.55,.05],[5,.62,.29,.9,.1],[4,.42,.22,1.22,.14]],{cup:.34,ruffle:.016,c0:T,c1:H,...O});function Q(T){let H=new Yi,q=new Sr(.034,8,6),et=x(T,{roughness:.45,metalness:.35});for(let Y=0;Y<18;Y++){let rt=Math.sqrt(Y/18)*.13,_t=Y*2.4,Ct=new En(q,et);Ct.position.set(Math.cos(_t)*rt,Math.sin(_t)*rt,.24-rt*.4),H.add(Ct)}return H}function ht(T,H,q){let et=D(1.4,.36,{point:1,cup:.13,c0:T,c1:H,nu:8,nv:9}),Y=et.attributes.position,rt=et.attributes.color,_t=new je(q),Ct=new je;for(let ot=0;ot<Y.count;ot++){let bt=ot%9/8*2-1,ut=Math.max(0,1-Math.abs(bt)*4.5);Y.setZ(ot,Y.getZ(ot)+Math.abs(bt)*.07),Ct.fromBufferAttribute(rt,ot).lerp(_t,ut*.6),rt.setXYZ(ot,Ct.r,Ct.g,Ct.b)}return et.computeVertexNormals(),et}let W=x("#ffffff",{vertexColors:!0,roughness:.78,envMapIntensity:.22}),J=x("#ffffff",{vertexColors:!0,roughness:.9,envMapIntensity:.1,emissive:"#160600"}),st=(T,H,q=W)=>{let et=new Yi;return et.add(new En(T,q)),H&&et.add(Q(H)),et};function $(T,H,q,et,{size:Y=[.14,.3],fall:rt=.35,spread:_t=1.25}={}){let Ct=new Ja(H,q,et),ot=new Ti,bt=Array.from({length:et},()=>({x:pn(-1,1)*_t,y:pn(-1,1),z:pn(-6,3.5),s:pn(...Y),r:[pn(0,as),pn(0,as),pn(0,as)],v:pn(.4,1.2),p:pn(0,as)}));return Ct.frustumCulled=!1,T.add(Ct),(ut,Bt,Dt)=>{bt.forEach((Ut,ye)=>{let[Jt,_e]=Wt(Ut.z),Ve=_e*2.4,$e=((Ut.y*_e*1.2-ut*rt*Ut.v+Bt*(3+Ut.z*.45)+Ve/2)%Ve+Ve)%Ve-Ve/2;ot.position.set(Ut.x*Jt+Math.sin(ut*.5*Ut.v+Ut.p)*.35,$e,Ut.z),ot.rotation.set(Ut.r[0]+ut*Ut.v*.55,Ut.r[1]+ut*.35+Bt*2,Ut.r[2]+Math.sin(ut+Ut.p)*.4),ot.scale.setScalar(Ut.s*Dt),ot.updateMatrix(),Ct.setMatrixAt(ye,ot.matrix)}),Ct.instanceMatrix.needsUpdate=!0}}function gt(T,H,q,{size:et=46,rise:Y=.12,star:rt=0}={}){let _t=[],Ct=[];for(let Dt=0;Dt<H;Dt++)_t.push(pn(-12,12),pn(-7,7),pn(-9,4)),Ct.push(Math.random());let ot=new vi;ot.setAttribute("position",new Qe(_t,3)),ot.setAttribute("seed",new Qe(Ct,1));let bt={t:{value:0},s:{value:0},c:{value:new je(q)},sz:{value:et*s*1.5},rise:{value:Y},star:{value:rt},o:{value:1}},ut=new is({uniforms:bt,transparent:!0,depthWrite:!1,blending:ha,vertexShader:`attribute float seed;uniform float t,s,sz,rise;varying float k;void main(){vec3 p=position;
        p.y=mod(p.y+t*rise*(.4+seed)+s*(2.+seed*5.)+7.,14.)-7.;p.x+=sin(t*.3+seed*40.)*.3;
        vec4 mv=modelViewMatrix*vec4(p,1.);k=.35+.65*pow(.5+.5*sin(t*(.8+seed*2.)+seed*90.),2.);
        gl_PointSize=sz*(.35+seed*seed)/-mv.z*(1.5);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform vec3 c;uniform float star,o;varying float k;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);
        float a=smoothstep(.5,0.,d);a*=a;if(star>.5){a+=max(0.,1.-abs(q.x)*38.)*smoothstep(.5,.05,abs(q.y))*.7+max(0.,1.-abs(q.y)*38.)*smoothstep(.5,.05,abs(q.x))*.7;}
        gl_FragColor=vec4(c,a*k*o);}`}),Bt=new Ra(ot,ut);return Bt.frustumCulled=!1,T.add(Bt),(Dt,Ut,ye)=>{bt.t.value=Dt,bt.s.value=Ut,bt.o.value=ye}}let at=1,wt=!1,Et=Math.tan(14*Math.PI/180);function Wt(T){let H=Et*(a-T);return[H*at,H]}function re(T,H,q,et,Y){let[rt,_t]=Wt(Y);T.position.set(q*rt,et*_t,Y)}let xt=()=>Pp(at*.85+.22,.56,1.08);function Zt(T,H,q,et){return H.add(q),T.push({o:q,at:0,from:[0,0],depth:1,s:1,rz:q.rotation.z,rx:q.rotation.x,ry:q.rotation.y,ph:pn(0,as),...et}),q}function le(T,H,q,et){for(let Y of T){let rt=wt&&Y.m?Y.m:Y.d,_t=wr(Y.at*.8-.16,Y.at*.8+.34,q.pin),Ct=1-_t,[ot,bt]=Wt(rt[2]),ut=q.scroll*Y.depth;Y.o.position.set((rt[0]+Y.from[0]*Ct)*ot+Math.sin(H*.35+Y.ph)*.07,(rt[1]+Y.from[1]*Ct)*bt+Math.cos(H*.5+Y.ph)*.09+ut,rt[2]),Y.o.scale.setScalar(Y.s*xt()*(wt&&Y.ms?Y.ms:1)*(Y.rigid?1:.82+.18*_t)*(Y.rigid?1:q.grow)),Y.o.visible=q.grow>(Y.rigid?.35:.01)&&(!wt||!Y.deskOnly),Y.rigid&&(Y.o.position.x+=Math.sign(rt[0])*(1-q.grow)*ot),et?.(Y,H,q,Ct)}}function me(T,H,q){let et=(_t,Ct,ot)=>{let bt=Ct*.52;ot.moveTo(-_t,-Ct),ot.lineTo(-_t,bt-Ct*.3),ot.quadraticCurveTo(-_t*1.02,bt*.45,-_t*.86,bt*.55),ot.quadraticCurveTo(-_t*.9,bt*1.05,-_t*.6,bt*1.1),ot.quadraticCurveTo(-_t*.56,bt*1.5,-_t*.26,bt*1.52),ot.quadraticCurveTo(-_t*.14,bt*1.8,0,Ct),ot.quadraticCurveTo(_t*.14,bt*1.8,_t*.26,bt*1.52),ot.quadraticCurveTo(_t*.56,bt*1.5,_t*.6,bt*1.1),ot.quadraticCurveTo(_t*.9,bt*1.05,_t*.86,bt*.55),ot.quadraticCurveTo(_t*1.02,bt*.45,_t,bt-Ct*.3),ot.lineTo(_t,-Ct)},Y=new vl;et(T+q,H+q,Y),Y.lineTo(T,-H);let rt=H*.52;return Y.lineTo(T,rt-H*.3),Y.quadraticCurveTo(T*1.02,rt*.45,T*.86,rt*.55),Y.quadraticCurveTo(T*.9,rt*1.05,T*.6,rt*1.1),Y.quadraticCurveTo(T*.56,rt*1.5,T*.26,rt*1.52),Y.quadraticCurveTo(T*.14,rt*1.8,0,H),Y.quadraticCurveTo(-T*.14,rt*1.8,-T*.26,rt*1.52),Y.quadraticCurveTo(-T*.56,rt*1.5,-T*.6,rt*1.1),Y.quadraticCurveTo(-T*.9,rt*1.05,-T*.86,rt*.55),Y.quadraticCurveTo(-T*1.02,rt*.45,-T,rt-H*.3),Y.lineTo(-T,-H),Y.lineTo(-T-q,-H-q),Y}let ce=(T,H,q,et)=>new Nc(me(T,H,q),{depth:et,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:10});function Se(T){let H=gt(T,t?40:90,"#e9cb8e",{size:46,rise:.06});return(q,et)=>H(q,et.scroll*.25,et.grow)}function rn(){return N(1024,384,(T,H,q)=>{let et=T.createLinearGradient(0,0,0,q);et.addColorStop(0,"#3a1c0b"),et.addColorStop(.5,"#6c3817"),et.addColorStop(1,"#3a1c0b"),T.fillStyle=et,T.fillRect(0,0,H,q);for(let Y=0;Y<420;Y++){let rt=pn(0,q);T.strokeStyle=Y%3?`rgba(30,12,3,${pn(.12,.4)})`:`rgba(190,122,62,${pn(.08,.22)})`,T.lineWidth=pn(.6,2.6),T.beginPath(),T.moveTo(0,rt);for(let _t=0;_t<=H;_t+=64)T.lineTo(_t,rt+Math.sin(_t/H*as*2+Y)*pn(1,4));T.stroke()}T.fillStyle="#4c561c",T.fillRect(0,140,H,104);for(let Y=0;Y<2600;Y++)T.fillStyle=`rgba(0,0,0,${pn(.05,.2)})`,T.fillRect(pn(0,H),pn(140,244),2,1);for(let Y of[140,238])T.fillStyle="#c99a22",T.fillRect(0,Y,H,6);T.strokeStyle="#d8ac36",T.lineWidth=2.5;for(let Y=0;Y<H;Y+=64){T.beginPath(),T.moveTo(Y,192),T.lineTo(Y+32,160),T.lineTo(Y+64,192),T.lineTo(Y+32,224),T.closePath(),T.stroke(),T.fillStyle="#eadfb8";for(let rt=0;rt<8;rt++){let _t=rt/8*as;T.beginPath(),T.ellipse(Y+32+Math.cos(_t)*9,192+Math.sin(_t)*9,5.5,2.4,_t,0,as),T.fill()}T.fillStyle="#d8ac36",T.beginPath(),T.arc(Y+32,192,3.5,0,as),T.fill()}})}let Oe=T=>N(256,256,H=>{let q=H.createRadialGradient(128,128,10,128,128,128);q.addColorStop(0,"#d9c29a"),q.addColorStop(.75,"#cdb186"),q.addColorStop(1,"#9d7e56"),H.fillStyle=q,H.fillRect(0,0,256,256);for(let et=0;et<1500;et++)H.fillStyle=`rgba(90,60,30,${pn(.03,.14)})`,H.beginPath(),H.arc(pn(0,256),pn(0,256),pn(.5,2.4),0,as),H.fill();if(T){let et=H.createRadialGradient(128,128,20,128,128,62);et.addColorStop(0,"rgba(38,26,16,.92)"),et.addColorStop(.8,"rgba(60,42,26,.75)"),et.addColorStop(1,"rgba(60,42,26,0)"),H.fillStyle=et,H.fillRect(0,0,256,256)}}),It=new tt(0,1,0);function Ft(T,H,q,et){let Y=H.clone().sub(T),rt=new En(new Ka(q,q,Y.length(),6),et);return rt.position.copy(T).addScaledVector(Y,.5),rt.quaternion.setFromUnitVectors(It,Y.normalize()),rt}function it(){let T=new Yi,H=new Yi,q=.82,et=.6,Y=.715,rt=[];for(let ye=0;ye<=24;ye++){let Jt=ye/24;rt.push(new ae(et+Math.sin(Jt*Math.PI)*(Y-et),-q+Jt*2*q))}H.add(new En(new Uc(rt,56),x("#ffffff",{map:rn(),roughness:.34,envMapIntensity:.5})));let _t=x("#2b160a",{roughness:.45}),Ct=x("#d9c7a0",{roughness:.95,envMapIntensity:.25}),ot=x("#b58a3e",{metalness:.85,roughness:.42});for(let ye of[-1,1]){let Jt=new En(new bc(.63,56),x("#ffffff",{map:Oe(ye<0),roughness:.85,envMapIntensity:.2}));Jt.position.y=ye*(q+.045),Jt.rotation.x=-ye*Math.PI/2,H.add(Jt);let _e=new En(new Ka(.642,.642,.09,56,1,!0),Ct);_e.position.y=ye*q,H.add(_e);for(let[Ve,$e,Pe,pe]of[[q+.04,.645,.036,_t],[q-.035,.655,.026,_t]]){let an=new En(new yl($e,Pe,10,64),pe);an.rotation.x=Math.PI/2,an.position.y=ye*Ve,H.add(an)}}let bt=11,ut=(ye,Jt,_e)=>$n(Math.cos(ye)*_e,Jt,Math.sin(ye)*_e);for(let ye=0;ye<bt;ye++){let Jt=ye/bt*as,_e=(ye+.25)/bt*as,Ve=(ye+.5)/bt*as,$e=(ye+.75)/bt*as,Pe=(ye+1)/bt*as,pe=[ut(Jt,q-.02,.685),ut(_e,0,.738),ut(Ve,-q+.02,.685),ut($e,0,.738),ut(Pe,q-.02,.685)];for(let an=0;an<4;an++)H.add(Ft(pe[an],pe[an+1],.0135,Ct));for(let[an,dn]of[[pe[0],pe[1]],[pe[4],pe[3]]]){let qe=new En(new yl(.034,.011,8,16),ot);qe.position.copy(an).lerp(dn,.52),qe.lookAt(0,qe.position.y,0),H.add(qe)}}H.rotation.z=Math.PI/2,T.add(H);let Bt=new Ia([$n(-.86,.5,.42),$n(-.55,-.32,.98),$n(0,-.62,1.02),$n(.55,-.32,.98),$n(.86,.5,.42)]);T.add(new En(new La(Bt,60,.03,8),x("#b98a16",{roughness:.8})));let Dt=[];for(let ye of[-1,1]){let Jt=new Yi,_e=new En(new Sr(.05,12,10),ot),Ve=new En(new Ka(.025,.085,.3,14,1,!0),x(ye<0?"#c99a22":"#efe6cc",{roughness:.9}));Ve.position.y=-.18,Jt.add(_e,Ve),Jt.position.set(ye*.86,.48,.46),T.add(Jt),Dt.push(Jt)}let Ut=x("#8a5a2b",{roughness:.5});return T.add(new En(new La(new Ia([$n(-1.05,-.88,.52),$n(-.35,-.93,.72),$n(.35,-.91,.82),$n(.58,-.8,.84)]),32,.032,8),Ut)),T.add(Ft($n(-.7,-.97,.95),$n(.92,-.88,.55),.017,Ut)),T.userData.tassels=Dt,T}function vt(T,H,q,et){let Y=new Yi,rt=[],_t=(ut,Bt,Dt,Ut,ye)=>{let Jt=new En(q,et);Jt.position.set(ut,Bt,Dt),Jt.rotation.set(pn(-.3,.3),pn(-.35,.35),Ut),Jt.scale.setScalar(ye),Y.add(Jt),rt.push(Jt)};[[-.2,.1,-.35,.5,1.25],[.1,.15,-.4,-.25,1.15],[.2,0,-.35,-1.15,1.2],[.1,-.25,-.35,-2.05,1.1],[-.2,-.2,-.4,2.55,1.2],[-.3,0,-.35,1.45,1.35],[-.35,.2,-.5,.95,1.05]].forEach(ut=>_t(...ut));let Ct=(ut,Bt,Dt,Ut,ye,Jt,_e)=>{let Ve=st(ut,_e,Bt);Ve.position.set(Dt,Ut,ye),Ve.scale.setScalar(Jt),Ve.rotation.set(-Ut*.35+pn(-.12,.12),Dt*.35+pn(-.12,.12),pn(0,as)),Y.add(Ve)};Ct(T,J,0,0,.12,.98),Ct(T,J,.86,.4,-.1,.66),Ct(T,J,-.52,-.7,-.02,.6),Ct(H,W,-.76,.38,-.05,.48,"#c79a2c"),Ct(H,W,.52,-.58,.04,.42,"#c79a2c"),Ct(H,W,.24,.78,-.18,.3,"#c79a2c");let ot=new Sr(.07,12,10),bt=x("#f6efd8",{roughness:.7});return[[1.25,-.05],[1.38,.12],[1.18,-.27],[-1.05,-.2],[-1.2,-.38],[-.35,.92]].forEach(([ut,Bt])=>{let Dt=new En(ot,bt);Dt.position.set(ut,Bt,-.1),Dt.scale.set(1,1.35,1),Dt.rotation.z=-ut,Y.add(Dt)}),Y.userData.swaying=rt,Y}function At(T){let H=[],q=[],et=G(),Y=Z(),rt=ht("#222c08","#6d7c2a","#a9b562"),_t=x("#ffffff",{vertexColors:!0,roughness:.62,envMapIntensity:.3});[[[-.96,.84,-.4],[-1.02,.9,-1],.86,[-.35,.3],0,!1],[[.97,.86,-.8],[1.03,.9,-1.4],.8,[.35,.35],.08,!1]].forEach(([Jt,_e,Ve,$e,Pe,pe])=>Zt(H,T,vt(et,Y,rt,_t),{d:Jt,m:_e||Jt,deskOnly:pe,s:Ve,ms:.84,from:$e,at:Pe,depth:.55,kind:"arr"}));for(let Jt of[-1,1]){let _e=it();_e.rotation.set(.16,-Jt*.62,-Jt*.1),Zt(H,T,_e,{d:[Jt*.84,-.7,.4],m:[Jt*.7,-.66,-.5],s:.6,ms:.78,from:[Jt*.5,-.1],at:.16,depth:.5,rigid:!0,kind:"dhol"})}let Ct=G(t?26:38,{nu:4,nv:3}),ot=t?[-.93,.93]:[-.93,-.8,.8,.93],bt=13,ut=new Ja(Ct,J,ot.length*bt),Bt=new Ja(new Sr(.07,8,6),x("#f4eed6",{roughness:.75}),ot.length*bt*3);ut.frustumCulled=Bt.frustumCulled=!1,T.add(ut,Bt);let Dt=ot.map(()=>({a:0,v:0})),Ut=new Ti,ye=(Jt,_e,Ve)=>{ot.forEach(($e,Pe)=>{let pe=Dt[Pe];pe.v+=(-pe.a*6-pe.v*1.5+_e.vel*2.2+Math.sin(Jt*.6+Pe*2)*.045)*Ve,pe.a=Pp(pe.a+pe.v*Ve,-.16,.16);let an=-2.6-Pe%2,[dn,qe]=Wt(an),zn=Math.abs($e)<.9,fn=.36*xt(),cn=zn?8:12,Zi=qe*(1.03+(1-wr(0,.45,_e.pin))*.5)+(1-_e.grow)*qe+_e.scroll*.35;for(let Un=0;Un<bt;Un++){let Qi=Pe*bt+Un,Ni=Un*fn,Er=pe.a*(Un/bt),xi=$e*dn+Math.sin(Er)*Ni,tr=Zi-Math.cos(Er)*Ni;Ut.position.set(xi,tr,an),Ut.rotation.set(Math.sin(Un*2.3+Pe)*.5,Math.cos(Un*1.7)*.6,Un*1.4),Ut.scale.setScalar(Un<cn?.25*xt()*(Un===cn-1?1.25:1):0),Ut.updateMatrix(),ut.setMatrixAt(Qi,Ut.matrix);for(let ri=0;ri<3;ri++)Ut.position.set(xi,tr-fn*(.36+ri*.14),an),Ut.scale.set(Un<cn-1?xt()*.62:0,Un<cn-1?xt()*.9:0,Un<cn-1?xt()*.62:0),Ut.updateMatrix(),Bt.setMatrixAt(Qi*3+ri,Ut.matrix)}}),ut.instanceMatrix.needsUpdate=Bt.instanceMatrix.needsUpdate=!0};return q.push($(T,D(1,.46,{cup:.38,ruffle:.04,c0:"#a94a00",c1:"#f6a613",nu:4,nv:4}),J,t?8:18,{size:[.1,.17],fall:.2})),q.push(gt(T,t?28:60,"#ffd773",{size:40,rise:.07})),(Jt,_e,Ve)=>{le(H,Jt,_e,($e,Pe,pe,an)=>{let dn=$e.o;$e.kind==="arr"?(dn.rotation.set(Math.sin(Pe*.35+$e.ph)*.035,Math.cos(Pe*.3+$e.ph)*.045+an*.35*Math.sign($e.d[0]),Math.sin(Pe*.25+$e.ph)*.018+an*.16),dn.userData.swaying.forEach((qe,zn)=>qe.rotation.x=Math.sin(Pe*.7+zn)*.09+pe.vel*.7)):(dn.rotation.set($e.rx+Math.sin(Pe*.4)*.015,$e.ry+Math.sin(Pe*.28)*.06+Math.sign($e.d[0])*(an*.5-pe.scroll*.12),$e.rz+Math.sin(Pe*.5)*.012),dn.userData.tassels.forEach((qe,zn)=>qe.rotation.z=Math.sin(Pe*1.4+zn*2)*.09+pe.vel*1.6))}),ye(Jt,_e,Ve),q.forEach($e=>$e(Jt,_e.scroll*.3,_e.grow))}}function Vt(T,H,q=t?24:34){let et=[],Y=new Ti,rt=t?{nu:6,nv:5}:{nu:9,nv:7},_t=[D(1,.62,{c0:T,c1:H,cup:.5,...rt}),D(1,.66,{c0:T,c1:H,cup:.34,ruffle:.02,...rt}),D(1,.6,{c0:T,c1:H,cup:.2,ruffle:.03,...rt})];for(let Ct=0;Ct<q;Ct++){let ot=Ct/(q-1),bt=Ct*2.39996,ut=.02+ot*.2;Y.position.set(Math.cos(bt)*ut*.6,Math.sin(bt)*ut*.6,.3-ot*.34),Y.rotation.set(0,0,bt-Math.PI/2,"ZXY"),Y.rotation.x=1.5-Math.pow(ot,1.25)*1.18+pn(-.07,.07),Y.scale.setScalar(.34+ot*.62),Y.updateMatrix(),et.push([_t[ot<.45?0:ot<.78?1:2],Y.matrix.clone()])}return b(et)}function zt(T,H,q,et,Y){let rt=new Yi,_t=[];[[-.2,.15,.7,1.2],[.25,.1,-.55,1.15],[.25,-.2,-1.75,1.2],[-.2,-.25,2.35,1.15],[-.35,.02,1.5,1.3],[.35,-.02,-1.2,1.05]].forEach(([ot,bt,ut,Bt],Dt)=>{let Ut=new En(H,q);Ut.position.set(ot,bt,-.42-Dt%2*.08),Ut.rotation.set(pn(-.25,.25),pn(-.3,.3),ut),Ut.scale.setScalar(Bt),rt.add(Ut),_t.push(Ut)}),[[0,0,.14,.86,0],[.86,.38,-.1,.6,1],[-.66,-.6,-.02,.58,2],[-.76,.42,-.14,.4,1],[.55,-.66,-.04,.36,0]].forEach(([ot,bt,ut,Bt,Dt])=>{let Ut=new En(T[Dt],et);Ut.position.set(ot,bt,ut),Ut.scale.setScalar(Bt),Ut.rotation.set(-bt*.4-.12,ot*.4,pn(0,as)),rt.add(Ut)});let Ct=new Sr(.045,10,8);return[[1.3,-.02],[1.42,.14],[1.2,-.2],[-1.2,-.1],[-1.38,-.2],[-.1,.95],[.06,1.1],[.18,-1.02]].forEach(([ot,bt])=>{let ut=new En(Ct,Y);ut.position.set(ot,bt,-.2),rt.add(ut),rt.add(Ft($n(ot,bt,-.22),$n(ot*.45,bt*.45,-.4),.008,Y))}),rt.userData.swaying=_t,rt}function Ee(T){let H=[],q=[],et=[Vt("#2c0008","#b0001f"),Vt("#240007","#7c0524"),Vt("#7a2436","#eaa4a4")],Y=x("#ffffff",{vertexColors:!0,roughness:.68,envMapIntensity:.18,emissive:"#120003"}),rt=ht("#07150c","#2c4a2c","#6f8450"),_t=x("#ffffff",{vertexColors:!0,roughness:.55,envMapIntensity:.3}),Ct=x("#d5b072",{metalness:.9,roughness:.34});[[[-.9,.79,-.5],[-1,.9,-1.2],.94,[-.3,.3],0,!1],[[.9,-.74,0],[1.02,-.82,-1.2],1.02,[.3,-.3],.08,!1],[[.97,.9,-1.8],[1.06,.92,-2.4],.72,[.3,.3],.14,!1],[[-.97,-.88,-1.6],[-1.08,-.9,-2.4],.76,[-.3,-.3],.2,!1]].forEach(([Dt,Ut,ye,Jt,_e,Ve])=>Zt(H,T,zt(et,rt,_t,Y,Ct),{d:Dt,m:Ut,deskOnly:Ve,s:ye,ms:.8,from:Jt,at:_e,depth:.5,kind:"rose"}));let ot=[$n(-1,-1.55,0),$n(-1,.15,0),$n(-.9,.82,0),$n(-.55,1.22,0),$n(-.2,1.34,0),$n(0,1.55,0),$n(.2,1.34,0),$n(.55,1.22,0),$n(.9,.82,0),$n(1,.15,0),$n(1,-1.55,0)],bt=new Ia(ot),ut=(Dt,Ut)=>{let ye=new Yi,Jt=[[.007*Ut,.85],[.022*Ut,.16],[.06*Ut,.05]].map(([_e,Ve])=>{let $e=new La(bt,160,_e,6),Pe=new En($e,new Hr({color:Dt,transparent:!0,opacity:Ve,blending:ha,depthWrite:!1}));return Pe.userData.op=Ve,ye.add(Pe),Pe});return T.add(ye),{grp:ye,parts:Jt}},Bt=[ut("#ff5c84",1),ut("#f3cf92",.7)];return q.push($(T,D(1,.72,{cup:.42,c0:"#3d000c",c1:"#b80a2c",nu:5,nv:4}),Y,t?10:22,{size:[.1,.2],fall:.22})),q.push(gt(T,t?40:85,"#f2d29a",{size:42,rise:.08})),(Dt,Ut)=>{le(H,Dt,Ut,(Jt,_e,Ve,$e)=>{let Pe=Jt.o;Pe.rotation.set(Math.sin(_e*.32+Jt.ph)*.035,Math.cos(_e*.27+Jt.ph)*.05+$e*.35*Math.sign(Jt.d[0]),Math.sin(_e*.22+Jt.ph)*.02+$e*.2+Ve.scroll*.07),Pe.userData.swaying.forEach((pe,an)=>pe.rotation.x=Math.sin(_e*.6+an)*.08+Ve.vel*.6)}),Bt.forEach((Jt,_e)=>{let Ve=-3.2-_e*1.7+Ut.scroll*.8,[$e,Pe]=Wt(Ve),pe=wr(.12+_e*.1,.72+_e*.12,Ut.pin);Jt.grp.position.set(0,-Pe*.06-Ut.scroll*.4,Ve),Jt.grp.scale.set(Math.min($e*(.72-_e*.02),4.2+_e*.8),Pe*(.6+_e*.05),1),Jt.parts.forEach(an=>{an.geometry.setDrawRange(0,Math.floor(an.geometry.index.count*pe/6)*6),an.material.opacity=an.userData.op*Ut.grow*(.92+.08*Math.sin(Dt*2.2+_e*2))*(1-wr(.02,.4,Ut.scroll)*.72)})});let ye=.35+wr(.02,.6,Ut.pin)*.65;g.intensity=46*ye,g.position.set(Math.sin(Dt*.3+Ut.scroll*4)*5,2.5,3),m.intensity=30*ye,m.position.set(-Math.cos(Dt*.24+Ut.scroll*3)*5,-2,2),l.position.z=a-wr(0,1,Ut.pin)*.8*Ut.w,q.forEach(Jt=>Jt(Dt,Ut.scroll*.4,Ut.grow))}}function de(T,H,q){let et=new Yi;[[-.2,.1,.6],[.2,.1,-.5],[.2,-.2,-1.9],[-.2,-.2,2.4],[-.3,0,1.4],[.3,0,-1.25]].forEach(([rt,_t,Ct],ot)=>{let bt=new En(H,q);bt.position.set(rt,_t,-.4-ot%2*.08),bt.rotation.set(pn(-.25,.25),pn(-.3,.3),Ct),bt.scale.setScalar(1.15),et.add(bt)}),[[0,0,.14,.86],[.82,.36,-.08,.56],[-.68,-.52,0,.54],[-.6,.55,-.12,.38],[.55,-.6,-.04,.34]].forEach(([rt,_t,Ct,ot])=>{let bt=st(T,"#cdb88a");bt.position.set(rt,_t,Ct),bt.scale.setScalar(ot),bt.rotation.set(-_t*.35,rt*.35,pn(0,as)),et.add(bt)});let Y=new Sr(.055,12,10);return[[1.28,.02],[1.42,.2],[1.2,-.2],[-1.15,-.18],[-1.32,-.3],[-.12,.92],[.04,1.08]].forEach(([rt,_t])=>{let Ct=new En(Y,R);Ct.position.set(rt,_t,-.15),et.add(Ct)}),et}let Fe=()=>N(256,64,(T,H,q)=>{let et=[["rgba(255,196,150,",8],["rgba(255,226,160,",21],["rgba(255,250,222,",32],["rgba(196,226,255,",44],["rgba(206,190,255,",55]];for(let[Y,rt]of et){let _t=T.createLinearGradient(0,0,H,0);_t.addColorStop(0,Y+".95)"),_t.addColorStop(1,Y+"0)"),T.strokeStyle=_t;for(let Ct=-8;Ct<=8;Ct++)T.globalAlpha=(1-Math.abs(Ct)/9)*.16,T.beginPath(),T.moveTo(0,32+(rt-32)*.1+Ct*.2),T.lineTo(H,rt+Ct),T.stroke()}}),Ge=()=>N(128,256,(T,H,q)=>{let et=T.createLinearGradient(0,q,H,0);[[0,"rgba(255,214,150,0)"],[.22,"rgba(255,170,130,.75)"],[.38,"rgba(255,224,150,.95)"],[.5,"rgba(255,252,232,1)"],[.63,"rgba(180,232,230,.8)"],[.78,"rgba(176,186,255,.65)"],[1,"rgba(255,214,150,0)"]].forEach(Y=>et.addColorStop(...Y)),T.fillStyle=et,T.fillRect(0,0,H,q)});function De(T,H,q){let et=new Yi,Y=new Yi,rt=new Ka(.52,.52,T,3,1);Y.add(new En(rt,x("#fff0cf",{transparent:!0,opacity:.26,metalness:.9,roughness:.05,envMapIntensity:3,depthWrite:!1,flatShading:!0})));let _t=new En(rt,new Hr({map:q,transparent:!0,opacity:.3,blending:ha,depthWrite:!1}));_t.scale.setScalar(.985),Y.add(_t);let Ct=new wc(rt),ot=new ml({color:"#ffe3a6",transparent:!0,opacity:.95});[1,1.025,.975].forEach(Bt=>{let Dt=new vc(Ct,ot);Dt.scale.setScalar(Bt),Y.add(Dt)}),et.add(Y);let bt=[1,-1].map(Bt=>{let Dt=new Ds(5.6,1.7);Dt.translate(2.8,0,0);let Ut=new En(Dt,new Hr({map:H,transparent:!0,opacity:.4,blending:ha,depthWrite:!1,side:Ns}));return Ut.position.z=-.35,et.add(Ut),Ut}),ut=B("#fff2d2",1,.75);return ut.position.set(0,T*.2,.6),et.add(ut),et.userData={body:Y,beams:bt,spark:ut},et}function K(T){let H=[],q=[],et=Z("#8f7f5c","#fffdf6"),Y=Fe(),rt=Ge(),_t=ht("#4a4430","#b6a672","#efe2b8"),Ct=x("#ffffff",{vertexColors:!0,metalness:.35,roughness:.55});[[[-.97,.82,-.5],[-1.04,.9,-1.4],.8,!1],[[.98,-.84,0],[1.04,-.82,-1.2],.92,!1],[[-.99,-.88,-2.4],null,.62,!0]].forEach(([Pe,pe,an,dn],qe)=>Zt(H,T,de(et,_t,Ct),{d:Pe,m:pe||Pe,deskOnly:dn,s:an,ms:.86,from:[Pe[0]*.3,Pe[1]*.3],at:.08+qe*.1,depth:.5,kind:"flower"}));let ot=new Hr({color:"#e9d5aa",transparent:!0,opacity:.34}),bt=new Hr({color:"#ffd98c",transparent:!0,opacity:.06,blending:ha,depthWrite:!1}),ut=[$n(-1,-1.5,0),$n(-1,.2,0),$n(-.86,.85,0),$n(-.5,1.28,0),$n(0,1.45,0),$n(.5,1.28,0),$n(.86,.85,0),$n(1,.2,0),$n(1,-1.5,0)],Bt=new Ia(ut),Dt=new La(Bt,120,.006,6),Ut=new La(Bt,80,.035,8),ye=[0,1,2].map(()=>{let Pe=new Yi;return Pe.add(new En(Dt,ot),new En(Ut,bt)),T.add(Pe),Pe});q.push(gt(T,t?40:90,"#ffe9bd",{size:44,rise:.035}));let Jt=(t?[[-.84,.36,-1.2,1.15,.64],[.86,-.28,-1.6,1.35,.62]]:[[-.8,.14,-1,1.5,1],[.82,-.18,-1.4,1.8,.95],[-.55,-.66,-3,1.1,.74],[.6,.62,-3.2,1.25,.76]]).map(([Pe,pe,an,dn,qe],zn)=>{let fn=De(dn,Y,rt);return T.add(fn),{p:fn,nx:Pe,ny:pe,z:an,s:qe,i:zn,dir:Pe<0?1:-1}}),_e=t?[-.9,.9]:[-.84,-.74,.74,.84],Ve=new Ja(new Sr(1,12,10),x("#e9e6dd",{metalness:.55,roughness:.3}),_e.length*16),$e=new Ti;return Ve.frustumCulled=!1,T.add(Ve),(Pe,pe)=>{le(H,Pe,pe,(qe,zn,fn,cn)=>qe.o.rotation.set(Math.sin(zn*.22+qe.ph)*.03,Math.cos(zn*.18+qe.ph)*.05+cn*.3,Math.sin(zn*.15+qe.ph)*.02+fn.scroll*.08)),ye.forEach((qe,zn)=>{let fn=-3-zn*2.4+pe.scroll*.9,cn=wr(zn*.1,.55+zn*.1,pe.pin),[Zi,Un]=Wt(fn);qe.position.set(0,-Un*(1-cn)*.45,fn),qe.scale.set(Math.min(Zi*.8,4.6)*(1-zn*.035),Un*.6,1),qe.scale.multiplyScalar(pe.grow)}),_e.forEach((qe,zn)=>{let fn=-3.4-zn%2,[cn,Zi]=Wt(fn),Un=wr(.05,.55,pe.pin),Qi=12-zn%2*4;for(let Ni=0;Ni<16;Ni++)$e.position.set(qe*cn+Math.sin(Pe*.4+zn+Ni*.2)*.04*Ni/8,Zi*(1.04+(1-Un)*.8+(1-pe.grow))-Ni*.21+pe.scroll*.45,fn),$e.scale.setScalar(Ni<Qi?.033:Ni===Qi?.085:0),$e.updateMatrix(),Ve.setMatrixAt(zn*16+Ni,$e.matrix)}),Ve.instanceMatrix.needsUpdate=!0;let an=1-wr(.15,.8,pe.scroll)*.65;ot.opacity=.34*an,bt.opacity=.055*an;let dn=pe.scroll*1.4+pe.pin*2.2;Jt.forEach(({p:qe,nx:zn,ny:fn,z:cn,s:Zi,i:Un,dir:Qi})=>{let[Ni,Er]=Wt(cn),xi=wr(Un*.08,.55+Un*.08,pe.pin),{body:tr,beams:ri,spark:L}=qe.userData;qe.position.set(zn*Ni*(1+(1-xi)*.35),fn*Er+pe.scroll*(.5+Un*.12)+Math.sin(Pe*.4+Un*2)*.06,cn),qe.scale.setScalar(Zi*pe.grow*(wt?.8:1)),tr.rotation.set(.42+.08*Un,.5+Un+Math.sin(Pe*.16+Un)*.22+pe.scroll*.55,-.38*Qi),ri.forEach((j,St)=>{let dt=Qi>0?Math.PI:0;j.rotation.z=St?(Qi>0?0:Math.PI)+Qi*(-.34-pe.pin*.12-pe.scroll*.18):dt+Qi*(-.22+pe.scroll*.12),j.material.opacity=(St?.66:.24)*xi*pe.grow*(.85+.15*Math.sin(Pe*.8+Un*2+St))}),L.material.opacity=xi*(.35+.5*Math.pow(.5+.5*Math.sin(Pe*.9+Un*2.1+pe.scroll*6),6))}),g.intensity=18+pe.pin*22,g.position.set(Math.cos(dn+Pe*.08)*5.5,2+Math.sin(dn),3),m.intensity=18+Math.sin(dn*1.4)*6,m.position.set(-Math.cos(dn)*5,-2.5,2),l.position.z=a+(1-wr(0,1,pe.pin))*.9*pe.w,q.forEach(qe=>qe(Pe,pe.scroll*.18,pe.grow))}}let un={home:{build:Se,hemi:["#fff0d8","#2a1218",.7],key:["#ffe8c4",1.4],a:["#ffbe6a",22],b:["#b86a7c",14]},mehndi:{build:At,hemi:["#fff4e2","#1d2308",.75],key:["#fff1da",1.7],a:["#ffab45",26],b:["#aabf62",14]},barat:{build:Ee,hemi:["#ffdccf","#25040a",.6],key:["#ffe4cf",1.5],a:["#ffb27a",46],b:["#ff4a74",30]},walima:{build:K,hemi:["#fff1d6","#0a1024",.8],key:["#fff1d8",1.45],a:["#ffd68e",32],b:["#8fa9ff",18]}},tn={};function Bn(T){if(tn[T])return tn[T];let H=new Yi;return r.add(H),tn[T]={group:H,update:un[T].build(H),grow:0}}let Kt={x:0,y:0,tx:0,ty:0};!t&&!e&&addEventListener("pointermove",T=>{Kt.tx=T.clientX/innerWidth*2-1,Kt.ty=T.clientY/innerHeight*2-1},{passive:!0});let ln="";function ge(){let T=i.clientWidth||innerWidth,H=i.clientHeight||innerHeight,q=T+"x"+H;q!==ln&&(ln=q,n.setSize(T,H,!1),at=T/H,wt=at<.95,l.aspect=at,l.updateProjectionMatrix())}addEventListener("resize",ge),ge(),"ResizeObserver"in window&&new ResizeObserver(ge).observe(i);let He=a0({mobile:t}),V=o0({mobile:t}),A=!1;i.addEventListener("webglcontextlost",T=>{T.preventDefault(),A=!0,document.documentElement.classList.add("no-gl")}),i.addEventListener("webglcontextrestored",()=>{A=!1,document.documentElement.classList.remove("no-gl"),u()});let pt=0,Xt="home",Ot=0,ne=0,qt=new je;function Mt(T,H){if(A||document.hidden)return;let q=T;T=Math.min(T,.05),pt+=e?0:T,ne<240&&(ne++,q>.034&&Ot++,ne===240&&Ot>110&&s>1&&(s=1,n.setPixelRatio(1),ln="",ge())),Xt=H.active;let et=!e&&V.update(T,H.fireworks,at);if(Kt.x+=(Kt.tx-Kt.x)*.04,Kt.y+=(Kt.ty-Kt.y)*.04,H.curtain.on){He.render(n,e?1:pt,H.curtain,at,{x:Kt.x,y:-Kt.y}),et&&V.render(n);return}let Y=un[Xt],rt=e?1:.06;f.color.lerp(qt.set(Y.hemi[0]),rt),f.groundColor.lerp(qt.set(Y.hemi[1]),rt),f.intensity+=(Y.hemi[2]-f.intensity)*rt,_.color.lerp(qt.set(Y.key[0]),rt),_.intensity=Y.key[1],g.color.lerp(qt.set(Y.a[0]),rt),m.color.lerp(qt.set(Y.b[0]),rt),g.intensity=Y.a[1],m.intensity=Y.b[1],g.position.set(-4+Kt.x*3,3-Kt.y*2,3),m.position.set(4,-3,2),l.position.z=a,Bn(Xt);for(let _t in tn){let Ct=tn[_t],ot=_t===Xt;if(Ct.grow+=((ot?1:0)-Ct.grow)*(e?1:1-Math.pow(.004,T)),Ct.group.visible=Ct.grow>.015,!Ct.group.visible)continue;let bt=ot?null:[g.intensity,m.intensity,_.intensity,l.position.z,g.position.clone(),m.position.clone()],ut=H.env[_t];Ct.update(pt,{scroll:e?0:ut.scroll,pin:e?1:ut.pin,vel:e?0:H.vel,grow:Ct.grow,w:Ct.grow},e?0:T),bt&&([g.intensity,m.intensity,_.intensity,l.position.z]=bt,g.position.copy(bt[4]),m.position.copy(bt[5]))}l.position.x=Kt.x*.35,l.position.y=-Kt.y*.22,l.lookAt(0,0,0),n.render(r,l),et&&Xt==="home"&&V.render(n)}function Tt(){He.dispose(),V.dispose(),r.traverse(T=>{T.geometry?.dispose();let H=T.material;H&&(H.map?.dispose(),H.dispose())}),c?.dispose(),C.dispose(),n.dispose()}function ee(T){let H=window.requestIdleCallback||(et=>setTimeout(et,300)),q=()=>{let et=T.shift();if(!et)return;let Y=Bn(et);Y.group.visible=!1,H(q,{timeout:2500})};H(q,{timeout:2500})}return{frame:Mt,dispose:Tt,warm:ee,info:()=>({calls:n.info.render.calls,tris:n.info.render.triangles})}}function c0(i,{reduced:t,onDone:e}){let n=i.querySelector(".scratch"),s=n.querySelector(".coat"),r=n.querySelector(".glitter"),a=i.querySelector(".meter"),l=i.querySelector(".reveal-hint"),c=s.getContext("2d"),u=r.getContext("2d"),f=36,_=16,g=.9,m=new Uint8Array(f*_),x=0,w=0,y=0,v=!1,R=null,N=[],C=0,B=30,D=[];function b(){let $=c.createLinearGradient(0,0,x,w);[[0,"#8f6f39"],[.18,"#d9bd83"],[.34,"#f4e4bd"],[.5,"#bd9a5c"],[.68,"#ead5a5"],[.84,"#a78449"],[1,"#d6ba7f"]].forEach(gt=>$.addColorStop(...gt)),c.globalCompositeOperation="source-over",c.fillStyle=$,c.fillRect(0,0,x,w);for(let gt=0;gt<x*w/26;gt++)c.fillStyle=Math.random()<.5?`rgba(255,248,225,${Math.random()*.5})`:`rgba(92,66,26,${Math.random()*.35})`,c.fillRect(Math.random()*x,Math.random()*w,1,1);for(let gt=-w;gt<x;gt+=3)c.strokeStyle=`rgba(255,244,214,${Math.random()*.1})`,c.beginPath(),c.moveTo(gt,w),c.lineTo(gt+w,0),c.stroke();c.strokeStyle="rgba(94,64,22,.55)",c.lineWidth=1,c.strokeRect(10.5,10.5,x-21,w-21),c.strokeRect(15.5,15.5,x-31,w-31),c.fillStyle="#5a3a14",c.textAlign="center",c.textBaseline="middle",c.font=`400 ${Math.min(54,w*.26)}px Bristone, "Great Vibes", cursive`,c.fillText("Scratch Here",x/2,w/2-4),c.font="500 10px Jost, sans-serif",c.fillText("W I T H   Y O U R   F I N G E R   O R   M O U S E",x/2,w/2+Math.min(40,w*.2))}function I($,gt){c.globalCompositeOperation="destination-out",c.strokeStyle="#000",c.lineCap=c.lineJoin="round",c.lineWidth=B*2,c.beginPath(),c.moveTo($.x,$.y),c.lineTo(gt.x+.1,gt.y+.1),c.stroke()}function O($,gt){let at=Math.max(1,Math.ceil(Math.hypot(gt.x-$.x,gt.y-$.y)/(B*.5)));for(let Et=0;Et<=at;Et++){let Wt=$.x+(gt.x-$.x)*Et/at,re=$.y+(gt.y-$.y)*Et/at;for(let xt=0;xt<_;xt++)for(let Zt=0;Zt<f;Zt++){let le=xt*f+Zt;m[le]||Math.hypot((Zt+.5)/f*x-Wt,(xt+.5)/_*w-re)<=B&&(m[le]=1,y++)}}let wt=y/m.length;a.firstElementChild.style.transform=`scaleX(${Math.min(1,wt/g)})`,a.setAttribute("aria-valuenow",Math.round(wt*100)),wt>.04&&(l.textContent=Math.round(wt*100)+"% revealed"),wt>=g&&Q()}function G($,gt,at,wt){if(!t){for(let Et=0;Et<at&&N.length<320;Et++){let Wt=Math.random()*Math.PI*2,re=wt?2+Math.random()*7:.3+Math.random()*1.4;N.push({x:$+20,y:gt+90,vx:Math.cos(Wt)*re,vy:Math.sin(Wt)*re*(wt?.7:1)-(wt?1.5:.4),l:1,d:wt?.011:.028,s:1+Math.random()*(wt?3.4:2.2),p:Math.random()*6})}C||(C=requestAnimationFrame(Z))}}function Z(){u.clearRect(0,0,r.width,r.height),N=N.filter($=>($.l-=$.d)>0);for(let $ of N){$.x+=$.vx,$.y+=$.vy,$.vx*=.96,$.vy=$.vy*.96+.07,$.p+=.35;let gt=Math.abs(Math.sin($.p)),at=$.s*(.5+gt);u.fillStyle=`rgba(255,${214+gt*35|0},${140+gt*90|0},${$.l})`,u.beginPath(),u.moveTo($.x,$.y-at*1.6),u.lineTo($.x+at*.45,$.y),u.lineTo($.x,$.y+at*1.6),u.lineTo($.x-at*.45,$.y),u.fill(),u.fillRect($.x-at,$.y-.5,at*2,1)}C=N.length?requestAnimationFrame(Z):0}function Q(){if(!v){v=!0,i.classList.add("done");for(let $=0;$<7;$++)G(x*($+.5)/7,w*(.35+Math.random()*.3),28,!0);a.setAttribute("aria-valuenow",100),e()}}let ht=$=>{let gt=s.getBoundingClientRect();return{x:$.clientX-gt.left,y:$.clientY-gt.top}},W=!1,J=$=>{if(v||!(W||$.pointerType==="mouse"))return;let gt=ht($),at=R||gt;I(at,gt),O(at,gt),D.push([at.x/x,at.y/w,gt.x/x,gt.y/w]),R=gt,G(gt.x,gt.y,3)};s.addEventListener("pointerdown",$=>{W=!0,R=null,s.setPointerCapture($.pointerId),J($)}),s.addEventListener("pointermove",J),["pointerup","pointercancel","pointerleave"].forEach($=>s.addEventListener($,()=>{W=!1,R=null})),i.querySelector(".sr-reveal").addEventListener("click",Q);function st(){let $=s.getBoundingClientRect();if(!$.width||Math.abs($.width-x)<2&&Math.abs($.height-w)<2)return;x=n.clientWidth,w=n.clientHeight,B=Math.max(24,Math.min(36,x*.065));let gt=Math.min(devicePixelRatio||1,2);s.width=x*gt,s.height=w*gt,c.setTransform(gt,0,0,gt,0,0),r.width=x+40,r.height=w+180,v||(b(),D.forEach(([at,wt,Et,Wt])=>I({x:at*x,y:wt*w},{x:Et*x,y:Wt*w})))}st(),addEventListener("resize",st),document.fonts?.ready.then(()=>{!v&&!y&&b()})}var Pd=["#ffc94d","#ff2d6f","#ff7a2a","#a05cff","#2fd0e8","#3ddc84","#fff1cc","#e21b3c","#ff8fd0"],h0=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Ri=(i,t)=>i+Math.random()*(t-i),eh=null;function u0(){if(eh)return eh;let i=document.createElement("canvas");i.className="party",i.setAttribute("aria-hidden","true"),document.body.appendChild(i);let t=i.getContext("2d"),e=innerWidth<768,n=0,s=0,r=0,a=performance.now(),l=0,c=[],u=[],f=[0,0],_=()=>{let B=Math.min(devicePixelRatio||1,e?1.6:1.5);n=i.clientWidth,s=i.clientHeight,i.width=n*B,i.height=s*B,t.setTransform(B,0,0,B,0,0)};_(),addEventListener("resize",_);let g=[0,.55,1.35,2.3,3.5,4.8],m=0;function x(B){let D=e?38:74,b=e?3:4,I=innerHeight,O=e?.56:1;[0,1].forEach(G=>{let Z=G?-1:1,Q=G?n-26:26,ht=I-40;f[G]=1;for(let W=0;W<D;W++){let J=Math.random(),st=J<.09?Ri(1.6,2.2):J<.38?Ri(.5,.7):Ri(.85,1.15),$=Ri(48,86)*Math.PI/180,gt=I*Ri(1.2,2.25)*(.65+.35*Math.min(st,1.2))*(B>3?.85:1),at=Math.random();c.push({x:Q,y:ht+Ri(0,26),wait:Ri(0,.26),vx:Math.cos($)*gt*Z*O,vy:-Math.sin($)*gt,z:st,w:(at<.2?4.5:Ri(9,15))*(e?.8:1),h:(at<.2?Ri(21,31):Ri(12,20))*(e?.8:1),round:at>.9,c:h0(Pd[Math.random()*Pd.length|0]),foil:Math.random()<.26,ax:Ri(0,6.3),ay:Ri(0,6.3),az:Ri(0,6.3),wx:Ri(-4.5,4.5),wy:Ri(-3.5,3.5),wz:Ri(-2,2),term:Ri(55,105),t:0,life:Ri(6.5,9.5)})}for(let W=0;W<b;W++){let J=Ri(57,82)*Math.PI/180,st=I*Ri(1.3,1.95);u.push({x:Q,y:ht,vx:Math.cos(J)*st*Z*O,vy:-Math.sin(J)*st,wait:Ri(0,.22),c:h0(Pd[Math.random()*Pd.length|0]),foil:Math.random()<.4,w:e?5.5:7.5,len:(e?105:150)+Ri(0,70),hist:[],ph:Ri(0,6.3),term:Ri(70,115),t:0,life:Ri(7,9.5)})}})}let w=(B,D,b,I)=>`rgba(${Math.min(255,B[0]*D+b)|0},${Math.min(255,B[1]*D+b)|0},${Math.min(255,B[2]*D+b)|0},${I})`;function y(B){let D=B?-1:1,b=f[B],I=Math.min(1,l*5)*Math.min(1,Math.max(0,7-l));if(I<=0)return;t.save(),t.globalAlpha=I,t.translate(B?n-16:16,innerHeight-6),t.scale(D,1),t.rotate(.62),t.translate(0,b*10);let O=t.createLinearGradient(-18,0,20,0);O.addColorStop(0,"#6d4a1c"),O.addColorStop(.45,"#fbe7ae"),O.addColorStop(1,"#8a6128"),t.beginPath(),t.moveTo(0,22),t.lineTo(-19,-50),t.quadraticCurveTo(0,-41,19,-50),t.closePath(),t.fillStyle=O,t.fill(),t.save(),t.clip(),t.strokeStyle="#9d1535",t.lineWidth=6;for(let G=-48;G<40;G+=17)t.beginPath(),t.moveTo(-26,G+10),t.lineTo(26,G-10),t.stroke();if(t.restore(),t.beginPath(),t.ellipse(0,-50,19,6,0,0,7),t.fillStyle="#3a0a14",t.fill(),t.strokeStyle="#f6dc9c",t.lineWidth=2,t.stroke(),b>.35){let G=t.createRadialGradient(0,-56,0,0,-56,56*b);G.addColorStop(0,`rgba(255,246,214,${b})`),G.addColorStop(1,"rgba(255,180,80,0)"),t.fillStyle=G,t.beginPath(),t.arc(0,-56,56*b,0,7),t.fill()}t.restore()}function v(B){let D=Math.min(.05,(B-a)/1e3);for(a=B,l+=D;m<g.length&&l>=g[m];)x(m++);let b=innerHeight*1.9;t.clearRect(0,0,n,s);for(let I=c.length-1;I>=0;I--){let O=c[I];if(O.wait>0){O.wait-=D;continue}O.t+=D;let G=Math.cos(O.ax),Z=Math.sin(O.ax),Q=Math.cos(O.ay),ht=Math.sin(O.ay),W=Math.cos(O.az),J=Math.sin(O.az),st=W*ht*G+J*Z,$=J*ht*G-W*Z,gt=Q*G;if(O.vy<0){O.vy+=b*D;let ce=Math.exp(-1.3*D);O.vx*=ce,O.vy*=ce}else O.vy+=(O.term*(.55+1.6*(1-Math.abs($)))-O.vy)*Math.min(1,3*D),O.vx+=(st*$*160-O.vx)*Math.min(1,1.8*D);if(O.x+=O.vx*D*(.7+.3*Math.min(O.z,1.3)),O.y+=O.vy*D,O.ax+=O.wx*D,O.ay+=O.wy*D,O.az+=O.wz*D,O.y>s+40||O.t>O.life){c.splice(I,1);continue}let at=Math.min(1,(O.life-O.t)/.8)*(O.z<.75?.7:O.z>1.55?.6:1),wt=Math.abs(st*.28-$*.72+gt*.63),Et=O.foil?Math.pow(Math.abs(st*.16-$*.42+gt*.9),12)*255:0;t.fillStyle=w(O.c,.45+(O.foil?.55:.72)*wt,Et,at);let Wt=O.w/2*O.z,re=O.h/2*O.z,xt=W*Q*Wt,Zt=J*Q*Wt,le=(W*ht*Z-J*G)*re,me=(J*ht*Z+W*G)*re;t.beginPath(),O.round?t.ellipse(O.x,O.y,Math.max(.6,Math.hypot(xt,Zt)),Math.max(.6,Math.hypot(le,me)),Math.atan2(Zt,xt),0,7):(t.moveTo(O.x-xt-le,O.y-Zt-me),t.lineTo(O.x+xt-le,O.y+Zt-me),t.lineTo(O.x+xt+le,O.y+Zt+me),t.lineTo(O.x-xt+le,O.y-Zt+me)),t.fill()}for(let I=u.length-1;I>=0;I--){let O=u[I];if(O.wait>0){O.wait-=D;continue}if(O.t+=D,O.vy<0){O.vy+=b*D;let st=Math.exp(-1.6*D);O.vx*=st,O.vy*=st}else O.vy+=(O.term-O.vy)*Math.min(1,2.5*D),O.vx+=(Math.sin(O.t*1.7+O.ph)*70-O.vx)*Math.min(1,2*D);O.x+=O.vx*D,O.y+=O.vy*D,O.hist.unshift([O.x,O.y]);let G=0,Z=O.hist.length;for(let st=1;st<O.hist.length;st++)if(G+=Math.hypot(O.hist[st][0]-O.hist[st-1][0],O.hist[st][1]-O.hist[st-1][1]),G>O.len){Z=st+1;break}if(O.hist.length=Z,O.y>s+O.len||O.t>O.life){u.splice(I,1);continue}let Q=[O.hist[0]],ht=0;for(let st=1;st<O.hist.length;st++)ht+=Math.hypot(O.hist[st][0]-O.hist[st-1][0],O.hist[st][1]-O.hist[st-1][1]),ht>=9&&(Q.push(O.hist[st]),ht=0);if(Q.length<3)continue;let W=Math.min(1,(O.life-O.t)/.8),J=null;for(let st=0;st<Q.length;st++){let $=Q[Math.max(0,st-1)],gt=Q[Math.min(Q.length-1,st+1)],at=gt[0]-$[0],wt=gt[1]-$[1],Et=Math.hypot(at,wt)||1,Wt=-wt/Et,re=at/Et,xt=Math.sin(st*.55-O.t*5+O.ph)*5.5,Zt=st*.5+O.t*3+O.ph,le=Math.cos(Zt),me=Q[st][0]+Wt*xt,ce=Q[st][1]+re*xt,Se=O.w/2*(.25+.75*Math.abs(le)),rn=[me+Wt*Se,ce+re*Se,me-Wt*Se,ce-re*Se];J&&(t.fillStyle=w(O.c,le>0?.75+.45*le:.42-.2*le,O.foil?Math.pow(Math.abs(le),10)*190:0,W*(1-st/Q.length*.25)),t.beginPath(),t.moveTo(J[0],J[1]),t.lineTo(rn[0],rn[1]),t.lineTo(rn[2],rn[3]),t.lineTo(J[2],J[3]),t.fill()),J=rn}}y(0),y(1),f[0]*=Math.exp(-6*D),f[1]*=Math.exp(-6*D),c.length||u.length||m<g.length?r=requestAnimationFrame(v):R()}function R(){i.isConnected&&(cancelAnimationFrame(r),removeEventListener("resize",_),i.remove(),eh=null)}r=requestAnimationFrame(v);let N=!1;function C(){N||(N=!0,i.style.transition="opacity .7s",i.style.opacity=0,setTimeout(()=>{i.isConnected&&R()},750))}return eh={stop:R,leave:C,count:()=>c.length+u.length},eh}var Dl={home:{name:"Rathore Residence",sub:"Mehmoodabad (area)",ll:[24.8527,67.073],color:"#ffd36b"},barat:{name:"Forever Banquet",sub:"Barat, 11 January",ll:[24.8198,67.1497],color:"#ff5c84"},walima:{name:"Prism Banquet",sub:"Walima, 13 January",ll:[24.8092941,67.1509905],color:"#8fc4ff"}},d0=(i,t,e)=>`https://tile.openstreetmap.org/${i}/${t}/${e}.png`,f0=[i=>`https://router.project-osrm.org/route/v1/driving/${i}?overview=full&geometries=geojson`,i=>`https://routing.openstreetmap.de/routed-car/route/v1/driving/${i}?overview=full&geometries=geojson`];var g0=14,p0=256*2**g0,ZS="http://www.w3.org/2000/svg",m0=([i,t])=>{let e=Math.sin(i*Math.PI/180);return[(t+180)/360*p0,(.5-Math.log((1+e)/(1-e))/(4*Math.PI))*p0]},Lp=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ip=(i,t,e)=>{let n=Lp((e-i)/(t-i));return n*n*(3-2*n)},ro=(i,t,e)=>i+(t-i)*e,Dp={home:.045,barat:.535,walima:.965},JS={barat:[.13,.47],walima:[.66,.9]};function _0(i,{reduced:t}){let e=It=>i.querySelector(It),n=e(".v-stage"),s=e(".world"),r=e(".tiles"),a=e(".routes"),l=e(".tags"),c=e(".v-note"),u=e(".v-hint"),f=[...i.querySelectorAll(".vcard")],_=[...i.querySelectorAll(".v-tabs button")],g=Object.fromEntries(Object.entries(Dl).map(([It,Ft])=>[It,m0(Ft.ll)])),m=g.home.map(Math.floor),x=Object.fromEntries(Object.entries(g).map(([It,Ft])=>[It,[Ft[0]-m[0],Ft[1]-m[1]]])),w=Object.entries(Dl).map(([It,Ft])=>{let it=document.createElement("i");it.style.cssText=`position:absolute;left:${x[It][0]}px;top:${x[It][1]}px;width:0;height:0`,s.appendChild(it);let vt=document.createElement("div");return vt.className="tag",vt.style.setProperty("--c",Ft.color),vt.innerHTML=`<i></i><span>${Ft.name}<small>${Ft.sub}</small></span>`,l.appendChild(vt),{k:It,anchor:it,tag:vt}}),y=(It,Ft)=>{let it=document.createElementNS(ZS,It);for(let vt in Ft)it.setAttribute(vt,Ft[vt]);return a.appendChild(it),it};a.setAttribute("width",1),a.setAttribute("height",1);let v={};function R(It,Ft){let it="M"+Ft.map(De=>De[0].toFixed(1)+" "+De[1].toFixed(1)).join("L"),vt=Dl[It].color,At=De=>{let K=y("path",{d:it,class:De});return K.style.setProperty("--c",vt),K},Vt=At("bed"),zt=At("halo"),Ee=At("core"),de=At("hot"),Fe=Ee.getTotalLength(),Ge=Array.from({length:7},()=>{let De=y("circle",{r:4,class:"head"});return De.style.setProperty("--c",vt),De});v[It]={pts:Ft,L:Fe,bed:Vt,halo:zt,core:Ee,hot:de,dots:Ge,drawn:-1}}let N=new Set,C=0,B=0;function D(It){let Ft=document.createElement("canvas");Ft.width=Ft.height=256;let it=Ft.getContext("2d",{willReadFrequently:!0});it.drawImage(It,0,0,256,256);try{let vt=it.getImageData(0,0,256,256),At=vt.data;for(let Vt=0;Vt<At.length;Vt+=4){let zt=At[Vt],Ee=At[Vt+1],de=At[Vt+2],Fe=Math.max(zt,Ee,de),Ge=Math.min(zt,Ee,de),De=(zt*3+Ee*6+de)/10,K;if(Ge>250)K=[112,76,68];else if(de-zt>22&&de>170)K=[19,26,50];else if(zt>222&&Fe-Ge>46)K=[186,134,80];else if(De<150){let un=1-De/150;K=[74+un*120,52+un*100,52+un*86]}else if(Ee>zt+8)K=[30,30,22];else{let un=Math.max(0,242-De)*.55;K=[32+un,13+un*.6,20+un*.65]}At[Vt]=K[0],At[Vt+1]=K[1],At[Vt+2]=K[2]}it.putImageData(vt,0,0)}catch{Ft.classList.add("raw")}return Ft}function b(It,Ft,it,vt,At){let Vt=Math.floor((m[0]+It-it)/256),zt=Math.floor((m[0]+It+it)/256),Ee=Math.floor((m[1]+Ft-vt)/256),de=Math.floor((m[1]+Ft+At)/256);for(let Fe=Vt;Fe<=zt;Fe++)for(let Ge=Ee;Ge<=de;Ge++){let De=Fe+"/"+Ge;if(N.has(De))continue;N.add(De);let K=new Image;K.alt="",K.crossOrigin="anonymous",K.onload=()=>{let un=D(K);un.style.left=Fe*256-m[0]+"px",un.style.top=Ge*256-m[1]+"px",r.appendChild(un),B++,requestAnimationFrame(()=>requestAnimationFrame(()=>un.classList.add("in")))},K.onerror=()=>{++C===6&&!B&&(c.textContent="The street map could not be loaded. Use Open in Google Maps for directions.")},K.src=d0(g0,Fe,Ge)}}let I=([It,Ft])=>{let it=m0([Ft,It]);return[it[0]-m[0],it[1]-m[1]]};async function O(It){let Ft=[Dl.home.ll,Dl[It].ll].map(vt=>vt[1]+","+vt[0]).join(";"),it="route:"+Ft;try{let vt=JSON.parse(localStorage.getItem(it));if(vt?.length>2)return vt}catch{}for(let vt of f0)try{let At=new AbortController,Vt=setTimeout(()=>At.abort(),8e3),zt=await fetch(vt(Ft),{signal:At.signal});clearTimeout(Vt);let Ee=(await zt.json()).routes?.[0]?.geometry?.coordinates;if(Ee?.length>2){try{localStorage.setItem(it,JSON.stringify(Ee))}catch{}return Ee}}catch{}return null}let G=!1,Z=!0;async function Q(){if(!G){G=!0;for(let It of["barat","walima"]){let Ft=await O(It);Ft?(R(It,Ft.map(I)),Z=!0,t&&Se()):c.textContent||(c.textContent="Live route unavailable. Use Open in Google Maps for directions.")}}}let ht=0,W=0,J=()=>ht>=900,st=()=>{ht=n.clientWidth,W=t?e(".map").clientHeight:n.clientHeight,Z=!0};addEventListener("resize",st),st();function $(It){let Ft=It.flatMap(Fe=>v[Fe]?.pts??[x[Fe]]).concat([x.home]),it=Ft.map(Fe=>Fe[0]),vt=Ft.map(Fe=>Fe[1]),At=(Math.min(...it)+Math.max(...it))/2,Vt=(Math.min(...vt)+Math.max(...vt))/2,zt=J()?ht-560:ht-90,Ee=J()?W*.56:W*.32,de=Lp(Math.min(zt/Math.max(200,Math.max(...it)-Math.min(...it)),Ee/Math.max(200,(Math.max(...vt)-Math.min(...vt))*.72)),.22,1.2);return{x:At,y:Vt,s:de,tilt:36,ax:J()?-230:0,ay:J()?W*.04:-W*.05}}let gt=(It,Ft,it)=>({x:It[0],y:It[1],s:Ft,tilt:it,ax:J()?-220:0,ay:J()?W*.06:-W*.1}),at=(It,Ft,it)=>({x:ro(It.x,Ft.x,it),y:ro(It.y,Ft.y,it),s:Math.exp(ro(Math.log(It.s),Math.log(Ft.s),it)),tilt:ro(It.tilt,Ft.tilt,it),ax:ro(It.ax,Ft.ax,it),ay:ro(It.ay,Ft.ay,it)}),wt=(It,Ft)=>{let it=v[It];if(!it)return[ro(x.home[0],x[It][0],Ft),ro(x.home[1],x[It][1],Ft)];let vt=it.core.getPointAtLength(it.L*Ft);return[vt.x,vt.y]};function Et(It,Ft,it){let[vt,At]=JS[It],Vt=Lp((it-vt)/(At-vt)),zt=Vt*Vt*(3-2*Vt),Ee=gt(wt(It,zt),J()?1.05:.86,52);return{go:zt,cam:at(at(Ft,Ee,Ip(vt-.06,vt+.07,it)),$([It]),Ip(At-.07,At+.02,it))}}function Wt(It){let Ft=gt(x.home,J()?1.25:1.05,46);if(It<.585){let vt=Et("barat",Ft,It);return{cam:vt.cam,go:{barat:vt.go,walima:0}}}let it=Et("walima",at($(["barat"]),$(["barat","walima"]),Ip(.585,.64,It)),It);return{cam:it.cam,go:{barat:1,walima:it.go}}}function re(It,Ft,it){let vt=v[It];if(!vt)return;let At=vt.L*Ft;if(Math.abs(At-vt.drawn)>.3){vt.drawn=At;for(let zt of[vt.halo,vt.core])zt.style.strokeDasharray=`${At} ${vt.L+40}`,zt.style.visibility=At>1?"visible":"hidden";let Vt=Math.min(110,At);vt.hot.style.strokeDasharray=`0 ${At-Vt} ${Vt} ${vt.L+40}`,vt.hot.style.visibility=At>1&&Ft<.999?"visible":"hidden"}vt.dots.forEach((Vt,zt)=>{let Ee=zt===0?At:At?(it*150+zt*vt.L/6)%Math.max(1,At):0,de=vt.core.getPointAtLength(Ee);Vt.setAttribute("cx",de.x),Vt.setAttribute("cy",de.y),Vt.style.visibility=At>1&&!(zt===0&&Ft>=.999)?"visible":"hidden"})}function xt(It){for(let Ft in v){let it=v[Ft],vt=1/It;it.bed.style.strokeWidth=5*vt+"px",it.halo.style.strokeWidth=17*vt+"px",it.core.style.strokeWidth=4*vt+"px",it.hot.style.strokeWidth=4.5*vt+"px",it.dots.forEach((At,Vt)=>{At.setAttribute("r",(Vt?3:7.5)*vt),At.style.strokeWidth=(Vt?3:7)*vt+"px"})}}function Zt(It){s.style.transform=`translate(${It.ax}px,${It.ay}px) rotateX(${It.tilt}deg) scale(${It.s}) translate(${-It.x}px,${-It.y}px)`,xt(It.s);let Ft=(ht*.85+Math.abs(It.ax))/It.s,it=W*1.15/It.s,vt=W*.72/It.s;b(It.x,It.y,Math.min(Ft,2300),Math.min(it,2e3),Math.min(vt,1300))}function le(It){let Ft=n.getBoundingClientRect();for(let it of w){let vt=it.anchor.getBoundingClientRect(),At=vt.left-Ft.left,Vt=vt.top-Ft.top;it.tag.style.transform=`translate(${At.toFixed(1)}px,${Vt.toFixed(1)}px)`,it.tag.classList.toggle("left",At>ht-190||it.k==="home"&&At>175),it.tag.style.opacity=Vt>W-96||Vt<40?0:1,it.tag.classList.toggle("dest",it.k===It),it.tag.querySelector("span").style.top=it.k==="walima"?"2px":it.k==="barat"?"-46px":"-24px"}}let me=null;function ce(It){It!==me&&(me=It,f.forEach(Ft=>Ft.classList.toggle("on",Ft.dataset.card===It)))}function Se(){Zt($(["barat","walima"])),re("barat",1,0),re("walima",1,0),requestAnimationFrame(()=>le(null))}t&&(i.classList.add("static"),st(),new IntersectionObserver((It,Ft)=>{It[0].isIntersecting&&(Ft.disconnect(),Q(),Se())},{rootMargin:"400px"}).observe(i),addEventListener("resize",Se));let rn=-1,Oe="";return{load:Q,update(It,Ft){if(t)return;let{cam:it,go:vt}=Wt(It);(Math.abs(It-rn)>5e-5||Z)&&(rn=It,Z=!1,Zt(it),le(It<.09?"home":It>.45&&It<.6?"barat":It>.88?"walima":null),u.style.opacity=It<.1?1:0),re("barat",vt.barat,Ft),re("walima",vt.walima,Ft),ce(It<.095?"home":It>.475&&It<.6?"barat":It>.905?"walima":null);let At=It<.11?"home":It<.61?"barat":"walima";At!==Oe&&(Oe=At,_.forEach(Vt=>Vt.dataset.leg===At?Vt.setAttribute("aria-current","true"):Vt.removeAttribute("aria-current")))},info:()=>({legs:Object.keys(v),tiles:N.size,shown:B,drawn:0})}}var ao={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,G5:783.99},v0=[["C3",["C4","E4","G4","C5","G4","E4"],["E5","G5","D5","C5"]],["G3",["B3","D4","G4","B4","G4","D4"],["D5","B4","G4","D5"]],["A3",["A3","C4","E4","A4","E4","C4"],["C5","E5","A4","E5"]],["F3",["A3","C4","F4","A4","F4","C4"],["A4","C5","F4","C5"]]],ai,pa,Ld,Ba=!1,Dd,Oa=0,Np=0,Tr,Up=!1,Id=60/62;function $S(){let i=ai.sampleRate*3.6,t=ai.createBuffer(2,i,ai.sampleRate);for(let n=0;n<2;n++){let s=t.getChannelData(n);for(let r=0;r<i;r++)s[r]=(Math.random()*2-1)*Math.pow(1-r/i,2.6)}let e=ai.createConvolver();return e.buffer=t,e}function nh(i,t,e,n=2.6){let s=ai.createGain();s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(e,t+.012),s.gain.exponentialRampToValueAtTime(8e-4,t+n);let r=ai.createBiquadFilter();r.type="lowpass",r.frequency.value=2600,[[1,"sine",1],[2,"sine",.32],[3,"triangle",.08],[4,"sine",.05]].forEach(([a,l,c])=>{let u=ai.createOscillator(),f=ai.createGain();u.type=l,u.frequency.value=i*a,f.gain.value=c,u.connect(f).connect(s),u.start(t),u.stop(t+n+.1)}),s.connect(r),r.connect(pa),r.connect(Ld)}function KS(i,t,e){let n=ai.createGain();n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(.045,t+e*.35),n.gain.linearRampToValueAtTime(0,t+e+.8);let s=ai.createBiquadFilter();s.type="lowpass",s.frequency.value=900,i.forEach(r=>[-4,4].forEach(a=>{let l=ai.createOscillator();l.type="sawtooth",l.frequency.value=r,l.detune.value=a;let c=ai.createGain();c.gain.value=.35,l.connect(c).connect(s),l.start(t),l.stop(t+e+1)})),s.connect(n),n.connect(pa),n.connect(Ld)}function jS(){for(;Oa<ai.currentTime+1.2;){let i=Math.floor(Np/6)%v0.length,t=Np%6,[e,n,s]=v0[i];t===0&&(nh(ao[e]/2,Oa,.2,4),nh(ao[e],Oa,.14,4),KS([ao[e],ao[n[1]],ao[n[2]]],Oa,Id*6),(i%2===0||Math.random()<.5)&&nh(ao[s[Math.floor(Math.random()*s.length)]],Oa+Id*.5,.11,3.4)),nh(ao[n[t]],Oa,.09+(t===0?.03:0)+Math.random()*.015),t===3&&Math.random()<.55&&nh(ao[s[Math.floor(Math.random()*s.length)]],Oa+Id*.25,.08,3),Oa+=Id,Np++}}function Fp(){Tr&&(Tr.setAttribute("aria-pressed",String(Ba)),Tr.setAttribute("aria-label",Ba?"Mute music":"Play music"),Tr.classList.toggle("off",!Ba))}function x0(){if(!ai){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ai=new i,pa=ai.createGain(),pa.gain.value=0,pa.connect(ai.destination),Ld=$S();let t=ai.createGain();t.gain.value=.9,Ld.connect(t).connect(pa)}ai.resume(),Ba=!0,Oa=ai.currentTime+.15,Dd||(Dd=setInterval(jS,250)),pa.gain.cancelScheduledValues(ai.currentTime),pa.gain.setTargetAtTime(.55,ai.currentTime,1.4),Fp()}function QS(){Ba=!1,Fp(),ai&&(pa.gain.cancelScheduledValues(ai.currentTime),pa.gain.setTargetAtTime(0,ai.currentTime,.25),setTimeout(()=>{Ba||(clearInterval(Dd),Dd=0,ai.suspend())},1200))}function y0(){return Tr=document.createElement("button"),Tr.type="button",Tr.className="music-btn off",Tr.hidden=!0,Tr.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9.5v5h4l5 4v-13l-5 4z"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="x" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/></svg>',document.body.appendChild(Tr),Fp(),Tr.addEventListener("click",()=>{Up=!0,Ba?QS():x0()}),document.addEventListener("visibilitychange",()=>{document.hidden?Ba&&ai.suspend():Ba&&ai&&ai.resume()}),{start(){Tr.hidden=!1,Up||(Up=!0,x0())}}}var t1=y0(),{gsap:Di}=S0(),{ScrollTrigger:ga}=w0();Di.registerPlugin(ga);var ah=document,Zr=ah.documentElement,Ln=(i,t=ah)=>t.querySelector(i),ji=(i,t=ah)=>[...t.querySelectorAll(i)],ws=matchMedia("(prefers-reduced-motion: reduce)").matches,Vp=matchMedia("(hover:hover) and (pointer:fine)").matches,e1=matchMedia("(max-width: 899px)").matches||!Vp;history.scrollRestoration="manual";scrollTo(0,0);ga.config({ignoreMobileResize:!0});var os=null;if(!ws){let i=()=>os.targetScroll-os.animatedScroll;os=new fh({lerp:.09,wheelMultiplier:.85,syncTouch:!Vp,syncTouchLerp:.085,touchInertiaExponent:1.4,virtualScroll:t=>{let e=innerHeight*.5,n=i();return t.deltaY=Math.max(-140,Math.min(140,t.deltaY)),Math.sign(n)===Math.sign(t.deltaY)&&Math.abs(n)>e&&(t.deltaY=Math.sign(t.deltaY)),!0}}),os.on("scroll",ga.update),Di.ticker.add(t=>os.raf(t*1e3)),Di.ticker.lagSmoothing(0),os.stop()}var n1=[["Mehndi","2027-01-09T19:00:00+05:00"],["Barat","2027-01-11T19:00:00+05:00"],["Walima","2027-01-13T20:00:00+05:00"]];function U0(){let i=Date.now(),t=n1.find(n=>new Date(n[1])>i),e=t?new Date(t[1])-i:0;Ln("#cd-label").textContent=t?"Counting down to the "+t[0]:"Thank you for celebrating with us",[["d",864e5],["h",36e5],["m",6e4],["s",1e3]].forEach(([n,s])=>{let r=Math.floor(e/s);e-=r*s,Ln("#cd-"+n).textContent=String(r).padStart(2,"0")})}U0();setInterval(U0,1e3);var T0=i=>i.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";ji("[data-cal]").forEach(i=>{let t=new Date(i.dataset.start),e=new Date(+t+i.dataset.hours*36e5);i.href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(i.dataset.title)+"&dates="+T0(t)+"/"+T0(e)+"&location="+encodeURIComponent(i.dataset.loc)});Vp&&!ws&&ji(".shot").forEach(i=>{i.addEventListener("pointermove",t=>{let e=i.getBoundingClientRect();i.style.setProperty("--ry",((t.clientX-e.left)/e.width-.5)*6+"deg"),i.style.setProperty("--rx",(.5-(t.clientY-e.top)/e.height)*5+"deg")}),i.addEventListener("pointerleave",()=>{i.style.setProperty("--rx","0deg"),i.style.setProperty("--ry","0deg")})});var Fd=ji(".shot img"),ma=Ln("#box"),Od=Ln("#box-img"),co=0,F0=null;function Fl(i,t=0){co=(i+Fd.length)%Fd.length,Od.src=Fd[co].getAttribute("src"),Od.alt=Fd[co].alt,ws||Di.fromTo(Od,{opacity:0,x:t*36,scale:t?1:.94},{opacity:1,x:0,scale:1,duration:.55,ease:"power2.out",overwrite:!0})}function Gp(){let i=()=>{ma.hidden=!0,os?.start(),Zr.style.overflow="",F0?.focus({preventScroll:!0})};ws?i():Di.to(Od,{scale:.94,opacity:0,duration:.28,ease:"power2.in",onComplete:i})}ji(".shot").forEach(i=>i.addEventListener("click",()=>{F0=i,ma.hidden=!1,os?.stop(),Zr.style.overflow="hidden",Fl(+i.dataset.shot),Ln(".box-x").focus()}));Ln(".box-x").onclick=Gp;Ln(".box-p").onclick=()=>Fl(co-1,-1);Ln(".box-n").onclick=()=>Fl(co+1,1);ma.addEventListener("click",i=>{i.target===ma&&Gp()});var O0=0;ma.addEventListener("touchstart",i=>O0=i.touches[0].clientX,{passive:!0});ma.addEventListener("touchend",i=>{let t=i.changedTouches[0].clientX-O0;Math.abs(t)>50&&Fl(co+(t<0?1:-1),t<0?1:-1)});addEventListener("keydown",i=>{if(!ma.hidden&&(i.key==="Escape"&&Gp(),i.key==="ArrowLeft"&&Fl(co-1,-1),i.key==="ArrowRight"&&Fl(co+1,1),i.key==="Tab")){let t=ji("button",ma),e=t.indexOf(ah.activeElement);i.preventDefault(),t[(e+(i.shiftKey?-1:1)+t.length)%t.length].focus()}});var hE=Ln(".env"),Do=Ln(".letter"),sh=Ln(".wax"),E0=!1;function i1(){if(E0)return;E0=!0,Do.removeAttribute("aria-hidden"),sh.tabIndex=-1;let i=()=>{Ln(".env-hint").style.visibility="hidden",ga.refresh()};if(ws){Di.set([sh,".env-flap",".env-front",".env-back"],{autoAlpha:0}),Di.set(Do,{y:0,clipPath:"none",zIndex:5}),i();return}let t=(Do.offsetHeight-Ln(".env-back").offsetHeight)/2;Di.timeline({onComplete:i}).to(sh,{scale:1.12,duration:.22,ease:"power1.out"}).to(sh,{scale:.7,autoAlpha:0,y:18,duration:.4,ease:"power2.in"}).to(".env-flap",{rotateX:178,duration:1,ease:"power2.inOut"},"-=.1").set(".env-flap",{zIndex:0},"-=.45").to(Do,{y:0,clipPath:`inset(0px 0px ${Math.round(t)}px 0px round 6px)`,duration:1.05,ease:"power2.inOut"},"-=.35").set(Do,{zIndex:5}).to(Do,{clipPath:"inset(-80px -80px -80px -80px round 6px)",duration:.8,ease:"power2.out"}).to([".env-back",".env-front",".env-flap"],{y:t*.75,autoAlpha:0,duration:.9,ease:"power2.in"},"<-.1").fromTo(Do,{scale:.965},{scale:1,duration:.9,ease:"power2.out"},"<").fromTo(ji(".letter > *"),{opacity:0,y:14},{opacity:1,y:0,stagger:.12,duration:.8,ease:"power2.out"},"<.05")}sh.addEventListener("click",i1);var Xd=Ln("#date"),Bp=Ln(".nav"),ho=!1,uo=!1,s1=()=>Math.round(Xd.getBoundingClientRect().top+scrollY);function B0(i){uo!==i&&(uo=i,Zr.classList.toggle("locked",i),i?os?.stop():os?.start())}var z0=i=>{uo&&i.cancelable&&i.preventDefault()};addEventListener("touchmove",z0,{passive:!1});addEventListener("wheel",z0,{passive:!1});addEventListener("keydown",i=>{uo&&["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(i.key)&&!(i.key===" "&&i.target.closest("button"))&&i.preventDefault()});function r1(){if(ho||!Zr.classList.contains("opened"))return;let i=s1();!uo&&scrollY>=i-4?(os?.scrollTo(i,{immediate:!0,force:!0}),scrollTo(0,i),B0(!0)):uo&&Math.abs(scrollY-i)>2&&scrollTo(0,i)}var kd=null;c0(Xd,{reduced:ws,onDone(){ho||(Fs.calm=.5,Fs.calmY=.52,lo.fireworks.volley++,ws||(kd=u0()),ho=!0,B0(!1),Bp.classList.add("show"),Gd="",ga.refresh())}});var Uo={},No={home:{scroll:0,pin:1},mehndi:{scroll:0,pin:0},barat:{scroll:0,pin:0},walima:{scroll:0,pin:0}};function A0(i,t,e){let n=i.dataset.env,s=r=>ji(r,i);t.fromTo(s(".neon-arch"),{"--draw":0},{"--draw":1,duration:.75,ease:"power1.inOut"},0),n==="mehndi"?t.fromTo(s(".st-wash"),{opacity:.2,scale:.6},{opacity:1,scale:1.1,duration:.8},0).fromTo(s(".photo"),{y:54,scale:.93},{y:0,scale:1,duration:.6,ease:"power2.out"},0).fromTo(s(".shot"),{clipPath:"circle(30% at 50% 28%)"},{clipPath:"circle(125% at 50% 38%)",duration:.6,ease:"power1.inOut"},0).fromTo(s(".shot img"),{scale:1.1},{scale:1,duration:.7},0).fromTo(s(".urdu"),{opacity:.35,y:30,scale:1.08},{opacity:1,y:0,scale:1,duration:.45,ease:"power1.out"},0).fromTo(s(".title"),{opacity:0,letterSpacing:"1.1em"},{opacity:1,letterSpacing:".62em",duration:.4,ease:"power2.out"},.24).fromTo(s(".when"),{opacity:0,y:22},{opacity:1,y:0,duration:.3},.42):n==="barat"?t.fromTo(s(".st-wash"),{opacity:0},{opacity:1,duration:.4},0).fromTo(s(".shot"),{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.55,ease:"power1.inOut"},0).fromTo(s(".urdu"),{clipPath:"inset(0% 0% 0% 62%)",opacity:.5,scale:1.1},{clipPath:"inset(0% 0% 0% 0%)",opacity:1,scale:1,duration:.55,ease:"power1.inOut"},.08).fromTo(s(".title"),{opacity:0,y:26},{opacity:1,y:0,duration:.3,ease:"power2.out"},.38).fromTo(s(".when"),{opacity:0,scaleX:.4},{opacity:1,scaleX:1,duration:.34,ease:"power2.out"},.5):t.fromTo(s(".st-wash"),{opacity:0},{opacity:1,duration:.8},0).fromTo(s(".photo"),{opacity:.35,x:e?-60:0,filter:e?"blur(9px)":"blur(4px)"},{opacity:1,x:0,filter:"blur(0px)",duration:.6,ease:"power1.out"},0).fromTo(s(".urdu"),{opacity:.25,filter:"blur(8px) saturate(.75) brightness(1.12)"},{opacity:1,filter:"blur(0px) saturate(.75) brightness(1.12)",duration:.5},0).fromTo(s(".title"),{opacity:0,x:e?50:0},{opacity:1,x:0,duration:.4,ease:"power1.out"},.28).fromTo(s(".when"),{opacity:0},{opacity:1,duration:.35},.46),e&&t.to({},{duration:.18},.82)}if(!ws){let i=Di.matchMedia();i.add("(min-width: 900px) and (min-height: 600px)",()=>(ji(".event").forEach(n=>{let s=n.dataset.env,r=Di.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:Ln(".stage",n),start:"top top",end:"+=105%",pin:!0,scrub:.6,anticipatePin:1,onUpdate:a=>No[s].pin=.3+a.progress*.7,onRefresh:a=>No[s].pin=.3+a.progress*.7}});A0(n,r,!0),Uo[s]=r.scrollTrigger}),()=>Object.keys(Uo).forEach(n=>delete Uo[n]))),i.add("(max-width: 899px), (max-height: 599px)",()=>{ji(".event").forEach(n=>{let s=n.dataset.env;ga.create({trigger:n,start:"top 85%",end:"top -15%",onUpdate:a=>No[s].pin=.2+a.progress*.8,onRefresh:a=>No[s].pin=.2+a.progress*.8});let r=Di.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:Ln(".stage",n),start:"top 75%",end:"top -5%",scrub:.4}});A0(n,r,!1)})});let t=n=>({trigger:n,start:"top 82%",toggleActions:"play none none reverse"}),e={mehndi:{y:60},barat:{x:-44},walima:{scale:.94}};ji(".event").forEach(n=>{let s=Ln(".details",n);Di.fromTo(ji(".prog, .venue, .dress",s),{...e[n.dataset.env],opacity:0},{x:0,y:0,scale:1,opacity:1,duration:1.1,stagger:.18,ease:"power3.out",scrollTrigger:t(s)}),Di.fromTo(ji(".timeline li",s),{opacity:0,y:18},{opacity:1,y:0,duration:.8,stagger:.14,ease:"power2.out",scrollTrigger:t(Ln(".timeline",s))})}),Di.fromTo(".contacts li",{opacity:0,x:-28},{opacity:1,x:0,duration:.8,stagger:.1,ease:"power2.out",scrollTrigger:t(".contacts")}),Di.to(".hero-col",{y:-60,opacity:.15,ease:"none",scrollTrigger:{trigger:".hero",start:"35% top",end:"bottom top",scrub:!0}}),ji(".neon[data-neon]:not(.neon-arch)").forEach(n=>Di.fromTo(n,{"--draw":0},{"--draw":1,ease:"none",scrollTrigger:{trigger:n.parentElement,start:"top 88%",end:n.classList.contains("neon-line")?"bottom 62%":"top 25%",scrub:.5}}))}if(!ws){let i=new IntersectionObserver(t=>t.forEach(e=>e.target.classList.toggle("live",e.isIntersecting)));ji(".details").forEach(t=>i.observe(t))}var Vd=Ln("#venues"),zp=_0(Vd,{reduced:ws}),C0=0,Op=Ln(".nav-ink"),a1=Ln(".progress i"),k0=Ln("#closing"),ih=Ln(".final"),R0=ji("[data-env]"),P0=ji(".nav a"),I0="",Gd="";function o1(i){if(i===Gd)return;Gd=i,P0.forEach(e=>e.dataset.nav===i?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current"));let t=P0.find(e=>e.dataset.nav===i);Op.style.opacity=t?1:0,t&&(Op.style.width=t.offsetWidth+"px",Op.style.transform=`translateX(${t.offsetLeft}px)`)}addEventListener("resize",()=>{Gd=""});var dr={on:!0,open:0,light:0,rays:0,lift:0,calm:.8},bs={open:0,light:0,rays:0,calm:.8,done:!1},Fs={show:0,volley:0,sustain:!1,stop:!1,calm:0,calmY:.5},lo={active:"home",vel:0,env:No,curtain:dr,fireworks:Fs,covered:!1},Nl=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),oo=(i,t,e)=>{let n=Nl((e-i)/(t-i));return n*n*(3-2*n)},L0=0,Bd=!1,D0=!1;function l1(i){r1();let t=scrollY,e=innerHeight,n=Zr.scrollHeight-e;a1.style.transform=`scaleX(${n>0?t/n:0})`;let s=Nl((t-L0)/e,-.1,.1);L0=t,lo.vel+=(s-lo.vel)*Math.min(1,i*7);let r=k0.getBoundingClientRect(),a=Nl(t/(e*.8)),l=0;if(!bs.done)Object.assign(dr,{on:!0,open:bs.open,light:bs.light,rays:bs.rays,lift:oo(.55,1,bs.open)*.45});else if(a<1)Object.assign(dr,{on:!0,open:1+oo(0,1,a),light:1,rays:1-a,lift:.45+a*.75});else if(r.top<e){let g=Nl((e-r.top)/(r.height-e*.35));Object.assign(dr,{on:!0,open:2*(1-oo(0,.24,g))*1+0,light:1,rays:oo(.5,.85,g)*.8,lift:(1-oo(.05,.55,g))*1.2}),dr.open=g<.22?2-oo(0,.22,g):1-oo(.22,.68,g),l=oo(.64,.86,g)}else dr.on=!1;if(dr.on!==Bd&&(Bd=dr.on,Zr.classList.toggle("curtain-front",Bd)),ws?r.top<e*.6&&(ih.style.opacity=1,ih.style.visibility="visible",dr.on&&(dr.open=0,dr.lift=0)):(ih.style.opacity=l,ih.style.visibility=l>.02?"visible":"hidden",ih.style.transform=`translateY(${(1-l)*26}px)`),Fs.sustain=l>.55,dr.calm=bs.done?l>.05?l:.9-a*.2:bs.calm,ho){let g=Xd.getBoundingClientRect();(g.bottom<e*.35||g.top>e*.65)&&(kd?.leave(),kd=null,Fs.stop=Fs.volley>0&&!Fs.left,Fs.left=!0,Fs.calm=0)}let c=l>.05;c!==D0&&(D0=c,ho&&Bp.classList.toggle("show",!c));let u=R0[0];for(let g of R0)g.getBoundingClientRect().top<=e*.5&&(u=g);let f=u.dataset.env;if(f!==I0&&(I0=f,lo.active=f,Bp.dataset.theme=f,ji(".bg-l").forEach(g=>g.classList.toggle("on",g.classList.contains("bg-"+f))),Ln("meta[name=theme-color]").content={home:"#1e080e",mehndi:"#161909",barat:"#27040c",walima:"#0b1532"}[f]),o1(u.id==="contact"||u.id==="closing"?"contact":u.id==="venues"?"venues":f==="home"?"":f),f==="home")No.home.scroll=t/e*.12;else{let g=Uo[f],m=u.getBoundingClientRect();No[f].scroll=Nl(g?t<g.start?(t-g.start)/e:t>g.end?(t-g.end)/e*.3:0:-m.top/e*.2,-1,1.2)}let _=Vd.getBoundingClientRect();_.top<e*2.5&&_.bottom>-e&&zp.load(),_.top<e&&_.bottom>0&&(C0+=i,zp.update(Nl(-_.top/Math.max(1,_.height-e)),C0)),lo.covered=!ws&&!dr.on&&_.top<=1&&_.bottom>=e-1}var rh=null;function c1(){try{rh=l0(Ln("#gl"),{mobile:e1,reduced:ws})}catch(i){Zr.classList.add("no-gl"),console.warn("3D unavailable, showing the still version.",i)}Di.ticker.add((i,t)=>{let e=t/1e3;l1(e),ma.hidden&&!lo.covered&&rh?.frame(e,lo)}),h1()}var Hd=Ln("#opening"),V0=Ln("main");V0.inert=!0;function h1(){if(Zr.classList.add("ready"),ws){Object.assign(bs,{light:1,rays:.7}),Di.set(".op-in",{opacity:1}),Ln("#raise").focus({preventScroll:!0});return}Di.timeline().to(bs,{light:1,duration:2,ease:"power1.inOut"},.1).to(bs,{rays:1,duration:2.2,ease:"power1.inOut"},.7).fromTo(".op-in",{opacity:0,y:16},{opacity:1,y:0,duration:1.2,ease:"power2.out",onStart:()=>Ln("#raise")?.focus({preventScroll:!0})},1.2)}var G0=Ln("#scrollcue"),kp=!1;function u1(){!kp&&scrollY<30&&G0.classList.add("on")}addEventListener("scroll",()=>{scrollY>30&&!kp&&(kp=!0,G0.classList.remove("on"))},{passive:!0});var N0=!1,Ul=null,zd=Ln("#skip-show");function Hp(i){if(N0)return;N0=!0,t1.start(),scrollTo(0,0);let t=()=>{bs.done=!0,Hd.remove(),V0.inert=!1,os?.start(),ga.refresh(),u1()};if(Zr.classList.add("opening-run"),ws||i){Zr.classList.add("opened"),t();return}Di.set(".hero .hv",{opacity:0}),Zr.classList.add("opened","curtain-front"),Bd=!0,Di.set("#gl",{zIndex:90}),Hd.classList.add("playing"),(Ul=Di.timeline({onComplete:()=>{t(),Di.set("#gl",{clearProps:"zIndex"})}})).to(".op-in",{opacity:0,y:-14,duration:.55,ease:"power2.in"}).set(".op-in",{visibility:"hidden"}).call(()=>{zd.hidden=!1,zd.focus({preventScroll:!0})}).to(bs,{open:1,duration:3.2,ease:"power2.inOut"},.5).to(bs,{calm:0,duration:.8},.5).call(()=>{Fs.calm=0,Fs.show++},null,1.7).addLabel("words",7.1).call(()=>{Fs.calm=.9,Fs.calmY=.5,Fs.stop=!0,zd.hidden=!0},null,"words").to(bs,{calm:.9,duration:1},"words").fromTo(".bismillah",{opacity:0,scale:.9,filter:"blur(10px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:1.5,ease:"power2.out"},"words+=.1").fromTo(".translation",{opacity:0,y:14},{opacity:1,y:0,duration:.9,ease:"power2.out"},"words+=1").fromTo([".hero .divider",".hosts"],{opacity:0,y:14},{opacity:1,y:0,duration:.9,stagger:.18,ease:"power2.out"},"words+=1.45").fromTo(".name",{opacity:1,clipPath:"inset(-30% 100% -30% 0%)"},{clipPath:"inset(-30% -4% -30% -4%)",duration:1.2,stagger:.55,ease:"power1.inOut"},"words+=1.9").fromTo(".with",{opacity:0},{opacity:1,duration:.7},"words+=2.4").fromTo(".sub",{opacity:0},{opacity:1,duration:.8},"words+=3")}function H0(){Ul&&!bs.done&&Ul.time()>1&&Ul.time()<Ul.labels.words&&(bs.open=1,Ul.seek("words",!1),zd.hidden=!0,Fs.stop=!0,Fs.calm=.9)}Hd.addEventListener("click",i=>{Hd.classList.contains("playing")&&i.target!==Ln("#raise")&&H0()});Ln("#raise").addEventListener("click",i=>{i.stopPropagation(),Hp()});Ln(".skip").addEventListener("click",i=>{i.preventDefault(),Hp(!0),Wd("#invite",!0)});function Wd(i,t,e){let n=Ln(i);if(!n)return;let s=n.classList.contains("event")&&Uo[n.dataset.env],r=n.getBoundingClientRect().top+scrollY,a=i==="#top"?0:s?s.start+(s.end-s.start)*.94:i==="#venues"&&!ws?r+(n.offsetHeight-innerHeight)*Dp[e||"home"]:r,l=Math.abs(a-scrollY)>innerHeight*4;os?os.scrollTo(a,{duration:1.3,immediate:t||l,force:!0}):scrollTo(0,a)}var W0=(i,t)=>{!ho&&!["#top","#invite"].includes(i)?Wd("#date"):Wd(i,!1,t)};ji('a[href^="#"]:not(.skip)').forEach(i=>i.addEventListener("click",t=>{t.preventDefault(),W0(i.getAttribute("href"),i.dataset.leg)}));ji(".v-tabs button").forEach(i=>i.addEventListener("click",()=>W0("#venues",i.dataset.leg)));requestAnimationFrame(()=>setTimeout(c1,30));var X0=()=>ga.refresh();ah.fonts?.ready.then(X0);addEventListener("load",()=>{X0(),setTimeout(()=>rh?.warm(["mehndi","barat","walima"]),5e3)});if(os){let i=performance.now(),t=scrollY,e=1,n=scrollY,s=()=>{let r=innerHeight,a=f=>f.getBoundingClientRect().top+scrollY,l=[0,a(Ln("#invite")),a(Xd),a(Ln("#contact")),a(k0)];ji(".event").forEach(f=>{let _=Uo[f.dataset.env];l.push(_?_.start:a(Ln(".stage",f)),_?_.end:a(Ln(".stage",f))+r*.6,a(Ln(".details",f))-r*.06)});let c=a(Vd),u=Vd.offsetHeight-r;return ws?l.push(c):Object.values(Dp).forEach(f=>l.push(c+u*f)),l};Di.ticker.add(()=>{let r=scrollY,a=performance.now();if(Math.abs(r-t)>.5){e=Math.sign(r-t)||e,t=r,i=a;return}if(a-i<380||Math.abs(r-n)<3||!bs.done||!ho||uo||!ma.hidden||os.isScrolling||os.isTouching)return;n=r;let l=innerHeight*.3,c=s().filter(f=>Math.abs(f-r)<l).sort((f,_)=>Math.abs(f-r)-Math.abs(_-r)),u=c.find(f=>Math.sign(f-r)===e)??c[0];u!==void 0&&Math.abs(u-r)>3&&(n=u,os.scrollTo(u,{duration:.9,easing:f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2}))})}addEventListener("pagehide",i=>{i.persisted||(ga.getAll().forEach(t=>t.kill()),os?.destroy(),rh?.dispose())});window.__wed={open:Hp,goto:Wd,pins:Uo,map:zp,party:()=>kd,skipAhead:H0,info:()=>rh?.info(),triggers:()=>ga.getAll().length,state:lo,get locked(){return uo},get revealed(){return ho}};})();
