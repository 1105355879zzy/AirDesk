var Jb=Object.defineProperty;var t2=(r,e,i)=>e in r?Jb(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var De=(r,e,i)=>t2(r,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Kh={exports:{}},Ll={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m1;function e2(){if(m1)return Ll;m1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:r,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Ll.Fragment=e,Ll.jsx=i,Ll.jsxs=i,Ll}var g1;function n2(){return g1||(g1=1,Kh.exports=e2()),Kh.exports}var M=n2(),$h={exports:{}},Me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x1;function i2(){if(x1)return Me;x1=1;var r=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function E(O){return O===null||typeof O!="object"?null:(O=y&&O[y]||O["@@iterator"],typeof O=="function"?O:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,_={};function A(O,J,bt){this.props=O,this.context=J,this.refs=_,this.updater=bt||T}A.prototype.isReactComponent={},A.prototype.setState=function(O,J){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,J,"setState")},A.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function P(){}P.prototype=A.prototype;function R(O,J,bt){this.props=O,this.context=J,this.refs=_,this.updater=bt||T}var z=R.prototype=new P;z.constructor=R,S(z,A.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function w(){}var N={H:null,A:null,T:null,S:null},Y=Object.prototype.hasOwnProperty;function G(O,J,bt){var Ct=bt.ref;return{$$typeof:r,type:O,key:J,ref:Ct!==void 0?Ct:null,props:bt}}function V(O,J){return G(O.type,J,O.props)}function Z(O){return typeof O=="object"&&O!==null&&O.$$typeof===r}function q(O){var J={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(bt){return J[bt]})}var H=/\/+/g;function K(O,J){return typeof O=="object"&&O!==null&&O.key!=null?q(""+O.key):J.toString(36)}function W(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(w,w):(O.status="pending",O.then(function(J){O.status==="pending"&&(O.status="fulfilled",O.value=J)},function(J){O.status==="pending"&&(O.status="rejected",O.reason=J)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function B(O,J,bt,Ct,Dt){var wt=typeof O;(wt==="undefined"||wt==="boolean")&&(O=null);var Ht=!1;if(O===null)Ht=!0;else switch(wt){case"bigint":case"string":case"number":Ht=!0;break;case"object":switch(O.$$typeof){case r:case e:Ht=!0;break;case v:return Ht=O._init,B(Ht(O._payload),J,bt,Ct,Dt)}}if(Ht)return Dt=Dt(O),Ht=Ct===""?"."+K(O,0):Ct,L(Dt)?(bt="",Ht!=null&&(bt=Ht.replace(H,"$&/")+"/"),B(Dt,J,bt,"",function(Vt){return Vt})):Dt!=null&&(Z(Dt)&&(Dt=V(Dt,bt+(Dt.key==null||O&&O.key===Dt.key?"":(""+Dt.key).replace(H,"$&/")+"/")+Ht)),J.push(Dt)),1;Ht=0;var vt=Ct===""?".":Ct+":";if(L(O))for(var Ft=0;Ft<O.length;Ft++)Ct=O[Ft],wt=vt+K(Ct,Ft),Ht+=B(Ct,J,bt,wt,Dt);else if(Ft=E(O),typeof Ft=="function")for(O=Ft.call(O),Ft=0;!(Ct=O.next()).done;)Ct=Ct.value,wt=vt+K(Ct,Ft++),Ht+=B(Ct,J,bt,wt,Dt);else if(wt==="object"){if(typeof O.then=="function")return B(W(O),J,bt,Ct,Dt);throw J=String(O),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Ht}function Q(O,J,bt){if(O==null)return O;var Ct=[],Dt=0;return B(O,Ct,"","",function(wt){return J.call(bt,wt,Dt++)}),Ct}function j(O){if(O._status===-1){var J=O._result,bt=J();bt.then(function(Ct){(O._status===0||O._status===-1)&&(O._status=1,O._result=Ct,bt.status===void 0&&(bt.status="fulfilled",bt.value=Ct))},function(Ct){(O._status===0||O._status===-1)&&(O._status=2,O._result=Ct,bt.status===void 0&&(bt.status="rejected",bt.reason=Ct))}),O._status===-1&&(O._status=0,O._result=bt)}if(O._status===1)return O._result.default;throw O._result}var rt=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function ht(O){var J=N.T,bt={};bt.types=J!==null?J.types:null,N.T=bt;try{var Ct=O(),Dt=N.S;Dt!==null&&Dt(bt,Ct),typeof Ct=="object"&&Ct!==null&&typeof Ct.then=="function"&&Ct.then(w,rt)}catch(wt){rt(wt)}finally{J!==null&&bt.types!==null&&(J.types=bt.types),N.T=J}}function Et(O){var J=N.T;if(J!==null){var bt=J.types;bt===null?J.types=[O]:bt.indexOf(O)===-1&&bt.push(O)}else ht(Et.bind(null,O))}var Bt={map:Q,forEach:function(O,J,bt){Q(O,function(){J.apply(this,arguments)},bt)},count:function(O){var J=0;return Q(O,function(){J++}),J},toArray:function(O){return Q(O,function(J){return J})||[]},only:function(O){if(!Z(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return Me.Activity=g,Me.Children=Bt,Me.Component=A,Me.Fragment=i,Me.Profiler=l,Me.PureComponent=R,Me.StrictMode=s,Me.Suspense=m,Me.ViewTransition=x,Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,Me.__COMPILER_RUNTIME={__proto__:null,c:function(O){return N.H.useMemoCache(O)}},Me.addTransitionType=Et,Me.cache=function(O){return function(){return O.apply(null,arguments)}},Me.cacheSignal=function(){return null},Me.cloneElement=function(O,J,bt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Ct=S({},O.props),Dt=O.key;if(J!=null)for(wt in J.key!==void 0&&(Dt=""+J.key),J)!Y.call(J,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&J.ref===void 0||(Ct[wt]=J[wt]);var wt=arguments.length-2;if(wt===1)Ct.children=bt;else if(1<wt){for(var Ht=Array(wt),vt=0;vt<wt;vt++)Ht[vt]=arguments[vt+2];Ct.children=Ht}return G(O.type,Dt,Ct)},Me.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:u,_context:O},O},Me.createElement=function(O,J,bt){var Ct,Dt={},wt=null;if(J!=null)for(Ct in J.key!==void 0&&(wt=""+J.key),J)Y.call(J,Ct)&&Ct!=="key"&&Ct!=="__self"&&Ct!=="__source"&&(Dt[Ct]=J[Ct]);var Ht=arguments.length-2;if(Ht===1)Dt.children=bt;else if(1<Ht){for(var vt=Array(Ht),Ft=0;Ft<Ht;Ft++)vt[Ft]=arguments[Ft+2];Dt.children=vt}if(O&&O.defaultProps)for(Ct in Ht=O.defaultProps,Ht)Dt[Ct]===void 0&&(Dt[Ct]=Ht[Ct]);return G(O,wt,Dt)},Me.createRef=function(){return{current:null}},Me.forwardRef=function(O){return{$$typeof:h,render:O}},Me.isValidElement=Z,Me.lazy=function(O){return{$$typeof:v,_payload:{_status:-1,_result:O},_init:j}},Me.memo=function(O,J){return{$$typeof:p,type:O,compare:J===void 0?null:J}},Me.startTransition=ht,Me.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},Me.use=function(O){return N.H.use(O)},Me.useActionState=function(O,J,bt){return N.H.useActionState(O,J,bt)},Me.useCallback=function(O,J){return N.H.useCallback(O,J)},Me.useContext=function(O){return N.H.useContext(O)},Me.useDebugValue=function(){},Me.useDeferredValue=function(O,J){return N.H.useDeferredValue(O,J)},Me.useEffect=function(O,J){return N.H.useEffect(O,J)},Me.useEffectEvent=function(O){return N.H.useEffectEvent(O)},Me.useId=function(){return N.H.useId()},Me.useImperativeHandle=function(O,J,bt){return N.H.useImperativeHandle(O,J,bt)},Me.useInsertionEffect=function(O,J){return N.H.useInsertionEffect(O,J)},Me.useLayoutEffect=function(O,J){return N.H.useLayoutEffect(O,J)},Me.useMemo=function(O,J){return N.H.useMemo(O,J)},Me.useOptimistic=function(O,J){return N.H.useOptimistic(O,J)},Me.useReducer=function(O,J,bt){return N.H.useReducer(O,J,bt)},Me.useRef=function(O){return N.H.useRef(O)},Me.useState=function(O){return N.H.useState(O)},Me.useSyncExternalStore=function(O,J,bt){return N.H.useSyncExternalStore(O,J,bt)},Me.useTransition=function(){return N.H.useTransition()},Me.version="19.3.1",Me}var v1;function Wm(){return v1||(v1=1,$h.exports=i2()),$h.exports}var X=Wm(),Qh={exports:{}},Ul={},Jh={exports:{}},tp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _1;function a2(){return _1||(_1=1,(function(r){function e(W,B){var Q=W.length;W.push(B);t:for(;0<Q;){var j=Q-1>>>1,rt=W[j];if(0<l(rt,B))W[j]=B,W[Q]=rt,Q=j;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var B=W[0],Q=W.pop();if(Q!==B){W[0]=Q;t:for(var j=0,rt=W.length,ht=rt>>>1;j<ht;){var Et=2*(j+1)-1,Bt=W[Et],O=Et+1,J=W[O];if(0>l(Bt,Q))O<rt&&0>l(J,Bt)?(W[j]=J,W[O]=Q,j=O):(W[j]=Bt,W[Et]=Q,j=Et);else if(O<rt&&0>l(J,Q))W[j]=J,W[O]=Q,j=O;else break t}}return B}function l(W,B){var Q=W.sortIndex-B.sortIndex;return Q!==0?Q:W.id-B.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;r.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();r.unstable_now=function(){return d.now()-h}}var m=[],p=[],v=1,g=null,x=3,y=!1,E=!1,T=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function R(W){for(var B=i(p);B!==null;){if(B.callback===null)s(p);else if(B.startTime<=W)s(p),B.sortIndex=B.expirationTime,e(m,B);else break;B=i(p)}}function z(W){if(T=!1,R(W),!E)if(i(m)!==null)E=!0,L||(L=!0,Z());else{var B=i(p);B!==null&&K(z,B.startTime-W)}}var L=!1,w=-1,N=5,Y=-1;function G(){return S?!0:!(r.unstable_now()-Y<N)}function V(){if(S=!1,L){var W=r.unstable_now();Y=W;var B=!0;try{t:{E=!1,T&&(T=!1,A(w),w=-1),y=!0;var Q=x;try{e:{for(R(W),g=i(m);g!==null&&!(g.expirationTime>W&&G());){var j=g.callback;if(typeof j=="function"){g.callback=null,x=g.priorityLevel;var rt=j(g.expirationTime<=W);if(W=r.unstable_now(),typeof rt=="function"){g.callback=rt,R(W),B=!0;break e}g===i(m)&&s(m),R(W)}else s(m);g=i(m)}if(g!==null)B=!0;else{var ht=i(p);ht!==null&&K(z,ht.startTime-W),B=!1}}break t}finally{g=null,x=Q,y=!1}B=void 0}}finally{B?Z():L=!1}}}var Z;if(typeof P=="function")Z=function(){P(V)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,H=q.port2;q.port1.onmessage=V,Z=function(){H.postMessage(null)}}else Z=function(){_(V,0)};function K(W,B){w=_(function(){W(r.unstable_now())},B)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(W){W.callback=null},r.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<W?Math.floor(1e3/W):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(W){switch(x){case 1:case 2:case 3:var B=3;break;default:B=x}var Q=x;x=B;try{return W()}finally{x=Q}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Q=x;x=W;try{return B()}finally{x=Q}},r.unstable_scheduleCallback=function(W,B,Q){var j=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?j+Q:j):Q=j,W){case 1:var rt=-1;break;case 2:rt=250;break;case 5:rt=1073741823;break;case 4:rt=1e4;break;default:rt=5e3}return rt=Q+rt,W={id:v++,callback:B,priorityLevel:W,startTime:Q,expirationTime:rt,sortIndex:-1},Q>j?(W.sortIndex=Q,e(p,W),i(m)===null&&W===i(p)&&(T?(A(w),w=-1):T=!0,K(z,Q-j))):(W.sortIndex=rt,e(m,W),E||y||(E=!0,L||(L=!0,Z()))),W},r.unstable_shouldYield=G,r.unstable_wrapCallback=function(W){var B=x;return function(){var Q=x;x=B;try{return W.apply(this,arguments)}finally{x=Q}}}})(tp)),tp}var y1;function s2(){return y1||(y1=1,Jh.exports=a2()),Jh.exports}var ep={exports:{}},$n={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S1;function r2(){if(S1)return $n;S1=1;var r=Wm();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,g,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===d?d:""+y,children:v,containerInfo:g,implementation:x}}var m=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return $n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,$n.browser=function(v){return{$$typeof:u,_reason:v}},$n.createPortal=function(v,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return h(v,g,null,x)},$n.flushSync=function(v){var g=m.T,x=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=g,s.p=x,s.d.f()}},$n.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},$n.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},$n.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var x=g.as,y=p(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,T=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:E,fetchPriority:T}):x==="script"&&s.d.X(v,{crossOrigin:y,integrity:E,fetchPriority:T,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},$n.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},$n.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,y=p(x,g.crossOrigin);s.d.L(v,x,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},$n.preloadModule=function(v,g){if(typeof v=="string")if(g){var x=p(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},$n.requestFormReset=function(v){s.d.r(v)},$n.unstable_batchedUpdates=function(v,g){return v(g)},$n.useFormState=function(v,g,x){return m.H.useFormState(v,g,x)},$n.useFormStatus=function(){return m.H.useHostTransitionStatus()},$n.version="19.3.1",$n}var M1;function o2(){if(M1)return ep.exports;M1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),ep.exports=r2(),ep.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b1;function l2(){if(b1)return Ul;b1=1;var r=s2(),e=Wm(),i=o2();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===o)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=c,o=f;else{for(var b=!1,D=c.child;D;){if(D===a){b=!0,a=c,o=f;break}if(D===o){b=!0,o=c,a=f;break}D=D.sibling}if(!b){for(D=f.child;D;){if(D===a){b=!0,a=f,o=c;break}if(D===o){b=!0,o=f,a=c;break}D=D.sibling}if(!b)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,o,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,o,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,o,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,o))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var _=null,A=null;function P(t,n,a){return t===a?!0:t===n?(_=t,!0):!1}function R(t,n,a){return t===a?(A=t,!1):t===n?(A!==null&&(_=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var o=0,c=t;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)t=a(t),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var w=Object.assign,N=Symbol.for("react.element"),Y=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),K=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),j=Symbol.for("react.memo"),rt=Symbol.for("react.lazy"),ht=Symbol.for("react.activity"),Et=Symbol.for("react.legacy_hidden"),Bt=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),J=Symbol.for("react.recoverable"),bt=Symbol.iterator;function Ct(t){return t===null||typeof t!="object"?null:(t=bt&&t[bt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case q:return"Profiler";case Z:return"StrictMode";case B:return"Suspense";case Q:return"SuspenseList";case ht:return"Activity";case O:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case G:return"Portal";case K:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case j:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case rt:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Ht=Array.isArray,vt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt={pending:!1,data:null,method:null,action:null},jt=[],ee=-1;function mt(t){return{current:t}}function lt(t){0>ee||(t.current=jt[ee],jt[ee]=null,ee--)}function It(t,n){ee++,jt[ee]=t.current,t.current=n}var Qt=mt(null),ve=mt(null),fe=mt(null),de=mt(null);function He(t,n){switch(It(fe,n),It(ve,t),It(Qt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Ev(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Ev(n),t=wv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}lt(Qt),It(Qt,t)}function $(){lt(Qt),lt(ve),lt(fe)}function Ge(t){var n=t.memoizedState;n!==null&&(lo._currentValue=n.memoizedState,It(de,t)),n=Qt.current;var a=wv(n,t.type);n!==a&&(It(ve,t),It(Qt,a))}function me(t){ve.current===t&&(lt(Qt),lt(ve)),de.current===t&&(lt(de),lo._currentValue=Vt)}var Jt,Xt;function Re(t){if(Jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Jt=n&&n[1]||"",Xt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jt+t+Xt}var oe=!1;function he(t,n){if(!t||oe)return"";oe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Ot=function(){throw Error()};if(Object.defineProperty(Ot.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ot,[])}catch($t){var ot=$t}Reflect.construct(t,[],Ot)}else{try{Ot.call()}catch($t){ot=$t}Ot=!1;try{var Mt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ot=!0,new t}finally{Ot&&(Mt!==void 0?Object.defineProperty(t.prototype,"props",Mt):delete t.prototype.props)}}}else{try{throw Error()}catch($t){ot=$t}(Ot=t())&&typeof Ot.catch=="function"&&Ot.catch(function(){})}}catch($t){if($t&&ot&&typeof $t.stack=="string")return[$t.stack,ot.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),b=f[0],D=f[1];if(b&&D){var k=b.split(`
`),ft=D.split(`
`);for(c=o=0;o<k.length&&!k[o].includes("DetermineComponentFrameRoot");)o++;for(;c<ft.length&&!ft[c].includes("DetermineComponentFrameRoot");)c++;if(o===k.length||c===ft.length)for(o=k.length-1,c=ft.length-1;1<=o&&0<=c&&k[o]!==ft[c];)c--;for(;1<=o&&0<=c;o--,c--)if(k[o]!==ft[c]){if(o!==1||c!==1)do if(o--,c--,0>c||k[o]!==ft[c]){var Tt=`
`+k[o].replace(" at new "," at ");return t.displayName&&Tt.includes("<anonymous>")&&(Tt=Tt.replace("<anonymous>",t.displayName)),Tt}while(1<=o&&0<=c);break}}}finally{oe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Re(a):""}function F(t,n){switch(t.tag){case 26:case 27:case 5:return Re(t.type);case 16:return Re("Lazy");case 13:return t.child!==n&&n!==null?Re("Suspense Fallback"):Re("Suspense");case 19:return Re("SuspenseList");case 0:case 15:return he(t.type,!1);case 11:return he(t.type.render,!1);case 1:return he(t.type,!0);case 31:return Re("Activity");case 30:return Re("ViewTransition");default:return""}}function C(t){try{var n="",a=null;do n+=F(t,a),a=t,t=t.return;while(t);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var pt=Object.prototype.hasOwnProperty,Gt=r.unstable_scheduleCallback,tt=r.unstable_cancelCallback,gt=r.unstable_shouldYield,yt=r.unstable_requestPaint,it=r.unstable_now,dt=r.unstable_getCurrentPriorityLevel,st=r.unstable_ImmediatePriority,I=r.unstable_UserBlockingPriority,at=r.unstable_NormalPriority,ct=r.unstable_LowPriority,Nt=r.unstable_IdlePriority,Pt=r.log,Ut=r.unstable_setDisableYieldValue,ne=null,le=null;function kt(t){if(typeof Pt=="function"&&Ut(t),le&&typeof le.setStrictMode=="function")try{le.setStrictMode(ne,t)}catch{}}var ie=Math.clz32?Math.clz32:Pe,_e=Math.log,Yt=Math.LN2;function Pe(t){return t>>>=0,t===0?32:31-(_e(t)/Yt|0)|0}var un=256,rn=262144,Ra=4194304;function gn(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ca(t,n,a){var o=t.pendingLanes;if(o===0)return 0;var c=0,f=t.suspendedLanes,b=t.pingedLanes;t=t.warmLanes;var D=o&134217727;return D!==0?(o=D&~f,o!==0?c=gn(o):(b&=D,b!==0?c=gn(b):a||(a=D&~t,a!==0&&(c=gn(a))))):(D=o&~f,D!==0?c=gn(D):b!==0?c=gn(b):a||(a=o&~t,a!==0&&(c=gn(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function _i(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Na(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var o=31-ie(a),c=1<<o;n|=t[o],a&=~c}return n}function Xn(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function la(){var t=Ra;return Ra<<=1,(Ra&62914560)===0&&(Ra=4194304),t}function ca(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Xi(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function os(t,n,a,o,c,f){var b=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var D=t.entanglements,k=t.expirationTimes,ft=t.hiddenUpdates;for(a=b&~a;0<a;){var Tt=31-ie(a),Ot=1<<Tt;D[Tt]=0,k[Tt]=-1;var ot=ft[Tt];if(ot!==null)for(ft[Tt]=null,Tt=0;Tt<ot.length;Tt++){var Mt=ot[Tt];Mt!==null&&(Mt.lane&=-536870913)}a&=~Ot}o!==0&&Ho(t,o,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(b&~n))}function Ho(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var o=31-ie(n);t.entangledLanes|=n,t.entanglements[o]=t.entanglements[o]|1073741824|a&261930}function Go(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var o=31-ie(a),c=1<<o;c&n|t[o]&n&&(t[o]|=n),a&=~c}}function ls(t,n){var a=n&-n;return a=(a&42)!==0?1:ko(a),(a&(t.suspendedLanes|n))!==0?0:a}function ko(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function wr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Vo(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:l1(t.type))}function ac(t,n){var a=Ft.p;try{return Ft.p=t,n()}finally{Ft.p=a}}var ji=Math.random().toString(36).slice(2),On="__reactFiber$"+ji,jn="__reactProps$"+ji,U="__reactContainer$"+ji,et="__reactEvents$"+ji,Rt="__reactListeners$"+ji,_t="__reactHandles$"+ji,St="__reactResources$"+ji,Wt="__reactMarker$"+ji,ae="__reactLoad$"+ji;function qt(t){delete t[On],delete t[jn],delete t[Rt],delete t[_t]}function Kt(t){var n;if(n=t[On])return n;for(var a=t.parentNode;a;){if(n=a[U]||a[On]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=kv(t);t!==null;){if(a=t[On])return a;t=kv(t)}return n}t=a,a=t.parentNode}return null}function re(t){if(t=t[On]||t[U]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ge(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Te(t){var n=t[St];return n||(n=t[St]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Zt(t){t[Wt]=!0}function Ue(t){t[ae]=void 0}var vn=new Set,Je={};function ke(t,n){_n(t,n),_n(t+"Capture",n)}function _n(t,n){for(Je[t]=n,t=0;t<n.length;t++)vn.add(n[t])}var ce=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bn={},je={};function Da(t){return pt.call(je,t)?!0:pt.call(Bn,t)?!1:ce.test(t)?je[t]=!0:(Bn[t]=!0,!1)}var ye=!1;function Ys(){var t=ye;return ye=!1,t}function yi(t,n,a){if(Da(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Di(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Ae(t,n,a,o){if(o===null)t.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,o)}}function Ye(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fi(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pn(t,n,a){var o=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(b){a=""+b,f.call(this,b)}}),Object.defineProperty(t,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(b){a=""+b},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Sn(t){if(!t._valueTracker){var n=fi(t)?"checked":"value";t._valueTracker=pn(t,n,""+t[n])}}function Li(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return t&&(o=fi(t)?t.checked?"true":"false":t.value),t=o,t!==a?(n.setValue(t),!0):!1}var sc=/[\n"\\]/g;function Ui(t){return t.replace(sc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Af(t,n,a,o,c,f,b,D){t.name="",b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.type=b:t.removeAttribute("type"),n!=null?b==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ye(n)):t.value!==""+Ye(n)&&(t.value=""+Ye(n)):b!=="submit"&&b!=="reset"||t.removeAttribute("value"),n!=null?b==="number"&&t.value==n?Rf(t,Ye(t.value)):Rf(t,Ye(n)):a!=null?Rf(t,Ye(a)):o!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),D!=null&&typeof D!="function"&&typeof D!="symbol"&&typeof D!="boolean"?t.name=""+Ye(D):t.removeAttribute("name")}function h0(t,n,a,o,c,f,b,D){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Sn(t);return}a=a!=null?""+Ye(a):"",n=n!=null?""+Ye(n):a,D||n===t.value||(t.value=n),t.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,t.checked=D?t.checked:!!o,t.defaultChecked=!!o,b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"&&(t.name=b),Sn(t)}function Rf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Tr(t,n,a,o){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&o&&(t[a].defaultSelected=!0)}else{for(a=""+Ye(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,o&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function p0(t,n,a){if(n!=null&&(n=""+Ye(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Ye(a):""}function m0(t,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Ht(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=Ye(n),t.defaultValue=a,o=t.textContent,o===a&&o!==""&&o!==null&&(t.value=o),Sn(t)}function Ar(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var SS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function g0(t,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":o?t.setProperty(n,a):typeof a!="number"||a===0||SS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function x0(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?t.setProperty(o,""):o==="float"?t.cssFloat="":t[o]="",ye=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(g0(t,c,o),ye=!0)}else for(var f in n)n.hasOwnProperty(f)&&g0(t,f,n[f])}function Cf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var MS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function rc(t){return bS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ua(){}var Nf=null;function Df(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Rr=null,Cr=null;function v0(t){var n=re(t);if(n&&(t=n.stateNode)){var a=t[jn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Af(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ui(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==t&&o.form===t.form){var c=o[jn]||null;if(!c)throw Error(s(90));Af(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===t.form&&Li(o)}break t;case"textarea":p0(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Tr(t,!!a.multiple,n,!1)}}}var Lf=!1;function _0(t,n,a){if(Lf)return t(n,a);Lf=!0;try{var o=t(n);return o}finally{if(Lf=!1,(Rr!==null||Cr!==null)&&(ru(),Rr&&(n=Rr,t=Cr,Cr=Rr=null,v0(n),t)))for(n=0;n<t.length;n++)v0(t[n])}}function Xo(t,n){var a=t.stateNode;if(a===null)return null;var o=a[jn]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(t=t.type,o=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!o;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var La=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uf=!1;if(La)try{var jo={};Object.defineProperty(jo,"passive",{get:function(){Uf=!0}}),window.addEventListener("test",jo,jo),window.removeEventListener("test",jo,jo)}catch{Uf=!1}var cs=null,Of=null,oc=null;function y0(){if(oc)return oc;var t,n=Of,a=n.length,o,c="value"in cs?cs.value:cs.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var b=a-t;for(o=1;o<=b&&n[a-o]===c[f-o];o++);return oc=c.slice(t,1<o?1-o:void 0)}function lc(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function cc(){return!0}function S0(){return!1}function ni(t){function n(a,o,c,f,b){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=b,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(a=t[D],this[D]=a?a(f):f[D]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?cc:S0,this.isPropagationStopped=S0,this}return w(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cc)},persist:function(){},isPersistent:cc}),n}var us={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},uc=ni(us),Wo=w({},us,{view:0,detail:0}),ES=ni(Wo),Pf,If,qo,fc=w({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==qo&&(qo&&t.type==="mousemove"?(Pf=t.screenX-qo.screenX,If=t.screenY-qo.screenY):If=Pf=0,qo=t),Pf)},movementY:function(t){return"movementY"in t?t.movementY:If}}),M0=ni(fc),wS=w({},fc,{dataTransfer:0}),TS=ni(wS),AS=w({},Wo,{relatedTarget:0}),zf=ni(AS),RS=w({},us,{animationName:0,elapsedTime:0,pseudoElement:0}),CS=ni(RS),NS=w({},us,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),DS=ni(NS),LS=w({},us,{data:0}),b0=ni(LS),US={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},OS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},PS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function IS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=PS[t])?!!n[t]:!1}function Ff(){return IS}var zS=w({},Wo,{key:function(t){if(t.key){var n=US[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=lc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?OS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ff,charCode:function(t){return t.type==="keypress"?lc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),FS=ni(zS),BS=w({},fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E0=ni(BS),HS=w({},us,{submitter:0}),GS=ni(HS),kS=w({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ff}),VS=ni(kS),XS=w({},us,{propertyName:0,elapsedTime:0,pseudoElement:0}),jS=ni(XS),WS=w({},fc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),qS=ni(WS),YS=w({},us,{newState:0,oldState:0,source:0}),ZS=ni(YS),KS=[9,13,27,32],Bf=La&&"CompositionEvent"in window,Yo=null;La&&"documentMode"in document&&(Yo=document.documentMode);var $S=La&&"TextEvent"in window&&!Yo,w0=La&&(!Bf||Yo&&8<Yo&&11>=Yo),T0=" ",A0=!1;function R0(t,n){switch(t){case"keyup":return KS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function C0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Nr=!1;function QS(t,n){switch(t){case"compositionend":return C0(n);case"keypress":return n.which!==32?null:(A0=!0,T0);case"textInput":return t=n.data,t===T0&&A0?null:t;default:return null}}function JS(t,n){if(Nr)return t==="compositionend"||!Bf&&R0(t,n)?(t=y0(),oc=Of=cs=null,Nr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return w0&&n.locale!=="ko"?null:n.data;default:return null}}var tM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function N0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!tM[t.type]:n==="textarea"}function D0(t,n,a,o){Rr?Cr?Cr.push(o):Cr=[o]:Rr=o,n=du(n,"onChange"),0<n.length&&(a=new uc("onChange","change",null,a,o),t.push({event:a,listeners:n}))}var Zo=null,Ko=null;function eM(t){vv(t,0)}function dc(t){var n=ge(t);if(Li(n))return t}function L0(t,n){if(t==="change")return n}var U0=!1;if(La){var Hf;if(La){var Gf="oninput"in document;if(!Gf){var O0=document.createElement("div");O0.setAttribute("oninput","return;"),Gf=typeof O0.oninput=="function"}Hf=Gf}else Hf=!1;U0=Hf&&(!document.documentMode||9<document.documentMode)}function P0(){Zo&&(Zo.detachEvent("onpropertychange",I0),Ko=Zo=null)}function I0(t){if(t.propertyName==="value"&&dc(Ko)){var n=[];D0(n,Ko,t,Df(t)),_0(eM,n)}}function nM(t,n,a){t==="focusin"?(P0(),Zo=n,Ko=a,Zo.attachEvent("onpropertychange",I0)):t==="focusout"&&P0()}function iM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return dc(Ko)}function aM(t,n){if(t==="click")return dc(n)}function sM(t,n){if(t==="input"||t==="change")return dc(n)}function rM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Si=typeof Object.is=="function"?Object.is:rM;function $o(t,n){if(Si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!pt.call(n,c)||!Si(t[c],n[c]))return!1}return!0}function kf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function z0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function F0(t,n){var a=z0(t);t=0;for(var o;a;){if(a.nodeType===3){if(o=t+a.textContent.length,t<=n&&o>=n)return{node:a,offset:n-t};t=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=z0(a)}}function B0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?B0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function H0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=kf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=kf(t.document)}return n}function Vf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var oM=La&&"documentMode"in document&&11>=document.documentMode,Dr=null,Xf=null,Qo=null,jf=!1;function G0(t,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;jf||Dr==null||Dr!==kf(o)||(o=Dr,"selectionStart"in o&&Vf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Qo&&$o(Qo,o)||(Qo=o,o=du(Xf,"onSelect"),0<o.length&&(n=new uc("onSelect","select",null,n,a),t.push({event:n,listeners:o}),n.target=Dr)))}function Zs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Lr={animationend:Zs("Animation","AnimationEnd"),animationiteration:Zs("Animation","AnimationIteration"),animationstart:Zs("Animation","AnimationStart"),transitionrun:Zs("Transition","TransitionRun"),transitionstart:Zs("Transition","TransitionStart"),transitioncancel:Zs("Transition","TransitionCancel"),transitionend:Zs("Transition","TransitionEnd")},Wf={},k0={};La&&(k0=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Ks(t){if(Wf[t])return Wf[t];if(!Lr[t])return t;var n=Lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in k0)return Wf[t]=n[a];return t}var V0=Ks("animationend"),X0=Ks("animationiteration"),j0=Ks("animationstart"),lM=Ks("transitionrun"),cM=Ks("transitionstart"),uM=Ks("transitioncancel"),W0=Ks("transitionend"),q0=new Map,qf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qf.push("scrollEnd");function Wi(t,n){q0.set(t,n),ke(n,[t])}var fM=0;function Ua(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ki.identifierPrefix;var a=fM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Y0(t){if(t==null||typeof t=="string")return t;var n=null,a=Qr;if(a!==null)for(var o=0;o<a.length;o++){var c=t[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Oa(t,n){return t=Y0(t),n=Y0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var hc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Oi=[],Ur=0,Yf=0;function pc(){for(var t=Ur,n=Yf=Ur=0;n<t;){var a=Oi[n];Oi[n++]=null;var o=Oi[n];Oi[n++]=null;var c=Oi[n];Oi[n++]=null;var f=Oi[n];if(Oi[n++]=null,o!==null&&c!==null){var b=o.pending;b===null?c.next=c:(c.next=b.next,b.next=c),o.pending=c}f!==0&&Z0(a,c,f)}}function mc(t,n,a,o){Oi[Ur++]=t,Oi[Ur++]=n,Oi[Ur++]=a,Oi[Ur++]=o,Yf|=o,t.lanes|=o,t=t.alternate,t!==null&&(t.lanes|=o)}function Zf(t,n,a,o){return mc(t,n,a,o),gc(t)}function $s(t,n){return mc(t,null,null,n),gc(t)}function Z0(t,n,a){t.lanes|=a;var o=t.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-ie(a),t=f.hiddenUpdates,o=t[c],o===null?t[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function gc(t){if(50<yl)throw yl=0,su=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Or={};function dM(t,n,a,o){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,n,a,o){return new dM(t,n,a,o)}function Kf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Pa(t,n){var a=t.alternate;return a===null?(a=di(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function K0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function xc(t,n,a,o,c,f){var b=0;if(o=t,typeof o=="function")Kf(o)&&(b=1);else if(typeof o=="string")b=Hb(t,a,Qt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(o){case ht:return t=di(31,a,n,c),t.elementType=ht,t.lanes=f,t;case V:return Qs(a.children,c,f,n);case Z:b=8,c|=24;break;case q:return t=di(12,a,n,c|2),t.elementType=q,t.lanes=f,t;case B:return t=di(13,a,n,c),t.elementType=B,t.lanes=f,t;case Q:return t=di(19,a,n,c),t.elementType=Q,t.lanes=f,t;case Et:case O:return t=c|32,t=di(30,a,n,t),t.elementType=O,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case K:b=10;break t;case H:b=9;break t;case W:b=11;break t;case j:b=14;break t;case rt:b=16,o=null;break t}b=29,a=Error(s(130,t===null?"null":typeof t,"")),o=null}return n=di(b,a,n,c),n.elementType=t,n.type=o,n.lanes=f,n}function Qs(t,n,a,o){return t=di(7,t,o,n),t.lanes=a,t}function $f(t,n,a){return t=di(6,t,null,n),t.lanes=a,t}function $0(t){var n=di(18,null,null,0);return n.stateNode=t,n}function Qf(t,n,a){return n=di(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Q0=new WeakMap;function Pi(t,n){if(typeof t=="object"&&t!==null){var a=Q0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:C(n)},Q0.set(t,n),n)}return{value:t,source:n,stack:C(n)}}var Pr=[],Ir=0,vc=null,Jo=0,Ii=[],zi=0,fs=null,fa=1,da="";function Ia(t,n){Pr[Ir++]=Jo,Pr[Ir++]=vc,vc=t,Jo=n}function J0(t,n,a){Ii[zi++]=fa,Ii[zi++]=da,Ii[zi++]=fs,fs=t;var o=fa;t=da;var c=32-ie(o)-1;o&=~(1<<c),a+=1;var f=32-ie(n)+c;if(30<f){var b=c-c%5;f=(o&(1<<b)-1).toString(32),o>>=b,c-=b,fa=1<<32-ie(n)+c|a<<c|o,da=f+t}else fa=1<<f|a<<c|o,da=t}function _c(t){t.return!==null&&(Ia(t,1),J0(t,1,0))}function Jf(t){for(;t===vc;)vc=Pr[--Ir],Pr[Ir]=null,Jo=Pr[--Ir],Pr[Ir]=null;for(;t===fs;)fs=Ii[--zi],Ii[zi]=null,da=Ii[--zi],Ii[zi]=null,fa=Ii[--zi],Ii[zi]=null}function tg(t,n){Ii[zi++]=fa,Ii[zi++]=da,Ii[zi++]=fs,fa=n.id,da=n.overflow,fs=t}var Hn=null,fn=null,Oe=!1,ds=null,Fi=!1,td=Error(s(519));function hs(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tl(Pi(n,t)),td}function eg(t){var n=t.stateNode,a=t.type,o=t.memoizedProps;switch(n[On]=t,n[jn]=o,a){case"dialog":ze("cancel",n),ze("close",n);break;case"iframe":case"object":case"embed":ze("load",n);break;case"video":case"audio":for(a=0;a<Ml.length;a++)ze(Ml[a],n);break;case"source":ze("error",n);break;case"img":case"image":case"link":ze("error",n),ze("load",n);break;case"details":ze("toggle",n);break;case"input":ze("invalid",n),h0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":ze("invalid",n);break;case"textarea":ze("invalid",n),m0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||Mv(n.textContent,a)?(o.popover!=null&&(ze("beforetoggle",n),ze("toggle",n)),o.onScroll!=null&&ze("scroll",n),o.onScrollEnd!=null&&ze("scrollend",n),o.onClick!=null&&(n.onclick=ua),n=!0):n=!1,n||hs(t,!0)}function yc(t){for(Hn=t.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:Fi=!1;return;case 27:case 3:Fi=!0;return;default:Hn=Hn.return}}function zr(t){if(t!==Hn)return!1;if(!Oe)return yc(t),Oe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Nh(t.type,t.memoizedProps)),a=!a),a&&fn&&hs(t),yc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=Gv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));fn=Gv(t)}else n===27?(n=fn,Cs(t.type)?(t=Bh,Bh=null,fn=t):fn=n):fn=Hn?Hi(t.stateNode.nextSibling):null;return!0}function Js(){fn=Hn=null,Oe=!1}function ed(){var t=ds;return t!==null&&(mi===null?mi=t:mi.push.apply(mi,t),ds=null),t}function tl(t){ds===null?ds=[t]:ds.push(t)}var nd=mt(null),tr=null,za=null;function ps(t,n,a){It(nd,n._currentValue),n._currentValue=a}function Fa(t){t._currentValue=nd.current,lt(nd)}function Sc(t,n,a){for(;t!==null;){var o=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),t===a)break;t=t.return}}function id(t,n,a,o){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var b=c.child;f=f.firstContext;t:for(;f!==null;){var D=f;f=c;for(var k=0;k<n.length;k++)if(D.context===n[k]){f.lanes|=a,D=f.alternate,D!==null&&(D.lanes|=a),Sc(f.return,a,t),o||(b=null);break t}f=D.next}}else if(c.tag===18){if(b=c.return,b===null)throw Error(s(341));b.lanes|=a,f=b.alternate,f!==null&&(f.lanes|=a),Sc(b,a,t),b=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,b=c.alternate,b!==null&&(b.lanes|=a),Sc(c.return,a,t),b=c.child,b=b!==null?b.sibling:null):b=c.child;if(b!==null)b.return=c;else for(b=c;b!==null;){if(b===t){b=null;break}if(c=b.sibling,c!==null){c.return=b.return,b=c;break}b=b.return}c=b}}function er(t,n,a,o){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var b=c.alternate;if(b===null)throw Error(s(387));if(b=b.memoizedProps,b!==null){var D=c.type;Si(c.pendingProps.value,b.value)||(t!==null?t.push(D):t=[D])}}else if(c===de.current){if(b=c.alternate,b===null)throw Error(s(387));b.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(lo):t=[lo])}c=c.return}return t!==null&&id(n,t,a,o),n.flags|=262144,t!==null}function Mc(t){for(t=t.firstContext;t!==null;){if(!Si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function nr(t){tr=t,za=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Wn(t){return ng(tr,t)}function bc(t,n){return tr===null&&nr(t),ng(t,n)}function ng(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},za===null){if(t===null)throw Error(s(308));za=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else za=za.next=n;return a}var hM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,o){t.push(o)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},pM=r.unstable_scheduleCallback,mM=r.unstable_NormalPriority,Cn={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ad(){return{controller:new hM,data:new Map,refCount:0}}function el(t){t.refCount--,t.refCount===0&&pM(mM,function(){t.controller.abort()})}function ig(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var o=n[t];a.indexOf(o)===-1&&a.push(o)}}}var nl=null;function gM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var il=null,sd=0,ir=0,Fr=null;function xM(t,n){if(il===null){var a=il=[];sd=0,ir=Sh(),Fr={status:"pending",value:void 0,then:function(o){a.push(o)}}}return sd++,n.then(ag,ag),n}function ag(){if(--sd===0&&(nl=null,il!==null)){Fr!==null&&(Fr.status="fulfilled");var t=il;il=null,ir=0,Fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function vM(t,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var sg=vt.S;vt.S=function(t,n){if($x=it(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&xM(t,n),nl!==null)for(var a=no;a!==null;)ig(a,nl),a=a.next;if(a=t.types,a!==null){for(var o=no;o!==null;)ig(o,a),o=o.next;if(ir!==0){o=nl,o===null&&(o=nl=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}sg!==null&&sg(t,n)};var ar=mt(null);function rd(){var t=ar.current;return t!==null?t:ln.pooledCache}function Ec(t,n){n===null?It(ar,ar.current):It(ar,n.pool)}function rg(){var t=rd();return t===null?null:{parent:Cn._currentValue,pool:t}}var Br=Error(s(460)),od=Error(s(474)),wc=Error(s(542)),Tc={then:function(){}};function og(t){return t=t.status,t==="fulfilled"||t==="rejected"}function lg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ua,ua),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ua,ua);else{if(t=ln,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,ug(t),t}throw rr=n,Br}}function sr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(rr=a,Br):a}}var rr=null;function cg(){if(rr===null)throw Error(s(459));var t=rr;return rr=null,t}function ug(t){if(t===Br||t===wc)throw Error(s(483))}var Hr=null,al=0;function Ac(t){var n=al;return al+=1,Hr===null&&(Hr=[]),lg(Hr,t,n)}function ms(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Rc(t,n){throw n.$$typeof===N?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function fg(t){function n(ut,nt){if(t){var xt=ut.deletions;xt===null?(ut.deletions=[nt],ut.flags|=16):xt.push(nt)}}function a(ut,nt){if(!t)return null;for(;nt!==null;)n(ut,nt),nt=nt.sibling;return null}function o(ut){for(var nt=new Map;ut!==null;)ut.key===null?nt.set(ut.index,ut):nt.set(ut.key,ut),ut=ut.sibling;return nt}function c(ut,nt){return ut=Pa(ut,nt),ut.index=0,ut.sibling=null,ut}function f(ut,nt,xt){return ut.index=xt,t?(xt=ut.alternate,xt!==null?(xt=xt.index,xt<nt?(ut.flags|=2,nt):xt):(ut.flags|=134217730,nt)):(ut.flags|=1048576,nt)}function b(ut){return t&&ut.alternate===null&&(ut.flags|=134217730),ut}function D(ut,nt,xt,Lt){return nt===null||nt.tag!==6?(nt=$f(xt,ut.mode,Lt),nt.return=ut,nt):(nt=c(nt,xt),nt.return=ut,nt)}function k(ut,nt,xt,Lt){var se=xt.type;return se===V?(ut=Tt(ut,nt,xt.props.children,Lt,xt.key),ms(ut,xt),ut):nt!==null&&(nt.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===rt&&sr(se)===nt.type)?(nt=c(nt,xt.props),ms(nt,xt),nt.return=ut,nt):(nt=xc(xt.type,xt.key,xt.props,null,ut.mode,Lt),ms(nt,xt),nt.return=ut,nt)}function ft(ut,nt,xt,Lt){return nt===null||nt.tag!==4||nt.stateNode.containerInfo!==xt.containerInfo||nt.stateNode.implementation!==xt.implementation?(nt=Qf(xt,ut.mode,Lt),nt.return=ut,nt):(nt=c(nt,xt.children||[]),nt.return=ut,nt)}function Tt(ut,nt,xt,Lt,se){return nt===null||nt.tag!==7?(nt=Qs(xt,ut.mode,Lt,se),nt.return=ut,nt):(nt=c(nt,xt),nt.return=ut,nt)}function Ot(ut,nt,xt){if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return nt=$f(""+nt,ut.mode,xt),nt.return=ut,nt;if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case Y:return xt=xc(nt.type,nt.key,nt.props,null,ut.mode,xt),ms(xt,nt),xt.return=ut,xt;case G:return nt=Qf(nt,ut.mode,xt),nt.return=ut,nt;case rt:return nt=sr(nt),Ot(ut,nt,xt)}if(Ht(nt)||Ct(nt))return nt=Qs(nt,ut.mode,xt,null),nt.return=ut,nt;if(typeof nt.then=="function")return Ot(ut,Ac(nt),xt);if(nt.$$typeof===K)return Ot(ut,bc(ut,nt),xt);Rc(ut,nt)}return null}function ot(ut,nt,xt,Lt){var se=nt!==null?nt.key:null;if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return se!==null?null:D(ut,nt,""+xt,Lt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case Y:return xt.key===se?k(ut,nt,xt,Lt):null;case G:return xt.key===se?ft(ut,nt,xt,Lt):null;case rt:return xt=sr(xt),ot(ut,nt,xt,Lt)}if(Ht(xt)||Ct(xt))return se!==null?null:Tt(ut,nt,xt,Lt,null);if(typeof xt.then=="function")return ot(ut,nt,Ac(xt),Lt);if(xt.$$typeof===K)return ot(ut,nt,bc(ut,xt),Lt);Rc(ut,xt)}return null}function Mt(ut,nt,xt,Lt,se){if(typeof Lt=="string"&&Lt!==""||typeof Lt=="number"||typeof Lt=="bigint")return ut=ut.get(xt)||null,D(nt,ut,""+Lt,se);if(typeof Lt=="object"&&Lt!==null){switch(Lt.$$typeof){case Y:return ut=ut.get(Lt.key===null?xt:Lt.key)||null,k(nt,ut,Lt,se);case G:return ut=ut.get(Lt.key===null?xt:Lt.key)||null,ft(nt,ut,Lt,se);case rt:return Lt=sr(Lt),Mt(ut,nt,xt,Lt,se)}if(Ht(Lt)||Ct(Lt))return ut=ut.get(xt)||null,Tt(nt,ut,Lt,se,null);if(typeof Lt.then=="function")return Mt(ut,nt,xt,Ac(Lt),se);if(Lt.$$typeof===K)return Mt(ut,nt,xt,bc(nt,Lt),se);Rc(nt,Lt)}return null}function $t(ut,nt,xt,Lt){for(var se=null,Be=null,pe=nt,xe=nt=0,Ln=null;pe!==null&&xe<xt.length;xe++){pe.index>xe?(Ln=pe,pe=null):Ln=pe.sibling;var We=ot(ut,pe,xt[xe],Lt);if(We===null){pe===null&&(pe=Ln);break}t&&pe&&We.alternate===null&&n(ut,pe),nt=f(We,nt,xe),Be===null?se=We:Be.sibling=We,Be=We,pe=Ln}if(xe===xt.length)return a(ut,pe),Oe&&Ia(ut,xe),se;if(pe===null){for(;xe<xt.length;xe++)pe=Ot(ut,xt[xe],Lt),pe!==null&&(nt=f(pe,nt,xe),Be===null?se=pe:Be.sibling=pe,Be=pe);return Oe&&Ia(ut,xe),se}for(pe=o(pe);xe<xt.length;xe++)Ln=Mt(pe,ut,xe,xt[xe],Lt),Ln!==null&&(t&&(We=Ln.alternate,We!==null&&pe.delete(We.key===null?xe:We.key)),nt=f(Ln,nt,xe),Be===null?se=Ln:Be.sibling=Ln,Be=Ln);return t&&pe.forEach(function(Os){return n(ut,Os)}),Oe&&Ia(ut,xe),se}function ue(ut,nt,xt,Lt){if(xt==null)throw Error(s(151));for(var se=null,Be=null,pe=nt,xe=nt=0,Ln=null,We=xt.next();pe!==null&&!We.done;xe++,We=xt.next()){pe.index>xe?(Ln=pe,pe=null):Ln=pe.sibling;var Os=ot(ut,pe,We.value,Lt);if(Os===null){pe===null&&(pe=Ln);break}t&&pe&&Os.alternate===null&&n(ut,pe),nt=f(Os,nt,xe),Be===null?se=Os:Be.sibling=Os,Be=Os,pe=Ln}if(We.done)return a(ut,pe),Oe&&Ia(ut,xe),se;if(pe===null){for(;!We.done;xe++,We=xt.next())We=Ot(ut,We.value,Lt),We!==null&&(nt=f(We,nt,xe),Be===null?se=We:Be.sibling=We,Be=We);return Oe&&Ia(ut,xe),se}for(pe=o(pe);!We.done;xe++,We=xt.next())We=Mt(pe,ut,xe,We.value,Lt),We!==null&&(t&&(Ln=We.alternate,Ln!==null&&pe.delete(Ln.key===null?xe:Ln.key)),nt=f(We,nt,xe),Be===null?se=We:Be.sibling=We,Be=We);return t&&pe.forEach(function(Qb){return n(ut,Qb)}),Oe&&Ia(ut,xe),se}function Ne(ut,nt,xt,Lt){if(typeof xt=="object"&&xt!==null&&xt.type===V&&xt.key===null&&xt.props.ref===void 0&&(xt=xt.props.children),typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case Y:t:{for(var se=xt.key;nt!==null;){if(nt.key===se){if(se=xt.type,se===V){if(nt.tag===7){a(ut,nt.sibling),Lt=c(nt,xt.props.children),ms(Lt,xt),Lt.return=ut,ut=Lt;break t}}else if(nt.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===rt&&sr(se)===nt.type){a(ut,nt.sibling),Lt=c(nt,xt.props),ms(Lt,xt),Lt.return=ut,ut=Lt;break t}a(ut,nt);break}else n(ut,nt);nt=nt.sibling}xt.type===V?(Lt=Qs(xt.props.children,ut.mode,Lt,xt.key),ms(Lt,xt),Lt.return=ut,ut=Lt):(Lt=xc(xt.type,xt.key,xt.props,null,ut.mode,Lt),ms(Lt,xt),Lt.return=ut,ut=Lt)}return b(ut);case G:t:{for(se=xt.key;nt!==null;){if(nt.key===se)if(nt.tag===4&&nt.stateNode.containerInfo===xt.containerInfo&&nt.stateNode.implementation===xt.implementation){a(ut,nt.sibling),Lt=c(nt,xt.children||[]),Lt.return=ut,ut=Lt;break t}else{a(ut,nt);break}else n(ut,nt);nt=nt.sibling}Lt=Qf(xt,ut.mode,Lt),Lt.return=ut,ut=Lt}return b(ut);case rt:return xt=sr(xt),Ne(ut,nt,xt,Lt)}if(Ht(xt))return $t(ut,nt,xt,Lt);if(Ct(xt)){if(se=Ct(xt),typeof se!="function")throw Error(s(150));return xt=se.call(xt),ue(ut,nt,xt,Lt)}if(typeof xt.then=="function")return Ne(ut,nt,Ac(xt),Lt);if(xt.$$typeof===K)return Ne(ut,nt,bc(ut,xt),Lt);Rc(ut,xt)}return typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint"?(xt=""+xt,nt!==null&&nt.tag===6?(a(ut,nt.sibling),Lt=c(nt,xt),Lt.return=ut,ut=Lt):(a(ut,nt),Lt=$f(xt,ut.mode,Lt),Lt.return=ut,ut=Lt),b(ut)):a(ut,nt)}return function(ut,nt,xt,Lt){try{al=0;var se=Ne(ut,nt,xt,Lt);return Hr=null,se}catch(pe){if(pe===Br||pe===wc)throw pe;var Be=di(29,pe,null,ut.mode);return Be.lanes=Lt,Be.return=ut,Be}finally{}}}var or=fg(!0),dg=fg(!1),gs=!1;function ld(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cd(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function xs(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function vs(t,n,a){var o=t.updateQueue;if(o===null)return null;if(o=o.shared,(Ze&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=gc(t),Z0(t,null,a),n}return mc(t,o,n,a),gc(t)}function sl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Go(t,a)}}function ud(t,n){var a=t.updateQueue,o=t.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var b={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=b:f=f.next=b,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var fd=!1;function rl(){if(fd){var t=Fr;if(t!==null)throw t}}function ol(t,n,a,o){fd=!1;var c=t.updateQueue;gs=!1;var f=c.firstBaseUpdate,b=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var k=D,ft=k.next;k.next=null,b===null?f=ft:b.next=ft,b=k;var Tt=t.alternate;Tt!==null&&(Tt=Tt.updateQueue,D=Tt.lastBaseUpdate,D!==b&&(D===null?Tt.firstBaseUpdate=ft:D.next=ft,Tt.lastBaseUpdate=k))}if(f!==null){var Ot=c.baseState;b=0,Tt=ft=k=null,D=f;do{var ot=D.lane&-536870913,Mt=ot!==D.lane;if(Mt?(Fe&ot)===ot:(o&ot)===ot){ot!==0&&ot===ir&&(fd=!0),Tt!==null&&(Tt=Tt.next={lane:0,tag:D.tag,payload:D.payload,callback:null,next:null});t:{var $t=t,ue=D;ot=n;var Ne=a;switch(ue.tag){case 1:if($t=ue.payload,typeof $t=="function"){Ot=$t.call(Ne,Ot,ot);break t}Ot=$t;break t;case 3:$t.flags=$t.flags&-65537|128;case 0:if($t=ue.payload,ot=typeof $t=="function"?$t.call(Ne,Ot,ot):$t,ot==null)break t;Ot=w({},Ot,ot);break t;case 2:gs=!0}}ot=D.callback,ot!==null&&(t.flags|=64,Mt&&(t.flags|=8192),Mt=c.callbacks,Mt===null?c.callbacks=[ot]:Mt.push(ot))}else Mt={lane:ot,tag:D.tag,payload:D.payload,callback:D.callback,next:null},Tt===null?(ft=Tt=Mt,k=Ot):Tt=Tt.next=Mt,b|=ot;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;Mt=D,D=Mt.next,Mt.next=null,c.lastBaseUpdate=Mt,c.shared.pending=null}}while(!0);Tt===null&&(k=Ot),c.baseState=k,c.firstBaseUpdate=ft,c.lastBaseUpdate=Tt,f===null&&(c.shared.lanes=0),ws|=b,t.lanes=b,t.memoizedState=Ot}}function hg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)hg(a[t],n)}var _s=mt(null),Cc=mt(0);function mg(t,n){t=Va,It(Cc,t),It(_s,n),Va=t|n.baseLanes}function dd(){It(Cc,Va),It(_s,_s.current)}function hd(){Va=Cc.current,lt(_s),lt(Cc)}var qn=mt(null),Jn=null;function ys(t){var n=t.alternate;It(Yn,Yn.current&1),It(qn,t),Jn===null&&(n===null||_s.current!==null||n.memoizedState!==null)&&(Jn=t)}function pd(t){It(Yn,Yn.current),It(qn,t),Jn===null&&(Jn=t)}function gg(t){t.tag===22?(It(Yn,Yn.current),It(qn,t),Jn===null&&(Jn=t)):Ss()}function Ss(){It(Yn,Yn.current),It(qn,qn.current)}function Mi(t){lt(qn),Jn===t&&(Jn=null),lt(Yn)}var Yn=mt(0);function ll(t,n){It(qn,qn.current),It(Yn,n)}function md(t){lt(Yn),lt(qn),Jn===t&&(Jn=null)}function Nc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||zh(a)||Fh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ba=0,Ce=null,on=null,Nn=null,Dc=!1,Gr=!1,lr=!1,Lc=0,cl=0,kr=null,_M=0;function Mn(){throw Error(s(321))}function gd(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Si(t[a],n[a]))return!1;return!0}function xd(t,n,a,o,c,f){return Ba=f,Ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,vt.H=t===null||t.memoizedState===null?Jg:tx,lr=!1,f=a(o,c),lr=!1,Gr&&(f=vg(n,a,o,c)),xg(t),f}function xg(t){vt.H=Bc;var n=on!==null&&on.next!==null;if(Ba=0,Nn=on=Ce=null,Dc=!1,cl=0,kr=null,n)throw Error(s(300));t===null||Dn||(t=t.dependencies,t!==null&&Mc(t)&&(Dn=!0))}function vg(t,n,a,o){Ce=t;var c=0;do{if(Gr&&(kr=null),cl=0,Gr=!1,25<=c)throw Error(s(301));if(c+=1,Nn=on=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}vt.H=AM,f=n(a,o)}while(Gr);return f}function yM(){var t=vt.H,n=t.useState()[0];return n=typeof n.then=="function"?ul(n):n,t=t.useState()[0],(on!==null?on.memoizedState:null)!==t&&(Ce.flags|=1024),n}function vd(){var t=Lc!==0;return Lc=0,t}function _d(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function yd(t){if(Dc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Dc=!1}Ba=0,Nn=on=Ce=null,Gr=!1,cl=Lc=0,kr=null}function ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nn===null?Ce.memoizedState=Nn=t:Nn=Nn.next=t,Nn}function Tn(){if(on===null){var t=Ce.alternate;t=t!==null?t.memoizedState:null}else t=on.next;var n=Nn===null?Ce.memoizedState:Nn.next;if(n!==null)Nn=n,on=t;else{if(t===null)throw Ce.alternate===null?Error(s(467)):Error(s(310));on=t,t={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},Nn===null?Ce.memoizedState=Nn=t:Nn=Nn.next=t}return Nn}function Uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ul(t){var n=cl;return cl+=1,kr===null&&(kr=[]),t=lg(kr,t,n),n=Ce,(Nn===null?n.memoizedState:Nn.next)===null&&(n=n.alternate,vt.H=n===null||n.memoizedState===null?Jg:tx),t}function Oc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ul(t);if(t.$$typeof===J)return;if(t.$$typeof===K)return Wn(t)}throw Error(s(438,String(t)))}function Sd(t){var n=null,a=Ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=Ce.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Uc(),Ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),o=0;o<t;o++)a[o]=Bt;return n.index++,a}function Ha(t,n){return typeof n=="function"?n(t):n}function Pc(t){var n=Tn();return Md(n,on,t)}function Md(t,n,a){var o=t.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var c=t.baseQueue,f=o.pending;if(f!==null){if(c!==null){var b=c.next;c.next=f.next,f.next=b}n.baseQueue=c=f,o.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var D=b=null,k=null,ft=n,Tt=!1;do{var Ot=ft.lane&-536870913;if(Ot!==ft.lane?(Fe&Ot)===Ot:(Ba&Ot)===Ot){var ot=ft.revertLane;if(ot===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null}),Ot===ir&&(Tt=!0);else if((Ba&ot)===ot){ft=ft.next,ot===ir&&(Tt=!0);continue}else Ot={lane:0,revertLane:ft.revertLane,gesture:null,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null},k===null?(D=k=Ot,b=f):k=k.next=Ot,Ce.lanes|=ot,ws|=ot;Ot=ft.action,lr&&a(f,Ot),f=ft.hasEagerState?ft.eagerState:a(f,Ot)}else ot={lane:Ot,revertLane:ft.revertLane,gesture:ft.gesture,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null},k===null?(D=k=ot,b=f):k=k.next=ot,Ce.lanes|=Ot,ws|=Ot;ft=ft.next}while(ft!==null&&ft!==n);if(k===null?b=f:k.next=D,!Si(f,t.memoizedState)&&(Dn=!0,Tt&&(a=Fr,a!==null)))throw a;t.memoizedState=f,t.baseState=b,t.baseQueue=k,o.lastRenderedState=f}return c===null&&(o.lanes=0),[t.memoizedState,o.dispatch]}function bd(t){var n=Tn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var b=c=c.next;do f=t(f,b.action),b=b.next;while(b!==c);Si(f,n.memoizedState)||(Dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function _g(t,n,a){var o=Ce,c=Tn(),f=Oe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var b=!Si((on||c).memoizedState,a);if(b&&(c.memoizedState=a,Dn=!0),c=c.queue,Td(Mg.bind(null,o,c,t),[t]),t=c.getSnapshot!==n||b||Nn!==null&&(Nn.memoizedState.tag&1)!==0,Vr(t?9:8,{destroy:void 0},Sg.bind(null,o,c,a,n),null),t){if(o.flags|=2048,ln===null)throw Error(s(349));f||(Ba&127)!==0||yg(o,n,a)}return a}function yg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Ce.updateQueue,n===null?(n=Uc(),Ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Sg(t,n,a,o){n.value=a,n.getSnapshot=o,bg(n)&&Eg(t)}function Mg(t,n,a){return a(function(){bg(n)&&Eg(t)})}function bg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Si(t,a)}catch{return!0}}function Eg(t){var n=$s(t,2);n!==null&&gi(n,t,2)}function Ed(t){var n=ii();if(typeof t=="function"){var a=t;if(t=a(),lr){kt(!0);try{a()}finally{kt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:t},n}function wg(t,n,a,o){return t.baseState=a,Md(t,on,typeof o=="function"?o:Ha)}function SM(t,n,a,o,c){if(Fc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(b){f.listeners.push(b)}};vt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,Tg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Tg(t,n){var a=n.action,o=n.payload,c=t.state;if(n.isTransition){var f=vt.T,b={};b.types=f!==null?f.types:null,vt.T=b;try{var D=a(c,o),k=vt.S;k!==null&&k(b,D),Ag(t,n,D)}catch(ft){wd(t,n,ft)}finally{f!==null&&b.types!==null&&(f.types=b.types),vt.T=f}}else try{f=a(c,o),Ag(t,n,f)}catch(ft){wd(t,n,ft)}}function Ag(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Rg(t,n,o)},function(o){return wd(t,n,o)}):Rg(t,n,a)}function Rg(t,n,a){n.status="fulfilled",n.value=a,Cg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Tg(t,a)))}function wd(t,n,a){var o=t.pending;if(t.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Cg(n),n=n.next;while(n!==o)}t.action=null}function Cg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Ng(t,n){return n}function Dg(t,n){if(Oe){var a=ln.formState;if(a!==null){t:{var o=Ce;if(Oe){if(fn){e:{for(var c=fn,f=Fi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Hi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){fn=Hi(c.nextSibling),o=c.data==="F!";break t}}hs(o)}o=!1}o&&(n=a[0])}}return a=ii(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ng,lastRenderedState:n},a.queue=o,a=Kg.bind(null,Ce,o),o.dispatch=a,o=Ed(!1),f=Dd.bind(null,Ce,!1,o.queue),o=ii(),c={state:n,dispatch:null,action:t,pending:null},o.queue=c,a=SM.bind(null,Ce,c,f,a),c.dispatch=a,o.memoizedState=t,[n,a,!1]}function Lg(t){var n=Tn();return Ug(n,on,t)}function Ug(t,n,a){if(n=Md(t,n,Ng)[0],t=Pc(Ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=ul(n)}catch(b){throw b===Br?wc:b}else o=n;n=Tn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(Ce.flags|=2048,Vr(9,{destroy:void 0},MM.bind(null,c,a),null)),[o,f,t]}function MM(t,n){t.action=n}function Og(t){var n=Tn(),a=on;if(a!==null)return Ug(n,a,t);Tn(),n=n.memoizedState,a=Tn();var o=a.queue.dispatch;return a.memoizedState=t,[n,o,!1]}function Vr(t,n,a,o){return t={tag:t,create:a,deps:o,inst:n,next:null},n=Ce.updateQueue,n===null&&(n=Uc(),Ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(o=a.next,a.next=t,t.next=o,n.lastEffect=t),t}function Pg(){return Tn().memoizedState}function Ic(t,n,a,o){var c=ii();Ce.flags|=t,c.memoizedState=Vr(1|n,{destroy:void 0},a,o===void 0?null:o)}function zc(t,n,a,o){var c=Tn();o=o===void 0?null:o;var f=c.memoizedState.inst;on!==null&&o!==null&&gd(o,on.memoizedState.deps)?c.memoizedState=Vr(n,f,a,o):(Ce.flags|=t,c.memoizedState=Vr(1|n,f,a,o))}function Ig(t,n){Ic(8390656,8,t,n)}function Td(t,n){zc(2048,8,t,n)}function bM(t){Ce.flags|=4;var n=Ce.updateQueue;if(n===null)n=Uc(),Ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function zg(t){var n=Tn().memoizedState;return bM({ref:n,nextImpl:t}),function(){if((Ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Fg(t,n){return zc(4,2,t,n)}function Bg(t,n){return zc(4,4,t,n)}function Hg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Gg(t,n,a){a=a!=null?a.concat([t]):null,zc(4,4,Hg.bind(null,n,t),a)}function Ad(){}function kg(t,n){var a=Tn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&gd(n,o[1])?o[0]:(a.memoizedState=[t,n],t)}function Vg(t,n){var a=Tn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&gd(n,o[1]))return o[0];if(o=t(),lr){kt(!0);try{t()}finally{kt(!1)}}return a.memoizedState=[o,n],o}function Rd(t,n,a){return a===void 0||(Ba&1073741824)!==0&&(Fe&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Jx(),Ce.lanes|=t,ws|=t,a)}function Xg(t,n,a,o){return Si(a,n)?a:_s.current!==null?(t=Rd(t,a,o),Si(t,n)||(Dn=!0),t):(Ba&106)===0||(Ba&1073741824)!==0&&(Fe&261930)===0?(Dn=!0,t.memoizedState=a):(t=Jx(),Ce.lanes|=t,ws|=t,n)}function jg(t,n,a,o,c){var f=Ft.p;Ft.p=f!==0&&8>f?f:8;var b=vt.T,D={};D.types=b!==null?b.types:null,vt.T=D,Dd(t,!1,n,a);try{var k=c(),ft=vt.S;if(ft!==null&&ft(D,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var Tt=vM(k,o);fl(t,n,Tt,Ti(t))}else fl(t,n,o,Ti(t))}catch(Ot){fl(t,n,{then:function(){},status:"rejected",reason:Ot},Ti())}finally{Ft.p=f,b!==null&&D.types!==null&&(b.types=D.types),vt.T=b}}function EM(){}function Cd(t,n,a,o){if(t.tag!==5)throw Error(s(476));var c=Wg(t).queue;jg(t,c,n,Vt,a===null?EM:function(){return qg(t),a(o)})}function Wg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Vt,baseState:Vt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:Vt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function qg(t){var n=Wg(t);n.next===null&&(n=t.alternate.memoizedState),fl(t,n.next.queue,{},Ti())}function Nd(){return Wn(lo)}function Yg(){return Tn().memoizedState}function Zg(){return Tn().memoizedState}function wM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ti();t=xs(a);var o=vs(n,t,a);o!==null&&(gi(o,n,a),sl(o,n,a)),n={cache:ad()},t.payload=n;return}n=n.return}}function TM(t,n,a){var o=Ti();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fc(t)?$g(n,a):(a=Zf(t,n,a,o),a!==null&&(gi(a,t,o),Qg(a,n,o)))}function Kg(t,n,a){var o=Ti();fl(t,n,a,o)}function fl(t,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Fc(t))$g(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var b=n.lastRenderedState,D=f(b,a);if(c.hasEagerState=!0,c.eagerState=D,Si(D,b))return mc(t,n,c,0),ln===null&&pc(),!1}catch{}finally{}if(a=Zf(t,n,c,o),a!==null)return gi(a,t,o),Qg(a,n,o),!0}return!1}function Dd(t,n,a,o){if(o={lane:2,revertLane:Sh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Fc(t)){if(n)throw Error(s(479))}else n=Zf(t,a,o,2),n!==null&&gi(n,t,2)}function Fc(t){var n=t.alternate;return t===Ce||n!==null&&n===Ce}function $g(t,n){Gr=Dc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Qg(t,n,a){if((a&4194048)!==0){var o=n.lanes;o&=t.pendingLanes,a|=o,n.lanes=a,Go(t,a)}}var Bc={readContext:Wn,use:Oc,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useLayoutEffect:Mn,useInsertionEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useSyncExternalStore:Mn,useId:Mn,useHostTransitionStatus:Mn,useFormState:Mn,useActionState:Mn,useOptimistic:Mn,useMemoCache:Mn,useCacheRefresh:Mn,useEffectEvent:Mn},Jg={readContext:Wn,use:Oc,useCallback:function(t,n){return ii().memoizedState=[t,n===void 0?null:n],t},useContext:Wn,useEffect:Ig,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Ic(4194308,4,Hg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Ic(4194308,4,t,n)},useInsertionEffect:function(t,n){Ic(4,2,t,n)},useMemo:function(t,n){var a=ii();n=n===void 0?null:n;var o=t();if(lr){kt(!0);try{t()}finally{kt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(t,n,a){var o=ii();if(a!==void 0){var c=a(n);if(lr){kt(!0);try{a(n)}finally{kt(!1)}}}else c=n;return o.memoizedState=o.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},o.queue=t,t=t.dispatch=TM.bind(null,Ce,t),[o.memoizedState,t]},useRef:function(t){var n=ii();return t={current:t},n.memoizedState=t},useState:function(t){t=Ed(t);var n=t.queue,a=Kg.bind(null,Ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Ad,useDeferredValue:function(t,n){var a=ii();return Rd(a,t,n)},useTransition:function(){var t=Ed(!1);return t=jg.bind(null,Ce,t.queue,!0,!1),ii().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var o=Ce,c=ii();if(Oe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ln===null)throw Error(s(349));(Fe&127)!==0||yg(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Ig(Mg.bind(null,o,f,t),[t]),o.flags|=2048,Vr(9,{destroy:void 0},Sg.bind(null,o,f,a,n),null),a},useId:function(){var t=ii(),n=ln.identifierPrefix;if(Oe){var a=da,o=fa;a=(o&~(1<<32-ie(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Lc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_M++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Nd,useFormState:Dg,useActionState:Dg,useOptimistic:function(t){var n=ii();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Dd.bind(null,Ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:Sd,useCacheRefresh:function(){return ii().memoizedState=wM.bind(null,Ce)},useEffectEvent:function(t){var n=ii(),a={impl:t};return n.memoizedState=a,function(){if((Ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},tx={readContext:Wn,use:Oc,useCallback:kg,useContext:Wn,useEffect:Td,useImperativeHandle:Gg,useInsertionEffect:Fg,useLayoutEffect:Bg,useMemo:Vg,useReducer:Pc,useRef:Pg,useState:function(){return Pc(Ha)},useDebugValue:Ad,useDeferredValue:function(t,n){var a=Tn();return Xg(a,on.memoizedState,t,n)},useTransition:function(){var t=Pc(Ha)[0],n=Tn().memoizedState;return[typeof t=="boolean"?t:ul(t),n]},useSyncExternalStore:_g,useId:Yg,useHostTransitionStatus:Nd,useFormState:Lg,useActionState:Lg,useOptimistic:function(t,n){var a=Tn();return wg(a,on,t,n)},useMemoCache:Sd,useCacheRefresh:Zg,useEffectEvent:zg},AM={readContext:Wn,use:Oc,useCallback:kg,useContext:Wn,useEffect:Td,useImperativeHandle:Gg,useInsertionEffect:Fg,useLayoutEffect:Bg,useMemo:Vg,useReducer:bd,useRef:Pg,useState:function(){return bd(Ha)},useDebugValue:Ad,useDeferredValue:function(t,n){var a=Tn();return on===null?Rd(a,t,n):Xg(a,on.memoizedState,t,n)},useTransition:function(){var t=bd(Ha)[0],n=Tn().memoizedState;return[typeof t=="boolean"?t:ul(t),n]},useSyncExternalStore:_g,useId:Yg,useHostTransitionStatus:Nd,useFormState:Og,useActionState:Og,useOptimistic:function(t,n){var a=Tn();return on!==null?wg(a,on,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Sd,useCacheRefresh:Zg,useEffectEvent:zg};function Ld(t,n,a,o){n=t.memoizedState,a=a(o,n),a=a==null?n:w({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ud={enqueueSetState:function(t,n,a){t=t._reactInternals;var o=Ti(),c=xs(o);c.payload=n,a!=null&&(c.callback=a),n=vs(t,c,o),n!==null&&(gi(n,t,o),sl(n,t,o))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var o=Ti(),c=xs(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=vs(t,c,o),n!==null&&(gi(n,t,o),sl(n,t,o))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Ti(),o=xs(a);o.tag=2,n!=null&&(o.callback=n),n=vs(t,o,a),n!==null&&(gi(n,t,a),sl(n,t,a))}};function ex(t,n,a,o,c,f,b){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(o,f,b):n.prototype&&n.prototype.isPureReactComponent?!$o(a,o)||!$o(c,f):!0}function nx(t,n,a,o){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==t&&Ud.enqueueReplaceState(n,n.state,null)}function cr(t,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(t=t.defaultProps){a===n&&(a=w({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function ix(t){hc(t)}function ax(t){console.error(t)}function sx(t){hc(t)}function Hc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function rx(t,n,a){try{var o=t.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Od(t,n,a){return a=xs(a),a.tag=3,a.payload={element:null},a.callback=function(){Hc(t,n)},a}function ox(t){return t=xs(t),t.tag=3,t}function lx(t,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;t.payload=function(){return c(f)},t.callback=function(){rx(n,a,o)}}var b=a.stateNode;b!==null&&typeof b.componentDidCatch=="function"&&(t.callback=function(){rx(n,a,o),typeof c!="function"&&(Ts===null?Ts=new Set([this]):Ts.add(this));var D=o.stack;this.componentDidCatch(o.value,{componentStack:D!==null?D:""})})}function RM(t,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&er(n,a,c,!0),a=qn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Jn===null?ou():a.alternate===null&&bn===0&&(bn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===Tc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),vh(t,o,c)),!1;case 22:return a.flags|=65536,o===Tc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),vh(t,o,c)),!1}throw Error(s(435,a.tag))}return vh(t,o,c),ou(),!1}if(Oe)return n=qn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==td&&(t=Error(s(422),{cause:o}),tl(Pi(t,a)))):(o!==td&&(n=Error(s(423),{cause:o}),tl(Pi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,o=Pi(o,a),c=Od(t.stateNode,o,c),ud(t,c),bn!==4&&(bn=2)),!1;var f=Error(s(520),{cause:o});if(f=Pi(f,a),_l===null?_l=[f]:_l.push(f),bn!==4&&(bn=2),n===null)return!0;o=Pi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Od(a.stateNode,o,t),ud(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ts===null||!Ts.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=ox(c),lx(c,t,a,o),ud(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Pd=Error(s(461)),Dn=!1;function Pn(t,n,a,o){n.child=t===null?dg(n,null,a,o):or(n,t.child,a,o)}function cx(t,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var b={};for(var D in o)D!=="ref"&&(b[D]=o[D])}else b=o;return nr(n),o=xd(t,n,a,b,f,c),D=vd(),t!==null&&!Dn?(_d(t,n,c),Ga(t,n,c)):(Oe&&D&&_c(n),n.flags|=1,Pn(t,n,o,c),n.child)}function ux(t,n,a,o,c){if(t===null){var f=a.type;return typeof f=="function"&&!Kf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,fx(t,n,f,o,c)):(t=xc(a.type,null,o,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Vd(t,c)){var b=f.memoizedProps;if(a=a.compare,a=a!==null?a:$o,a(b,o)&&t.ref===n.ref)return Ga(t,n,c)}return n.flags|=1,t=Pa(f,o),t.ref=n.ref,t.return=n,n.child=t}function fx(t,n,a,o,c){if(t!==null){var f=t.memoizedProps;if($o(f,o)&&t.ref===n.ref)if(Dn=!1,n.pendingProps=o=f,Vd(t,c))(t.flags&131072)!==0&&(Dn=!0);else return n.lanes=t.lanes,Ga(t,n,c)}return Id(t,n,a,o,c)}function dx(t,n,a,o){var c=o.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(o=n.child=t.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return hx(t,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ec(n,f!==null?f.cachePool:null),f!==null?mg(n,f):dd(),gg(n);else return o=n.lanes=536870912,hx(t,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Ec(n,f.cachePool),mg(n,f),Ss(),n.memoizedState=null):(t!==null&&Ec(n,null),dd(),Ss());return Pn(t,n,c,a),n.child}function dl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function hx(t,n,a,o,c){var f=rd();return f=f===null?null:{parent:Cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Ec(n,null),dd(),gg(n),t!==null&&er(t,n,o,!0),n.childLanes=c,null}function Gc(t,n){return n=kc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function px(t,n,a){return or(n,t.child,null,a),t=Gc(n,n.pendingProps),t.flags|=2,Mi(n),n.memoizedState=null,t}function CM(t,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Oe){if(o.mode==="hidden")return t=Gc(n,o),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},dl(null,t);if(pd(n),(t=fn)?(t=Hv(t,Fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:fs!==null?{id:fa,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=$0(t),a.return=n,n.child=a,Hn=n,fn=null)):t=null,t===null)throw hs(n);return n.lanes=536870912,null}return Gc(n,o)}var f=t.memoizedState;if(f!==null){var b=f.dehydrated;if(pd(n),c)if(n.flags&256)n.flags&=-257,n=px(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(Dn||er(t,n,a,!1),c=(a&t.childLanes)!==0,Dn||c){if(_s.current===null){if(o=ln,o!==null&&(b=ls(o,a),b!==0&&b!==f.retryLane))throw f.retryLane=b,$s(t,b),gi(o,t,b),Pd;ou()}n=px(t,n,a)}else t=f.treeContext,fn=Hi(b.nextSibling),Hn=n,Oe=!0,ds=null,Fi=!1,t!==null&&tg(n,t),n=Gc(n,o),n.flags|=134221824;return n}return t=Pa(t.child,{mode:o.mode,children:o.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Xr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Id(t,n,a,o,c){return nr(n),a=xd(t,n,a,o,void 0,c),o=vd(),t!==null&&!Dn?(_d(t,n,c),Ga(t,n,c)):(Oe&&o&&_c(n),n.flags|=1,Pn(t,n,a,c),n.child)}function mx(t,n,a,o,c,f){return nr(n),n.updateQueue=null,a=vg(n,o,a,c),xg(t),o=vd(),t!==null&&!Dn?(_d(t,n,f),Ga(t,n,f)):(Oe&&o&&_c(n),n.flags|=1,Pn(t,n,a,f),n.child)}function gx(t,n,a,o,c){if(nr(n),n.stateNode===null){var f=Or,b=a.contextType;typeof b=="object"&&b!==null&&(f=Wn(b)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ud,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},ld(n),b=a.contextType,f.context=typeof b=="object"&&b!==null?Wn(b):Or,f.state=n.memoizedState,b=a.getDerivedStateFromProps,typeof b=="function"&&(Ld(n,a,b,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(b=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),b!==f.state&&Ud.enqueueReplaceState(f,f.state,null),ol(n,o,f,c),rl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(t===null){f=n.stateNode;var D=n.memoizedProps,k=cr(a,D);f.props=k;var ft=f.context,Tt=a.contextType;b=Or,typeof Tt=="object"&&Tt!==null&&(b=Wn(Tt));var Ot=a.getDerivedStateFromProps;Tt=typeof Ot=="function"||typeof f.getSnapshotBeforeUpdate=="function",D=n.pendingProps!==D,Tt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(D||ft!==b)&&nx(n,f,o,b),gs=!1;var ot=n.memoizedState;f.state=ot,ol(n,o,f,c),rl(),ft=n.memoizedState,D||ot!==ft||gs?(typeof Ot=="function"&&(Ld(n,a,Ot,o),ft=n.memoizedState),(k=gs||ex(n,a,k,o,ot,ft,b))?(Tt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ft),f.props=o,f.state=ft,f.context=b,o=k):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,cd(t,n),b=n.memoizedProps,Tt=cr(a,b),f.props=Tt,Ot=n.pendingProps,ot=f.context,ft=a.contextType,k=Or,typeof ft=="object"&&ft!==null&&(k=Wn(ft)),D=a.getDerivedStateFromProps,(ft=typeof D=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b!==Ot||ot!==k)&&nx(n,f,o,k),gs=!1,ot=n.memoizedState,f.state=ot,ol(n,o,f,c),rl();var Mt=n.memoizedState;b!==Ot||ot!==Mt||gs||t!==null&&t.dependencies!==null&&Mc(t.dependencies)?(typeof D=="function"&&(Ld(n,a,D,o),Mt=n.memoizedState),(Tt=gs||ex(n,a,Tt,o,ot,Mt,k)||t!==null&&t.dependencies!==null&&Mc(t.dependencies))?(ft||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,Mt,k),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,Mt,k)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ot===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ot===t.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=Mt),f.props=o,f.state=Mt,f.context=k,o=Tt):(typeof f.componentDidUpdate!="function"||b===t.memoizedProps&&ot===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||b===t.memoizedProps&&ot===t.memoizedState||(n.flags|=1024),o=!1)}return f=o,Xr(t,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&o?(n.child=or(n,t.child,null,c),n.child=or(n,null,a,c)):Pn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ga(t,n,c),t}function xx(t,n,a,o){return Js(),n.flags|=256,Pn(t,n,a,o),n.child}var zd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fd(t){return{baseLanes:t,cachePool:rg()}}function Bd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=wi),t}function vx(t,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,b;if((b=f)||(b=t!==null&&t.memoizedState===null?!1:(Yn.current&2)!==0),b&&(c=!0,n.flags&=-129),b=(n.flags&32)!==0,n.flags&=-33,t===null){if(Oe){if(c?ys(n):Ss(),(t=fn)?(t=Hv(t,Fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:fs!==null?{id:fa,overflow:da}:null,retryLane:536870912,hydrationErrors:null},a=$0(t),a.return=n,n.child=a,Hn=n,fn=null)):t=null,t===null)throw hs(n);return Fh(t)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(Ss(),c=n.mode,f=kc({mode:"hidden",children:f},c),o=Qs(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=Fd(a),o.childLanes=Bd(t,b,a),n.memoizedState=zd,dl(null,o)):(ys(n),Hd(n,f))}var D=t.memoizedState;if(D!==null){var k=D.dehydrated;if(k!==null)return NM(t,n,f,b,o,k,D,a)}return c?(Ss(),c=o.fallback,f=n.mode,D=t.child,k=D.sibling,o=Pa(D,{mode:"hidden",children:o.children}),o.subtreeFlags=D.subtreeFlags&1206910976,k!==null?c=Pa(k,c):(c=Qs(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,dl(null,o),o=n.child,c=t.child.memoizedState,c===null?c=Fd(a):(f=c.cachePool,f!==null?(D=Cn._currentValue,f=f.parent!==D?{parent:D,pool:D}:f):f=rg(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=Bd(t,b,a),n.memoizedState=zd,dl(t.child,o)):(ys(n),a=t.child,t=a.sibling,a=Pa(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,t!==null&&(b=n.deletions,b===null?(n.deletions=[t],n.flags|=16):b.push(t)),n.child=a,n.memoizedState=null,a)}function Hd(t,n){return n=kc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function kc(t,n){return t=di(22,t,null,n),t.lanes=0,t}function Vc(t,n,a){return or(n,t.child,null,a),t=Hd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function NM(t,n,a,o,c,f,b,D){if(a)return n.flags&256?(ys(n),n.flags&=-257,Vc(t,n,D)):n.memoizedState!==null?(Ss(),n.child=t.child,n.flags|=128,null):(Ss(),f=c.fallback,b=n.mode,c=kc({mode:"visible",children:c.children},b),f=Qs(f,b,D,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,or(n,t.child,null,D),c=n.child,c.memoizedState=Fd(D),c.childLanes=Bd(t,o,D),n.memoizedState=zd,dl(null,c));if(ys(n),Fh(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var k=o.dgst;return o=k,o!==""&&(c=Error(s(419)),c.stack="",c.digest=o,tl({value:c,source:null,stack:null})),Vc(t,n,D)}if(Dn||er(t,n,D,!1),o=(D&t.childLanes)!==0,Dn||o){if(_s.current!==null)return Vc(t,n,D);if(o=ln,o!==null&&(c=ls(o,D),c!==0&&c!==b.retryLane))throw b.retryLane=c,$s(t,c),gi(o,t,c),Pd;return zh(f)||ou(),Vc(t,n,D)}return zh(f)?(n.flags|=192,n.child=t.child,null):(t=b.treeContext,fn=Hi(f.nextSibling),Hn=n,Oe=!0,ds=null,Fi=!1,t!==null&&tg(n,t),n=Hd(n,c.children),n.flags|=134221824,n)}function _x(t,n,a){t.lanes|=n;var o=t.alternate;o!==null&&(o.lanes|=n),Sc(t.return,n,a)}function yx(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Nc(a)===null&&(n=t),t=t.sibling}return n}function Xc(t,n,a,o,c,f){var b=t.memoizedState;b===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(b.isBackwards=n,b.rendering=null,b.renderingStartTime=0,b.last=o,b.tail=a,b.tailMode=c,b.treeForkCount=f)}function Gd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function kd(t,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var b=Yn.current;if(n.flags&128)return ll(n,b),null;var D=(b&2)!==0;if(D?(b=b&1|2,n.flags|=128):b&=1,ll(n,b),c==="backwards"&&t!==null?(Gd(t),Pn(t,n,o,a),Gd(t)):Pn(t,n,o,a),o=Oe?Jo:0,!D&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_x(t,a,n);else if(t.tag===19)_x(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=yx(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Gd(n)),Xc(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Nc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Xc(n,!0,a,null,f,o);break;case"together":Xc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=yx(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Xc(n,!1,c,a,f,o)}return n.child}function Sx(t,n,a){var o=n.pendingProps;return ps(n,n.type,o.value),Pn(t,n,o.children,a),n.child}function Ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ws|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Pa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Pa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Vd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Mc(t)))}function DM(t,n,a){switch(n.tag){case 3:He(n,n.stateNode.containerInfo),ps(n,Cn,t.memoizedState.cache),Js();break;case 27:case 5:Ge(n);break;case 4:He(n,n.stateNode.containerInfo);break;case 10:ps(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,pd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return ys(n),n.flags|=128,null;o=er(t,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?vx(t,n,a):(ys(n),t=Ga(t,n,a),t!==null?t.sibling:null)}ys(n);break;case 19:if(n.flags&128)return kd(t,n,a);if(c=(t.flags&128)!==0,o=(a&n.childLanes)!==0,o||(er(t,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return kd(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ll(n,Yn.current),o)break;return null;case 22:return n.lanes=0,dx(t,n,a,n.pendingProps);case 24:ps(n,Cn,t.memoizedState.cache)}return Ga(t,n,a)}function Mx(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Dn=!0;else{if(!Vd(t,a)&&(n.flags&128)===0)return Dn=!1,DM(t,n,a);Dn=(t.flags&131072)!==0}else Dn=!1,Oe&&(n.flags&1048576)!==0&&J0(n,Jo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(t=sr(n.elementType),n.type=t,typeof t=="function")Kf(t)?(o=cr(t,o),n.tag=1,n=gx(null,n,t,o,a)):(n.tag=0,n=Id(null,n,t,o,a));else{if(t!=null){var c=t.$$typeof;if(c===W){n.tag=11,n=cx(null,n,t,o,a);break t}else if(c===j){n.tag=14,n=ux(null,n,t,o,a);break t}else if(c===K){n.tag=10,n.type=t,n=Sx(null,n,a);break t}}throw n=wt(t)||t,Error(s(306,n,""))}}return n;case 0:return Id(t,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=cr(o,n.pendingProps),gx(t,n,o,c,a);case 3:t:{if(He(n,n.stateNode.containerInfo),t===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,cd(t,n),ol(n,o,null,a);var b=n.memoizedState;if(o=b.cache,ps(n,Cn,o),o!==f.cache&&id(n,[Cn],a,!0),rl(),o=b.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:b.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=xx(t,n,o,a);break t}else if(o!==c){c=Pi(Error(s(424)),n),tl(c),n=xx(t,n,o,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(fn=Hi(t.firstChild),Hn=n,Oe=!0,ds=null,Fi=!0,a=dg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Js(),o===c){n=Ga(t,n,a);break t}Pn(t,n,o,a)}n=n.child}return n;case 26:return Xr(t,n),t===null?(a=qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Oe||(n.stateNode=Tv(n.type,n.pendingProps,fe.current,n)):n.memoizedState=qv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Ge(n),t===null&&Oe&&(o=n.stateNode=Vv(n.type,n.pendingProps,fe.current),Hn=n,Fi=!0,c=fn,Cs(n.type)?(Bh=c,fn=Hi(o.firstChild)):fn=c),Pn(t,n,n.pendingProps.children,a),Xr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Oe&&((c=o=fn)&&(o=wb(o,n.type,n.pendingProps,Fi),o!==null?(n.stateNode=o,Hn=n,fn=Hi(o.firstChild),Fi=!1,c=!0):c=!1),c||hs(n)),Ge(n),c=n.type,f=n.pendingProps,b=t!==null?t.memoizedProps:null,o=f.children,Nh(c,f)?o=null:b!==null&&Nh(c,b)&&(n.flags|=32),n.memoizedState!==null&&(c=xd(t,n,yM,null,null,a),lo._currentValue=c),Xr(t,n),Pn(t,n,o,a),n.child;case 6:return t===null&&Oe&&((t=a=fn)&&(a=Tb(a,n.pendingProps,Fi),a!==null?(n.stateNode=a,Hn=n,fn=null,t=!0):t=!1),t||hs(n)),null;case 13:return vx(t,n,a);case 4:return He(n,n.stateNode.containerInfo),o=n.pendingProps,t===null?n.child=or(n,null,o,a):Pn(t,n,o,a),n.child;case 11:return cx(t,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Xr(t,n),Pn(t,n,o,a),n.child;case 8:return Pn(t,n,n.pendingProps.children,a),n.child;case 12:return Pn(t,n,n.pendingProps.children,a),n.child;case 10:return Sx(t,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,nr(n),c=Wn(c),o=o(c),n.flags|=1,Pn(t,n,o,a),n.child;case 14:return ux(t,n,n.type,n.pendingProps,a);case 15:return fx(t,n,n.type,n.pendingProps,a);case 19:return kd(t,n,a);case 31:return CM(t,n,a);case 22:return dx(t,n,a,n.pendingProps);case 24:return nr(n),o=Wn(Cn),t===null?(c=rd(),c===null&&(c=ln,f=ad(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},ld(n),ps(n,Cn,c)):((t.lanes&a)!==0&&(cd(t,n),ol(n,null,null,a),rl()),c=t.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ps(n,Cn,o)):(o=f.cache,ps(n,Cn,o),o!==c.cache&&id(n,[Cn],a,!0))),Pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=t===null?18882560:18874368:Oe&&_c(n),t!==null&&t.memoizedProps.name!==o.name?n.flags|=4194816:Xr(t,n),Pn(t,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ka(t){t.flags|=4}function Xd(t,n,a,o,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?$v(n,o):$v(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(iv())t.flags|=8192;else throw rr=Tc,od}else t.flags&=-16777217}function bx(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qv(n))if(iv())t.flags|=8192;else throw rr=Tc,od}function jc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?la():536870912,t.lanes|=n,Zr|=n)}function hl(t,n){if(!Oe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:o.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function dn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,o=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=o,t.childLanes=a,n}function LM(t,n,a){var o=n.pendingProps;switch(Jf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(n),null;case 1:return dn(n),null;case 3:return a=n.stateNode,o=null,t!==null&&(o=t.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Fa(Cn),$(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(zr(n)?ka(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ed())),dn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(ka(n),f!==null?(dn(n),bx(n,f)):(dn(n),Xd(n,c,null,o,a))):f?f!==t.memoizedState?(ka(n),dn(n),bx(n,f)):(dn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==o&&ka(n),dn(n),Xd(n,c,t,o,a)),null;case 27:if(me(n),a=fe.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ka(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}t=Qt.current,zr(n)?eg(n):(t=Vv(c,o,a),n.stateNode=t,ka(n))}return dn(n),n.subtreeFlags&=-33554433,null;case 5:if(me(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==o&&ka(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return dn(n),n.subtreeFlags&=-33554433,null}if(f=Qt.current,zr(n))eg(n);else{var b=El(fe.current);switch(f){case 1:f=b.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=b.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=b.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=b.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=b.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?b.createElement("select",{is:o.is}):b.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?b.createElement(c,{is:o.is}):b.createElement(c)}}f[On]=n,f[jn]=o;t:for(b=n.child;b!==null;){if(b.tag===5||b.tag===6)f.appendChild(b.stateNode);else if(b.tag!==4&&b.tag!==27&&b.child!==null){b.child.return=b,b=b.child;continue}if(b===n)break t;for(;b.sibling===null;){if(b.return===null||b.return===n)break t;b=b.return}b.sibling.return=b.return,b=b.sibling}n.stateNode=f;t:switch(Kn(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&ka(n)}}return dn(n),n.subtreeFlags&=-33554433,Xd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==o&&ka(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(t=fe.current,zr(n)){if(t=n.stateNode,a=n.memoizedProps,o=null,c=Hn,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}t[On]=n,t=!!(t.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||Mv(t.nodeValue,a)),t||hs(n,!0)}else t=El(t).createTextNode(o),t[On]=n,n.stateNode=t}return dn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(o=zr(n),a!==null){if(t===null){if(!o)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[On]=n}else Js(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),t=!1}else a=ed(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(Mi(n),n):(Mi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return dn(n),null;case 13:if(o=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=zr(n),o!==null&&o.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[On]=n}else Js(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;dn(n),c=!1}else c=ed(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(Mi(n),n):(Mi(n),null)}return Mi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,t=t!==null&&t.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),jc(n,n.updateQueue),dn(n),null);case 4:return $(),t===null&&wh(n.stateNode.containerInfo),n.flags|=67108864,dn(n),null;case 10:return Fa(n.type),dn(n),null;case 19:if(md(n),o=n.memoizedState,o===null)return dn(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)hl(o,!1);else{if(bn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Nc(t),f!==null){for(n.flags|=128,hl(o,!1),t=f.updateQueue,n.updateQueue=t,jc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)K0(a,t),a=a.sibling;return ll(n,Yn.current&1|2),Oe&&Ia(n,o.treeForkCount),n.child}t=t.sibling}o.tail!==null&&it()>iu&&(n.flags|=128,c=!0,hl(o,!1),n.lanes=4194304)}else{if(!c)if(t=Nc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,jc(n,t),hl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Oe)return dn(n),null}else 2*it()-o.renderingStartTime>iu&&a!==536870912&&(n.flags|=128,c=!0,hl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(t=o.last,t!==null?t.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){t=o.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=t,o.tail=t.sibling,o.renderingStartTime=it(),t.sibling=null,f=Yn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Oe?ll(n,f):(a=f,It(qn,n),It(Yn,a),Jn===null&&(Jn=n)),Oe&&Ia(n,o.treeForkCount),t}return dn(n),null;case 22:case 23:return Mi(n),hd(),o=n.memoizedState!==null,t!==null?t.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(dn(n),n.subtreeFlags&6&&(n.flags|=8192)):dn(n),a=n.updateQueue,a!==null&&jc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),t!==null&&lt(ar),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Fa(Cn),dn(n),null;case 25:return null;case 30:return n.flags|=33554432,dn(n),null}throw Error(s(156,n.tag))}function UM(t,n){switch(Jf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Fa(Cn),$(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return me(n),null;case 31:if(n.memoizedState!==null){if(Mi(n),n.alternate===null)throw Error(s(340));Js()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(Mi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Js()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return md(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return $(),null;case 10:return Fa(n.type),null;case 22:case 23:return Mi(n),hd(),t!==null&&lt(ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Fa(Cn),null;case 25:return null;default:return null}}function Ex(t,n){switch(Jf(n),n.tag){case 3:Fa(Cn),$();break;case 26:case 27:case 5:me(n);break;case 4:$();break;case 31:n.memoizedState!==null&&Mi(n);break;case 13:Mi(n);break;case 19:md(n);break;case 10:Fa(n.type);break;case 22:case 23:Mi(n),hd(),t!==null&&lt(ar);break;case 24:Fa(Cn)}}function pl(t,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&t)===t){o=void 0;var f=a.create,b=a.inst;o=f(),b.destroy=o}a=a.next}while(a!==c)}}catch(D){en(n,n.return,D)}}function Ms(t,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&t)===t){var b=o.inst,D=b.destroy;if(D!==void 0){b.destroy=void 0,c=n;var k=a,ft=D;try{ft()}catch(Tt){en(c,k,Tt)}}}o=o.next}while(o!==f)}}catch(Tt){en(n,n.return,Tt)}}function wx(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{pg(n,a)}catch(o){en(t,t.return,o)}}}function Tx(t,n,a){a.props=cr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(o){en(t,n,o)}}function ha(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var o=t.stateNode;break;case 30:var c=t.stateNode,f=Ua(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Uv(f)),o=c.ref;break;case 7:if(t.stateNode===null){var b=new Ai(t);g(t.child,!1,bb,b,void 0,void 0),t.stateNode=b}o=t.stateNode;break;default:o=t.stateNode}typeof a=="function"?t.refCleanup=a(o):a.current=o}}catch(D){en(t,n,D)}}function Zn(t,n){var a=t.ref,o=t.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){en(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){en(t,n,c)}else a.current=null}function Wc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Bv(t.stateNode,n[a])}function Ax(t){for(var n=t.return;n!==null&&(Wd(n)&&Bv(t.stateNode,n.stateNode),!jd(n));)n=n.return}function ml(t){for(var n=t.return;n!==null&&(Wd(n)&&Eb(t.stateNode,n.stateNode),!jd(n));)n=n.return}function jd(t){return t.tag===5||t.tag===3||t.tag===27}function Wd(t){return t&&t.tag===7&&t.stateNode!==null}function qd(t){var n=t.type,a=t.memoizedProps,o=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){en(t,t.return,c)}}function Yd(t,n,a){try{var o=t.stateNode;sb(o,t.type,a,n),o[jn]=n}catch(c){en(t,t.return,c)}}function Rx(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Cs(t.type)||t.tag===4}function Zd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Rx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Cs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kd(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ua)),Wc(t,o),ye=!0;else if(c!==4&&(c===27&&(Wc(t,o),o=null,Cs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Kd(t,n,a,o),t=t.sibling;t!==null;)Kd(t,n,a,o),t=t.sibling}function qc(t,n,a,o){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Wc(t,o),ye=!0;else if(c!==4&&(c===27&&(Wc(t,o),o=null,Cs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(qc(t,n,a,o),t=t.sibling;t!==null;)qc(t,n,a,o),t=t.sibling}function Cx(t){var n=t.stateNode,a=t.memoizedProps;try{for(var o=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Kn(n,o,a),n[On]=t,n[jn]=a}catch(f){en(t,t.return,f)}}var Yc=!1,bi=null;function Nx(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Yc=!0)}var pa=null;function Dx(){var t=pa;return pa=null,t}var hi=0;function jr(t,n,a,o,c){return hi=0,Lx(t.child,n,a,o,c)}function Lx(t,n,a,o,c){for(var f=!1;t!==null;){if(t.tag===5){var b=t.stateNode;if(o!==null){var D=Uh(b);o.push(D),D.view&&(f=!0)}else f||Uh(b).view&&(f=!0);Yc=!0,Dv(b,hi===0?n:n+"_"+hi,a),hi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Lx(t.child,n,a,o,c)&&(f=!0));t=t.sibling}return f}function ma(t,n){for(;t!==null;)t.tag===5?Lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ma(t.child,n)),t=t.sibling}function Zc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Zc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Oa(n.default,n.share),n!=="none"&&(jr(t,a,n,null,!1)||ma(t.child,!1))}t=t.sibling}}function $d(t,n){if(t.tag===30){var a=t.stateNode,o=t.memoizedProps,c=Ua(o,a),f=Oa(o.default,a.paired?o.share:o.enter);f!=="none"?jr(t,c,f,null,!1)?(Zc(t),a.paired||n||Jr(t,o.onEnter)):ma(t.child,!1):Zc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)$d(t,n),t=t.sibling;else Zc(t)}function Qd(t){if(bi!==null&&bi.size!==0){var n=bi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Oa(a.default,a.share);if(f!=="none"&&(jr(t,o,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Jr(t,a.onShare)):ma(t.child,!1)),n.delete(o),n.size===0)break}}}Qd(t)}t=t.sibling}}}function Jd(t){if(t.tag===30){var n=t.memoizedProps,a=Ua(n,t.stateNode),o=bi!==null?bi.get(a):void 0,c=Oa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(jr(t,a,c,null,!1)?o!==void 0?(c=t.stateNode,o.paired=c,c.paired=o,bi.delete(a),Jr(t,n.onShare)):Jr(t,n.onExit):ma(t.child,!1)),bi!==null&&Qd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jd(t),t=t.sibling;else bi!==null&&Qd(t)}function Ux(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Ua(n,t.stateNode);n=Oa(n.default,n.update),t.flags&=-5,n!=="none"&&jr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ux(t);t=t.sibling}}function th(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ma(t.child,!1))}th(t)}t=t.sibling}}function Kc(t){if(t.tag===30)t.stateNode.paired=null,ma(t.child,!1),th(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Kc(t),t=t.sibling;else th(t)}function Ox(t){for(t=t.child;t!==null;)t.tag===30?ma(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ox(t),t=t.sibling}function eh(t,n,a,o,c,f,b){for(var D=!1;n!==null;){if(n.tag===5){var k=n.stateNode;if(f!==null&&hi<f.length){var ft=f[hi],Tt=Uh(k);(ft.view||Tt.view)&&(D=!0);var Ot;if(Ot=(t.flags&4)===0)if(Tt.clip)Ot=!0;else{Ot=ft.rect;var ot=Tt.rect;Ot=Ot.y!==ot.y||Ot.x!==ot.x||Ot.height!==ot.height||Ot.width!==ot.width}Ot&&(t.flags|=4),Tt.abs?Tt=!ft.abs:(ft=ft.rect,Tt=Tt.rect,Tt=ft.height!==Tt.height||ft.width!==Tt.width),Tt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Dv(k,hi===0?a:a+"_"+hi,c),D&&(t.flags&4)!==0||(pa===null&&(pa=[]),pa.push(k,hi===0?o:o+"_"+hi,n.memoizedProps)),hi++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&b?t.flags|=n.flags&32:eh(t,n.child,a,o,c,f,b)&&(D=!0));n=n.sibling}return D}function Px(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,o=t.stateNode,c=Ua(a,o),f=Oa(a.default,a.update),b;b=t.memoizedState,t.memoizedState=null,o=t;var D=t.child;hi=0,c=eh(o,D,c,c,f,b,!1),(t.flags&4)!==0&&c&&Jr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Px(t);t=t.sibling}}var Gn=!1,$e=!1,ga=!1,nh=!1,Ix=typeof WeakSet=="function"?WeakSet:Set,kn=null,xa=!1,gl=!1,$c=!1,ih=!1;function OM(t,n,a){if(t=t.containerInfo,Rh=co,t=H0(t),Vf(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else t:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,b=c.focusNode;c=c.focusOffset;try{o.nodeType,b.nodeType}catch{o=null;break t}var D=0,k=-1,ft=-1,Tt=0,Ot=0,ot=t,Mt=null;e:for(;;){for(var $t;ot!==o||f!==0&&ot.nodeType!==3||(k=D+f),ot!==b||c!==0&&ot.nodeType!==3||(ft=D+c),ot.nodeType===3&&(D+=ot.nodeValue.length),($t=ot.firstChild)!==null;)Mt=ot,ot=$t;for(;;){if(ot===t)break e;if(Mt===o&&++Tt===f&&(k=D),Mt===b&&++Ot===c&&(ft=D),($t=ot.nextSibling)!==null)break;ot=Mt,Mt=ot.parentNode}ot=$t}o=k===-1||ft===-1?null:{start:k,end:ft}}else o=null}o=o||{start:0,end:0}}else o=null;for(Ch={focusedElem:t,selectionRange:o},co=!1,a=(a&335544064)===a,kn=n,n=a?9270:1024;kn!==null;){if(t=kn,a&&(o=t.deletions,o!==null))for(f=0;f<o.length;f++)a&&Jd(o[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Nx(t),Qc(a);else{if(t.tag===22){if(o=t.alternate,t.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Jd(o),Qc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Nx(t),Qc(a);continue}}o=t.child,(t.subtreeFlags&n)!==0&&o!==null?(o.return=t,kn=o):(a&&Ux(t),Qc(a))}}bi=null}function Qc(t){for(;kn!==null;){var n=kn,a=t,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var b=cr(n.type,c);a=f.getSnapshotBeforeUpdate(b,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(D){en(n,n.return,D)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Ih(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Ih(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Ua(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Oa(c.default,c.update),c!=="none"&&jr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,kn=o;break}kn=n.return}}function zx(t,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:va(t,a),o&4&&pl(5,a);break;case 1:if(va(t,a),o&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(b){en(a,a.return,b)}else{var c=cr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(b){en(a,a.return,b)}}o&64&&wx(a),o&512&&ha(a,a.return);break;case 3:if(va(t,a),o&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{pg(t,n)}catch(b){en(a,a.return,b)}}break;case 27:n===null&&o&4&&Cx(a);case 26:case 5:va(t,a),n===null&&o&4&&qd(a),o&512&&ha(a,a.return);break;case 12:va(t,a);break;case 31:va(t,a),o&4&&Gx(t,a);break;case 13:va(t,a),o&4&&kx(t,a),o&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=WM.bind(null,a),Ab(t,a))));break;case 22:if(o=a.memoizedState!==null||Gn,!o){var f=n!==null&&n.memoizedState!==null||$e;n=Gn,c=$e,Gn=o,($e=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Zi(t,a,o)):va(t,a),Gn=n,$e=c}break;case 30:va(t,a),o&512&&ha(a,a.return);break;case 7:o&512&&ha(a,a.return);default:va(t,a)}}function ah(t,n){for(t=t.child;t!==null;)Fx(t,n),t=t.sibling}function Fx(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,b=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=b==null||typeof b=="boolean"?"":(""+b).trim()}}catch(k){en(t,t.return,k)}sh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ye=!0}catch(k){en(t,t.return,k)}break;case 18:try{var D=t.stateNode;n?Nv(D,!0):Nv(t.stateNode,!1)}catch(k){en(t,t.return,k)}break;case 22:case 23:t.memoizedState===null&&ah(t,n);break;default:ah(t,n)}}function sh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,o=n;switch(a.tag){case 4:Fx(a,o);break t;case 22:a.memoizedState===null&&sh(a,o);break t;default:sh(a,o)}}t=t.sibling}}function Bx(t){var n=t.alternate;n!==null&&(t.alternate=null,Bx(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&qt(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var xn=null,pi=!1;function qi(t,n,a){for(a=a.child;a!==null;)Hx(t,n,a),a=a.sibling}function Hx(t,n,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(ne,a)}catch{}switch(a.tag){case 26:$e||Zn(a,n),qi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!$e&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:$e||Zn(a,n),ml(a);var o=xn,c=pi;Cs(a.type)&&(xn=a.stateNode,pi=!1),qi(t,n,a),Xv(a.stateNode,a.type,a.memoizedProps),xn=o,pi=c;break;case 5:$e||Zn(a,n),ml(a);case 6:if(a.tag===6&&ml(a),o=xn,c=pi,xn=null,qi(t,n,a),xn=o,pi=c,xn!==null)if(pi)try{(xn.nodeType===9?xn.body:xn.nodeName==="HTML"?xn.ownerDocument.body:xn).removeChild(a.stateNode),ye=!0}catch(f){en(a,n,f)}else try{xn.removeChild(a.stateNode),ye=!0}catch(f){en(a,n,f)}break;case 18:xn!==null&&(pi?(t=xn,Cv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),uo(t)):Cv(xn,a.stateNode));break;case 4:o=xn,c=pi,xn=a.stateNode.containerInfo,pi=!0,qi(t,n,a),xn=o,pi=c;break;case 0:case 11:case 14:case 15:Ms(2,a,n),$e||Ms(4,a,n),qi(t,n,a);break;case 1:$e||(Zn(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Tx(a,n,o)),qi(t,n,a);break;case 21:qi(t,n,a);break;case 22:$e=(o=$e)||a.memoizedState!==null,qi(t,n,a),$e=o;break;case 30:Zn(a,n),qi(t,n,a);break;case 7:$e||Zn(a,n),qi(t,n,a);break;default:qi(t,n,a)}}function Gx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{uo(t)}catch(a){en(n,n.return,a)}}}function kx(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{uo(t)}catch(a){en(n,n.return,a)}}function PM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ix),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ix),n;default:throw Error(s(435,t.tag))}}function Jc(t,n){var a=PM(t);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=qM.bind(null,t,o);o.then(c,c)}})}function ai(t,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],b=t,D=n,k=D;t:for(;k!==null;){switch(k.tag){case 27:if(Cs(k.type)){xn=k.stateNode,pi=!1;break t}break;case 5:xn=k.stateNode,pi=!1;break t;case 3:case 4:xn=k.stateNode.containerInfo,pi=!0;break t}k=k.return}if(xn===null)throw Error(s(160));Hx(b,D,f),xn=null,pi=!1,b=f.alternate,b!==null&&(b.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Vx(n,t,a),n=n.sibling}var Yi=null;function Vx(t,n,a){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=t.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var b=o[f];b.ref.impl=b.nextImpl}ai(n,t,a),si(t),c&4&&(Ms(3,t,t.return),pl(3,t),Ms(5,t,t.return));break;case 1:ai(n,t,a),si(t),c&512&&($e||o===null||Zn(o,o.return)),c&64&&Gn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Yi,ai(n,t,a),si(t),c&512&&($e||o===null||Zn(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=t.memoizedState,o===null)if(a===null)if(t.stateNode===null)if(Gn)t.stateNode=Tv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[Wt]||o[On]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Kn(o,n,a),o[On]=t,Zt(o),n=o;break t;case"link":if(f=Kv("link","href",c).get(n+(a.href||""))){for(b=0;b<f.length;b++)if(o=f[b],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(b,1);break e}}o=c.createElement(n),Kn(o,n,a),c.head.appendChild(o);break;case"meta":if(f=Kv("meta","content",c).get(n+(a.content||""))){for(b=0;b<f.length;b++)if(o=f[b],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(b,1);break e}}o=c.createElement(n),Kn(o,n,a),c.head.appendChild(o);break;default:throw Error(s(468,n))}o[On]=t,Zt(o),n=o}t.stateNode=n}else Gn||Vh(f,t.type,t.stateNode);else t.stateNode=Zv(f,a,t.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||$e||n.parentNode.removeChild(n)):c.count--,a===null?Gn||Vh(f,t.type,t.stateNode):Zv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Yd(t,t.memoizedProps,o.memoizedProps);break;case 27:ai(n,t,a),si(t),c&512&&($e||o===null||Zn(o,o.return)),o!==null&&c&4&&Yd(t,t.memoizedProps,o.memoizedProps);break;case 5:if(f=ga,ga=!1,ai(n,t,a),ga=f,si(t),c&512&&($e||o===null||Zn(o,o.return)),t.flags&32){n=t.stateNode;try{Ar(n,""),ye=!0}catch(Tt){en(t,t.return,Tt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Yd(t,n,o!==null?o.memoizedProps:n)),c&1024&&(nh=!0);break;case 6:if(ai(n,t,a),si(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ye=!0}catch(Tt){en(t,t.return,Tt)}}break;case 3:if(ye=!1,pu=null,f=Yi,Yi=wl(n.containerInfo),ai(n,t,a),Yi=f,si(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{uo(n.containerInfo)}catch(Tt){en(t,t.return,Tt)}nh&&(nh=!1,Xx(t)),ye=!1;break;case 4:c=ga,ga=Gn,o=Ys(),f=Yi,Yi=wl(t.stateNode.containerInfo),ai(n,t,a),si(t),Yi=f,ye&&gl&&($c=!0),ye=o,ga=c;break;case 12:ai(n,t,a),si(t);break;case 31:ai(n,t,a),si(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 13:ai(n,t,a),si(t),t.child.flags&8192&&t.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(nu=it()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 22:f=t.memoizedState!==null,b=o!==null&&o.memoizedState!==null;var D=Gn,k=$e,ft=ga;Gn=D||f,ga=ft||f,$e=k||b,ai(n,t,a),$e=k,ga=ft,Gn=D,si(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||b||Gn||$e||(n=b||$e,a=Gn,o=$e,Gn=f||Gn,$e=n,bs(t,2),Gn=a,$e=o),!f&&ga||ah(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Jc(t,a))));break;case 19:ai(n,t,a),si(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Jc(t,n)));break;case 30:c&512&&($e||o===null||Zn(o,o.return)),c=Ys(),f=gl,b=(a&335544064)===a,D=t.memoizedProps,gl=b&&Oa(D.default,D.update)!=="none",ai(n,t,a),si(t),b&&o!==null&&ye&&(t.flags|=4),gl=f,ye=c;break;case 21:break;case 7:c&512&&($e||o===null||Zn(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=t);default:ai(n,t,a),si(t)}}function si(t){var n=t.flags;if(n&2){try{for(var a,o=t.return;o!==null;){if(Rx(o)){a=o;break}o=o.return}o=null;for(var c=t.return;c!==null;){if(Wd(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(jd(c))break;c=c.return}var b=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var D=a.stateNode,k=Zd(t);qc(t,k,D,b);break;case 5:var ft=a.stateNode;a.flags&32&&(Ar(ft,""),a.flags&=-33);var Tt=Zd(t);qc(t,Tt,ft,b);break;case 3:case 4:var Ot=a.stateNode.containerInfo,ot=Zd(t);Kd(t,ot,Ot,b);break;default:throw Error(s(161))}}catch(Mt){en(t,t.return,Mt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Xx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Xx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,co=!0,n.reset(),co=!1),t=t.sibling}}function Wr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)jx(n,t),n=n.sibling;else Px(n)}function jx(t,n){var a=t.alternate;if(a===null)$d(t,!1);else switch(t.tag){case 3:if(ih=xa=!1,Dx(),Wr(n,t),!xa&&!$c){if(t=pa,t!==null)for(var o=0;o<t.length;o+=3){a=t[o];var c=t[o+1];Lv(a,t[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ih=!0}pa=null;break;case 5:Wr(n,t);break;case 4:o=xa,xa=!1,Wr(n,t),xa&&($c=!0),xa=o;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?$d(t,!1):Wr(n,t));break;case 30:o=xa,c=Dx(),xa=!1,Wr(n,t),xa&&(t.flags|=4);var f=t.memoizedProps,b=t.stateNode;n=Ua(f,b),b=Ua(a.memoizedProps,b);var D=Oa(f.default,f.update);D==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,hi=0,n=eh(t,a,n,b,D,f,!0),hi!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Jr(t,t.memoizedProps.onUpdate),pa=c):c!==null&&(c.push.apply(c,pa),pa=c),xa=(t.flags&32)!==0?!0:o;break;default:Wr(n,t)}}function va(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)zx(t,n.alternate,n),n=n.sibling}function bs(t,n){for(t=t.child;t!==null;){var a=t,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Ms(4,a,a.return),bs(a,o);break;case 1:Zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Tx(a,a.return,c),bs(a,o);break;case 27:(o&2)!==0&&Xv(a.stateNode,a.type,a.memoizedProps);case 5:Zn(a,a.return),a.tag!==5&&a.tag!==27||ml(a),bs(a,o);break;case 6:ml(a);break;case 26:Zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||$e||c.parentNode.removeChild(c),bs(a,o);break;case 22:a.memoizedState===null&&bs(a,o);break;case 30:Zn(a,a.return),bs(a,o);break;case 7:Zn(a,a.return);default:bs(a,o)}t=t.sibling}}function Zi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=t,f=n,b=f.flags,D=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Zi(c,f,a),pl(4,f);break;case 1:if(Zi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(Tt){en(o,o.return,Tt)}if(o=f,c=o.updateQueue,c!==null){var k=o.stateNode;try{var ft=c.shared.hiddenCallbacks;if(ft!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ft.length;c++)hg(ft[c],k)}catch(Tt){en(o,o.return,Tt)}}D&&b&64&&wx(f),ha(f,f.return);break;case 27:(a&2)!==0&&Cx(f);case 5:f.tag!==5&&f.tag!==27||Ax(f),Zi(c,f,a),D&&o===null&&b&4&&qd(f),ha(f,f.return);break;case 6:Ax(f);break;case 26:k=f.stateNode,f.memoizedState!==null||k===null||Gn||Vh(wl(k.ownerDocument),f.type,k),Zi(c,f,a),D&&o===null&&b&4&&qd(f),ha(f,f.return);break;case 12:Zi(c,f,a);break;case 31:Zi(c,f,a),D&&b&4&&Gx(c,f);break;case 13:Zi(c,f,a),D&&b&4&&kx(c,f);break;case 22:f.memoizedState===null&&Zi(c,f,a),ha(f,f.return);break;case 30:Zi(c,f,a),ha(f,f.return);break;case 7:ha(f,f.return);default:Zi(c,f,a)}n=n.sibling}}function rh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&el(a))}function oh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&el(t))}function Bi(t,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Wx(t,n,a,o),n=n.sibling;else c&&Ox(n)}function Wx(t,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Kc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Bi(t,n,a,o),f&2048&&pl(9,n);break;case 1:Bi(t,n,a,o);break;case 3:Bi(t,n,a,o),c&&ih&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&el(f)));break;case 12:if(f&2048){Bi(t,n,a,o),f=n.stateNode;try{var b=n.memoizedProps,D=b.id,k=b.onPostCommit;typeof k=="function"&&k(D,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(ft){en(n,n.return,ft)}}else Bi(t,n,a,o);break;case 31:Bi(t,n,a,o);break;case 13:Bi(t,n,a,o);break;case 23:break;case 22:b=n.stateNode,D=n.alternate,n.memoizedState!==null?(c&&D!==null&&D.memoizedState===null&&Kc(D),b._visibility&2?Bi(t,n,a,o):xl(t,n)):(c&&D!==null&&D.memoizedState!==null&&Kc(n),b._visibility&2?Bi(t,n,a,o):(b._visibility|=2,qr(t,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&rh(D,n);break;case 24:Bi(t,n,a,o),f&2048&&oh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ma(f.child,!0),ma(n.child,!0))),Bi(t,n,a,o);break;default:Bi(t,n,a,o)}}function qr(t,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,b=n,D=a,k=o,ft=b.flags;switch(b.tag){case 0:case 11:case 15:qr(f,b,D,k,c),pl(8,b);break;case 23:break;case 22:var Tt=b.stateNode;b.memoizedState!==null?Tt._visibility&2?qr(f,b,D,k,c):xl(f,b):(Tt._visibility|=2,qr(f,b,D,k,c)),c&&ft&2048&&rh(b.alternate,b);break;case 24:qr(f,b,D,k,c),c&&ft&2048&&oh(b.alternate,b);break;default:qr(f,b,D,k,c)}n=n.sibling}}function xl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,o=n,c=o.flags;switch(o.tag){case 22:xl(a,o),c&2048&&rh(o.alternate,o);break;case 24:xl(a,o),c&2048&&oh(o.alternate,o);break;default:xl(a,o)}n=n.sibling}}var ur=8192;function fr(t,n,a){if(t.subtreeFlags&ur)for(t=t.child;t!==null;)qx(t,n,a),t=t.sibling}function qx(t,n,a){switch(t.tag){case 26:fr(t,n,a),t.flags&ur&&(t.memoizedState!==null?Gb(a,Yi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&t1(a,t)));break;case 5:fr(t,n,a),t.flags&ur&&(t=t.stateNode,(n&335544128)===n&&t1(a,t));break;case 3:case 4:var o=Yi;Yi=wl(t.stateNode.containerInfo),fr(t,n,a),Yi=o;break;case 22:t.memoizedState===null&&(o=t.alternate,o!==null&&o.memoizedState!==null?(o=ur,ur=16777216,fr(t,n,a),ur=o):fr(t,n,a));break;case 30:if((t.flags&ur)!==0&&(o=t.memoizedProps.name,o!=null&&o!=="auto")){var c=t.stateNode;c.paired=null,bi===null&&(bi=new Map),bi.set(o,c)}fr(t,n,a);break;default:fr(t,n,a)}}function Yx(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function vl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];kn=o,Kx(o,t)}Yx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Zx(t),t=t.sibling}function Zx(t){switch(t.tag){case 0:case 11:case 15:vl(t),t.flags&2048&&Ms(9,t,t.return);break;case 3:vl(t);break;case 12:vl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,tu(t)):vl(t);break;default:vl(t)}}function tu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];kn=o,Kx(o,t)}Yx(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ms(8,n,n.return),tu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,tu(n));break;default:tu(n)}t=t.sibling}}function Kx(t,n){for(;kn!==null;){var a=kn;switch(a.tag){case 0:case 11:case 15:Ms(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:el(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,kn=o;else t:for(a=t;kn!==null;){o=kn;var c=o.sibling,f=o.return;if(Bx(o),o===a){kn=null;break t}if(c!==null){c.return=f,kn=c;break t}kn=f}}}var IM={getCacheForType:function(t){var n=Wn(Cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Wn(Cn).controller.signal}},zM=typeof WeakMap=="function"?WeakMap:Map,Ze=0,ln=null,Ie=null,Fe=0,tn=0,Ei=null,Es=!1,Yr=!1,lh=!1,Va=0,bn=0,ws=0,dr=0,eu=0,wi=0,Zr=0,_l=null,mi=null,ch=!1,nu=0,$x=0,iu=1/0,au=null,Ts=null,yn=0,Ki=null,hr=null,_a=0,uh=0,fh=null,Qx=null,Kr=null,$r=null,Qr=null,yl=0,su=null;function Ti(){return(Ze&2)!==0&&Fe!==0?Fe&-Fe:vt.T!==null?Sh():Vo()}function Jx(){if(wi===0)if((Fe&536870912)===0||Oe){var t=rn;rn<<=1,(rn&3932160)===0&&(rn=262144),wi=t}else wi=536870912;return t=qn.current,t!==null&&(t.flags|=32),wi}function Jr(t,n){if(n!=null){var a=t.stateNode,o=a.ref;o===null&&(o=a.ref=Uv(Ua(t.memoizedProps,a))),$r===null&&($r=[]),$r.push(n.bind(null,o))}}function gi(t,n,a){(t===ln&&(tn===2||tn===9)||t.cancelPendingCommit!==null)&&(to(t,0),As(t,Fe,wi,!1)),Xi(t,a),((Ze&2)===0||t!==ln)&&(t===ln&&((Ze&2)===0&&(dr|=a),bn===4&&As(t,Fe,wi,!1)),ya(t))}function tv(t,n,a){if((Ze&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&t.expiredLanes)===0||_i(t,n),c=o?HM(t,n):hh(t,n,!0),f=o;do{if(c===0){Yr&&!o&&As(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!FM(a)){c=hh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var b=0;else b=t.pendingLanes&-536870913,b=b!==0?b:b&536870912?536870912:0;if(b!==0){n=b;t:{var D=t;c=_l;var k=D.current.memoizedState.isDehydrated;if(k&&(to(D,b).flags|=256),b=hh(D,b,!1),b!==2&&b!==6){if(lh&&!k){D.errorRecoveryDisabledLanes|=f,dr|=f,c=4;break t}f=mi,mi=c,f!==null&&(mi===null?mi=f:mi.push.apply(mi,f))}c=b}if(f=!1,c!==2)continue}}if(c===1){to(t,0),As(t,n,0,!0);break}t:{switch(o=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:As(o,n,wi,!Es);break t;case 2:mi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=nu+300-it(),10<c)){if(As(o,n,wi,!Es),Ca(o,0,!0)!==0)break t;_a=n,o.timeoutHandle=Lh(ev.bind(null,o,a,mi,au,ch,n,wi,dr,Zr,Es,f,"Throttled",-0,0),c);break t}ev(o,a,mi,au,ch,n,wi,dr,Zr,Es,f,null,-0,0)}}break}while(!0);ya(t)}function ev(t,n,a,o,c,f,b,D,k,ft,Tt,Ot,ot,Mt){t.timeoutHandle=-1;var $t=n.subtreeFlags,ue=(f&335544064)===f;if(Ot=null,(ue||$t&8192||($t&16785408)===16785408)&&(Ot={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ua},bi=null,qx(n,f,Ot),ue&&($t=Ot,ue=t.containerInfo,ue=(ue.nodeType===9?ue:ue.ownerDocument).__reactViewTransition,ue!=null&&($t.count++,$t.waitingForViewTransition=!0,$t=Rl.bind($t),ue.finished.then($t,$t))),$t=(f&62914560)===f?nu-it():(f&4194048)===f?$x-it():0,$t=kb(Ot,$t),$t!==null)){_a=f,t.cancelPendingCommit=$t(cv.bind(null,t,n,f,a,o,c,b,D,k,ft,Tt,Ot,null,ot,Mt)),As(t,f,b,!ft);return}cv(t,n,f,a,o,c,b,D,k,ft,Tt,Ot)}function FM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!Si(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function As(t,n,a,o){n=Na(t,n),n&=~eu,n&=~dr,t.suspendedLanes|=n,t.pingedLanes&=~n,o&&(t.warmLanes|=n),o=t.expirationTimes;for(var c=n;0<c;){var f=31-ie(c),b=1<<f;o[f]=-1,c&=~b}a!==0&&Ho(t,a,n)}function ru(){return(Ze&6)===0?(Sl(0),!1):!0}function dh(){if(Ie!==null){if(tn===0)var t=Ie.return;else t=Ie,za=tr=null,yd(t),Hr=null,al=0,t=Ie;for(;t!==null;)Ex(t.alternate,t),t=t.return;Ie=null}}function to(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,lb(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),_a=0,dh(),ln=t,Ie=a=Pa(t.current,null),Fe=n,tn=0,Ei=null,Es=!1,Yr=_i(t,n),lh=!1,Zr=wi=eu=dr=ws=bn=0,mi=_l=null,ch=!1,Va=Na(t,n),pc(),a}function nv(t,n){Ce=null,vt.H=Bc,n===Br||n===wc?(n=cg(),tn=3):n===od?(n=cg(),tn=4):tn=n===Pd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ei=n,Ie===null&&(bn=1,Hc(t,Pi(n,t.current)))}function iv(){var t=qn.current;return t===null?!0:(Fe&4194048)===Fe?Jn===null:(Fe&62914560)===Fe||(Fe&536870912)!==0?t===Jn:!1}function av(){var t=vt.H;return vt.H=Bc,t===null?Bc:t}function sv(){var t=vt.A;return vt.A=IM,t}function ou(){bn=4,Es||(Fe&4194048)!==Fe&&qn.current!==null||(Yr=!0),(ws&134217727)===0&&(dr&134217727)===0||ln===null||As(ln,Fe,wi,!1)}function hh(t,n,a){var o=Ze;Ze|=2;var c=av(),f=sv();(ln!==t||Fe!==n)&&(au=null,to(t,n)),n=!1;var b=bn;t:do try{if(tn!==0&&Ie!==null){var D=Ie,k=Ei;switch(tn){case 8:dh(),b=6;break t;case 3:case 2:case 9:case 6:qn.current===null&&(n=!0);var ft=tn;if(tn=0,Ei=null,eo(t,D,k,ft),a&&Yr){b=0;break t}break;default:ft=tn,tn=0,Ei=null,eo(t,D,k,ft)}}BM(),b=bn;break}catch(Tt){nv(t,Tt)}while(!0);return n&&t.shellSuspendCounter++,za=tr=null,Ze=o,vt.H=c,vt.A=f,Ie===null&&(ln=null,Fe=0,pc()),b}function BM(){for(;Ie!==null;)rv(Ie)}function HM(t,n){var a=Ze;Ze|=2;var o=av(),c=sv();ln!==t||Fe!==n?(au=null,iu=it()+500,to(t,n)):Yr=_i(t,n);t:do try{if(tn!==0&&Ie!==null){n=Ie;var f=Ei;e:switch(tn){case 1:tn=0,Ei=null,eo(t,n,f,1);break;case 2:case 9:if(og(f)){tn=0,Ei=null,ov(n);break}n=function(){tn!==2&&tn!==9||ln!==t||(tn=7),ya(t)},f.then(n,n);break t;case 3:tn=7;break t;case 4:tn=5;break t;case 7:og(f)?(tn=0,Ei=null,ov(n)):(tn=0,Ei=null,eo(t,n,f,7));break;case 5:var b=null;switch(Ie.tag){case 26:b=Ie.memoizedState;case 5:case 27:var D=Ie;if(b?Qv(b):D.stateNode.complete){tn=0,Ei=null;var k=D.sibling;if(k!==null)Ie=k;else{var ft=D.return;ft!==null?(Ie=ft,lu(ft)):Ie=null}break e}}tn=0,Ei=null,eo(t,n,f,5);break;case 6:tn=0,Ei=null,eo(t,n,f,6);break;case 8:dh(),bn=6;break t;default:throw Error(s(462))}}GM();break}catch(Tt){nv(t,Tt)}while(!0);return za=tr=null,vt.H=o,vt.A=c,Ze=a,Ie!==null?0:(ln=null,Fe=0,pc(),bn)}function GM(){for(;Ie!==null&&!gt();)rv(Ie)}function rv(t){var n=Mx(t.alternate,t,Va);t.memoizedProps=t.pendingProps,n===null?lu(t):Ie=n}function ov(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=mx(a,n,n.pendingProps,n.type,void 0,Fe);break;case 11:n=mx(a,n,n.pendingProps,n.type.render,n.ref,Fe);break;case 5:yd(n);var o=n;o===Hn&&(Oe?(yc(o),o.tag===5&&o.stateNode!=null&&(fn=o.stateNode)):(yc(o),Oe=!0));default:Ex(a,n),n=Ie=K0(n,Va),n=Mx(a,n,Va)}t.memoizedProps=t.pendingProps,n===null?lu(t):Ie=n}function eo(t,n,a,o){za=tr=null,yd(n),Hr=null,al=0;var c=n.return;try{if(RM(t,c,n,a,Fe)){bn=1,Hc(t,Pi(a,t.current)),Ie=null;return}}catch(f){if(c!==null)throw Ie=c,f;bn=1,Hc(t,Pi(a,t.current)),Ie=null;return}n.flags&32768?(Oe||o===1?t=!0:Yr||(Fe&536870912)!==0?t=!1:(Es=t=!0,(o===2||o===9||o===3||o===6)&&(o=qn.current,o!==null&&o.tag===13&&(o.flags|=16384))),lv(n,t)):lu(n)}function lu(t){var n=t;do{if((n.flags&32768)!==0){lv(n,Es);return}t=n.return;var a=LM(n.alternate,n,Va);if(a!==null){Ie=a;return}if(n=n.sibling,n!==null){Ie=n;return}Ie=n=t}while(n!==null);bn===0&&(bn=5)}function lv(t,n){do{var a=UM(t.alternate,t);if(a!==null){a.flags&=32767,Ie=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ie=t;return}Ie=t=a}while(t!==null);bn=6,Ie=null}function cv(t,n,a,o,c,f,b,D,k,ft,Tt,Ot){t.cancelPendingCommit=null;do cu();while(yn!==0);if((Ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ln&&(Ie=ln=null,Fe=0),hr=n,Ki=t,_a=a,fh=c,Qx=o,kM(t,n,a,b,D,k,Ot)}}function kM(t,n,a,o,c,f,b){var D=n.lanes|n.childLanes;if(uh=D,D|=Yf,os(t,a,D,o,c,f),$r=null,(a&335544064)===a?(Qr=gM(t),o=10262):(Qr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(t.callbackNode=null,t.callbackPriority=0,YM(at,function(){return xh(),null})):(t.callbackNode=null,t.callbackPriority=0),Yc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=vt.T,vt.T=null,c=Ft.p,Ft.p=2,f=Ze,Ze|=4;try{OM(t,n,a)}finally{Ze=f,Ft.p=c,vt.T=o}}yn=1,Yc?Kr=pb(b,t.containerInfo,Qr,ph,mh,XM,gh,xh,VM):(ph(),mh(),gh())}function VM(t){if(yn!==0){var n=Ki.onRecoverableError;n(t,{componentStack:null})}}function XM(){yn===3&&(yn=0,jx(hr,Ki),yn=4)}function ph(){if(yn===1){yn=0;var t=Ki,n=hr,a=_a,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=vt.T,vt.T=null;var c=Ft.p;Ft.p=2;var f=Ze;Ze|=4;try{gl=$c=!1,Vx(n,t,a),a=Ch;var b=H0(t.containerInfo),D=a.focusedElem,k=a.selectionRange;if(b!==D&&D&&D.ownerDocument&&B0(D.ownerDocument.documentElement,D)){if(k!==null&&Vf(D)){var ft=k.start,Tt=k.end;if(Tt===void 0&&(Tt=ft),"selectionStart"in D)D.selectionStart=ft,D.selectionEnd=Math.min(Tt,D.value.length);else{var Ot=D.ownerDocument||document,ot=Ot&&Ot.defaultView||window;if(ot.getSelection){var Mt=ot.getSelection(),$t=D.textContent.length,ue=Math.min(k.start,$t),Ne=k.end===void 0?ue:Math.min(k.end,$t);!Mt.extend&&ue>Ne&&(b=Ne,Ne=ue,ue=b);var ut=F0(D,ue),nt=F0(D,Ne);if(ut&&nt&&(Mt.rangeCount!==1||Mt.anchorNode!==ut.node||Mt.anchorOffset!==ut.offset||Mt.focusNode!==nt.node||Mt.focusOffset!==nt.offset)){var xt=Ot.createRange();xt.setStart(ut.node,ut.offset),Mt.removeAllRanges(),ue>Ne?(Mt.addRange(xt),Mt.extend(nt.node,nt.offset)):(xt.setEnd(nt.node,nt.offset),Mt.addRange(xt))}}}}for(Ot=[],Mt=D;Mt=Mt.parentNode;)Mt.nodeType===1&&Ot.push({element:Mt,left:Mt.scrollLeft,top:Mt.scrollTop});for(typeof D.focus=="function"&&D.focus(),D=0;D<Ot.length;D++){var Lt=Ot[D];Lt.element.scrollLeft=Lt.left,Lt.element.scrollTop=Lt.top}}co=!!Rh,Ch=Rh=null}finally{Ze=f,Ft.p=c,vt.T=o}}t.current=n,yn=2}}function mh(){if(yn===2){yn=0;var t=Ki,n=hr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=vt.T,vt.T=null;var o=Ft.p;Ft.p=2;var c=Ze;Ze|=4;try{zx(t,n.alternate,n)}finally{Ze=c,Ft.p=o,vt.T=a}}yn=3}}function gh(){if(yn===4||yn===3){yn=0;var t=Kr;Kr=null,yt();var n=Ki,a=hr,o=_a,c=Qx,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?yn=5:(yn=0,hr=Ki=null,uv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ts=null),wr(o),a=a.stateNode,le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(ne,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=vt.T,f=Ft.p,Ft.p=2,vt.T=null;try{for(var b=n.onRecoverableError,D=0;D<c.length;D++){var k=c[D];b(k.value,{componentStack:k.stack})}}finally{vt.T=a,Ft.p=f}}if(c=$r,b=Qr,Qr=null,c!==null&&($r=null,b===null&&(b=[]),t!==null))for(k=0;k<c.length;k++)a=(0,c[k])(b),a!==void 0&&t.finished.finally(a);(_a&3)!==0&&cu(),ya(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===su?yl++:(yl=0,su=n):(yl=0,su=null),Sl(0)}}function uv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,el(n)))}function cu(){return Kr!==null&&(Kr.skipTransition(),Kr=null),ph(),mh(),gh(),xh()}function xh(){if(yn!==5)return!1;var t=Ki,n=uh;uh=0;var a=wr(_a),o=vt.T,c=Ft.p;try{Ft.p=32>a?32:a,vt.T=null,a=fh,fh=null;var f=Ki,b=_a;if(yn=0,hr=Ki=null,_a=0,(Ze&6)!==0)throw Error(s(331));var D=Ze;if(Ze|=4,Zx(f.current),Wx(f,f.current,b,a),Ze=D,Sl(0,!1),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(ne,f)}catch{}return!0}finally{Ft.p=c,vt.T=o,uv(t,n)}}function fv(t,n,a){n=Pi(a,n),n=Od(t.stateNode,n,2),t=vs(t,n,2),t!==null&&(Xi(t,2),ya(t))}function en(t,n,a){if(t.tag===3)fv(t,t,a);else for(;n!==null;){if(n.tag===3){fv(n,t,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(Ts===null||!Ts.has(o))){t=Pi(a,t),a=ox(2),o=vs(n,a,2),o!==null&&(lx(a,o,n,t),Xi(o,2),ya(o));break}}n=n.return}}function vh(t,n,a){var o=t.pingCache;if(o===null){o=t.pingCache=new zM;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(lh=!0,c.add(a),t=jM.bind(null,t,n,a),n.then(t,t))}function jM(t,n,a){var o=t.pingCache;o!==null&&o.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ln===t&&(Fe&a)===a&&((bn===4||bn===3&&(Fe&62914560)===Fe&&300>it()-nu)&&(Ze&2)===0?to(t,0):eu|=a,Zr===Fe&&(Zr=0)),ya(t)}function dv(t,n){n===0&&(n=la()),t=$s(t,n),t!==null&&(Xi(t,n),ya(t))}function WM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),dv(t,a)}function qM(t,n){var a=0;switch(t.tag){case 31:case 13:var o=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=t.stateNode;break;case 22:o=t.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),dv(t,a)}function YM(t,n){return Gt(t,n)}var no=null,io=null,_h=!1,uu=!1,yh=!1,Rs=0;function ya(t){t!==io&&t.next===null&&(io===null?no=io=t:io=io.next=t),uu=!0,_h||(_h=!0,KM())}function Sl(t,n){if(!yh&&uu){yh=!0;do for(var a=!1,o=no;o!==null;){if(t!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var b=o.suspendedLanes,D=o.pingedLanes;f=(1<<31-ie(42|t)+1)-1,f&=c&~(b&~D),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,gv(o,f))}else f=Fe,f=Ca(o,o===ln?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||_i(o,f)||(a=!0,gv(o,f));o=o.next}while(a);yh=!1}}function ZM(){hv()}function hv(){uu=_h=!1;var t=0;Rs!==0&&ob()&&(t=Rs);for(var n=it(),a=null,o=no;o!==null;){var c=o.next,f=pv(o,n);f===0?(o.next=null,a===null?no=c:a.next=c,c===null&&(io=a)):(a=o,(t!==0||(f&3)!==0)&&(uu=!0)),o=c}yn!==0&&yn!==5||Sl(t),Rs!==0&&(Rs=0)}function pv(t,n){for(var a=t.suspendedLanes,o=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var b=31-ie(f),D=1<<b,k=c[b];k===-1?((D&a)===0||(D&o)!==0)&&(c[b]=Xn(D,n)):k<=n&&(t.expiredLanes|=D),f&=~D}if(n=ln,a=Fe,a=Ca(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o=t.callbackNode,a===0||t===n&&(tn===2||tn===9)||t.cancelPendingCommit!==null)return o!==null&&o!==null&&tt(o),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||_i(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(o!==null&&tt(o),wr(a)){case 2:case 8:a=I;break;case 32:a=at;break;case 268435456:a=Nt;break;default:a=at}return o=mv.bind(null,t),a=Gt(a,o),t.callbackPriority=n,t.callbackNode=a,n}return o!==null&&o!==null&&tt(o),t.callbackPriority=2,t.callbackNode=null,2}function mv(t,n){if(yn!==0&&yn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(cu()&&t.callbackNode!==a)return null;var o=Fe;return o=Ca(t,t===ln?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),o===0?null:(tv(t,o,n),pv(t,it()),t.callbackNode!=null&&t.callbackNode===a?mv.bind(null,t):null)}function gv(t,n){if(cu())return null;tv(t,n,!0)}function KM(){cb(function(){(Ze&6)!==0?Gt(st,ZM):hv()})}function Sh(){if(Rs===0){var t=ir;t===0&&(t=un,un<<=1,(un&261888)===0&&(un=256)),Rs=t}return Rs}function xv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:rc(t)}function $M(t,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=xv((c[jn]||null).action),b=o.submitter;b&&(n=(n=b[jn]||null)?xv(n.formAction):b.getAttribute("formAction"),n!==null&&(f=n,b=null));var D=new uc("action","action",null,o,c);t.push({event:D,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(Rs!==0){var k=new FormData(c,b);Cd(a,{pending:!0,data:k,method:c.method,action:f},null,k)}}else typeof f=="function"&&(D.preventDefault(),k=new FormData(c,b),Cd(a,{pending:!0,data:k,method:c.method,action:f},f,k))},currentTarget:c}]})}}for(var Mh=0;Mh<qf.length;Mh++){var bh=qf[Mh],QM=bh.toLowerCase(),JM=bh[0].toUpperCase()+bh.slice(1);Wi(QM,"on"+JM)}Wi(V0,"onAnimationEnd"),Wi(X0,"onAnimationIteration"),Wi(j0,"onAnimationStart"),Wi("dblclick","onDoubleClick"),Wi("focusin","onFocus"),Wi("focusout","onBlur"),Wi(lM,"onTransitionRun"),Wi(cM,"onTransitionStart"),Wi(uM,"onTransitionCancel"),Wi(W0,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),ke("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ke("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ke("onBeforeInput",["compositionend","keypress","textInput","paste"]),ke("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ke("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ml));function vv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var o=t[a],c=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var b=o.length-1;0<=b;b--){var D=o[b],k=D.instance,ft=D.currentTarget;if(D=D.listener,k!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=ft;try{f(c)}catch(Tt){hc(Tt)}c.currentTarget=null,f=k}else for(b=0;b<o.length;b++){if(D=o[b],k=D.instance,ft=D.currentTarget,D=D.listener,k!==f&&c.isPropagationStopped())break t;f=D,c.currentTarget=ft;try{f(c)}catch(Tt){hc(Tt)}c.currentTarget=null,f=k}}}}function ze(t,n){var a=n[et];a===void 0&&(a=n[et]=new Set);var o=t+"__bubble";a.has(o)||(_v(n,t,2,!1),a.add(o))}function Eh(t,n,a){var o=0;n&&(o|=4),_v(a,t,o,n)}var fu="_reactListening"+Math.random().toString(36).slice(2);function wh(t){if(!t[fu]){t[fu]=!0,vn.forEach(function(a){a!=="selectionchange"&&(tb.has(a)||Eh(a,!1,t),Eh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[fu]||(n[fu]=!0,Eh("selectionchange",!1,n))}}function _v(t,n,a,o){switch(l1(n)){case 2:var c=Wb;break;case 8:c=qb;break;default:c=jh}a=c.bind(null,n,a,t),c=void 0,!Uf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Th(t,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var b=o.tag;if(b===3||b===4){var D=o.stateNode.containerInfo;if(D===c)break;if(b===4)for(b=o.return;b!==null;){var k=b.tag;if((k===3||k===4)&&b.stateNode.containerInfo===c)return;b=b.return}for(;D!==null;){if(b=Kt(D),b===null)return;if(k=b.tag,k===5||k===6||k===26||k===27){o=f=b;continue t}D=D.parentNode}}o=o.return}_0(function(){var ft=f,Tt=Df(a),Ot=[];t:{var ot=q0.get(t);if(ot!==void 0){var Mt=uc,$t=t;switch(t){case"keypress":if(lc(a)===0)break t;case"keydown":case"keyup":Mt=FS;break;case"focusin":$t="focus",Mt=zf;break;case"focusout":$t="blur",Mt=zf;break;case"beforeblur":case"afterblur":Mt=zf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Mt=M0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Mt=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Mt=VS;break;case V0:case X0:case j0:Mt=CS;break;case W0:Mt=jS;break;case"scroll":case"scrollend":Mt=ES;break;case"wheel":Mt=qS;break;case"copy":case"cut":case"paste":Mt=DS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Mt=E0;break;case"submit":Mt=GS;break;case"toggle":case"beforetoggle":Mt=ZS}var ue=(n&4)!==0,Ne=!ue&&(t==="scroll"||t==="scrollend"),ut=ue?ot!==null?ot+"Capture":null:ot;ue=[];for(var nt=ft,xt;nt!==null;){var Lt=nt;if(xt=Lt.stateNode,Lt=Lt.tag,Lt!==5&&Lt!==26&&Lt!==27||xt===null||ut===null||(Lt=Xo(nt,ut),Lt!=null&&ue.push(bl(nt,Lt,xt))),Ne)break;nt=nt.return}0<ue.length&&(ot=new Mt(ot,$t,null,a,Tt),Ot.push({event:ot,listeners:ue}))}}if((n&7)===0){t:{if(Mt=t==="mouseover"||t==="pointerover",ot=t==="mouseout"||t==="pointerout",Mt&&a!==Nf&&($t=a.relatedTarget||a.fromElement)&&(Kt($t)||$t[U]))break t;(ot||Mt)&&($t=Tt.window===Tt?Tt:(Mt=Tt.ownerDocument)?Mt.defaultView||Mt.parentWindow:window,ot?(Mt=a.relatedTarget||a.toElement,ot=ft,Mt=Mt?Kt(Mt):null,Mt!==null&&(Ne=u(Mt),ue=Mt.tag,Mt!==Ne||ue!==5&&ue!==27&&ue!==6)&&(Mt=null)):(ot=null,Mt=ft),ot!==Mt&&(ue=M0,Lt="onMouseLeave",ut="onMouseEnter",nt="mouse",(t==="pointerout"||t==="pointerover")&&(ue=E0,Lt="onPointerLeave",ut="onPointerEnter",nt="pointer"),Ne=ot==null?$t:ge(ot),xt=Mt==null?$t:ge(Mt),$t=new ue(Lt,nt+"leave",ot,a,Tt),$t.target=Ne,$t.relatedTarget=xt,Lt=null,Kt(Tt)===ft&&(ue=new ue(ut,nt+"enter",Mt,a,Tt),ue.target=xt,ue.relatedTarget=Ne,Lt=ue),Ne=Lt,ue=ot&&Mt?L(ot,Mt,eb):null,ot!==null&&yv(Ot,$t,ot,ue,!1),Mt!==null&&Ne!==null&&yv(Ot,Ne,Mt,ue,!0)))}t:{if(ot=ft?ge(ft):window,Mt=ot.nodeName&&ot.nodeName.toLowerCase(),Mt==="select"||Mt==="input"&&ot.type==="file")var se=L0;else if(N0(ot))if(U0)se=sM;else{se=iM;var Be=nM}else Mt=ot.nodeName,!Mt||Mt.toLowerCase()!=="input"||ot.type!=="checkbox"&&ot.type!=="radio"?ft&&Cf(ft.elementType)&&(se=L0):se=aM;if(se&&(se=se(t,ft))){D0(Ot,se,a,Tt);break t}Be&&Be(t,ot,ft)}switch(Be=ft?ge(ft):window,t){case"focusin":(N0(Be)||Be.contentEditable==="true")&&(Dr=Be,Xf=ft,Qo=null);break;case"focusout":Qo=Xf=Dr=null;break;case"mousedown":jf=!0;break;case"contextmenu":case"mouseup":case"dragend":jf=!1,G0(Ot,a,Tt);break;case"selectionchange":if(oM)break;case"keydown":case"keyup":G0(Ot,a,Tt)}var pe;if(Bf)t:{switch(t){case"compositionstart":var xe="onCompositionStart";break t;case"compositionend":xe="onCompositionEnd";break t;case"compositionupdate":xe="onCompositionUpdate";break t}xe=void 0}else Nr?R0(t,a)&&(xe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(xe="onCompositionStart");xe&&(w0&&a.locale!=="ko"&&(Nr||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Nr&&(pe=y0()):(cs=Tt,Of="value"in cs?cs.value:cs.textContent,Nr=!0)),Be=du(ft,xe),0<Be.length&&(xe=new b0(xe,t,null,a,Tt),Ot.push({event:xe,listeners:Be}),pe?xe.data=pe:(pe=C0(a),pe!==null&&(xe.data=pe)))),(pe=$S?QS(t,a):JS(t,a))&&(xe=du(ft,"onBeforeInput"),0<xe.length&&(Be=new b0("onBeforeInput","beforeinput",null,a,Tt),Ot.push({event:Be,listeners:xe}),Be.data=pe)),$M(Ot,t,ft,a,Tt)}vv(Ot,n)})}function bl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function du(t,n){for(var a=n+"Capture",o=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Xo(t,a),c!=null&&o.unshift(bl(t,c,f)),c=Xo(t,n),c!=null&&o.push(bl(t,c,f))),t.tag===3)return o;t=t.return}return[]}function eb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function yv(t,n,a,o,c){for(var f=n._reactName,b=[];a!==null&&a!==o;){var D=a,k=D.alternate,ft=D.stateNode;if(D=D.tag,k!==null&&k===o)break;D!==5&&D!==26&&D!==27||ft===null||(k=ft,c?(ft=Xo(a,f),ft!=null&&b.unshift(bl(a,ft,k))):c||(ft=Xo(a,f),ft!=null&&b.push(bl(a,ft,k)))),a=a.return}b.length!==0&&t.push({event:n,listeners:b})}var nb=/\r\n?/g,ib=/\u0000|\uFFFD/g;function Sv(t){return(typeof t=="string"?t:""+t).replace(nb,`
`).replace(ib,"")}function Mv(t,n){return n=Sv(n),Sv(t)===n}function nn(t,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Ar(t,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Ar(t,""+o);else return;break;case"className":Di(t,"class",o);break;case"tabIndex":Di(t,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Di(t,a,o);break;case"style":x0(t,o,f);return;case"data":if(n!=="object"){Di(t,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=rc(o),t.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&nn(t,n,"name",c.name,c,null),nn(t,n,"formEncType",c.formEncType,c,null),nn(t,n,"formMethod",c.formMethod,c,null),nn(t,n,"formTarget",c.formTarget,c,null)):(nn(t,n,"encType",c.encType,c,null),nn(t,n,"method",c.method,c,null),nn(t,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){t.removeAttribute(a);break}o=rc(o),t.setAttribute(a,o);break;case"onClick":o!=null&&(t.onclick=ua);return;case"onScroll":o!=null&&ze("scroll",t);return;case"onScrollEnd":o!=null&&ze("scrollend",t);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":t.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){t.removeAttribute("xlink:href");break}a=rc(o),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":o===!0?t.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?t.setAttribute(a,o):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?t.setAttribute(a,o):t.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?t.removeAttribute(a):t.setAttribute(a,o);break;case"popover":ze("beforetoggle",t),ze("toggle",t),yi(t,"popover",o);break;case"xlinkActuate":Ae(t,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":Ae(t,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":Ae(t,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":Ae(t,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":Ae(t,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":Ae(t,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":Ae(t,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":Ae(t,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":Ae(t,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":yi(t,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=MS.get(a)||a,yi(t,a,o);else return}ye=!0}function Ah(t,n,a,o,c,f){switch(a){case"style":x0(t,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof o=="string")Ar(t,o);else if(typeof o=="number"||typeof o=="bigint")Ar(t,""+o);else return;break;case"onScroll":o!=null&&ze("scroll",t);return;case"onScrollEnd":o!=null&&ze("scrollend",t);return;case"onClick":o!=null&&(t.onclick=ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Je.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[jn]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,o,c);break t}ye=!0,a in t?t[a]=o:o===!0?t.setAttribute(a,""):yi(t,a,o)}return}ye=!0}function Kn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",t),ze("load",t);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var b=a[f];if(b!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,f,b,a,null)}}c&&nn(t,n,"srcSet",a.srcSet,a,null),o&&nn(t,n,"src",a.src,a,null);return;case"input":ze("invalid",t);var D=f=b=c=null,k=null,ft=null;for(o in a)if(a.hasOwnProperty(o)){var Tt=a[o];if(Tt!=null)switch(o){case"name":c=Tt;break;case"type":b=Tt;break;case"checked":k=Tt;break;case"defaultChecked":ft=Tt;break;case"value":f=Tt;break;case"defaultValue":D=Tt;break;case"children":case"dangerouslySetInnerHTML":if(Tt!=null)throw Error(s(137,n));break;default:nn(t,n,o,Tt,a,null)}}h0(t,f,D,k,ft,b,c,!1);return;case"select":ze("invalid",t),o=b=f=null;for(c in a)if(a.hasOwnProperty(c)&&(D=a[c],D!=null))switch(c){case"value":f=D;break;case"defaultValue":b=D;break;case"multiple":o=D;default:nn(t,n,c,D,a,null)}n=f,a=b,t.multiple=!!o,n!=null?Tr(t,!!o,n,!1):a!=null&&Tr(t,!!o,a,!0);return;case"textarea":ze("invalid",t),f=c=o=null;for(b in a)if(a.hasOwnProperty(b)&&(D=a[b],D!=null))switch(b){case"value":o=D;break;case"defaultValue":c=D;break;case"children":f=D;break;case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(91));break;default:nn(t,n,b,D,a,null)}m0(t,o,c,f);return;case"option":for(k in a)if(a.hasOwnProperty(k)&&(o=a[k],o!=null))switch(k){case"selected":t.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:nn(t,n,k,o,a,null)}return;case"dialog":ze("beforetoggle",t),ze("toggle",t),ze("cancel",t),ze("close",t);break;case"iframe":case"object":ze("load",t);break;case"video":case"audio":for(o=0;o<Ml.length;o++)ze(Ml[o],t);break;case"image":ze("error",t),ze("load",t);break;case"details":ze("toggle",t);break;case"embed":case"source":case"link":ze("error",t),ze("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ft in a)if(a.hasOwnProperty(ft)&&(o=a[ft],o!=null))switch(ft){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:nn(t,n,ft,o,a,null)}return;default:if(Cf(n)){for(Tt in a)a.hasOwnProperty(Tt)&&(o=a[Tt],o!==void 0&&Ah(t,n,Tt,o,a,void 0));return}}for(D in a)a.hasOwnProperty(D)&&(o=a[D],o!=null&&nn(t,n,D,o,a,null))}var ab={};function sb(t,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,b=null,D=null,k=null,ft=null,Tt=null;for(Mt in a){var Ot=a[Mt];if(a.hasOwnProperty(Mt)&&Ot!=null)switch(Mt){case"checked":break;case"value":break;case"defaultValue":k=Ot;default:o.hasOwnProperty(Mt)||nn(t,n,Mt,null,o,Ot)}}for(var ot in o){var Mt=o[ot];if(Ot=a[ot],o.hasOwnProperty(ot)&&(Mt!=null||Ot!=null))switch(ot){case"type":Mt!==Ot&&(ye=!0),f=Mt;break;case"name":Mt!==Ot&&(ye=!0),c=Mt;break;case"checked":Mt!==Ot&&(ye=!0),ft=Mt;break;case"defaultChecked":Mt!==Ot&&(ye=!0),Tt=Mt;break;case"value":Mt!==Ot&&(ye=!0),b=Mt;break;case"defaultValue":Mt!==Ot&&(ye=!0),D=Mt;break;case"children":case"dangerouslySetInnerHTML":if(Mt!=null)throw Error(s(137,n));break;default:Mt!==Ot&&nn(t,n,ot,Mt,o,Ot)}}Af(t,b,D,k,ft,Tt,f,c);return;case"select":Mt=b=D=ot=null;for(f in a)if(k=a[f],a.hasOwnProperty(f)&&k!=null)switch(f){case"value":break;case"multiple":Mt=k;default:o.hasOwnProperty(f)||nn(t,n,f,null,o,k)}for(c in o)if(f=o[c],k=a[c],o.hasOwnProperty(c)&&(f!=null||k!=null))switch(c){case"value":f!==k&&(ye=!0),ot=f;break;case"defaultValue":f!==k&&(ye=!0),D=f;break;case"multiple":f!==k&&(ye=!0),b=f;default:f!==k&&nn(t,n,c,f,o,k)}n=D,a=b,o=Mt,ot!=null?Tr(t,!!a,ot,!1):!!o!=!!a&&(n!=null?Tr(t,!!a,n,!0):Tr(t,!!a,a?[]:"",!1));return;case"textarea":Mt=ot=null;for(D in a)if(c=a[D],a.hasOwnProperty(D)&&c!=null&&!o.hasOwnProperty(D))switch(D){case"value":break;case"children":break;default:nn(t,n,D,null,o,c)}for(b in o)if(c=o[b],f=a[b],o.hasOwnProperty(b)&&(c!=null||f!=null))switch(b){case"value":c!==f&&(ye=!0),ot=c;break;case"defaultValue":c!==f&&(ye=!0),Mt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&nn(t,n,b,c,o,f)}p0(t,ot,Mt);return;case"option":for(var $t in a)if(ot=a[$t],a.hasOwnProperty($t)&&ot!=null&&!o.hasOwnProperty($t))switch($t){case"selected":t.selected=!1;break;default:nn(t,n,$t,null,o,ot)}for(k in o)if(ot=o[k],Mt=a[k],o.hasOwnProperty(k)&&ot!==Mt&&(ot!=null||Mt!=null))switch(k){case"selected":ot!==Mt&&(ye=!0),t.selected=ot&&typeof ot!="function"&&typeof ot!="symbol";break;default:nn(t,n,k,ot,o,Mt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ue in a)ot=a[ue],a.hasOwnProperty(ue)&&ot!=null&&!o.hasOwnProperty(ue)&&nn(t,n,ue,null,o,ot);for(ft in o)if(ot=o[ft],Mt=a[ft],o.hasOwnProperty(ft)&&ot!==Mt&&(ot!=null||Mt!=null))switch(ft){case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:nn(t,n,ft,ot,o,Mt)}return;default:if(Cf(n)){for(var Ne in a)ot=a[Ne],a.hasOwnProperty(Ne)&&ot!==void 0&&!o.hasOwnProperty(Ne)&&Ah(t,n,Ne,void 0,o,ot);for(Tt in o)ot=o[Tt],Mt=a[Tt],!o.hasOwnProperty(Tt)||ot===Mt||ot===void 0&&Mt===void 0||Ah(t,n,Tt,ot,o,Mt);return}}for(var ut in a)ot=a[ut],a.hasOwnProperty(ut)&&ot!=null&&!o.hasOwnProperty(ut)&&nn(t,n,ut,null,o,ot);for(Ot in o)ot=o[Ot],Mt=a[Ot],!o.hasOwnProperty(Ot)||ot===Mt||ot==null&&Mt==null||nn(t,n,Ot,ot,o,Mt)}function bv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rb(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,b=c.initiatorType,D=c.duration;if(f&&D&&bv(b)){for(b=0,D=c.responseEnd,o+=1;o<a.length;o++){var k=a[o],ft=k.startTime;if(ft>D)break;var Tt=k.transferSize,Ot=k.initiatorType;Tt&&bv(Ot)&&(k=k.responseEnd,b+=Tt*(k<D?1:(D-ft)/(k-ft)))}if(--o,n+=8*(f+b)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rh=null,Ch=null;function El(t){return t.nodeType===9?t:t.ownerDocument}function Ev(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Tv(t,n,a,o){return a=El(a).createElement(t),a[On]=o,a[jn]=n,Kn(a,t,n),Zt(a),a}function Nh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Dh=null;function ob(){var t=window.event;return t&&t.type==="popstate"?t===Dh?!1:(Dh=t,!0):(Dh=null,!1)}var Lh=typeof setTimeout=="function"?setTimeout:void 0,lb=typeof clearTimeout=="function"?clearTimeout:void 0,Av=typeof Promise=="function"?Promise:void 0,Rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Lh,cb=typeof queueMicrotask=="function"?queueMicrotask:typeof Av<"u"?function(t){return Av.resolve(null).then(t).catch(ub)}:Lh;function ub(t){setTimeout(function(){throw t})}function Cs(t){return t==="head"}function Cv(t,n){var a=n,o=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){t.removeChild(c),uo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Hh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Hh(a);for(var f=a.firstChild;f;){var b=f.nextSibling,D=f.nodeName;f[Wt]||D==="SCRIPT"||D==="STYLE"||D==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=b}}else a==="body"&&Hh(t.ownerDocument.body);a=c}while(a);uo(n)}function Nv(t,n){var a=t;t=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=o}while(a)}function Dv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Lv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function fb(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Uh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return fb(n,a,t)}function db(t){return t.documentElement.clientHeight}function hb(t){this.addEventListener("load",t),this.addEventListener("error",t)}function pb(t,n,a,o,c,f,b,D,k){var ft=n.nodeType===9?n:n.ownerDocument;try{var Tt=ft.startViewTransition({update:function(){var ot=ft.defaultView,Mt=ot.navigation&&ot.navigation.transition,$t=ft.fonts.status;o();var ue=[];if($t==="loaded"&&(db(ft),ft.fonts.status==="loading"&&ue.push(ft.fonts.ready)),$t=ue.length,t!==null)for(var Ne=t.suspenseyImages,ut=0,nt=0;nt<Ne.length;nt++){var xt=Ne[nt];if(!xt.complete){var Lt=xt.getBoundingClientRect();if(0<Lt.bottom&&0<Lt.right&&Lt.top<ot.innerHeight&&Lt.left<ot.innerWidth){if(ut+=Jv(xt),ut>mu){ue.length=$t;break}xt=new Promise(hb.bind(xt)),ue.push(xt)}}}if(0<ue.length)return ot=Promise.race([Promise.all(ue),new Promise(function(se){return setTimeout(se,500)})]).then(c,c),(Mt?Promise.allSettled([Mt.finished,ot]):ot).then(f,f);if(c(),Mt)return Mt.finished.then(f,f);f()},types:a});ft.__reactViewTransition=Tt;var Ot=[];return Tt.ready.then(function(){for(var ot=ft.documentElement.getAnimations({subtree:!0}),Mt=0;Mt<ot.length;Mt++){var $t=ot[Mt],ue=$t.effect,Ne=ue.pseudoElement;if(Ne!=null&&Ne.startsWith("::view-transition")){Ot.push($t),$t=ue.getKeyframes();for(var ut=Ne=void 0,nt=!0,xt=0;xt<$t.length;xt++){var Lt=$t[xt],se=Lt.width;if(Ne===void 0)Ne=se;else if(Ne!==se){nt=!1;break}if(se=Lt.height,ut===void 0)ut=se;else if(ut!==se){nt=!1;break}delete Lt.width,delete Lt.height,Lt.transform==="none"&&delete Lt.transform}nt&&Ne!==void 0&&ut!==void 0&&(ue.setKeyframes($t),nt=getComputedStyle(ue.target,ue.pseudoElement),nt.width!==Ne||nt.height!==ut)&&(nt=$t[0],nt.width=Ne,nt.height=ut,nt=$t[$t.length-1],nt.width=Ne,nt.height=ut,ue.setKeyframes($t))}}b()},function(ot){ft.__reactViewTransition===Tt&&(ft.__reactViewTransition=null);try{if(typeof ot=="object"&&ot!==null)switch(ot.name){case"InvalidStateError":(ot.message==="View transition was skipped because document visibility state is hidden."||ot.message==="Skipping view transition because document visibility state has become hidden."||ot.message==="Skipping view transition because viewport size changed."||ot.message==="Transition was aborted because of invalid state")&&(ot=null)}ot!==null&&k(ot)}finally{o(),c(),b()}}),Tt.finished.finally(function(){for(var ot=0;ot<Ot.length;ot++)Ot[ot].cancel();ft.__reactViewTransition===Tt&&(ft.__reactViewTransition=null),D()}),Tt}catch{return o(),c(),b(),null}}function pr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}pr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:w({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},pr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&o.push(a[c])}return o},pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Uv(t){return{name:t,group:new pr("group",t),imagePair:new pr("image-pair",t),old:new pr("old",t),new:new pr("new",t)}}function Ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ai.prototype.addEventListener=function(t,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Pv(f,t,n,a)===-1){var b=this,D=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(D=function(k){b.removeEventListener(t,n,a),typeof n=="function"?n.call(this,k):n.handleEvent(k)}),o!==null&&(c=b.removeEventListener.bind(b,t,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=ao(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:D,cleanup:c}),g(this._fragmentFiber.child,!1,mb,t,D,o)}this._eventListeners=f}};function mb(t,n,a,o){return S(t).addEventListener(n,a,o),!1}Ai.prototype.removeEventListener=function(t,n,a){var o=this._eventListeners;if(o!==null&&(n=Pv(o,t,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=ao(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,gb,t,a,c),o.splice(n,1),f!==null&&f()}};function gb(t,n,a,o){return S(t).removeEventListener(n,a,o),!1}function ao(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ov(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Pv(t,n,a,o){if(t.length===0)return-1;o=Ov(o);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Ov(f.optionsOrUseCapture)===o)return c}return-1}Ai.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture))}if(n.appendChild(o),t=o.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture));return n.removeChild(o),t}return n.dispatchEvent(t)},Ai.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Iv,t,void 0,void 0)};function Iv(t,n){return t.tag===6?!1:(t=S(t),Rb(t,n))}Ai.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Oh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Iv(n[a],t);a--);};function Oh(t,n){return n.push(t),!1}Ai.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=El(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,xb,t,void 0,void 0))};function xb(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}Ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,vb,t,void 0,void 0)};function vb(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}Ai.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,_b,t,void 0,void 0);for(var a=n=0;a<$i.length;a++){var o=$i[a];o.fragmentInstance===this&&o.observer===t?t.unobserve(o.instance):$i[n++]=o}$i.length=n}};function _b(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var $i=[],Ph=!1;function yb(t,n,a){$i.push({fragmentInstance:t,observer:n,instance:a}),Ph||(Ph=!0,Cb(function(){Ph=!1;var o=$i;$i=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}Ai.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Sb,t,void 0,void 0),t};function Sb(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}Ai.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},Ai.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Oh,a,void 0,void 0);var o=S(n);if(a.length===0){if(a=o,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var b=n.compareDocumentPosition(t),D=c.compareDocumentPosition(t),k=b&Node.DOCUMENT_POSITION_CONTAINED_BY||D&Node.DOCUMENT_POSITION_CONTAINED_BY;return D=o&&f&&b&Node.DOCUMENT_POSITION_FOLLOWING&&D&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===t||f&&c===t||k||D?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:b,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Mb(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Mb(t,n,a,o,c){var f=Kt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,z),n===null?n=!1:(g(n,!0,P,f,a),f=_,_=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=L(o,f,z),n===null?n=!1:(g(n,!0,R,f,o),f=_,A=_=null,n=f!==null)),n):!1}function zv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Oh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||x(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){t=S(o),zv(t,a);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(t);return}o.scrollIntoView(t)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=S(c),zv(c,a)):S(c).scrollIntoView(t),o+=a?-1:1}};function bb(t,n){return t=S(t),Fv(t,n),!1}function Fv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Bv(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.addEventListener(c.type,c.attachedListener,ao(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var b=0,D=0;D<$i.length;D++){var k=$i[D];(k.fragmentInstance!==n||k.observer!==f||k.instance!==t)&&($i[b++]=k)}$i.length=b,f.observe(t)}),Fv(t,n))}function Eb(t,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];t.removeEventListener(c.type,c.attachedListener,ao(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?yb(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Ih(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ih(a),qt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function wb(t,n,a,o){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(o){if(!t[Wt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Hi(t.nextSibling),t===null)break}return null}function Tb(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Hi(t.nextSibling),t===null))return null;return t}function Hv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Hi(t.nextSibling),t===null))return null;return t}function zh(t){return t.data==="$?"||t.data==="$~"}function Fh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ab(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),t._reactRetry=o}}function Hi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Bh=null;function Gv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Hi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function kv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function Rb(t,n){function a(){o=!0}if(t.ownerDocument.activeElement===t)return!0;var o=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return o}function Cb(t){Rv(function(){Rv(function(n){return t(n)})})}function Vv(t,n,a){switch(n=El(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Xv(t,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&nn(t,n,o,null,ab,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ua&&(t.onclick=null),qt(t)}function Hh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);qt(t)}var Gi=new Map,jv=new Set;function wl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Xa=Ft.d;Ft.d={f:Nb,r:Db,D:Lb,C:Ub,L:Ob,m:Pb,X:zb,S:Ib,M:Fb};function Nb(){var t=Xa.f(),n=ru();return t||n}function Db(t){var n=re(t);n!==null&&n.tag===5&&n.type==="form"?qg(n):Xa.r(t)}var so=typeof document>"u"?null:document;function Wv(t,n,a){var o=so;if(o&&typeof n=="string"&&n){var c=Ui(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),jv.has(c)||(jv.add(c),t={rel:t,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Kn(n,"link",t),Zt(n),o.head.appendChild(n)))}}function Lb(t){Xa.D(t),Wv("dns-prefetch",t,null)}function Ub(t,n){Xa.C(t,n),Wv("preconnect",t,n)}function Ob(t,n,a){Xa.L(t,n,a);var o=so;if(o&&t&&n){var c='link[rel="preload"][as="'+Ui(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ui(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ui(a.imageSizes)+'"]')):c+='[href="'+Ui(t)+'"]';var f=c;switch(n){case"style":f=ro(t);break;case"script":f=oo(t)}if(!(Gi.has(f)||(t=w({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Gi.set(f,t),o.querySelector(c)!==null||n==="style"&&o.querySelector(Tl(f))||n==="script"&&o.querySelector(Al(f))))){var b=o.createElement("link");Kn(b,"link",t),n==="style"&&(b[ae]=!0,b.onload=b.onerror=function(){Ue(b)}),Zt(b),o.head.appendChild(b)}}}function Pb(t,n){Xa.m(t,n);var a=so;if(a&&t){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ui(o)+'"][href="'+Ui(t)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=oo(t)}if(!Gi.has(f)&&(t=w({rel:"modulepreload",href:t},n),Gi.set(f,t),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Al(f)))return}o=a.createElement("link"),Kn(o,"link",t),Zt(o),a.head.appendChild(o)}}}function Ib(t,n,a){Xa.S(t,n,a);var o=so;if(o&&t){var c=Te(o).hoistableStyles,f=ro(t);n=n||"default";var b=c.get(f);if(!b){var D={loading:0,preload:null};if(b=o.querySelector(Tl(f)))D.loading=5;else{t=w({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Gi.get(f))&&Gh(t,a);var k=b=o.createElement("link");Zt(k),Kn(k,"link",t),k._p=new Promise(function(ft,Tt){k.onload=ft,k.onerror=Tt}),k.addEventListener("load",function(){D.loading|=1}),k.addEventListener("error",function(){D.loading|=2}),D.loading|=4,hu(b,n,o)}b={type:"stylesheet",instance:b,count:1,state:D},c.set(f,b)}}}function zb(t,n){Xa.X(t,n);var a=so;if(a&&t){var o=Te(a).hoistableScripts,c=oo(t),f=o.get(c);f||(f=a.querySelector(Al(c)),f||(t=w({src:t,async:!0},n),(n=Gi.get(c))&&kh(t,n),f=a.createElement("script"),Zt(f),Kn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function Fb(t,n){Xa.M(t,n);var a=so;if(a&&t){var o=Te(a).hoistableScripts,c=oo(t),f=o.get(c);f||(f=a.querySelector(Al(c)),f||(t=w({src:t,async:!0,type:"module"},n),(n=Gi.get(c))&&kh(t,n),f=a.createElement("script"),Zt(f),Kn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function qv(t,n,a,o){var c=(c=fe.current)?wl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ro(a.href),n=Te(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ro(a.href);var f=Te(c).hoistableStyles,b=f.get(t);if(b||(c=c.ownerDocument||c,b={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,b),(f=c.querySelector(Tl(t)))?f._p||(b.instance=f,b.state.loading=5):(f=Gi.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Gi.set(t,f)),Bb(c,t,f,b.state))),n&&o===null)throw Error(s(528,""));return b}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=oo(a),n=Te(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ro(t){return'href="'+Ui(t)+'"'}function Tl(t){return'link[rel="stylesheet"]['+t+"]"}function Yv(t){return w({},t,{"data-precedence":t.precedence,precedence:null})}function Bb(t,n,a,o){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ae]!==!0){o.loading=1;return}}else n=t.createElement("link"),n[ae]=!0,n.onload=n.onerror=Ue.bind(null,n),Kn(n,"link",a),Zt(n),t.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function oo(t){return'[src="'+Ui(t)+'"]'}function Al(t){return"script[async]"+t}function Zv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=t.querySelector('style[data-href~="'+Ui(a.href)+'"]');if(o)return n.instance=o,Zt(o),o;var c=w({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(t.ownerDocument||t).createElement("style"),Zt(o),Kn(o,"style",c),hu(o,a.precedence,t),n.instance=o;case"stylesheet":c=ro(a.href);var f=t.querySelector(Tl(c));if(f)return n.state.loading|=4,n.instance=f,Zt(f),f;o=Yv(a),(c=Gi.get(c))&&Gh(o,c),f=(t.ownerDocument||t).createElement("link"),Zt(f);var b=f;return b._p=new Promise(function(D,k){b.onload=D,b.onerror=k}),Kn(f,"link",o),n.state.loading|=4,hu(f,a.precedence,t),n.instance=f;case"script":return f=oo(a.src),(c=t.querySelector(Al(f)))?(n.instance=c,Zt(c),c):(o=a,(c=Gi.get(f))&&(o=w({},a),kh(o,c)),t=t.ownerDocument||t,c=t.createElement("script"),Zt(c),Kn(c,"link",o),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,hu(o,a.precedence,t));return n.instance}function hu(t,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,b=0;b<o.length;b++){var D=o[b];if(D.dataset.precedence===n)f=D;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Gh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function kh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var pu=null;function Kv(t,n,a){if(pu===null){var o=new Map,c=pu=new Map;c.set(a,o)}else c=pu,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(t))return o;for(o.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Wt]||f[On]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var b=f.getAttribute(n)||"";b=t+b;var D=o.get(b);D?D.push(f):o.set(b,[f])}}return o}function Vh(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function Hb(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $v(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Qv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Jv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function t1(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Jv(n),t.suspenseyImages.push(n)),t=Vb.bind(t),n.decode().then(t,t))}function Gb(t,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ro(o.href),f=n.querySelector(Tl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Zt(f);return}f=n.ownerDocument||n,o=Yv(o),(c=Gi.get(c))&&Gh(o,c),f=f.createElement("link"),Zt(f);var b=f;b._p=new Promise(function(D,k){b.onload=D,b.onerror=k}),Kn(f,"link",o),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var mu=0;function kb(t,n){return t.stylesheets&&t.count===0&&xu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var o=setTimeout(function(){if(t.stylesheets&&xu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&mu===0&&(mu=62500*rb());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&xu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>mu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function e1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)xu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Rl(){this.count--,e1(this)}function Vb(){this.imgCount--,e1(this)}var gu=null;function xu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,gu=new Map,n.forEach(Xb,t),gu=null,Rl.call(t))}function Xb(t,n){if(!(n.state.loading&4)){var a=gu.get(t);if(a)var o=a.get(null);else{a=new Map,gu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var b=c[f];(b.nodeName==="LINK"||b.getAttribute("media")!=="not all")&&(a.set(b.dataset.precedence,b),o=b)}o&&a.set(null,o)}c=n.instance,b=c.getAttribute("data-precedence"),f=a.get(b)||o,f===o&&a.set(null,c),a.set(b,c),this.count++,o=Rl.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var lo={$$typeof:K,Provider:null,Consumer:null,_currentValue:Vt,_currentValue2:Vt,_threadCount:0};function jb(t,n,a,o,c,f,b,D,k){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ca(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ca(0),this.hiddenUpdates=ca(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=b,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.transitionTypes=null,this.incompleteTransitions=new Map}function n1(t,n,a,o,c,f,b,D,k,ft,Tt,Ot){return t=new jb(t,n,a,b,k,ft,Tt,Ot,D),n=1,f===!0&&(n|=24),f=di(3,null,null,n),t.current=f,f.stateNode=t,n=ad(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},ld(f),t}function i1(t){return t?(t=Or,t):Or}function a1(t,n,a,o,c,f){c=i1(c),o.context===null?o.context=c:o.pendingContext=c,o=xs(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=vs(t,o,n),a!==null&&(gi(a,t,n),sl(a,t,n))}function s1(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Xh(t,n){s1(t,n),(t=t.alternate)&&s1(t,n)}function r1(t){if(t.tag===13||t.tag===31){var n=$s(t,67108864);n!==null&&gi(n,t,67108864),Xh(t,67108864)}}function o1(t){if(t.tag===13||t.tag===31){var n=Ti();n=ko(n);var a=$s(t,n);a!==null&&gi(a,t,n),Xh(t,n)}}var co=!0;function Wb(t,n,a,o){var c=vt.T;vt.T=null;var f=Ft.p;try{Ft.p=2,jh(t,n,a,o)}finally{Ft.p=f,vt.T=c}}function qb(t,n,a,o){var c=vt.T;vt.T=null;var f=Ft.p;try{Ft.p=8,jh(t,n,a,o)}finally{Ft.p=f,vt.T=c}}function jh(t,n,a,o){if(co){var c=Wh(o);if(c===null)Th(t,n,o,vu,a),c1(t,o);else if(Zb(c,t,n,a,o))o.stopPropagation();else if(c1(t,o),n&4&&-1<Yb.indexOf(t)){for(;c!==null;){var f=re(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var b=gn(f.pendingLanes);if(b!==0){var D=f;for(D.pendingLanes|=2,D.entangledLanes|=2;b;){var k=1<<31-ie(b);D.entanglements[1]|=k,b&=~k}ya(f),(Ze&6)===0&&(iu=it()+500,Sl(0))}}break;case 31:case 13:D=$s(f,2),D!==null&&gi(D,f,2),ru(),Xh(f,2)}if(f=Wh(o),f===null&&Th(t,n,o,vu,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else Th(t,n,o,null,a)}}function Wh(t){return t=Df(t),qh(t)}var vu=null;function qh(t){if(vu=null,t=Kt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return vu=t,null}function l1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dt()){case st:return 2;case I:return 8;case at:case ct:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var Yh=!1,Ns=null,Ds=null,Ls=null,Cl=new Map,Nl=new Map,Us=[],Yb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function c1(t,n){switch(t){case"focusin":case"focusout":Ns=null;break;case"dragenter":case"dragleave":Ds=null;break;case"mouseover":case"mouseout":Ls=null;break;case"pointerover":case"pointerout":Cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nl.delete(n.pointerId)}}function Dl(t,n,a,o,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=re(n),n!==null&&r1(n)),t):(t.eventSystemFlags|=o,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function Zb(t,n,a,o,c){switch(n){case"focusin":return Ns=Dl(Ns,t,n,a,o,c),!0;case"dragenter":return Ds=Dl(Ds,t,n,a,o,c),!0;case"mouseover":return Ls=Dl(Ls,t,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Cl.set(f,Dl(Cl.get(f)||null,t,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,Nl.set(f,Dl(Nl.get(f)||null,t,n,a,o,c)),!0}return!1}function u1(t){var n=Kt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,ac(t.priority,function(){o1(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,ac(t.priority,function(){o1(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _u(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Wh(t.nativeEvent);if(a===null){a=t.nativeEvent;var o=new a.constructor(a.type,a);Nf=o,a.target.dispatchEvent(o),Nf=null}else return n=re(a),n!==null&&r1(n),t.blockedOn=a,!1;n.shift()}return!0}function f1(t,n,a){_u(t)&&a.delete(n)}function Kb(){Yh=!1,Ns!==null&&_u(Ns)&&(Ns=null),Ds!==null&&_u(Ds)&&(Ds=null),Ls!==null&&_u(Ls)&&(Ls=null),Cl.forEach(f1),Nl.forEach(f1)}function yu(t,n){t.blockedOn===n&&(t.blockedOn=null,Yh||(Yh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Kb)))}var Su=null;function d1(t){Su!==t&&(Su=t,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Su===t&&(Su=null);for(var n=0;n<t.length;n+=3){var a=t[n],o=t[n+1],c=t[n+2];if(typeof o!="function"){if(qh(o||a)===null)continue;break}var f=re(a);f!==null&&(t.splice(n,3),n-=3,Cd(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function uo(t){function n(k){return yu(k,t)}Ns!==null&&yu(Ns,t),Ds!==null&&yu(Ds,t),Ls!==null&&yu(Ls,t),Cl.forEach(n),Nl.forEach(n);for(var a=0;a<Us.length;a++){var o=Us[a];o.blockedOn===t&&(o.blockedOn=null)}for(;0<Us.length&&(a=Us[0],a.blockedOn===null);)u1(a),a.blockedOn===null&&Us.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],b=c[jn]||null;if(typeof f=="function")b||d1(a);else if(b){var D=null;if(f&&f.hasAttribute("formAction")){if(c=f,b=f[jn]||null)D=b.formAction;else if(qh(c)!==null)continue}else D=b.action;typeof D=="function"?a[o+1]=D:(a.splice(o,3),o-=3),d1(a)}}}function h1(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(b){return c=b})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Zh(t){this._internalRoot=t}Mu.prototype.render=Zh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=Ti();a1(a,o,t,n,null,null)},Mu.prototype.unmount=Zh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;a1(t.current,2,null,t,null,null),ru(),n[U]=null}};function Mu(t){this._internalRoot=t}Mu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Vo();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Us.length&&n!==0&&n<Us[a].priority;a++);Us.splice(a,0,t),a===0&&u1(t)}};var p1=e.version;if(p1!=="19.3.1")throw Error(s(527,p1,"19.3.1"));Ft.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var $b={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:vt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bu.isDisabled&&bu.supportsFiber)try{ne=bu.inject($b),le=bu}catch{}}return Ul.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,o="",c=ix,f=ax,b=sx;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(b=n.onRecoverableError)),n=n1(t,1,!1,null,null,a,o,null,c,f,b,h1),t[U]=n.current,wh(t),new Zh(n)},Ul.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var o=!1,c="",f=ix,b=ax,D=sx,k=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(b=a.onCaughtError),a.onRecoverableError!==void 0&&(D=a.onRecoverableError),a.formState!==void 0&&(k=a.formState)),n=n1(t,1,!0,n,a??null,o,c,k,f,b,D,h1),n.context=i1(null),a=n.current,o=Ti(),o=ko(o),c=xs(o),c.callback=null,vs(a,c,o),a=o,n.current.lanes=a,Xi(n,a),ya(n),t[U]=n.current,wh(t),new Mu(n)},Ul.version="19.3.1",Ul}var E1;function c2(){if(E1)return Qh.exports;E1=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Qh.exports=l2(),Qh.exports}var u2=c2();const w1=36e3,ja=[{title:"Twilight Coastline",artist:"Harbor Echoes",album:"Dusk Tapes",cover:"./demo/cover_amber.jpg",lyrics:[{timeMs:1e3,text:"Warm horizon fading into indigo",translation:"温暖的地平线正融进深靛蓝暮色"},{timeMs:4800,text:"Golden ripples drift along the quiet coast",translation:"金色波纹顺着安静的海岸缓缓漂流"},{timeMs:9200,text:"Leave the noise behind the city glass",translation:"把喧嚣留在城市玻璃幕墙之后"},{timeMs:13800,text:"Watch the twilight hold its breath for us",translation:"看暮光为我们屏住呼吸的那一刻"},{timeMs:18600,text:"Soft amber glow across the midnight desk",translation:"柔和的琥珀光漫过深夜书桌"},{timeMs:23800,text:"Every silent pixel wakes in crystal light",translation:"每一颗静谧像素都在通透光影中苏醒"},{timeMs:29200,text:"Stay a little longer in this breeze",translation:"在这阵海风里再多停留片刻"}]},{title:"Aurora Over Still Water",artist:"Northern Drift",album:"Polar Glass",cover:"./demo/cover_aurora.jpg",lyrics:[{timeMs:1e3,text:"Ribbons of emerald across the northern sky",translation:"翡翠般的光带横越北方夜空"},{timeMs:5200,text:"Violet echoes shimmer on the frozen lake",translation:"紫罗兰回响在冰镜湖面轻轻闪烁"},{timeMs:1e4,text:"Shards of sunset scatter in the midnight wind",translation:"落日碎片在午夜清风中随风飘散"},{timeMs:15200,text:"Starlight gathers where the quiet mountains meet",translation:"星光汇聚在静谧群山相接之处"},{timeMs:20800,text:"Breathe in the stillness of a crystal night",translation:"深呼吸这片澄澈夜色的宁静"},{timeMs:26800,text:"Everything aligns beneath the northern glow",translation:"万物都在极光微芒下悄然归位"}]}],Eu=[{id:"demo:headphones",name:"耳机 (Realtek USB2.0 Audio)",kind:"headphones"},{id:"demo:speaker",name:"扬声器 (EDIFIER M30 Plus)",kind:"speaker"},{id:"demo:display",name:"显示器音频 (HDMI)",kind:"display"}],wu=["cloudmusic.exe","msedge.exe"];class f2{constructor(){De(this,"preset","ai_working");De(this,"trackIdx",0);De(this,"playing",!0);De(this,"positionMs",9400);De(this,"anchorAt",Date.now());De(this,"startedAt",Date.now());De(this,"volume",68);De(this,"muted",!1);De(this,"outputId",Eu[0].id);De(this,"preferredSource","auto");De(this,"liked",new Set([0]));De(this,"ack",new Set);De(this,"alertSeq",1);De(this,"ecoMode",!1);De(this,"ecoOptions",{wifi:!0,bluetooth:!0,refresh60hz:!0,dnd:!0,backgroundSync:!0});De(this,"songsPlayed",14);De(this,"focusMinutes",50)}currentPositionMs(e){return this.playing?(this.positionMs+Math.max(0,e-this.anchorAt))%w1:this.positionMs}buildAi(e){const s={idle:[],music:[],ai_working:[{provider:"antigravity",label:"Antigravity",status:"working",summary:"接入实时状态流与歌词同步",done:2,titles:["检查接口契约","映射前端状态","接入实时状态流与歌词同步","处理断线重连","全量测试验收"],eventSeq:8,trail:[["understand","查看","airdesk.ts",24],["code","编辑","CoverStage.tsx",14],["code","编辑","MusicLyricsView.tsx",9],["code","编辑","DynamicIsland.tsx",0]]},{provider:"codex",label:"Codex",status:"working",summary:"核查 WebSocket 回归测试",done:0,titles:[],eventSeq:4,trail:[["understand","查看","test_backend.py",16],["understand","排查","WebSocket",8],["understand","查看","ai_monitor.py",0]]}],ai_waiting:[{provider:"claude",label:"Claude Code",status:"waiting_user",summary:"请选择本次省电模式的默认档位？",done:1,titles:["核查平板配置","确认省电策略","落地自动恢复","回归验收"],eventSeq:6,trail:[["understand","查看","usb_manager.py",22],["understand","排查","省电策略",15],["understand","会诊","恢复校验",7]]},{provider:"codex",label:"Codex",status:"working",summary:"验证 USB 自动重连链路",done:2,titles:["检查设备识别","模拟断连重连","确认端口映射"],eventSeq:9,trail:[["understand","查看","usb_manager.py",26],["code","编辑","test_backend.py",18],["verify","测试","后端全量",10]]}],ai_done:[{provider:"codex",label:"Codex",status:"completed",summary:"后端快照缓存与全量测试",done:4,titles:["分析快照耗时","接入内存缓存","校验缓存失效","通过全量测试"],eventSeq:11,trail:[["understand","排查","快照耗时",31],["code","编辑","main.py",24],["code","编辑","test_backend.py",16],["verify","测试","后端全量",5]]}]}[this.preset].map(l=>{const u=l.titles.length,d=l.titles.map((x,y)=>({title:x,status:y<l.done?"done":y===l.done?"in_progress":"pending"})),h=l.trail.map(([x,y,E,T])=>({phase:x,verb:y,target:E,timestamp:this.startedAt-T*1e3})),m=h[h.length-1],p=`demo:${l.provider}`,v=l.status==="waiting_user"||l.status==="completed",g=Array.from(new Set([...h].reverse().filter(x=>x.verb==="编辑").map(x=>x.target))).slice(0,6);return{id:p,provider:l.provider,label:l.label,status:l.status,summary:l.summary,steps:d,stepCurrent:u?l.done:void 0,stepTotal:u||void 0,progress:u?Math.round(l.done/u*100):void 0,phase:l.status==="completed"?"review":m==null?void 0:m.phase,actionVerb:l.status==="completed"||m==null?void 0:m.verb,actionTarget:l.status==="completed"||m==null?void 0:m.target,recentTrail:h,touchedFiles:g,eventSeq:l.eventSeq,startedAt:this.startedAt-35e3,updatedAt:e,alertSeq:v?this.alertSeq:0,needsAttention:v&&!this.ack.has(p)}});return{activeTask:s[0]??null,tasks:s}}snapshot(e=Date.now()){const i=this.preset==="music"||this.preset==="ai_working"||this.preset==="ai_waiting",s=ja[this.trackIdx%ja.length],l=this.preferredSource==="auto"?wu[0]:this.preferredSource,u=l===wu[0];return{media:i?{isAvailable:!0,isPlaying:this.playing,title:s.title,artist:s.artist,album:s.album,sourceApp:l,coverDataUrl:s.cover,positionMs:this.currentPositionMs(e),durationMs:w1,positionUpdatedAt:e,lyrics:s.lyrics,lyricsStatus:"synced",volume:this.volume,isMuted:this.muted,audioOutputs:Eu.map(d=>({...d,isDefault:d.id===this.outputId})),activeAudioOutputId:this.outputId,canLike:u,isLiked:u&&this.liked.has(this.trackIdx%ja.length),availableSources:wu,preferredSource:this.preferredSource}:{isAvailable:!1,isPlaying:!1,title:"",artist:"",album:"",sourceApp:"",coverDataUrl:void 0,positionMs:0,durationMs:0,positionUpdatedAt:e,lyrics:[],lyricsStatus:"none",volume:this.volume,isMuted:this.muted,audioOutputs:Eu.map(d=>({...d,isDefault:d.id===this.outputId})),activeAudioOutputId:this.outputId,availableSources:wu,preferredSource:this.preferredSource},ai:this.buildAi(e),system:{cpuPercent:18.4,ramPercent:44.8,ramUsedGb:14.3,ramTotalGb:32,gpuAvailable:!0,gpuName:"NVIDIA GeForce RTX 4070",gpuPercent:13,vramUsedGb:2.1,vramTotalGb:12,gpuTempC:49},weather:{available:!0,tempC:21,condition:"clear",label:"晴",city:"本地",updatedAt:this.startedAt},meta:{serverTimeMs:e,usbConnected:!0,deviceModel:"Online Preview",port:18720,demoMode:!0,tabletEcoMode:this.ecoMode,tabletEcoApplied:this.ecoMode,tabletEcoSummary:this.ecoMode?["纯前端省电样式演示"]:[],tabletEcoOptions:{...this.ecoOptions}},daily:{date:new Date(e).toISOString().slice(0,10),songsPlayed:this.songsPlayed,listeningMinutes:Math.max(12,Math.round(this.songsPlayed*3.4)),topTrack:{title:ja[0].title,artist:ja[0].artist,count:4},aiCompleted:7,aiByProvider:{antigravity:3,codex:2,claude:2},focusMinutes:this.focusMinutes}}}apply(e,i=Date.now()){switch(e.type){case"demo_mode":{const s=e.enabled?e.preset??this.preset:"ai_working";return this.preset=s,this.startedAt=i,this.anchorAt=i,this.positionMs=9400,this.playing=s==="music"||s==="ai_working"||s==="ai_waiting",this.ack.clear(),(s==="ai_waiting"||s==="ai_done")&&(this.alertSeq+=1),!0}case"media_play_pause":return this.positionMs=this.currentPositionMs(i),this.anchorAt=i,this.playing=!this.playing,!0;case"media_next":return this.trackIdx=(this.trackIdx+1)%ja.length,this.songsPlayed+=1,this.positionMs=1200,this.anchorAt=i,this.playing=!0,!0;case"media_prev":return this.trackIdx=(this.trackIdx-1+ja.length)%ja.length,this.songsPlayed+=1,this.positionMs=1200,this.anchorAt=i,this.playing=!0,!0;case"media_volume":return this.volume=Math.max(0,Math.min(100,Math.round(e.volume))),!0;case"media_mute_toggle":return this.muted=!this.muted,!0;case"media_like_toggle":{const s=this.trackIdx%ja.length;return this.liked.has(s)?this.liked.delete(s):this.liked.add(s),!0}case"media_set_source":return this.preferredSource=e.source,!0;case"media_set_audio_output":return Eu.some(s=>s.id===e.deviceId)?(this.outputId=e.deviceId,!0):!1;case"ai_acknowledge":return e.taskId&&this.ack.add(e.taskId),!0;case"tablet_eco_mode":return this.ecoMode=!!e.enabled,!0;case"tablet_eco_options":return this.ecoOptions={...this.ecoOptions,...e.ecoOptions},!0;case"pomodoro_completed":return this.focusMinutes+=Math.max(1,Math.round(e.minutes)),!0;default:return!1}}}const T1=!0,d2={media:{isAvailable:!1,isPlaying:!1,title:"",artist:"",album:"",sourceApp:"",coverDataUrl:void 0,positionMs:0,durationMs:0,positionUpdatedAt:Date.now(),lyrics:[],lyricsStatus:"none",volume:60,isMuted:!1},ai:{activeTask:null,tasks:[]},system:{cpuPercent:0,ramPercent:0,ramUsedGb:0,ramTotalGb:0,gpuAvailable:!1},meta:{serverTimeMs:Date.now(),usbConnected:!1,port:18720,demoMode:!1}};function Ro(r,e){try{const i=localStorage.getItem(r);return i?JSON.parse(i):e}catch{return e}}function A1(r){const[e,i]=X.useState(()=>Ro(r,!1)),s=X.useCallback(l=>{i(l);try{localStorage.setItem(r,JSON.stringify(l))}catch{}},[r]);return[e,s]}function R1(){const r=new Date,e=r.getHours();return e>22||e===22&&r.getMinutes()>=30||e<7}const C1="airdesk.lanPin",h2="配对码不正确，请核对电脑托盘菜单",ry="airdesk.systemBadgeMode";function p2(){try{const r=localStorage.getItem(ry);if(r==="always"||r==="auto"||r==="hidden")return r;if(localStorage.getItem("airdesk.showSystemBadge")==="false"||localStorage.getItem("airdesk:showSystemBadge")==="false")return"hidden"}catch{}return"always"}const oy=350;function m2(){const r=X.useRef(new f2),[e,i]=X.useState(()=>r.current?r.current.snapshot():d2),[s,l]=X.useState(T1),[u,d]=X.useState(T1);X.useEffect(()=>{},[]);const[h,m]=X.useState(()=>r.current?e.media.positionMs:0),[p,v]=X.useState(()=>{try{return localStorage.getItem(C1)??""}catch{return""}}),[g,x]=X.useState(!1),[y,E]=X.useState(null),[T,S]=X.useState(()=>Ro("airdesk:viewMode","auto")),[_,A]=X.useState(()=>Ro("airdesk:dimLevel",0)),[P,R]=A1("airdesk:pureFocus"),[z,L]=A1("airdesk:autoNightDim"),[w,N]=X.useState(R1),Y=Math.max(_,z&&w?.32:0);X.useEffect(()=>{const mt=window.setInterval(()=>N(R1()),6e4);return()=>window.clearInterval(mt)},[]);const[G,V]=X.useState(p2);X.useEffect(()=>{try{localStorage.setItem(ry,G)}catch{}},[G]);const[Z,q]=X.useState(()=>Ro("airdesk:showTranslation",!0)),[H,K]=X.useState(()=>Ro("airdesk:lyricOffsetMs",oy)),[W,B]=X.useState(()=>Ro("airdesk:lyricRhythm",!0)),[Q,j]=X.useState(()=>!!document.fullscreenElement),[rt,ht]=X.useState(!1);X.useRef(null),X.useRef(""),X.useRef(!1);const Et=X.useRef(e.media),Bt=X.useRef(0),O=X.useRef(0);X.useRef("");const J=X.useCallback(mt=>{S(mt);try{localStorage.setItem("airdesk:viewMode",JSON.stringify(mt))}catch{}},[]),bt=X.useCallback(mt=>{const lt=Math.max(0,Math.min(.75,mt));A(lt);try{localStorage.setItem("airdesk:dimLevel",JSON.stringify(lt))}catch{}},[]),Ct=X.useCallback(async mt=>{const lt=mt.trim();E(null);try{const It=await fetch(`/api/lan-status?pin=${encodeURIComponent(lt)}`,{cache:"no-store"});if(It.ok&&(await It.json()).authorized===!0){try{localStorage.setItem(C1,lt)}catch{}return v(lt),x(!1),!0}}catch{}return E(h2),!1},[]),Dt=X.useCallback(mt=>{q(mt);try{localStorage.setItem("airdesk:showTranslation",JSON.stringify(mt))}catch{}},[]),wt=X.useCallback(mt=>{const lt=Math.max(-5e3,Math.min(5e3,Math.round(mt)));K(lt);try{localStorage.setItem("airdesk:lyricOffsetMs",JSON.stringify(lt))}catch{}},[]),Ht=X.useCallback(mt=>{B(mt);try{localStorage.setItem("airdesk:lyricRhythm",JSON.stringify(mt))}catch{}},[]);X.useEffect(()=>{if(!g){const mt=r.current;if(mt){const lt=mt.snapshot();Et.current=lt.media,Bt.current=lt.media.positionMs,O.current=lt.media.positionMs,i(lt),m(lt.media.positionMs),l(!0),d(!0)}return}},[p,g]);const vt=!!e.meta.tabletEcoMode;X.useEffect(()=>{const mt=document.documentElement;return mt.classList.toggle("ad-eco",vt),()=>mt.classList.remove("ad-eco")},[vt]),X.useEffect(()=>{if(!u){O.current=Bt.current,m(Bt.current);return}if(!e.media.isPlaying)return;let mt=0,lt=performance.now();const It=vt?120:50,Qt=ve=>{if(ve-lt>=It){const fe=Et.current,de=Math.max(0,Date.now()-fe.positionUpdatedAt),He=fe.durationMs>0?fe.durationMs:Number.MAX_SAFE_INTEGER,$=fe.durationMs>0||fe.positionMs>0?Math.max(0,Math.min(He,fe.positionMs+de)):fe.positionMs;lt=ve,$!==O.current&&(O.current=$,m($))}mt=window.requestAnimationFrame(Qt)};return mt=window.requestAnimationFrame(Qt),()=>window.cancelAnimationFrame(mt)},[u,vt,e.media.isPlaying]),X.useEffect(()=>{let mt=null,lt=!1;const It=async()=>{if(!(lt||!("wakeLock"in navigator)))try{mt=await navigator.wakeLock.request("screen"),ht(!0),mt.addEventListener("release",()=>{ht(!1)})}catch{ht(!1)}},Qt=()=>{document.visibilityState==="visible"&&It()};return It(),document.addEventListener("visibilitychange",Qt),()=>{lt=!0,document.removeEventListener("visibilitychange",Qt),mt==null||mt.release()}},[]),X.useEffect(()=>{const mt=()=>j(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",mt),()=>document.removeEventListener("fullscreenchange",mt)},[]);const Ft=X.useCallback(()=>{var mt,lt,It;document.fullscreenElement?(It=document.exitFullscreen)==null||It.call(document).catch(()=>{}):(lt=(mt=document.documentElement).requestFullscreen)==null||lt.call(mt).catch(()=>{})},[]),Vt=X.useCallback(mt=>{const lt=r.current;if(!lt)return!1;const It=lt.apply(mt),Qt=lt.snapshot();return Et.current=Qt.media,Bt.current=Qt.media.positionMs,O.current=Qt.media.positionMs,i(Qt),m(Qt.media.positionMs),It},[]),jt=X.useCallback((mt,lt)=>{{const It=Vt(mt);return Promise.resolve(new Response(JSON.stringify({ok:It,status:It?"applied":"failed"}),{status:200,headers:{"Content-Type":"application/json"}}))}},[Vt,p]),ee=X.useCallback(mt=>{{Vt(mt);return}},[Vt,g,jt]);return{snapshot:e,hydrated:s,connected:u,livePositionMs:h,viewMode:T,setViewMode:J,dimLevel:_,setDimLevel:bt,pureFocus:P,setPureFocus:R,autoNightDim:z,setAutoNightDim:L,effectiveDimLevel:Y,systemBadgeMode:G,setSystemBadgeMode:V,lanAuthRequired:g,lanAuthError:y,submitLanPin:Ct,postControl:jt,showTranslation:Z,setShowTranslation:Dt,lyricOffsetMs:H,setLyricOffsetMs:wt,lyricRhythm:W,setLyricRhythm:Ht,isFullscreen:Q,toggleFullscreen:Ft,wakeLockActive:rt,sendCommand:ee}}const ly="airdesk:focus_strata:v1",cy="airdesk:focus_label:v1",N1=25;function uy(r=new Date){const e=r.getFullYear(),i=String(r.getMonth()+1).padStart(2,"0"),s=String(r.getDate()).padStart(2,"0");return`${e}-${i}-${s}`}function g2(){var r;try{const e=(r=localStorage.getItem(cy))==null?void 0:r.trim();if(e)return e.slice(0,16)}catch{}return"专注"}function np(r){try{localStorage.setItem(cy,r)}catch{}}function x2(){try{const r=localStorage.getItem(ly);if(!r)return[];const e=JSON.parse(r);return e.date!==uy()||!Array.isArray(e.sessions)?[]:e.sessions.filter(i=>i&&typeof i.id=="string"&&typeof i.durationMs=="number"&&i.durationMs>0).slice(-24)}catch{return[]}}function D1(r){try{localStorage.setItem(ly,JSON.stringify({date:uy(),sessions:r.slice(-24)}))}catch{}}function ip(r,e){return(r??"").trim().slice(0,16)||e||"专注"}function v2(r){const[e,i]=X.useState(()=>({status:"idle",mode:"countdown",label:g2(),totalMs:N1*60*1e3,remainingMs:N1*60*1e3,elapsedMs:0,needsAttention:!1,todaySessions:x2()})),[s,l]=X.useState(null),u=X.useRef(null),d=X.useRef("work"),h=X.useRef(e.label);h.current=e.label;const m=X.useCallback(_=>{u.current=_,l(_)},[]),p=X.useCallback((_,A)=>{if(i(P=>{const R=[...P.todaySessions,_].slice(-24);return D1(R),{...P,todaySessions:R}}),A){const P=Math.max(1,Math.round(_.durationMs/6e4));r==null||r(P)}},[r]);X.useEffect(()=>{if(!s)return;const _=()=>{if(u.current===s)if(s.mode==="countdown"){const P=s.deadlineAt-Date.now();if(P<=0){m(null);const R=d.current==="work",z={id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:h.current,mode:"countdown",durationMs:s.totalMs,endedAt:Date.now()};i(L=>{const w=[...L.todaySessions,z].slice(-24);return D1(w),{...L,status:"finished",remainingMs:0,elapsedMs:L.totalMs,needsAttention:!0,todaySessions:w}}),R&&(r==null||r(Math.max(1,Math.round(s.totalMs/6e4))))}else i(R=>({...R,remainingMs:P,elapsedMs:Math.max(0,R.totalMs-P)}))}else{const P=Math.max(0,Date.now()-s.originAt);i(R=>({...R,elapsedMs:P}))}};_();const A=window.setInterval(_,250);return()=>window.clearInterval(A)},[s,r,m]);const v=X.useCallback(_=>{const A=ip(_,"专注");np(A),i(P=>({...P,label:A}))},[]),g=X.useCallback(_=>{const P=Math.max(1,Math.min(180,Math.round(_)))*60*1e3;i(R=>R.status!=="idle"?R:{...R,mode:"countdown",totalMs:P,remainingMs:P,elapsedMs:0})},[]),x=X.useCallback((_,A,P="work")=>{const R=Math.max(.16666666666666666,Math.min(180,_)),z=Math.max(1e4,Math.round(R*60*1e3)),L=ip(A,h.current);np(L),d.current=P,m({mode:"countdown",deadlineAt:Date.now()+z,totalMs:z}),i(w=>({...w,status:"running",mode:"countdown",label:L,totalMs:z,remainingMs:z,elapsedMs:0,needsAttention:!1}))},[m]),y=X.useCallback(_=>{const A=ip(_,h.current);np(A),d.current="work",m({mode:"stopwatch",originAt:Date.now()}),i(P=>({...P,status:"running",mode:"stopwatch",label:A,remainingMs:0,elapsedMs:0,needsAttention:!1}))},[m]),E=X.useCallback(()=>{const _=u.current;if(e.status==="running"&&_)if(_.mode==="countdown"){const A=_.deadlineAt-Date.now();if(A<=0)return;m(null),i(P=>({...P,status:"paused",remainingMs:A,elapsedMs:Math.max(0,P.totalMs-A)}))}else{const A=Math.max(0,Date.now()-_.originAt);m(null),i(P=>({...P,status:"paused",elapsedMs:A}))}else e.status==="paused"&&!_&&(e.mode==="countdown"&&e.remainingMs>0?(m({mode:"countdown",deadlineAt:Date.now()+e.remainingMs,totalMs:e.totalMs}),i(A=>({...A,status:"running"}))):e.mode==="stopwatch"&&(m({mode:"stopwatch",originAt:Date.now()-e.elapsedMs}),i(A=>({...A,status:"running"}))))},[e.status,e.mode,e.remainingMs,e.totalMs,e.elapsedMs,m]),T=X.useCallback(()=>{const _=u.current;let A=e.elapsedMs;_&&(_.mode==="stopwatch"?A=Math.max(0,Date.now()-_.originAt):A=Math.max(0,_.totalMs-Math.max(0,_.deadlineAt-Date.now())));const P=e.status!=="idle"&&e.status!=="finished"&&A>=6e4,R=d.current==="work";m(null),P&&p({id:`${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:h.current,mode:e.mode,durationMs:A,endedAt:Date.now()},R),i(z=>({...z,status:"idle",remainingMs:z.totalMs,elapsedMs:0,needsAttention:!1}))},[e.status,e.mode,e.elapsedMs,m,p]),S=X.useCallback(()=>{m(null),i(_=>({..._,status:"idle",remainingMs:_.totalMs,elapsedMs:0,needsAttention:!1}))},[m]);return{...e,start:x,startStopwatch:y,setLabel:v,setPresetMinutes:g,togglePause:E,finishSession:T,reset:S,dismiss:S}}function L1(r=new Date){const e=r.getHours()*60+r.getMinutes();return e>=480&&e<1050?"day":e>=1050&&e<1230?"dusk":"night"}const _2={day:"brightness(1.08) saturate(1.05)",dusk:"brightness(1.02) saturate(1.04)",night:"brightness(0.96)"},y2=[[44,52,104],[38,54,72],[96,64,70]],S2={waiting_user:"rgba(245, 170, 80, 0.13)",completed:"rgba(72, 200, 150, 0.11)",error:"rgba(240, 96, 120, 0.12)"};function Qp([r,e,i]){const s=r/255,l=e/255,u=i/255,d=Math.max(s,l,u),h=Math.min(s,l,u),m=(d+h)/2;if(d===h)return[0,0,m];const p=d-h,v=m>.5?p/(2-d-h):p/(d+h);let g;return d===s?g=(l-u)/p+(l<u?6:0):d===l?g=(u-s)/p+2:g=(s-l)/p+4,[g/6,v,m]}function fy(r,e,i){if(e===0){const d=Math.round(i*255);return[d,d,d]}const s=(d,h,m)=>{let p=m;return p<0&&(p+=1),p>1&&(p-=1),p<1/6?d+(h-d)*6*p:p<1/2?h:p<2/3?d+(h-d)*(2/3-p)*6:d},l=i<.5?i*(1+e):i+e-i*e,u=2*i-l;return[Math.round(s(u,l,r+1/3)*255),Math.round(s(u,l,r)*255),Math.round(s(u,l,r-1/3)*255)]}function ap(r){const[e,i,s]=Qp(r);return fy(e,Math.min(.55,i*.78+.06),Math.min(.4,Math.max(.2,s*.62)))}function M2(r,e){const i=Math.abs(r-e);return Math.min(i,1-i)}function b2(r){return new Promise(e=>{const i=new Image;i.decoding="async",i.onload=()=>{try{const l=document.createElement("canvas");l.width=32,l.height=32;const u=l.getContext("2d",{willReadFrequently:!0});if(!u){e(null);return}u.drawImage(i,0,0,32,32);const{data:d}=u.getImageData(0,0,32,32),h=new Map;for(let v=0;v<d.length;v+=4){if(d[v+3]<128)continue;const g=d[v],x=d[v+1],y=d[v+2],E=g>>4<<8|x>>4<<4|y>>4,T=h.get(E);T?(T.r+=g,T.g+=x,T.b+=y,T.n+=1):h.set(E,{r:g,g:x,b:y,n:1})}if(h.size===0){e(null);return}const m=[...h.values()].map(v=>{const g=[v.r/v.n,v.g/v.n,v.b/v.n],[x,y,E]=Qp(g),T=E<.08||E>.92?.25:1;return{c:g,h:x,s:y,score:v.n*(.35+y)*T}}).sort((v,g)=>g.score-v.score),p=[];for(const v of m){if(p.length>=3)break;p.every(x=>M2(x.h,v.h)>.07||Math.abs(x.s-v.s)>.3)&&p.push(v)}for(;p.length<3;){const v=p[0]??m[0],[g,x,y]=Qp(v.c),E=p.length===1?.08:-.1,T=fy((g+E+1)%1,x*.9,y*.9);p.push({c:T,h:(g+E+1)%1,s:x})}e([ap(p[0].c),ap(p[1].c),ap(p[2].c)])}catch{e(null)}},i.onerror=()=>e(null),i.src=r})}const Wa=(r,e)=>`rgba(${r[0]}, ${r[1]}, ${r[2]}, ${e})`,E2=`url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;function w2({coverDataUrl:r,useCover:e,attention:i,ecoMode:s=!1}){const[l,u]=X.useState(L1);X.useEffect(()=>{const E=window.setInterval(()=>u(L1()),6e5);return()=>window.clearInterval(E)},[]);const[d,h]=X.useState(null);X.useEffect(()=>{if(!r||(d==null?void 0:d.src)===r)return;let E=!1;return b2(r).then(T=>{!E&&T&&h({src:r,palette:T})}),()=>{E=!0}},[r,d==null?void 0:d.src]);const m=X.useMemo(()=>e&&r&&d&&d.src===r?d.palette:y2,[e,r,d]),p="pointer-events-none fixed inset-0 transition-[filter,opacity] duration-[2000ms]",v=_2[l],g=M.jsx("div",{className:"absolute inset-0 transition-opacity duration-[2000ms]",style:{background:"radial-gradient(ellipse at 68% 10%, rgba(235, 165, 95, 0.045), transparent 68%)",opacity:l==="dusk"?1:0}});if(s)return M.jsx("div",{"aria-hidden":!0,className:p,style:{filter:v,background:`radial-gradient(ellipse at 18% 8%, ${Wa(m[0],.46)}, transparent 62%),
            radial-gradient(ellipse at 85% 28%, ${Wa(m[1],.36)}, transparent 60%),
            radial-gradient(ellipse at 50% 108%, ${Wa(m[2],.32)}, transparent 55%), #07080b`},children:g});const x=i?S2[i]:void 0,y="background 2.4s cubic-bezier(0.22, 1, 0.36, 1)";return M.jsxs("div",{"aria-hidden":!0,className:p+" overflow-hidden bg-[#07080b]",style:{filter:v},children:[M.jsxs("div",{className:"absolute inset-0",style:{filter:"blur(90px) saturate(115%)",transform:"translateZ(0)"},children:[M.jsx("div",{className:"ad-drift-a absolute rounded-full will-change-transform",style:{left:"-12%",top:"-18%",width:"68vmax",height:"68vmax",background:`radial-gradient(circle at 50% 50%, ${Wa(m[0],.85)} 0%, ${Wa(m[0],0)} 66%)`,transition:y}}),M.jsx("div",{className:"ad-drift-b absolute rounded-full will-change-transform",style:{right:"-16%",top:"6%",width:"62vmax",height:"62vmax",background:`radial-gradient(circle at 50% 50%, ${Wa(m[1],.75)} 0%, ${Wa(m[1],0)} 66%)`,transition:y}}),M.jsx("div",{className:"ad-drift-c absolute rounded-full will-change-transform",style:{left:"18%",bottom:"-34%",width:"70vmax",height:"70vmax",background:`radial-gradient(circle at 50% 50%, ${Wa(m[2],.62)} 0%, ${Wa(m[2],0)} 66%)`,transition:y}})]}),M.jsx("div",{className:"absolute inset-0",style:{background:`radial-gradient(120% 90% at 50% 0%, ${x??"rgba(0,0,0,0)"} 0%, rgba(0,0,0,0) 70%)`,opacity:x?1:0,transition:"opacity 1.6s cubic-bezier(0.22, 1, 0.36, 1), background 1.6s cubic-bezier(0.22, 1, 0.36, 1)"}}),M.jsx("div",{className:"absolute inset-0 bg-[#07080b]/35"}),M.jsx("div",{className:"absolute inset-0",style:{background:"radial-gradient(130% 110% at 50% 45%, rgba(7,8,11,0) 40%, rgba(7,8,11,0.55) 78%, rgba(7,8,11,0.92) 100%)"}}),g,M.jsx("div",{className:"absolute inset-0 mix-blend-overlay",style:{backgroundImage:E2,backgroundSize:"220px 220px",opacity:.075}})]})}/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T2=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),A2=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),U1=r=>{const e=A2(r);return e.charAt(0).toUpperCase()+e.slice(1)},dy=(...r)=>r.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),R2=r=>{for(const e in r)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N2=X.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},m)=>X.createElement("svg",{ref:m,...C2,width:e,height:e,stroke:r,strokeWidth:s?Number(i)*24/Number(e):i,className:dy("lucide",l),...!u&&!R2(h)&&{"aria-hidden":"true"},...h},[...d.map(([p,v])=>X.createElement(p,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=(r,e)=>{const i=X.forwardRef(({className:s,...l},u)=>X.createElement(N2,{ref:u,iconNode:e,className:dy(`lucide-${T2(U1(r))}`,`lucide-${r}`,s),...l}));return i.displayName=U1(r),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D2=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],L2=we("activity",D2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U2=[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]],O2=we("audio-lines",U2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P2=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Do=we("check",P2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I2=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Jp=we("chevron-down",I2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],F2=we("chevron-up",z2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],H2=we("circle-alert",B2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16.5 12",key:"1aq6pp"}]],k2=we("clock-3",G2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 17H7",key:"pygtm1"}],["path",{d:"M17 21H9",key:"1u2q02"}]],X2=we("cloud-fog",V2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973",key:"1cez44"}],["path",{d:"m13 12-3 5h4l-3 5",key:"1t22er"}]],W2=we("cloud-lightning",j2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]],Y2=we("cloud-rain",q2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M8 15h.01",key:"a7atzg"}],["path",{d:"M8 19h.01",key:"puxtts"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M12 21h.01",key:"h35vbk"}],["path",{d:"M16 15h.01",key:"rnfrdf"}],["path",{d:"M16 19h.01",key:"1vcnzz"}]],K2=we("cloud-snow",Z2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128",key:"dpwdj0"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z",key:"s09mg5"}]],Q2=we("cloud-sun",$2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],tE=we("cloud",J2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],nE=we("download",eE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],aE=we("eye-off",iE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]],rE=we("flask-conical",sE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]],lE=we("hand",oE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],uE=we("headphones",cE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],hy=we("heart",fE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],hE=we("languages",dE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],mE=we("leaf",pE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],xE=we("lock",gE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],_E=we("maximize-2",vE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],SE=we("minimize-2",yE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["path",{d:"M5 12h14",key:"1ays0h"}]],bE=we("minus",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],wE=we("monitor",EE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],AE=we("moon",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]],CE=we("music-2",RE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],Sf=we("pause",NE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Mf=we("play",DE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],UE=we("plus",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],py=we("rotate-ccw",OE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]],IE=we("skip-back",PE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],FE=we("skip-forward",zE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],HE=we("sliders-horizontal",BE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],my=we("sparkles",GE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["path",{d:"M12 6h.01",key:"1vi96p"}],["circle",{cx:"12",cy:"14",r:"4",key:"1jruaj"}],["path",{d:"M12 14h.01",key:"1etili"}]],O1=we("speaker",kE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],gy=we("sun",VE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]],Wl=we("timer",XE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["circle",{cx:"10",cy:"7",r:"1",key:"dypaad"}],["circle",{cx:"4",cy:"20",r:"1",key:"22iqad"}],["path",{d:"M4.7 19.3 19 5",key:"1enqfc"}],["path",{d:"m21 3-3 1 2 2Z",key:"d3ov82"}],["path",{d:"M9.26 7.68 5 12l2 5",key:"1esawj"}],["path",{d:"m10 14 5 2 3.5-3.5",key:"v8oal5"}],["path",{d:"m18 12 1-1 1 1-1 1Z",key:"1bh22v"}]],P1=we("usb",jE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}]],qE=we("volume-1",WE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],ZE=we("volume-2",YE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],$E=we("volume-x",KE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],JE=we("wand-sparkles",QE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],xy=we("x",tw),I1={antigravity:"Antigravity",codex:"Codex",claude:"Claude Code",custom:"Agent"},ew={antigravity:"#8fd0ff",codex:"#6ee7b7",claude:"#f6c47f",custom:"#c4b5fd"},Tu={idle:"空闲",thinking:"思考中",working:"执行中",waiting_user:"待确认",completed:"已完成",error:"出错"},lf={idle:{solid:"rgba(255,255,255,0.5)",glow:"rgba(255,255,255,0)",text:"text-white/60"},thinking:{solid:"#a9b6ff",glow:"rgba(150,165,255,0.45)",text:"text-[#c3ccff]"},working:{solid:"#8fd0ff",glow:"rgba(120,195,255,0.45)",text:"text-[#b5e0ff]"},waiting_user:{solid:"#f5b862",glow:"rgba(245,170,80,0.55)",text:"text-[#f7cd8f]"},completed:{solid:"#5fd4a1",glow:"rgba(72,200,150,0.5)",text:"text-[#93e3bf]"},error:{solid:"#f27a8f",glow:"rgba(240,96,120,0.5)",text:"text-[#f6a3b1]"}},vy=[{id:"understand",label:"理解",color:"#93b5ff"},{id:"code",label:"编写",color:"#7dd3fc"},{id:"verify",label:"构建",color:"#6ee7b7"},{id:"review",label:"验收",color:"#f5c06b"}],_y=Object.fromEntries(vy.map(({id:r,color:e})=>[r,e])),z1={waiting_user:"245, 170, 80",completed:"72, 200, 150",error:"240, 96, 120"};function sp({provider:r,size:e=18}){const i=X.useId().replace(/:/g,""),s={width:e,height:e,viewBox:"0 0 24 24",shapeRendering:"geometricPrecision","aria-hidden":!0};if(r==="antigravity")return M.jsxs("svg",{...s,children:[M.jsx("defs",{children:M.jsxs("linearGradient",{id:`ag${i}`,x1:"12",y1:"3",x2:"12",y2:"21",gradientUnits:"userSpaceOnUse",children:[M.jsx("stop",{offset:"0",stopColor:"#dbeafe"}),M.jsx("stop",{offset:"0.55",stopColor:"#93c5fd"}),M.jsx("stop",{offset:"1",stopColor:"#60a5fa"})]})}),M.jsx("path",{fill:`url(#ag${i})`,d:"M3.2 20.6C5.3 12.9 7.9 3.4 12 3.4s6.7 9.5 8.8 17.2h-3.6C15.8 15.4 14.2 10.2 12 10.2S8.2 15.4 6.8 20.6Z"}),M.jsx("circle",{cx:"12",cy:"6.1",r:"0.9",fill:"#eff6ff",opacity:"0.85"})]});if(r==="codex")return M.jsx("svg",{...s,children:M.jsx("g",{fill:"none",stroke:"#e2e8f0",strokeWidth:"1.5",strokeLinejoin:"round",children:[0,60,120,180,240,300].map(l=>M.jsx("rect",{x:"9.2",y:"2.9",width:"7.2",height:"12",rx:"3.6",transform:`rotate(${l} 12 12)`},l))})});if(r==="claude"){const l=[9.6,8.1,9.2,7.7,9.8,8.3,9,7.9,9.5,8,9.3,7.6];return M.jsxs("svg",{...s,children:[M.jsx("g",{fill:"#e8956b",children:l.map((u,d)=>M.jsx("path",{transform:`rotate(${d*30+4} 12 12)`,d:`M11.1 12 L12 ${12-u} L12.9 12 Q12 12.9 11.1 12Z`},d))}),M.jsx("circle",{cx:"12",cy:"12",r:"1.75",fill:"#f0a37e"})]})}return M.jsxs("svg",{...s,children:[M.jsx("rect",{x:"3.5",y:"3.5",width:"17",height:"17",rx:"5",fill:"none",stroke:"#94a3b8",strokeWidth:"1.5"}),M.jsx("path",{d:"M12 7.5l1.2 3.3 3.3 1.2-3.3 1.2L12 16.5l-1.2-3.3L7.5 12l3.3-1.2Z",fill:"#cbd5e1"})]})}function nw({text:r}){const e=X.useRef(null),i=X.useRef(null),[s,l]=X.useState(0);return X.useLayoutEffect(()=>{const u=()=>{const h=e.current,m=i.current;if(!h||!m)return;const p=m.scrollWidth-h.clientWidth;l(p>8?-(p+8):0)};u();const d=new ResizeObserver(u);return e.current&&d.observe(e.current),()=>d.disconnect()},[r]),M.jsx("span",{ref:e,className:"min-w-0 flex-1 overflow-hidden text-left",style:s<0?{maskImage:"linear-gradient(90deg, transparent 0%, #000 5%, #000 92%, transparent 100%)",WebkitMaskImage:"linear-gradient(90deg, transparent 0%, #000 5%, #000 92%, transparent 100%)"}:void 0,children:M.jsx("span",{ref:i,className:`inline-block whitespace-nowrap text-[13px] text-white/88 ${s<0?"ad-calm-marquee":""}`,style:s<0?{"--marquee-shift":`${s}px`}:void 0,children:r})})}function F1(r){if(r.progress!=null&&Number.isFinite(r.progress)){const e=r.progress<=1?r.progress*100:r.progress;return Math.max(0,Math.min(100,e))}return r.stepCurrent!=null&&r.stepTotal!=null&&r.stepTotal>0?Math.max(0,Math.min(100,r.stepCurrent/r.stepTotal*100)):null}function yy(r){const e=Math.max(0,Math.floor(r/1e3)),i=Math.floor(e/3600),s=Math.floor(e%3600/60),l=e%60,u=String(s).padStart(2,"0"),d=String(l).padStart(2,"0");return i>0?`${i}:${u}:${d}`:`${u}:${d}`}function iw(r){const[e,i]=X.useState(()=>Date.now());return X.useEffect(()=>{if(!r)return;i(Date.now());const s=window.setInterval(()=>i(Date.now()),1e3);return()=>window.clearInterval(s)},[r]),e}function aw(r,e){const i=Math.max(0,Math.floor((e-r)/1e3));return i<5?"刚刚":i<60?`${i}秒前`:i<3600?`${Math.floor(i/60)}分钟前`:`${Math.floor(i/3600)}小时前`}function B1(r,e){return(r.status==="working"||r.status==="thinking")&&e-r.updatedAt>2e4}function sw({phase:r}){return M.jsx("ol",{"aria-label":"任务阶段",className:"mb-2.5 flex items-center gap-1.5 text-[11px]",children:vy.map(({id:e,label:i,color:s},l)=>M.jsxs("li",{"aria-current":e===r?"step":void 0,className:"flex items-center gap-1.5",children:[l>0&&M.jsx("span",{"aria-hidden":!0,className:"text-white/20",children:"→"}),M.jsx("span",{className:`rounded-full px-2 py-0.5 ${e===r?"font-medium":"text-white/45"}`,style:e===r?{color:s,backgroundColor:`${s}1a`}:void 0,children:i})]},e))})}function rw({trail:r,now:e}){return M.jsxs("div",{className:"mt-2.5 border-t border-white/[0.06] pt-2",children:[M.jsx("p",{className:"mb-1 text-[11px] text-white/45",children:"最近足迹"}),M.jsx("ul",{className:"space-y-1",children:r.slice(-5).reverse().map(({phase:i,verb:s,target:l,timestamp:u},d)=>M.jsxs("li",{className:"flex items-center gap-2 text-[11.5px] text-white/80",style:{opacity:1-d*.085},children:[M.jsx("span",{"aria-hidden":!0,className:"size-1 shrink-0 rounded-full",style:{backgroundColor:_y[i]}}),M.jsxs("span",{className:"min-w-0 flex-1 truncate",children:[s," · ",M.jsx("span",{className:"font-mono",children:l})]}),M.jsx("span",{className:"shrink-0 tabular-nums text-white/55",children:aw(u,e)})]},`${u}-${d}`))})]})}function H1({status:r,size:e="md"}){const i=lf[r],s=e==="sm"?"size-4 shrink-0":"size-[18px] shrink-0";return r==="thinking"?M.jsx("span",{className:`relative flex ${s} items-center justify-center gap-[2px]`,children:[0,1,2].map(l=>M.jsx("span",{className:"ad-think block h-[3px] w-[3px] rounded-full",style:{background:i.solid,animationDelay:`${l*.18}s`}},l))}):r==="working"?M.jsx("span",{className:`relative flex ${s} items-center justify-center`,children:M.jsx("span",{className:"ad-spin block h-[78%] w-[78%] rounded-full border-[1.5px]",style:{borderColor:"rgba(255,255,255,0.12)",borderTopColor:i.solid}})}):r==="waiting_user"?M.jsxs("span",{className:`relative flex ${s} items-center justify-center`,children:[M.jsx("span",{className:"ad-halo absolute h-2 w-2 rounded-full",style:{background:i.glow}}),M.jsx(lE,{className:"relative h-[13px] w-[13px]",strokeWidth:1.8,style:{color:i.solid}})]}):r==="completed"?M.jsx("span",{className:`relative flex ${s} items-center justify-center rounded-full`,style:{background:"rgba(72,200,150,0.18)"},children:M.jsx(Do,{className:"h-[10px] w-[10px]",strokeWidth:2.6,style:{color:i.solid}})}):r==="error"?M.jsx("span",{className:`relative flex ${s} items-center justify-center`,children:M.jsx(H2,{className:"h-[14px] w-[14px]",strokeWidth:1.9,style:{color:i.solid}})}):M.jsx("span",{className:"block h-1.5 w-1.5 rounded-full bg-white/40"})}function G1({value:r,stepTotal:e,status:i,quiet:s=!1}){const l=lf[i],u=i==="thinking"||i==="working",d="relative h-[3.5px] w-full overflow-hidden rounded-full bg-white/[0.11]";if(r==null)return M.jsx("div",{className:d,children:u&&M.jsx("div",{className:"ad-indeterminate absolute inset-y-0 left-0 w-[42%] rounded-full",style:{background:`linear-gradient(90deg, transparent, ${l.solid}, rgba(255,255,255,0.92), ${l.solid}, transparent)`,boxShadow:`0 0 12px ${l.glow}`,opacity:s?.78:1,animationDuration:s?"2.8s":void 0}})});const h=Math.max(0,Math.min(100,r)),m=u&&h<100?e&&e>0?Math.min(100-h,100/e):Math.min(100-h,16):0,p=u&&h>0&&h<100;return M.jsxs("div",{className:"relative h-[3.5px] w-full",children:[M.jsxs("div",{className:d,children:[u&&m>0&&M.jsx("span",{"aria-hidden":!0,className:`absolute inset-y-0 rounded-r-full ${s?"ad-step-pulse-quiet":"ad-step-pulse"}`,style:{left:`${h}%`,width:`${m}%`,background:`linear-gradient(90deg, ${l.solid}, ${l.glow} 65%, transparent)`,opacity:s?.24:.36}}),M.jsx("div",{className:"absolute inset-y-0 left-0 overflow-hidden rounded-full transition-[width] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{width:`${h}%`,background:l.solid,opacity:s?.82:1,boxShadow:`0 0 12px ${l.glow}`},children:p&&M.jsx("span",{"aria-hidden":!0,className:"ad-progress-flow pointer-events-none absolute inset-y-0 left-0 w-[54%] rounded-full",style:{background:s?"linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 28%, rgba(255,255,255,0.72) 55%, rgba(255,255,255,0.24) 80%, transparent 100%)":"linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 28%, rgba(255,255,255,0.96) 55%, rgba(255,255,255,0.38) 80%, transparent 100%)",animationDuration:s?"2.9s":void 0}})})]}),p&&M.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute top-1/2 h-[5px] w-[10px] -translate-y-1/2 -translate-x-[70%] rounded-full transition-[left] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{left:`${h}%`,background:s?"rgba(255,255,255,0.8)":"rgba(255,255,255,0.98)",boxShadow:`0 0 10px ${l.solid}, 0 0 4px rgba(255,255,255,0.85)`}})]})}function k1(r,e){if(!r||r.startedAt==null)return null;const i=r.status==="completed"||r.status==="error"?r.updatedAt:e;return yy(Math.max(0,i-r.startedAt))}function V1(r){return r.stepCurrent!=null&&r.stepTotal!=null&&r.stepTotal>0?`${r.stepCurrent}/${r.stepTotal}`:null}function ow({activeTask:r,tasks:e,connected:i,pomodoro:s,suppressStandalonePomo:l=!1,sendCommand:u}){var Vt,jt,ee;const[d,h]=X.useState(!1),[m,p]=X.useState(0),[v,g]=X.useState({}),[x,y]=X.useState({}),E=X.useCallback(mt=>mt.status==="completed"&&mt.updatedAt<=(x[mt.id]??-1/0),[x]),T=X.useMemo(()=>e.filter(mt=>mt.status!=="idle"&&!E(mt)),[e,E]),S=X.useMemo(()=>T.filter(mt=>mt.status==="working"||mt.status==="thinking"),[T]),_=X.useMemo(()=>T.find(mt=>mt.status==="waiting_user"||mt.status==="error")??null,[T]),A=!d&&!_&&S.length>1;X.useEffect(()=>{if(!A){p(0);return}const mt=window.setInterval(()=>{p(lt=>(lt+1)%S.length)},7e3);return()=>window.clearInterval(mt)},[A,S.length]);const P=r&&E(r)?T[0]??null:r,R=A?S[m%S.length]??P:P,z=R!=null&&R.status!=="idle",L=s.status!=="idle",w=!z&&L&&!l,N=z||w,Y=T.some(mt=>mt.status==="working"||mt.status==="thinking"||mt.status==="waiting_user"),G=iw(Y||d||(R==null?void 0:R.status)==="working"||(R==null?void 0:R.status)==="thinking"),V=R!=null&&B1(R,G),Z=X.useRef(null),q=X.useRef({}),H=R==null?void 0:R.id,K=R==null?void 0:R.eventSeq;X.useEffect(()=>{var It,Qt;const mt=q.current;if(q.current={taskId:H,seq:K},mt.taskId!==H||mt.seq==null||K==null||K<=mt.seq||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const lt=(Qt=(It=Z.current)==null?void 0:It.animate)==null?void 0:Qt.call(It,[{transform:"scale(1)",opacity:1},{transform:"scale(1.10)",opacity:.82,offset:.35},{transform:"scale(1)",opacity:1}],{duration:140,easing:"ease-out"});return()=>lt==null?void 0:lt.cancel()},[H,K]);const W=X.useMemo(()=>T.filter(mt=>mt.id!==(R==null?void 0:R.id)),[T,R==null?void 0:R.id]);X.useEffect(()=>{!N&&T.length===0&&h(!1)},[N,T.length]);const B=mt=>{g(lt=>({...lt,[mt.id]:mt.alertSeq})),u({type:"ai_acknowledge",taskId:mt.id})},Q=mt=>{B(mt),mt.status==="completed"&&(y(lt=>({...lt,[mt.id]:mt.updatedAt})),T.length===1&&h(!1))},j=T.find(mt=>mt.needsAttention&&v[mt.id]!==mt.alertSeq&&z1[mt.status]!=null),rt=j!=null,ht=s.status==="finished"&&s.needsAttention,Et=rt||ht,Bt=rt&&j?z1[j.status]??"255,255,255":ht?"168, 139, 250":"255,255,255",O=R?F1(R):null,J=z&&R?lf[R.status]:s.status==="finished"?{glow:"rgba(168,139,250,0.55)",text:"text-[#ddd6fe]"}:{glow:"rgba(167,139,250,0.45)",text:"text-[#c4b5fd]"},bt=R?V1(R):null,Ct=k1(R,G),Dt=((Vt=R==null?void 0:R.recentTrail)==null?void 0:Vt.slice(-5))??[],wt=(R==null?void 0:R.status)==="working"?(jt=R.steps)==null?void 0:jt.find(mt=>mt.status==="in_progress"):void 0,Ht=s.mode==="stopwatch",vt=yy(Ht?s.elapsedMs:s.remainingMs),Ft=Ht?s.elapsedMs%(25*6e4)/(25*6e4)*100:s.totalMs>0?Math.max(0,Math.min(100,(s.totalMs-s.remainingMs)/s.totalMs*100)):100;return M.jsxs(M.Fragment,{children:[M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-40 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{opacity:Et?1:0},children:M.jsx("div",{className:"ad-aura absolute inset-0",style:{boxShadow:`inset 0 0 0 1px rgba(${Bt},0.22), inset 0 0 60px 6px rgba(${Bt},0.22), inset 0 0 160px 24px rgba(${Bt},0.1)`,borderRadius:"inherit"}})}),d&&M.jsx("button",{"aria-label":"关闭任务列表",className:"fixed inset-0 z-40 cursor-default bg-black/20 backdrop-blur-[2px]",onClick:()=>h(!1)}),M.jsxs("div",{className:"pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center pt-4",children:[M.jsxs("button",{type:"button",onClick:()=>N&&h(mt=>!mt),"aria-expanded":d,className:`ad-island-capsule ad-obsidian relative overflow-hidden rounded-full transition-[width,height,opacity,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${N?"pointer-events-auto":"pointer-events-none"}`,style:{width:z?"min(440px, calc(100vw - var(--ad-island-gutter, 208px)))":L?"min(300px, calc(100vw - var(--ad-island-gutter, 208px)))":i?0:34,height:N?52:i?0:14,opacity:N||!i?1:0,transform:N?"scale(1)":"scale(0.9)",boxShadow:N?`inset 0 1px 0 rgba(255,255,255,0.1), 0 18px 50px -18px rgba(0,0,0,0.85), 0 0 34px -12px ${J.glow}`:void 0},children:[M.jsx("span",{className:"absolute inset-0 flex items-center justify-center transition-opacity duration-500",style:{opacity:!N&&!i?1:0},children:M.jsx("span",{className:"ad-breathe-dot block h-[5px] w-[5px] rounded-full bg-[#f5b862]"})}),z&&R&&M.jsxs("span",{className:"ad-rise absolute inset-0 flex flex-col justify-center px-4",children:[M.jsxs("span",{className:"flex items-center gap-2.5",children:[V?M.jsx("span",{"aria-hidden":!0,className:"flex size-[18px] shrink-0 items-center justify-center",children:M.jsx("span",{className:"size-1.5 rounded-full bg-[#a9b6ff]/65 ad-breathe-dot motion-reduce:animate-none"})}):M.jsx(H1,{status:R.status}),M.jsxs("span",{className:"relative flex shrink-0 items-center",title:I1[R.provider],children:[M.jsx("span",{ref:Z,className:"flex h-7 w-7 items-center justify-center rounded-[9px] bg-white/[0.05] ring-1 ring-white/[0.08]",style:{filter:!V&&(R.status==="working"||R.status==="thinking")?`drop-shadow(0 0 6px ${ew[R.provider]}44)`:void 0},children:M.jsx(sp,{provider:R.provider,size:17})}),W.length>0&&M.jsxs("span",{className:"-ml-1.5 flex h-6 items-center gap-0.5 rounded-full bg-[#141722] pl-1 pr-1.5 text-[10px] font-medium tabular-nums text-white/75 ring-1 ring-white/[0.12]",children:[M.jsx(sp,{provider:W[0].provider,size:13}),W.length>1&&M.jsxs("span",{children:["+",W.length-1]})]})]}),M.jsx("span",{className:`shrink-0 text-[12px] font-medium ${V?"text-white/55":J.text}`,children:V?Tu.thinking:Tu[R.status]}),!V&&R.status==="working"&&!((ee=R.steps)!=null&&ee.length)&&R.actionVerb&&R.actionTarget?M.jsx("span",{className:"min-w-0 flex-1 overflow-hidden text-left",children:M.jsxs("span",{className:"ad-rise block truncate motion-reduce:animate-none",children:[M.jsxs("span",{className:"text-[13px] font-normal text-white/65",children:[R.actionVerb," · "]}),M.jsx("span",{className:"font-mono text-[12.5px] text-white/92",children:R.actionTarget})]},`${R.actionVerb}-${R.actionTarget}`)}):M.jsx(nw,{text:(wt==null?void 0:wt.title)||R.summary||R.label}),M.jsxs("span",{className:"flex shrink-0 items-center gap-2 font-mono text-[11px] tabular-nums text-white/45",children:[bt&&M.jsx("span",{className:"text-white/60",children:bt}),Dt.length>0&&M.jsx("span",{"aria-hidden":!0,className:"flex shrink-0 items-center gap-[3px]",children:Dt.map(({phase:mt,timestamp:lt},It)=>{const Qt=_y[mt],ve=Dt.length-1-It;return M.jsx("span",{className:"size-1 rounded-full",style:{backgroundColor:Qt,opacity:1-ve*.13,boxShadow:ve===0?`0 0 5px ${Qt}`:void 0}},`${lt}-${It}`)})}),L&&M.jsxs("span",{className:"flex items-center gap-1 rounded-full bg-[#a78bfa]/15 px-1.5 py-[2px] text-[#d8ccff]",children:[M.jsx(Wl,{className:"h-3 w-3",strokeWidth:2}),vt]}),!L&&Ct&&M.jsx("span",{className:"text-white/50",children:Ct}),M.jsx(Jp,{className:`h-3.5 w-3.5 text-white/40 transition-transform duration-500 ${d?"rotate-180":""}`,strokeWidth:2})]})]}),M.jsx("span",{className:"mt-1.5 block px-[2px]",children:M.jsx(G1,{value:O,stepTotal:R.stepTotal,status:R.status,quiet:V})})]},R.id),w&&M.jsxs("span",{className:"ad-rise absolute inset-0 flex flex-col justify-center px-4",children:[M.jsxs("span",{className:"flex items-center gap-2.5",children:[M.jsx("span",{className:"flex h-5 w-5 items-center justify-center",children:M.jsx(Wl,{className:"h-4 w-4 text-[#c4b5fd]",strokeWidth:1.9})}),M.jsx("span",{className:"rounded-full bg-[#a78bfa]/15 px-2 py-[2px] text-[11px] font-medium text-[#ddd6fe]",children:s.status==="finished"?"计时结束":s.status==="paused"?"已暂停":s.label}),M.jsx("span",{className:"min-w-0 flex-1 truncate text-left text-[13px] text-white/75",children:s.status==="finished"?`${s.label}已完成`:Ht?"正向计时":"专注沉淀"}),M.jsxs("span",{className:"flex shrink-0 items-center gap-1.5 font-mono text-[13.5px] font-medium tabular-nums text-white/90",children:[vt,M.jsx(Jp,{className:`h-3.5 w-3.5 text-white/40 transition-transform duration-500 ${d?"rotate-180":""}`,strokeWidth:2})]})]}),M.jsx("span",{className:"mt-1.5 block px-[2px]",children:M.jsx("div",{className:"relative h-[3.5px] w-full overflow-hidden rounded-full bg-white/[0.11]",children:M.jsx("div",{className:"absolute inset-y-0 left-0 rounded-full bg-[#a78bfa] transition-[width] duration-300",style:{width:`${Ft}%`,boxShadow:"0 0 10px rgba(167,139,250,0.65)"}})})})]})]}),d&&M.jsxs("div",{className:"ad-drop ad-obsidian pointer-events-auto mt-3 w-[min(520px,84vw)] overflow-hidden rounded-[26px] !bg-[#0b0d13]/96 p-2",role:"dialog","aria-label":"灵动岛面板",children:[L&&M.jsxs("div",{className:"mb-1.5 rounded-[20px] border border-[#a78bfa]/20 bg-[#a78bfa]/[0.07] px-4 py-3.5",children:[M.jsxs("div",{className:"flex items-center justify-between gap-3",children:[M.jsxs("div",{className:"flex items-center gap-2.5",children:[M.jsx(Wl,{className:"h-4 w-4 text-[#c4b5fd]",strokeWidth:1.9}),M.jsxs("span",{className:"text-[13px] font-medium text-[#ddd6fe]",children:[s.label," · ",s.status==="finished"?"已完成":s.status==="paused"?"已暂停":Ht?"正向计时":"倒计时"]})]}),M.jsx("span",{className:"font-mono text-[18px] font-medium tabular-nums text-white",children:vt})]}),M.jsxs("div",{className:"mt-3 flex items-center gap-2",children:[s.status==="finished"?M.jsxs("button",{type:"button",onClick:()=>{s.dismiss(),z||h(!1)},className:"flex h-9 items-center gap-1.5 rounded-full bg-white/[0.92] px-4 text-[12px] font-medium text-[#0b0c10]",children:[M.jsx(Do,{className:"h-3.5 w-3.5",strokeWidth:2.2}),"知道了"]}):M.jsx("button",{type:"button",onClick:s.togglePause,className:"flex h-9 items-center gap-1.5 rounded-full bg-white/[0.12] px-3.5 text-[12px] font-medium text-white hover:bg-white/[0.18]",children:s.status==="running"?M.jsxs(M.Fragment,{children:[M.jsx(Sf,{className:"h-3.5 w-3.5"})," 暂停"]}):M.jsxs(M.Fragment,{children:[M.jsx(Mf,{className:"h-3.5 w-3.5"})," 继续"]})}),M.jsxs("button",{type:"button",onClick:()=>{Ht?s.finishSession():s.reset(),z||h(!1)},className:"flex h-9 items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 text-[12px] text-white/65 hover:bg-white/[0.1] hover:text-white",children:[M.jsx(py,{className:"h-3.5 w-3.5"})," ",Ht?"收存结束":"结束"]})]})]}),(z||T.length>0)&&M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:"flex items-center justify-between px-3 pb-1.5 pt-2",children:[M.jsxs("span",{className:"flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-white/50",children:[M.jsx(my,{className:"h-3.5 w-3.5",strokeWidth:1.8}),"AI 任务 · ",T.length]}),M.jsx("button",{type:"button",onClick:()=>h(!1),className:"flex h-8 w-8 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/[0.06] hover:text-white/80","aria-label":"收起",children:M.jsx(xy,{className:"h-4 w-4",strokeWidth:1.8})})]}),M.jsx("div",{className:"ad-no-scrollbar max-h-[60vh] space-y-1.5 overflow-y-auto",children:T.map(mt=>{var He,$,Ge;const lt=B1(mt,G),It=lf[mt.status],Qt=F1(mt),ve=V1(mt),fe=k1(mt,G),de=v[mt.id]===mt.alertSeq;return M.jsxs("div",{className:"rounded-[20px] border border-white/[0.05] bg-white/[0.025] px-4 py-3.5",children:[mt.phase&&M.jsx(sw,{phase:mt.phase}),M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx("span",{className:"flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06]",children:M.jsx(sp,{provider:mt.provider,size:15})}),M.jsx("span",{className:"text-[12px] font-medium text-white/75",children:I1[mt.provider]}),M.jsxs("span",{className:`ml-auto flex items-center gap-1.5 text-[11.5px] font-medium ${lt?"text-white/55":It.text}`,children:[!lt&&M.jsx(H1,{status:mt.status,size:"sm"}),lt?Tu.thinking:Tu[mt.status]]})]}),M.jsx("p",{className:"mt-1.5 text-[14px] leading-snug text-white/90",children:mt.summary}),mt.status==="completed"&&((He=mt.touchedFiles)==null?void 0:He.length)>0&&M.jsxs("div",{className:"mt-2.5",children:[M.jsxs("div",{className:"mb-1.5 flex items-center justify-between gap-2 text-[11px] text-white/45",children:[M.jsx("span",{children:"本次改动"}),fe&&M.jsxs("span",{className:"font-mono tabular-nums",children:["耗时 ",fe]})]}),M.jsx("ul",{className:"flex flex-wrap gap-1.5",children:mt.touchedFiles.slice(0,6).map((me,Jt)=>M.jsx("li",{title:me,className:"max-w-full truncate rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/75",children:me},`${me}-${Jt}`))})]}),mt.steps&&mt.steps.length>0&&M.jsx("ul",{className:"mt-2.5 space-y-1.5 rounded-[14px] border border-white/[0.04] bg-black/25 px-3 py-2.5",children:mt.steps.map((me,Jt)=>{const Xt=me.status==="done",Re=me.status==="in_progress",oe=me.status==="failed";return M.jsxs("li",{className:"flex items-center gap-2.5 text-[12.5px]",children:[Xt?M.jsx("span",{className:"flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#93e3bf]",children:M.jsx(Do,{className:"h-2.5 w-2.5",strokeWidth:2.8})}):Re?M.jsx("span",{className:"relative flex h-4 w-4 shrink-0 items-center justify-center",children:M.jsx("span",{className:"ad-breathe-dot h-2 w-2 rounded-full bg-[#8fd0ff] shadow-[0_0_8px_rgba(120,195,255,0.7)]"})}):oe?M.jsx("span",{className:"h-2 w-2 shrink-0 rounded-full bg-[#f27a8f]"}):M.jsx("span",{className:"ml-0.5 h-3 w-3 shrink-0 rounded-full border border-white/25"}),M.jsx("span",{className:`truncate ${Xt?"text-white/40 line-through decoration-white/20":Re?"font-medium text-white/95":oe?"text-[#f6a3b1]":"text-white/50"}`,children:me.title})]},`${me.title}-${Jt}`)})}),!!(($=mt.recentTrail)!=null&&$.length)&&M.jsx(rw,{trail:mt.recentTrail,now:G}),M.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[M.jsx("div",{className:"flex-1",children:M.jsx(G1,{value:Qt,stepTotal:mt.stepTotal,status:mt.status,quiet:lt})}),M.jsx("span",{className:"font-mono text-[11px] tabular-nums text-white/40",children:[ve,mt.status==="completed"&&((Ge=mt.touchedFiles)!=null&&Ge.length)?null:fe].filter(Boolean).join(" · ")}),M.jsxs("button",{type:"button",onClick:()=>Q(mt),disabled:mt.status!=="completed"&&de&&!mt.needsAttention,className:`flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${mt.needsAttention&&!de?"bg-white/[0.92] text-[#0b0c10] shadow-[0_6px_20px_-8px_rgba(255,255,255,0.5)]":"bg-white/[0.06] text-white/55 hover:bg-white/[0.1]"}`,children:[M.jsx(Do,{className:"h-3.5 w-3.5",strokeWidth:2.2}),mt.status==="completed"?"归档":mt.needsAttention&&!de?"确认":"已读"]})]})]},mt.id)})})]})]})]})]})}const lw=new Map([["antigravity","Antigravity"],["codex","Codex"],["claude","Claude Code"],["custom","Agent"]]),Sy="今天才刚开始，放首歌或跑个 AI 任务就会自动记录在这里";function bf(r){return!!(r&&(r.songsPlayed>0||r.aiCompleted>0||r.focusMinutes>0))}function My(r){const e=Object.entries(r.aiByProvider).map(([s,l])=>`${lw.get(s)??s} ×${l}`),i=[{label:"今日听歌",value:r.songsPlayed,unit:"首",caption:`${r.listeningMinutes} 分钟`},{label:"AI 完工",value:r.aiCompleted,unit:"次",caption:e.length?`${e.length} 个来源`:"稳步推进"},{label:"专注时长",value:r.focusMinutes,unit:"分钟",caption:"番茄钟累计"}];return{providers:e,stats:i}}function cw(r){const e=document.createElement("canvas");e.width=1080,e.height=1350;const i=e.getContext("2d");if(!i)throw new Error("Canvas 2D unavailable");const{providers:s,stats:l}=My(r),u='"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", system-ui, sans-serif',d=(y,E,T,S,_,A,P=400)=>{if(i.font=`${P} ${S}px ${u}`,i.fillStyle=_,i.measureText(y).width>A){const R=Array.from(y);for(;R.length&&i.measureText(`${R.join("")}…`).width>A;)R.pop();y=`${R.join("")}…`}i.fillText(y,E,T)},h=(y,E,T,S)=>{const _=i.createRadialGradient(y,E,0,y,E,T);_.addColorStop(0,S),_.addColorStop(1,"transparent"),i.fillStyle=_,i.fillRect(0,0,1080,1350)},m=(y,E,T,S)=>{i.beginPath(),i.roundRect(y,E,T,S,26),i.fillStyle="rgba(255,255,255,0.035)",i.fill(),i.strokeStyle="rgba(255,255,255,0.09)",i.lineWidth=2,i.stroke()},p="#f3f2f8",v="#a6a5b4";i.fillStyle="#07080b",i.fillRect(0,0,1080,1350),h(240,100,820,"rgba(83,87,172,0.25)"),h(1030,160,550,"rgba(205,134,71,0.12)"),d(r.date,88,150,31,v,904),d("今日足迹",88,272,94,p,904,600),l.forEach(({label:y,value:E,unit:T,caption:S},_)=>{const A=88+_*308;m(A,364,288,250),d(y,A+24,425,30,v,240),d(`${E} ${T}`,A+24,514,52,p,240,500),d(S,A+24,572,25,v,240)});let g=676;if(r.topTrack){const{title:y,artist:E,count:T}=r.topTrack;m(88,g,904,195),d("今日单曲循环最多",116,g+54,27,v,850),d(`《${y}》`,116,g+111,42,p,850,500),d([E,`${T} 次`].filter(Boolean).join(" · "),116,g+161,28,v,850),g+=235}s.length?(d("AI 完工来源",88,g+32,27,v,904),d(s.join("  ·  "),88,g+86,30,p,904)):!bf(r)&&!r.topTrack&&d(Sy,88,g+48,30,v,904),i.fillStyle="rgba(255,255,255,0.10)",i.fillRect(88,1188,904,2),d("AirDesk · 桌面伴侣屏",88,1255,28,v,904);const x=document.createElement("a");x.href=e.toDataURL("image/png"),x.download=`airdesk-footprint-${r.date}.png`,document.body.appendChild(x),x.click(),x.remove()}function uw({daily:r,onClose:e}){const i=X.useId(),s=X.useRef(null),l=X.useRef(null),u=X.useRef(void 0),[d,h]=X.useState(null),{providers:m,stats:p}=My(r),v=r.topTrack;X.useEffect(()=>{var x;return(x=s.current)==null||x.focus(),()=>window.clearTimeout(u.current)},[]),X.useEffect(()=>{const x=y=>{y.key==="Escape"&&e()};return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[e]);const g=()=>{window.clearTimeout(u.current);try{cw(r),h("saved")}catch{h("error")}u.current=window.setTimeout(()=>h(null),2e3)};return M.jsx("div",{className:"fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm",onClick:x=>{x.target===x.currentTarget&&e()},children:M.jsxs("section",{role:"dialog","aria-modal":"true","aria-labelledby":i,className:"ad-rise ad-obsidian relative w-full max-w-[392px] overflow-hidden rounded-[26px] !bg-[#0b0d14]/96 p-5 text-white",onKeyDown:x=>{var y;x.key==="Tab"&&(x.preventDefault(),(y=x.target===s.current?l.current:s.current)==null||y.focus())},children:[M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(ellipse at 58% -24%, rgba(159,128,163,0.15), transparent 68%)"}}),M.jsxs("div",{className:"relative",children:[M.jsxs("header",{className:"flex items-start justify-between gap-3",children:[M.jsxs("div",{children:[M.jsx("h2",{id:i,className:"text-[19px] font-medium tracking-[0.08em]",children:"今日足迹"}),M.jsx("p",{className:"mt-1 font-mono text-[11px] text-white/40",children:r.date.replace(/-/g," · ")})]}),M.jsx("button",{ref:s,type:"button","aria-label":"关闭今日足迹",onClick:e,className:"grid size-8 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.08] hover:text-white",children:M.jsx(xy,{"aria-hidden":!0,size:16})})]}),M.jsx("div",{className:"mt-5 grid grid-cols-3 gap-2 tabular-nums",children:p.map(({label:x,value:y,unit:E,caption:T})=>M.jsxs("div",{className:"min-w-0",children:[M.jsx("p",{className:"text-[11px] tracking-[0.08em] text-white/50",children:x}),M.jsxs("p",{className:"mt-1.5 text-[26px] font-light leading-none text-white/95",children:[y," ",M.jsx("span",{className:"text-[11px] text-white/55",children:E})]}),M.jsx("p",{className:"mt-1.5 text-[11px] text-white/40",children:T})]},x))}),v&&M.jsxs("div",{className:"mt-4 rounded-[16px] border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5",children:[M.jsx("p",{className:"text-[10.5px] tracking-[0.14em] text-white/40",children:"今日单曲循环最多"}),M.jsxs("div",{className:"mt-1 flex items-center justify-between gap-2",children:[M.jsxs("p",{className:"truncate text-[13px] text-white/90",title:[v.title,v.artist].filter(Boolean).join(" · "),children:["《",v.title,"》",v.artist&&M.jsxs("span",{className:"text-white/45",children:[" · ",v.artist]})]}),M.jsxs("span",{className:"shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] tabular-nums text-white/60",children:[v.count," 次"]})]})]}),m.length>0&&M.jsx("div",{className:"mt-3 flex flex-wrap gap-1.5 text-[11px] text-white/55",children:m.map((x,y)=>M.jsx("span",{className:"rounded-full bg-white/[0.05] px-2 py-0.5",children:x},y))}),!bf(r)&&r.listeningMinutes===0&&M.jsx("p",{className:"mt-4 text-[12px] leading-relaxed text-white/45",children:Sy}),M.jsx("footer",{className:"mt-5",children:M.jsxs("button",{ref:l,type:"button",onClick:g,className:"flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.07] px-4 py-2.5 text-[12px] text-white/85 transition-colors hover:bg-white/[0.12]",children:[M.jsx(nE,{"aria-hidden":!0,size:15}),M.jsx("span",{"aria-live":"polite",children:d==="saved"?"已保存卡片 PNG":d==="error"?"保存失败，点击重试":"保存分享卡片"})]})})]})]})})}const fw=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"],dw={clear:gy,partly_cloudy:Q2,cloudy:tE,fog:X2,rain:Y2,snow:K2,storm:W2};function hw(){const[r,e]=X.useState(()=>new Date);return X.useEffect(()=>{let i=0;const s=()=>{const l=1e3-Date.now()%1e3+8;i=window.setTimeout(()=>{e(new Date),s()},l)};return s(),()=>window.clearTimeout(i)},[]),r}function pw({media:r,weather:e,daily:i,onOpenDaily:s,showNowPlaying:l,onOpenMusic:u}){const d=hw(),h=e?dw[e.condition]:gy,m=String(d.getHours()).padStart(2,"0"),p=String(d.getMinutes()).padStart(2,"0"),v=`${d.getMonth()+1}月${d.getDate()}日 · ${fw[d.getDay()]}`;return M.jsx("div",{className:"relative flex h-full w-full items-center justify-center",children:M.jsxs("div",{className:"ad-burn flex flex-col items-center",children:[M.jsxs("div",{className:"flex items-center font-extralight leading-none tracking-[-0.045em] tabular-nums",style:{fontSize:"clamp(120px, 24vw, 360px)",fontFeatureSettings:'"tnum" 1, "ss01" 1'},"aria-label":`${m}:${p}`,children:[M.jsx("span",{className:"ad-silver",children:m}),M.jsx("span",{className:"ad-colon ad-silver relative mx-[0.02em] -translate-y-[0.06em] font-extralight",style:{fontSize:"0.82em"},"aria-hidden":!0,children:":"}),M.jsx("span",{className:"ad-silver",children:p})]}),M.jsxs("div",{className:"mt-6 flex items-center gap-2.5 text-[clamp(20px,2.1vw,28px)] font-light tracking-[0.14em] text-white/55",children:[M.jsx("span",{children:v}),(e==null?void 0:e.available)&&e.tempC!=null&&M.jsxs("span",{className:"inline-flex items-center gap-2 tracking-[0.04em]",children:[M.jsx("span",{"aria-hidden":!0,children:"·"}),M.jsx(h,{"aria-hidden":!0,className:"h-[0.9em] w-[0.9em]",strokeWidth:1.6}),M.jsxs("span",{children:[e.tempC,"° ",e.label]})]})]}),s&&i&&bf(i)&&M.jsx("button",{type:"button",onClick:s,className:"mt-3.5 rounded-full px-3 py-1 text-[12px] tracking-[0.06em] text-white/38 transition-colors hover:bg-white/[0.05] hover:text-white/75",children:["今日",i.songsPlayed>0&&`${i.songsPlayed} 首歌`,i.aiCompleted>0&&`${i.aiCompleted} 次 AI 完工`,i.focusMinutes>0&&`专注 ${i.focusMinutes} 分钟`].filter(Boolean).join(" · ")}),M.jsx("div",{inert:!l,className:"mt-12 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{opacity:l?1:0,transform:l?"translate3d(0,0,0)":"translate3d(0,10px,0)",pointerEvents:l?"auto":"none"},children:M.jsxs("button",{type:"button",onClick:u,className:"ad-glass flex max-w-[440px] items-center gap-3 rounded-full py-2 pl-2 pr-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]",children:[r.coverDataUrl?M.jsx("img",{src:r.coverDataUrl,alt:"",className:"h-9 w-9 rounded-full object-cover",draggable:!1}):M.jsx("span",{className:"flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07]",children:M.jsx("span",{className:"h-2 w-2 rounded-full bg-white/40"})}),M.jsx("span",{className:"flex h-3.5 items-end gap-[2.5px]","aria-hidden":!0,children:[0,1,2].map(g=>M.jsx("span",{className:"ad-eq block w-[2.5px] rounded-full bg-white/70",style:{height:"100%",animationDelay:`${g*.22}s`}},g))}),M.jsxs("span",{className:"flex min-w-0 flex-col items-start text-left",children:[M.jsx("span",{className:"text-[10.5px] tracking-[0.18em] text-white/40",children:"正在播放"}),M.jsxs("span",{className:"max-w-[320px] truncate text-[14px] text-white/85",children:[r.title||"未知曲目",r.artist&&M.jsxs("span",{className:"text-white/45",children:[" · ",r.artist]})]})]})]})})]})})}const sn=(r,e,i)=>Math.min(i,Math.max(e,r)),hn=(r,e,i)=>r+(e-r)*i,In=(r,e,i)=>{const s=sn((i-r)/(e-r),0,1);return s*s*(3-2*s)},Sa=(r,e,i,s)=>r+(e-r)*(1-Math.exp(-i*s));/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qm="187",mw=0,X1=1,gw=2,$u=1,xw=2,Vl=3,Sr=0,ci=1,ts=2,Lo=0,ql=1,j1=2,W1=3,q1=4,vw=5,Co=100,_w=101,yw=102,Sw=103,Mw=104,bw=200,Ew=201,ww=202,Tw=203,by=204,Ey=205,Aw=206,Rw=207,Cw=208,Nw=209,Dw=210,Lw=211,Uw=212,Ow=213,Pw=214,tm=0,em=1,nm=2,Yl=3,im=4,am=5,sm=6,rm=7,wy=0,Iw=1,zw=2,as=0,Ty=1,Ay=2,Ry=3,Cy=4,Ny=5,Dy=6,Ly=7,Uy=300,Oo=301,Zl=302,rp=303,op=304,Kl=1e3,ns=1001,om=1002,Qn=1003,Fw=1004,Au=1005,li=1006,lp=1007,is=1008,xi=1009,Oy=1010,Py=1011,$l=1012,Ym=1013,Ta=1014,wa=1015,Aa=1016,Zm=1017,Km=1018,Po=1020,Iy=35902,zy=35899,Fy=1021,By=1022,ia=1023,qs=1026,js=1027,Hy=1028,$m=1029,Mr=1030,Qm=1031,Jm=1033,Qu=33776,Ju=33777,tf=33778,ef=33779,lm=35840,cm=35841,um=35842,fm=35843,dm=36196,hm=37492,pm=37496,mm=37488,gm=37489,cf=37490,xm=37491,vm=37808,_m=37809,ym=37810,Sm=37811,Mm=37812,bm=37813,Em=37814,wm=37815,Tm=37816,Am=37817,Rm=37818,Cm=37819,Nm=37820,Dm=37821,Lm=36492,Um=36494,Om=36495,Pm=36283,Im=36284,uf=36285,zm=36286,Bw=3200,Y1=0,Hw=1,es="",Vi="srgb",ff="srgb-linear",df="linear",an="srgb",cp=7680,Gw=519,kw=512,Vw=513,Xw=514,Gy=515,jw=516,Ww=517,ky=518,Vy=519,qw=35044,Z1="300 es",aa=2e3,hf=2001;function Yw(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pf(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zw(){const r=pf("canvas");return r.style.display="block",r}const K1={};function $1(...r){const e="THREE."+r.shift();console.log(e,...r)}function Xy(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=r[1];i&&i.isStackTrace?r[0]+=" "+i.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function be(...r){r=Xy(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...r)}}function Ke(...r){r=Xy(r);const e="THREE."+r.shift();{const i=r[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...r)}}function nf(...r){const e=r.join(" ");e in K1||(K1[e]=!0,be(...r))}function Kw(r,e,i){return new Promise(function(s,l){function u(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const $w={[tm]:tm,[nm]:sm,[im]:im,[Yl]:am,[em]:em,[sm]:nm,[rm]:rm,[am]:Yl};class Er{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=Math.PI/180,Fm=180/Math.PI;function Jl(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(ti[r&255]+ti[r>>8&255]+ti[r>>16&255]+ti[r>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[i&63|128]+ti[i>>8&255]+"-"+ti[i>>16&255]+ti[i>>24&255]+ti[s&255]+ti[s>>8&255]+ti[s>>16&255]+ti[s>>24&255]).toLowerCase()}function Xe(r,e,i){return Math.max(e,Math.min(i,r))}function Qw(r,e){return(r%e+e)%e}function fp(r,e,i){return(1-i)*r+i*e}function Jw(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function t0(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tT(r,e){if(e.constructor===Float32Array)return r;const i=t0(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/i,-1)}function eT(r,e){if(e.constructor===Float32Array)return r;const i=t0(e);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*i)}const c0=class c0{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Xe(this.x,e.x,i.x),this.y=Xe(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Xe(this.x,e,i),this.y=Xe(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Xe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};c0.prototype.isVector2=!0;let qe=c0;class Fo{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,h){let m=s[l+0],p=s[l+1],v=s[l+2],g=s[l+3],x=u[d+0],y=u[d+1],E=u[d+2],T=u[d+3];if(g!==T||m!==x||p!==y||v!==E){let S=m*x+p*y+v*E+g*T;S<0&&(x=-x,y=-y,E=-E,T=-T,S=-S);let _=1-h;if(S<.9995){const A=Math.acos(S),P=Math.sin(A);_=Math.sin(_*A)/P,h=Math.sin(h*A)/P,m=m*_+x*h,p=p*_+y*h,v=v*_+E*h,g=g*_+T*h}else{m=m*_+x*h,p=p*_+y*h,v=v*_+E*h,g=g*_+T*h;const A=1/Math.sqrt(m*m+p*p+v*v+g*g);m*=A,p*=A,v*=A,g*=A}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,u,d){const h=s[l],m=s[l+1],p=s[l+2],v=s[l+3],g=u[d],x=u[d+1],y=u[d+2],E=u[d+3];return e[i]=h*E+v*g+m*y-p*x,e[i+1]=m*E+v*x+p*g-h*y,e[i+2]=p*E+v*y+h*x-m*g,e[i+3]=v*E-h*g-m*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(s/2),v=h(l/2),g=h(u/2),x=m(s/2),y=m(l/2),E=m(u/2);switch(d){case"XYZ":this._x=x*v*g+p*y*E,this._y=p*y*g-x*v*E,this._z=p*v*E+x*y*g,this._w=p*v*g-x*y*E;break;case"YXZ":this._x=x*v*g+p*y*E,this._y=p*y*g-x*v*E,this._z=p*v*E-x*y*g,this._w=p*v*g+x*y*E;break;case"ZXY":this._x=x*v*g-p*y*E,this._y=p*y*g+x*v*E,this._z=p*v*E+x*y*g,this._w=p*v*g-x*y*E;break;case"ZYX":this._x=x*v*g-p*y*E,this._y=p*y*g+x*v*E,this._z=p*v*E-x*y*g,this._w=p*v*g+x*y*E;break;case"YZX":this._x=x*v*g+p*y*E,this._y=p*y*g+x*v*E,this._z=p*v*E-x*y*g,this._w=p*v*g-x*y*E;break;case"XZY":this._x=x*v*g-p*y*E,this._y=p*y*g-x*v*E,this._z=p*v*E+x*y*g,this._w=p*v*g+x*y*E;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],v=i[6],g=i[10],x=s+h+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(v-m)*y,this._y=(u-p)*y,this._z=(d-l)*y}else if(s>h&&s>g){const y=2*Math.sqrt(1+s-h-g);this._w=(v-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(u+p)/y}else if(h>g){const y=2*Math.sqrt(1+h-s-g);this._w=(u-p)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+g-s-h);this._w=(d-l)/y,this._x=(u+p)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+d*h+l*p-u*m,this._y=l*v+d*m+u*h-s*p,this._z=u*v+d*p+s*m-l*h,this._w=d*v-s*h-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),v=Math.sin(p);m=Math.sin(m*p)/v,i=Math.sin(i*p)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const u0=class u0{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Q1.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Q1.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*s),v=2*(h*i-u*l),g=2*(u*s-d*i);return this.x=i+m*p+d*g-h*v,this.y=s+m*v+h*p-u*g,this.z=l+m*g+u*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Xe(this.x,e.x,i.x),this.y=Xe(this.y,e.y,i.y),this.z=Xe(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Xe(this.x,e,i),this.y=Xe(this.y,e,i),this.z=Xe(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-s*m,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return dp.copy(this).projectOnVector(e),this.sub(dp)}reflect(e){return this.sub(dp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Xe(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};u0.prototype.isVector3=!0;let At=u0;const dp=new At,Q1=new Fo,f0=class f0{constructor(e,i,s,l,u,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p)}set(e,i,s,l,u,d,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],m=s[6],p=s[1],v=s[4],g=s[7],x=s[2],y=s[5],E=s[8],T=l[0],S=l[3],_=l[6],A=l[1],P=l[4],R=l[7],z=l[2],L=l[5],w=l[8];return u[0]=d*T+h*A+m*z,u[3]=d*S+h*P+m*L,u[6]=d*_+h*R+m*w,u[1]=p*T+v*A+g*z,u[4]=p*S+v*P+g*L,u[7]=p*_+v*R+g*w,u[2]=x*T+y*A+E*z,u[5]=x*S+y*P+E*L,u[8]=x*_+y*R+E*w,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-s*u*v+s*h*m+l*u*p-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],g=v*d-h*p,x=h*m-v*u,y=p*u-d*m,E=i*g+s*x+l*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=g*T,e[1]=(l*p-v*s)*T,e[2]=(h*s-l*d)*T,e[3]=x*T,e[4]=(v*i-l*m)*T,e[5]=(l*u-h*i)*T,e[6]=y*T,e[7]=(s*m-p*i)*T,e[8]=(d*i-s*u)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return nf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hp.makeScale(e,i)),this}rotate(e){return nf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hp.makeRotation(-e)),this}translate(e,i){return nf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};f0.prototype.isMatrix3=!0;let Ee=f0;const hp=new Ee,J1=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t_=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nT(){const r={enabled:!0,workingColorSpace:ff,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===an&&(l.r=ss(l.r),l.g=ss(l.g),l.b=ss(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===an&&(l.r=Uo(l.r),l.g=Uo(l.g),l.b=Uo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===es?df:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[ff]:{primaries:e,whitePoint:s,transfer:df,toXYZ:J1,fromXYZ:t_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:e,whitePoint:s,transfer:an,toXYZ:J1,fromXYZ:t_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),r}const Ve=nT();function ss(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Uo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let fo;class iT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{fo===void 0&&(fo=pf("canvas")),fo.width=e.width,fo.height=e.height;const l=fo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=fo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=pf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=ss(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ss(i[s]/255)*255):i[s]=ss(i[s]);return{data:i,width:e.width,height:e.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aT=0;class e0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:aT++}),this.uuid=Jl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width||0,i.height||0,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(pp(l[d].image)):u.push(pp(l[d]))}else u=pp(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function pp(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?iT.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}let sT=0;const mp=new At;class ui extends Er{constructor(e=ui.DEFAULT_IMAGE,i=ui.DEFAULT_MAPPING,s=ns,l=ns,u=li,d=is,h=ia,m=xi,p=ui.DEFAULT_ANISOTROPY,v=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=Jl(),this.name="",this.source=new e0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){be(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){be(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kl:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case om:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kl:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case om:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Uy;ui.DEFAULT_ANISOTROPY=1;const d0=class d0{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,p=m[0],v=m[4],g=m[8],x=m[1],y=m[5],E=m[9],T=m[2],S=m[6],_=m[10];if(Math.abs(v-x)<.01&&Math.abs(g-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+T)<.1&&Math.abs(E+S)<.1&&Math.abs(p+y+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(p+1)/2,R=(y+1)/2,z=(_+1)/2,L=(v+x)/4,w=(g+T)/4,N=(E+S)/4;return P>R&&P>z?P<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(P),l=L/s,u=w/s):R>z?R<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(R),s=L/l,u=N/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=w/u,l=N/u),this.set(s,l,u,i),this}let A=Math.sqrt((S-E)*(S-E)+(g-T)*(g-T)+(x-v)*(x-v));return Math.abs(A)<.001&&(A=1),this.x=(S-E)/A,this.y=(g-T)/A,this.z=(x-v)/A,this.w=Math.acos((p+y+_-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Xe(this.x,e.x,i.x),this.y=Xe(this.y,e.y,i.y),this.z=Xe(this.z,e.z,i.z),this.w=Xe(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Xe(this.x,e,i),this.y=Xe(this.y,e,i),this.z=Xe(this.z,e,i),this.w=Xe(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Xe(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};d0.prototype.isVector4=!0;let mn=d0;class rT extends Er{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new mn(0,0,e,i),this.scissorTest=!1,this.viewport=new mn(0,0,e,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new ui({width:e,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new e0(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oa extends rT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class jy extends ui{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class oT extends ui{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yf=class yf{constructor(e,i,s,l,u,d,h,m,p,v,g,x,y,E,T,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,h,m,p,v,g,x,y,E,T,S)}set(e,i,s,l,u,d,h,m,p,v,g,x,y,E,T,S){const _=this.elements;return _[0]=e,_[4]=i,_[8]=s,_[12]=l,_[1]=u,_[5]=d,_[9]=h,_[13]=m,_[2]=p,_[6]=v,_[10]=g,_[14]=x,_[3]=y,_[7]=E,_[11]=T,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/ho.setFromMatrixColumn(e,0).length(),u=1/ho.setFromMatrixColumn(e,1).length(),d=1/ho.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const x=d*v,y=d*g,E=h*v,T=h*g;i[0]=m*v,i[4]=-m*g,i[8]=p,i[1]=y+E*p,i[5]=x-T*p,i[9]=-h*m,i[2]=T-x*p,i[6]=E+y*p,i[10]=d*m}else if(e.order==="YXZ"){const x=m*v,y=m*g,E=p*v,T=p*g;i[0]=x+T*h,i[4]=E*h-y,i[8]=d*p,i[1]=d*g,i[5]=d*v,i[9]=-h,i[2]=y*h-E,i[6]=T+x*h,i[10]=d*m}else if(e.order==="ZXY"){const x=m*v,y=m*g,E=p*v,T=p*g;i[0]=x-T*h,i[4]=-d*g,i[8]=E+y*h,i[1]=y+E*h,i[5]=d*v,i[9]=T-x*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const x=d*v,y=d*g,E=h*v,T=h*g;i[0]=m*v,i[4]=E*p-y,i[8]=x*p+T,i[1]=m*g,i[5]=T*p+x,i[9]=y*p-E,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const x=d*m,y=d*p,E=h*m,T=h*p;i[0]=m*v,i[4]=T-x*g,i[8]=E*g+y,i[1]=g,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=y*g+E,i[10]=x-T*g}else if(e.order==="XZY"){const x=d*m,y=d*p,E=h*m,T=h*p;i[0]=m*v,i[4]=-g,i[8]=p*v,i[1]=x*g+T,i[5]=d*v,i[9]=y*g-E,i[2]=E*g-y,i[6]=h*v,i[10]=T*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lT,e,cT)}lookAt(e,i,s){const l=this.elements;return Ri.subVectors(e,i),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ps.crossVectors(s,Ri),Ps.lengthSq()===0&&(Math.abs(s.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ps.crossVectors(s,Ri)),Ps.normalize(),Ru.crossVectors(Ri,Ps),l[0]=Ps.x,l[4]=Ru.x,l[8]=Ri.x,l[1]=Ps.y,l[5]=Ru.y,l[9]=Ri.y,l[2]=Ps.z,l[6]=Ru.z,l[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],m=s[8],p=s[12],v=s[1],g=s[5],x=s[9],y=s[13],E=s[2],T=s[6],S=s[10],_=s[14],A=s[3],P=s[7],R=s[11],z=s[15],L=l[0],w=l[4],N=l[8],Y=l[12],G=l[1],V=l[5],Z=l[9],q=l[13],H=l[2],K=l[6],W=l[10],B=l[14],Q=l[3],j=l[7],rt=l[11],ht=l[15];return u[0]=d*L+h*G+m*H+p*Q,u[4]=d*w+h*V+m*K+p*j,u[8]=d*N+h*Z+m*W+p*rt,u[12]=d*Y+h*q+m*B+p*ht,u[1]=v*L+g*G+x*H+y*Q,u[5]=v*w+g*V+x*K+y*j,u[9]=v*N+g*Z+x*W+y*rt,u[13]=v*Y+g*q+x*B+y*ht,u[2]=E*L+T*G+S*H+_*Q,u[6]=E*w+T*V+S*K+_*j,u[10]=E*N+T*Z+S*W+_*rt,u[14]=E*Y+T*q+S*B+_*ht,u[3]=A*L+P*G+R*H+z*Q,u[7]=A*w+P*V+R*K+z*j,u[11]=A*N+P*Z+R*W+z*rt,u[15]=A*Y+P*q+R*B+z*ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],p=e[13],v=e[2],g=e[6],x=e[10],y=e[14],E=e[3],T=e[7],S=e[11],_=e[15],A=m*y-p*x,P=h*y-p*g,R=h*x-m*g,z=d*y-p*v,L=d*x-m*v,w=d*g-h*v;return i*(T*A-S*P+_*R)-s*(E*A-S*z+_*L)+l*(E*P-T*z+_*w)-u*(E*R-T*L+S*w)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],h=e[9],m=e[2],p=e[6],v=e[10];return i*(d*v-h*p)-s*(u*v-h*m)+l*(u*p-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],g=e[9],x=e[10],y=e[11],E=e[12],T=e[13],S=e[14],_=e[15],A=i*h-s*d,P=i*m-l*d,R=i*p-u*d,z=s*m-l*h,L=s*p-u*h,w=l*p-u*m,N=v*T-g*E,Y=v*S-x*E,G=v*_-y*E,V=g*S-x*T,Z=g*_-y*T,q=x*_-y*S,H=A*q-P*Z+R*V+z*G-L*Y+w*N;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/H;return e[0]=(h*q-m*Z+p*V)*K,e[1]=(l*Z-s*q-u*V)*K,e[2]=(T*w-S*L+_*z)*K,e[3]=(x*L-g*w-y*z)*K,e[4]=(m*G-d*q-p*Y)*K,e[5]=(i*q-l*G+u*Y)*K,e[6]=(S*R-E*w-_*P)*K,e[7]=(v*w-x*R+y*P)*K,e[8]=(d*Z-h*G+p*N)*K,e[9]=(s*G-i*Z-u*N)*K,e[10]=(E*L-T*R+_*A)*K,e[11]=(g*R-v*L-y*A)*K,e[12]=(h*Y-d*V-m*N)*K,e[13]=(i*V-s*Y+l*N)*K,e[14]=(T*P-E*z-S*A)*K,e[15]=(v*z-g*P+x*A)*K,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,h=e.y,m=e.z,p=u*d,v=u*h;return this.set(p*d+s,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+s,v*m-l*d,0,p*m-l*h,v*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,v=d+d,g=h+h,x=u*p,y=u*v,E=u*g,T=d*v,S=d*g,_=h*g,A=m*p,P=m*v,R=m*g,z=s.x,L=s.y,w=s.z;return l[0]=(1-(T+_))*z,l[1]=(y+R)*z,l[2]=(E-P)*z,l[3]=0,l[4]=(y-R)*L,l[5]=(1-(x+_))*L,l[6]=(S+A)*L,l[7]=0,l[8]=(E+P)*w,l[9]=(S-A)*w,l[10]=(1-(x+T))*w,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=ho.set(l[0],l[1],l[2]).length();const h=ho.set(l[4],l[5],l[6]).length(),m=ho.set(l[8],l[9],l[10]).length();u<0&&(d=-d),Qi.copy(this);const p=1/d,v=1/h,g=1/m;return Qi.elements[0]*=p,Qi.elements[1]*=p,Qi.elements[2]*=p,Qi.elements[4]*=v,Qi.elements[5]*=v,Qi.elements[6]*=v,Qi.elements[8]*=g,Qi.elements[9]*=g,Qi.elements[10]*=g,i.setFromRotationMatrix(Qi),s.x=d,s.y=h,s.z=m,this}makePerspective(e,i,s,l,u,d,h=aa,m=!1){const p=this.elements,v=2*u/(i-e),g=2*u/(s-l),x=(i+e)/(i-e),y=(s+l)/(s-l);let E,T;if(m)E=u/(d-u),T=d*u/(d-u);else if(h===aa)E=-(d+u)/(d-u),T=-2*d*u/(d-u);else if(h===hf)E=-d/(d-u),T=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,d,h=aa,m=!1){const p=this.elements,v=2/(i-e),g=2/(s-l),x=-(i+e)/(i-e),y=-(s+l)/(s-l);let E,T;if(m)E=1/(d-u),T=d/(d-u);else if(h===aa)E=-2/(d-u),T=-(d+u)/(d-u);else if(h===hf)E=-1/(d-u),T=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};yf.prototype.isMatrix4=!0;let Rn=yf;const ho=new At,Qi=new Rn,lT=new At(0,0,0),cT=new At(1,1,1),Ps=new At,Ru=new At,Ri=new At,e_=new Rn,n_=new Fo;class br{constructor(e=0,i=0,s=0,l=br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],v=l[9],g=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Xe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,y),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return e_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(e_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return n_.setFromEuler(this),this.setFromQuaternion(n_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}br.DEFAULT_ORDER="XYZ";class Wy{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uT=0;const i_=new At,po=new Fo,qa=new Rn,Cu=new At,Ol=new At,fT=new At,dT=new Fo,a_=new At(1,0,0),s_=new At(0,1,0),r_=new At(0,0,1),o_={type:"added"},hT={type:"removed"},mo={type:"childadded",child:null},gp={type:"childremoved",child:null};class Ni extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=Jl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ni.DEFAULT_UP.clone();const e=new At,i=new br,s=new Fo,l=new At(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Rn},normalMatrix:{value:new Ee}}),this.matrix=new Rn,this.matrixWorld=new Rn,this.matrixAutoUpdate=Ni.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return po.setFromAxisAngle(e,i),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,i){return po.setFromAxisAngle(e,i),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(a_,e)}rotateY(e){return this.rotateOnAxis(s_,e)}rotateZ(e){return this.rotateOnAxis(r_,e)}translateOnAxis(e,i){return i_.copy(e).applyQuaternion(this.quaternion),this.position.add(i_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(a_,e)}translateY(e){return this.translateOnAxis(s_,e)}translateZ(e){return this.translateOnAxis(r_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Cu.copy(e):Cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qa.lookAt(Ol,Cu,this.up):qa.lookAt(Cu,Ol,this.up),this.quaternion.setFromRotationMatrix(qa),l&&(qa.extractRotation(l.matrixWorld),po.setFromRotationMatrix(qa),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(o_),mo.child=e,this.dispatchEvent(mo),mo.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(hT),gp.child=e,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qa.multiply(e.parent.matrixWorld)),e.applyMatrix4(qa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(o_),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ol,e,fT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ol,dT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const g=m[p];u(e.shapes,g)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),v=d(e.images),g=d(e.shapes),x=d(e.skeletons),y=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),y.length>0&&(s.animations=y),E.length>0&&(s.nodes=E)}return s.object=l,s;function d(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ni.DEFAULT_UP=new At(0,1,0);Ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class No extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pT={type:"move"};class xp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new No,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new No,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new At,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new At),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new No,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new At,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new At,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const T of e.hand.values()){const S=i.getJointPose(T,s),_=this._getHandJoint(p,T);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const v=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=v.position.distanceTo(g.position),y=.02,E=.005;p.inputState.pinching&&x>y+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(pT)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new No;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const qy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},Nu={h:0,s:0,l:0};function vp(r,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(e-r)*6*i:i<1/2?e:i<2/3?r+(e-r)*6*(2/3-i):r}class Qe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Ve.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ve.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Ve.workingColorSpace){if(e=Qw(e,1),i=Xe(i,0,1),s=Xe(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=vp(d,u,e+1/3),this.g=vp(d,u,e),this.b=vp(d,u,e-1/3)}return Ve.colorSpaceToWorking(this,l),this}setStyle(e,i=Vi){function s(u){u!==void 0&&parseFloat(u)<1&&be("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:be("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Vi){const s=qy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return Ve.workingToColorSpace(ei.copy(this),e),Math.round(Xe(ei.r*255,0,255))*65536+Math.round(Xe(ei.g*255,0,255))*256+Math.round(Xe(ei.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ve.workingColorSpace){Ve.workingToColorSpace(ei.copy(this),i);const s=ei.r,l=ei.g,u=ei.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let m,p;const v=(h+d)/2;if(h===d)m=0,p=0;else{const g=d-h;switch(p=v<=.5?g/(d+h):g/(2-d-h),d){case s:m=(l-u)/g+(l<u?6:0);break;case l:m=(u-s)/g+2;break;case u:m=(s-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=Ve.workingColorSpace){return Ve.workingToColorSpace(ei.copy(this),i),e.r=ei.r,e.g=ei.g,e.b=ei.b,e}getStyle(e=Vi){Ve.workingToColorSpace(ei.copy(this),e);const i=ei.r,s=ei.g,l=ei.b;return e!==Vi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+i,Is.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Is),e.getHSL(Nu);const s=fp(Is.h,Nu.h,i),l=fp(Is.s,Nu.s,i),u=fp(Is.l,Nu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ei=new Qe;Qe.NAMES=qy;class l_ extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ji=new At,Ya=new At,_p=new At,Za=new At,go=new At,xo=new At,c_=new At,yp=new At,Sp=new At,Mp=new At,bp=new mn,Ep=new mn,wp=new mn;class na{constructor(e=new At,i=new At,s=new At){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ji.subVectors(e,i),l.cross(Ji);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Ji.subVectors(l,i),Ya.subVectors(s,i),_p.subVectors(e,i);const d=Ji.dot(Ji),h=Ji.dot(Ya),m=Ji.dot(_p),p=Ya.dot(Ya),v=Ya.dot(_p),g=d*p-h*h;if(g===0)return u.set(0,0,0),null;const x=1/g,y=(p*m-h*v)*x,E=(d*v-h*m)*x;return u.set(1-y-E,E,y)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Za)===null?!1:Za.x>=0&&Za.y>=0&&Za.x+Za.y<=1}static getInterpolation(e,i,s,l,u,d,h,m){return this.getBarycoord(e,i,s,l,Za)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Za.x),m.addScaledVector(d,Za.y),m.addScaledVector(h,Za.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return bp.setScalar(0),Ep.setScalar(0),wp.setScalar(0),bp.fromBufferAttribute(e,i),Ep.fromBufferAttribute(e,s),wp.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(bp,u.x),d.addScaledVector(Ep,u.y),d.addScaledVector(wp,u.z),d}static isFrontFacing(e,i,s,l){return Ji.subVectors(s,i),Ya.subVectors(e,i),Ji.cross(Ya).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Ya.subVectors(this.a,this.b),Ji.cross(Ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return na.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return na.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return na.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return na.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return na.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,h;go.subVectors(l,s),xo.subVectors(u,s),yp.subVectors(e,s);const m=go.dot(yp),p=xo.dot(yp);if(m<=0&&p<=0)return i.copy(s);Sp.subVectors(e,l);const v=go.dot(Sp),g=xo.dot(Sp);if(v>=0&&g<=v)return i.copy(l);const x=m*g-v*p;if(x<=0&&m>=0&&v<=0&&m-v>0)return d=m/(m-v),i.copy(s).addScaledVector(go,d);Mp.subVectors(e,u);const y=go.dot(Mp),E=xo.dot(Mp);if(E>=0&&y<=E)return i.copy(u);const T=y*p-m*E;if(T<=0&&p>=0&&E<=0)return h=p/(p-E),i.copy(s).addScaledVector(xo,h);const S=v*E-y*g;if(S<=0&&g-v>=0&&y-E>=0)return c_.subVectors(u,l),h=(g-v)/(g-v+(y-E)),i.copy(l).addScaledVector(c_,h);const _=1/(S+T+x);return d=T*_,h=x*_,i.copy(s).addScaledVector(go,d).addScaledVector(xo,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class tc{constructor(e=new At(1/0,1/0,1/0),i=new At(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ta.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ta.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ta.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,ta):ta.fromBufferAttribute(u,d),ta.applyMatrix4(e.matrixWorld),this.expandByPoint(ta);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Du.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Du.copy(s.boundingBox)),Du.applyMatrix4(e.matrixWorld),this.union(Du)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ta),ta.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pl),Lu.subVectors(this.max,Pl),vo.subVectors(e.a,Pl),_o.subVectors(e.b,Pl),yo.subVectors(e.c,Pl),zs.subVectors(_o,vo),Fs.subVectors(yo,_o),mr.subVectors(vo,yo);let i=[0,-zs.z,zs.y,0,-Fs.z,Fs.y,0,-mr.z,mr.y,zs.z,0,-zs.x,Fs.z,0,-Fs.x,mr.z,0,-mr.x,-zs.y,zs.x,0,-Fs.y,Fs.x,0,-mr.y,mr.x,0];return!Tp(i,vo,_o,yo,Lu)||(i=[1,0,0,0,1,0,0,0,1],!Tp(i,vo,_o,yo,Lu))?!1:(Uu.crossVectors(zs,Fs),i=[Uu.x,Uu.y,Uu.z],Tp(i,vo,_o,yo,Lu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ta).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ta).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ka[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ka[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ka[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ka[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ka[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ka[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ka[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ka[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ka),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ka=[new At,new At,new At,new At,new At,new At,new At,new At],ta=new At,Du=new tc,vo=new At,_o=new At,yo=new At,zs=new At,Fs=new At,mr=new At,Pl=new At,Lu=new At,Uu=new At,gr=new At;function Tp(r,e,i,s,l){for(let u=0,d=r.length-3;u<=d;u+=3){gr.fromArray(r,u);const h=l.x*Math.abs(gr.x)+l.y*Math.abs(gr.y)+l.z*Math.abs(gr.z),m=e.dot(gr),p=i.dot(gr),v=s.dot(gr);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const Un=new At,Ou=new qe;let mT=0;class yr extends Er{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=qw,this.updateRanges=[],this.gpuType=wa,this.version=0,this._normalizationScale=e!==void 0?t0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Ou.fromBufferAttribute(this,i),Ou.applyMatrix3(e),this.setXY(i,Ou.x,Ou.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyMatrix3(e),this.setXYZ(i,Un.x,Un.y,Un.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyMatrix4(e),this.setXYZ(i,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.applyNormalMatrix(e),this.setXYZ(i,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Un.fromBufferAttribute(this,i),Un.transformDirection(e),this.setXYZ(i,Un.x,Un.y,Un.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,i,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(e,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const i=this._normalizationScale;return i!==void 0?Math.max(e/i,-1):tT(e,this.array)}_normalize(e){const i=this._normalizationScale;return i!==void 0?Math.round(e*i):eT(e,this.array)}}class Yy extends yr{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Zy extends yr{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class vi extends yr{constructor(e,i,s){super(new Float32Array(e),i,s)}}const gT=new tc,Il=new At,Ap=new At;class n0{constructor(e=new At,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):gT.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Il.subVectors(e,this.center);const i=Il.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Il,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ap.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Il.copy(e.center).add(Ap)),this.expandByPoint(Il.copy(e.center).sub(Ap))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xT=0;const ki=new Rn,Rp=new Ni,So=new At,Ci=new tc,zl=new tc,Vn=new At;class rs extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Jl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yw(e)?Zy:Yy)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new Ee().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,i,s){return ki.makeTranslation(e,i,s),this.applyMatrix4(ki),this}scale(e,i,s){return ki.makeScale(e,i,s),this.applyMatrix4(ki),this}lookAt(e){return Rp.lookAt(e),Rp.updateMatrix(),this.applyMatrix4(Rp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new vi(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new At(-1/0,-1/0,-1/0),new At(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ci.setFromBufferAttribute(u),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new n0);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new At,1/0);return}if(e){const s=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];zl.setFromBufferAttribute(h),this.morphTargetsRelative?(Vn.addVectors(Ci.min,zl.min),Ci.expandByPoint(Vn),Vn.addVectors(Ci.max,zl.max),Ci.expandByPoint(Vn)):(Ci.expandByPoint(zl.min),Ci.expandByPoint(zl.max))}Ci.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)Vn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Vn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)Vn.fromBufferAttribute(h,p),m&&(So.fromBufferAttribute(e,p),Vn.add(So)),l=Math.max(l,s.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new yr(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],m=[],p=new Uint8Array(s.count);for(let Y=0;Y<s.count;Y++)h[Y]=new At,m[Y]=new At;const v=new At,g=new At,x=new At,y=new qe,E=new qe,T=new qe,S=new At,_=new At;function A(Y,G,V){p[Y]=p[G]=p[V]=1,v.fromBufferAttribute(s,Y),g.fromBufferAttribute(s,G),x.fromBufferAttribute(s,V),y.fromBufferAttribute(u,Y),E.fromBufferAttribute(u,G),T.fromBufferAttribute(u,V),g.sub(v),x.sub(v),E.sub(y),T.sub(y);const Z=1/(E.x*T.y-T.x*E.y);isFinite(Z)&&(S.copy(g).multiplyScalar(T.y).addScaledVector(x,-E.y).multiplyScalar(Z),_.copy(x).multiplyScalar(E.x).addScaledVector(g,-T.x).multiplyScalar(Z),h[Y].add(S),h[G].add(S),h[V].add(S),m[Y].add(_),m[G].add(_),m[V].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let Y=0,G=P.length;Y<G;++Y){const V=P[Y],Z=V.start,q=V.count;for(let H=Z,K=Z+q;H<K;H+=3)A(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const R=new At,z=new At,L=new At,w=new At;function N(Y){L.fromBufferAttribute(l,Y),w.copy(L);const G=h[Y];R.copy(G),R.sub(L.multiplyScalar(L.dot(G))).normalize(),z.crossVectors(w,G);const Z=z.dot(m[Y])<0?-1:1;d.setXYZW(Y,R.x,R.y,R.z,Z)}for(let Y=0,G=s.count;Y<G;++Y)p[Y]&&N(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new yr(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,y=s.count;x<y;x++)s.setXYZ(x,0,0,0);const l=new At,u=new At,d=new At,h=new At,m=new At,p=new At,v=new At,g=new At;if(e)for(let x=0,y=e.count;x<y;x+=3){const E=e.getX(x+0),T=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),v.subVectors(d,u),g.subVectors(l,u),v.cross(g),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),h.add(v),m.add(v),p.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,m.x,m.y,m.z),s.setXYZ(S,p.x,p.y,p.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),v.subVectors(d,u),g.subVectors(l,u),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Vn.fromBufferAttribute(e,i),Vn.normalize(),e.setXYZ(i,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,g=h.normalized,x=new p.constructor(m.length*v);let y=0,E=0;for(let T=0,S=m.length;T<S;T++){h.isInterleavedBufferAttribute?y=m[T]*h.data.stride+h.offset:y=m[T]*v;for(let _=0;_<v;_++)x[E++]=p[y++]}return new yr(x,v,g)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new rs,s=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,s);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let v=0,g=p.length;v<g;v++){const x=p[v],y=e(x,s);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let g=0,x=p.length;g<x;g++){const y=p[g];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const u=e.morphAttributes;for(const p in u){const v=[],g=u[p];for(let x=0,y=g.length;x<y;x++)v.push(g[x].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cp=new At,vT=new At,_T=new Ee;class Vs{constructor(e=new At(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Cp.subVectors(s,i).cross(vT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Cp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||_T.getNormalMatrix(e),l=this.coplanarPoint(Cp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let yT=0;class Ef extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Jl(),this.name="",this.type="Material",this.blending=ql,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=by,this.blendDst=Ey,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cp,this.stencilZFail=cp,this.stencilZPass=cp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){be(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){be(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Vs().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new qe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const $a=new At,Np=new At,Pu=new At,Iu=new At;class ST{constructor(e=new At,i=new At(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=$a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):($a.copy(this.origin).addScaledVector(this.direction,i),$a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Np.copy(e).add(i).multiplyScalar(.5),Pu.copy(i).sub(e).normalize(),Iu.copy(this.origin).sub(Np);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Pu),h=Iu.dot(this.direction),m=-Iu.dot(Pu),p=Iu.lengthSq(),v=Math.abs(1-d*d);let g,x,y,E;if(v>0)if(g=d*m-h,x=d*h-m,E=u*v,g>=0)if(x>=-E)if(x<=E){const T=1/v;g*=T,x*=T,y=g*(g+d*x+2*h)+x*(d*g+x+2*m)+p}else x=u,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*m)+p;else x=-u,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*m)+p;else x<=-E?(g=Math.max(0,-(-d*u+h)),x=g>0?-u:Math.min(Math.max(-u,-m),u),y=-g*g+x*(x+2*m)+p):x<=E?(g=0,x=Math.min(Math.max(-u,-m),u),y=x*(x+2*m)+p):(g=Math.max(0,-(d*u+h)),x=g>0?u:Math.min(Math.max(-u,-m),u),y=-g*g+x*(x+2*m)+p);else x=d>0?-u:u,g=Math.max(0,-(d*x+h)),y=-g*g+x*(x+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Np).addScaledVector(Pu,x),y}intersectSphere(e,i){if(e.radius<0)return null;$a.subVectors(e.center,this.origin);const s=$a.dot(this.direction),l=$a.dot($a)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,h,m;const p=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),v>=0?(u=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(u=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-x.z)*g,m=(e.max.z-x.z)*g):(h=(e.max.z-x.z)*g,m=(e.min.z-x.z)*g),s>m||h>l)||((h>s||s!==s)&&(s=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,$a)!==null}intersectTriangle(e,i,s,l,u){const d=this.origin,h=this.direction,m=h.x,p=h.y,v=h.z,g=e.x-d.x,x=e.y-d.y,y=e.z-d.z,E=i.x-d.x,T=i.y-d.y,S=i.z-d.z,_=s.x-d.x,A=s.y-d.y,P=s.z-d.z,R=Math.abs(m),z=Math.abs(p),L=Math.abs(v);let w,N,Y,G,V,Z,q,H,K,W,B,Q;if(R>=z&&R>=L?(Y=m,Z=g,K=E,Q=_,m>=0?(w=p,N=v,G=x,V=y,q=T,H=S,W=A,B=P):(w=v,N=p,G=y,V=x,q=S,H=T,W=P,B=A)):z>=L?(Y=p,Z=x,K=T,Q=A,p>=0?(w=v,N=m,G=y,V=g,q=S,H=E,W=P,B=_):(w=m,N=v,G=g,V=y,q=E,H=S,W=_,B=P)):(Y=v,Z=y,K=S,Q=P,v>=0?(w=m,N=p,G=g,V=x,q=E,H=T,W=_,B=A):(w=p,N=m,G=x,V=g,q=T,H=E,W=A,B=_)),Y===0)return null;const j=w/Y,rt=N/Y,ht=1/Y,Et=G-j*Z,Bt=V-rt*Z,O=q-j*K,J=H-rt*K,bt=W-j*Q,Ct=B-rt*Q,Dt=bt*J-Ct*O,wt=Et*Ct-Bt*bt,Ht=O*Bt-J*Et;if(l){if(Dt<0||wt<0||Ht<0)return null}else if((Dt<0||wt<0||Ht<0)&&(Dt>0||wt>0||Ht>0))return null;const vt=Dt+wt+Ht;if(vt===0)return null;const Ft=ht*(Dt*Z+wt*K+Ht*Q);return(vt>0?Ft<0:Ft>0)?null:this.at(Ft/vt,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class MT extends Ef{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=wy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const u_=new Rn,xr=new ST,zu=new n0,f_=new At,Fu=new At,Bu=new At,Hu=new At,Dp=new At,Gu=new At,d_=new At,ku=new At;class sa extends Ni{constructor(e=new rs,i=new MT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){Gu.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const v=h[m],g=u[m];v!==0&&(Dp.fromBufferAttribute(g,e),d?Gu.addScaledVector(Dp,v):Gu.addScaledVector(Dp.sub(i),v))}i.add(Gu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),zu.copy(s.boundingSphere),zu.applyMatrix4(u),xr.copy(e.ray).recast(e.near),!(zu.containsPoint(xr.origin)===!1&&(xr.intersectSphere(zu,f_)===null||xr.origin.distanceToSquared(f_)>(e.far-e.near)**2))&&(u_.copy(u).invert(),xr.copy(e.ray).applyMatrix4(u_),!(s.boundingBox!==null&&xr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,xr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,v=u.attributes.uv1,g=u.attributes.normal,x=u.groups,y=u.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,T=x.length;E<T;E++){const S=x[E],_=d[S.materialIndex],A=Math.max(S.start,y.start),P=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let R=A,z=P;R<z;R+=3){const L=h.getX(R),w=h.getX(R+1),N=h.getX(R+2);l=Vu(this,_,e,s,p,v,g,L,w,N),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(h.count,y.start+y.count);for(let S=E,_=T;S<_;S+=3){const A=h.getX(S),P=h.getX(S+1),R=h.getX(S+2);l=Vu(this,d,e,s,p,v,g,A,P,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,T=x.length;E<T;E++){const S=x[E],_=d[S.materialIndex],A=Math.max(S.start,y.start),P=Math.min(m.count,Math.min(S.start+S.count,y.start+y.count));for(let R=A,z=P;R<z;R+=3){const L=R,w=R+1,N=R+2;l=Vu(this,_,e,s,p,v,g,L,w,N),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,y.start),T=Math.min(m.count,y.start+y.count);for(let S=E,_=T;S<_;S+=3){const A=S,P=S+1,R=S+2;l=Vu(this,d,e,s,p,v,g,A,P,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function bT(r,e,i,s,l,u,d,h){let m;if(e.side===ci?m=s.intersectTriangle(d,u,l,!0,h):m=s.intersectTriangle(l,u,d,e.side===Sr,h),m===null)return null;ku.copy(h),ku.applyMatrix4(r.matrixWorld);const p=i.ray.origin.distanceTo(ku);return p<i.near||p>i.far?null:{distance:p,point:ku.clone(),object:r}}function Vu(r,e,i,s,l,u,d,h,m,p){r.getVertexPosition(h,Fu),r.getVertexPosition(m,Bu),r.getVertexPosition(p,Hu);const v=bT(r,e,i,s,Fu,Bu,Hu,d_);if(v){const g=new At;na.getBarycoord(d_,Fu,Bu,Hu,g),l&&(v.uv=na.getInterpolatedAttribute(l,h,m,p,g,new qe)),u&&(v.uv1=na.getInterpolatedAttribute(u,h,m,p,g,new qe)),d&&(v.normal=na.getInterpolatedAttribute(d,h,m,p,g,new At),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:m,c:p,normal:new At,materialIndex:0};na.getNormal(Fu,Bu,Hu,x.normal),v.face=x,v.barycoord=g}return v}class Ky extends ui{constructor(e=null,i=1,s=1,l,u,d,h,m,p=Qn,v=Qn,g,x){super(null,d,h,m,p,v,l,u,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vr=new n0,ET=new qe(.5,.5),Xu=new At;class mf{constructor(e=new Vs,i=new Vs,s=new Vs,l=new Vs,u=new Vs,d=new Vs){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=aa,s=!1){const l=this.planes,u=e.elements,d=u[0],h=u[1],m=u[2],p=u[3],v=u[4],g=u[5],x=u[6],y=u[7],E=u[8],T=u[9],S=u[10],_=u[11],A=u[12],P=u[13],R=u[14],z=u[15];if(l[0].setComponents(p-d,y-v,_-E,z-A).normalize(),l[1].setComponents(p+d,y+v,_+E,z+A).normalize(),l[2].setComponents(p+h,y+g,_+T,z+P).normalize(),l[3].setComponents(p-h,y-g,_-T,z-P).normalize(),s)l[4].setComponents(m,x,S,R).normalize(),l[5].setComponents(p-m,y-x,_-S,z-R).normalize();else if(l[4].setComponents(p-m,y-x,_-S,z-R).normalize(),i===aa)l[5].setComponents(p+m,y+x,_+S,z+R).normalize();else if(i===hf)l[5].setComponents(m,x,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);const i=ET.distanceTo(e.center);return vr.radius=.7071067811865476+i,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Xu.x=l.normal.x>0?e.max.x:e.min.x,Xu.y=l.normal.y>0?e.max.y:e.min.y,Xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const h_=new Rn;class i0{constructor(){this.coordinateSystem=aa,this._frustums=[],this._count=0}setFromArrayCamera(e){const i=e.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];h_.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new mf),s[l].setFromProjectionMatrix(h_,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(e))return!0;return!1}containsPoint(e){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const i=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)i[l]===void 0&&(i[l]=new mf),i[l].copy(s[l]);return this._count=e._count,this}clone(){return new i0().copy(this)}}class $y extends ui{constructor(e=[],i=Oo,s,l,u,d,h,m,p,v){super(e,i,s,l,u,d,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Io extends ui{constructor(e,i,s=Ta,l,u,d,h=Qn,m=Qn,p,v=qs,g=1){if(v!==qs&&v!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,u,d,h,m,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new e0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class Qy extends Io{constructor(e,i=Ta,s=Oo,l,u,d=Qn,h=Qn,m,p=qs){const v={width:e,height:e,depth:1},g=[v,v,v,v,v,v];super(e,e,i,s,l,u,d,h,m,p),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Jy extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ec extends rs{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],v=[],g=[];let x=0,y=0;E("z","y","x",-1,-1,s,i,e,d,u,0),E("z","y","x",1,-1,s,i,-e,d,u,1),E("x","z","y",1,1,e,s,i,l,d,2),E("x","z","y",1,-1,e,s,-i,l,d,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new vi(p,3)),this.setAttribute("normal",new vi(v,3)),this.setAttribute("uv",new vi(g,2));function E(T,S,_,A,P,R,z,L,w,N,Y){const G=R/w,V=z/N,Z=R/2,q=z/2,H=L/2,K=w+1,W=N+1;let B=0,Q=0;const j=new At;for(let rt=0;rt<W;rt++){const ht=rt*V-q;for(let Et=0;Et<K;Et++){const Bt=Et*G-Z;j[T]=Bt*A,j[S]=ht*P,j[_]=H,p.push(j.x,j.y,j.z),j[T]=0,j[S]=0,j[_]=L>0?1:-1,v.push(j.x,j.y,j.z),g.push(Et/w),g.push(1-rt/N),B+=1}}for(let rt=0;rt<N;rt++)for(let ht=0;ht<w;ht++){const Et=x+ht+K*rt,Bt=x+ht+K*(rt+1),O=x+(ht+1)+K*(rt+1),J=x+(ht+1)+K*rt;m.push(Et,Bt,J),m.push(Bt,O,J),Q+=6}h.addGroup(y,Q,Y),y+=Q,x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nc extends rs{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(s),m=Math.floor(l),p=h+1,v=m+1,g=e/h,x=i/m,y=[],E=[],T=[],S=[];for(let _=0;_<v;_++){const A=_*x-d;for(let P=0;P<p;P++){const R=P*g-u;E.push(R,-A,0),T.push(0,0,1),S.push(P/h),S.push(1-_/m)}}for(let _=0;_<m;_++)for(let A=0;A<h;A++){const P=A+p*_,R=A+p*(_+1),z=A+1+p*(_+1),L=A+1+p*_;y.push(P,R,L),y.push(R,z,L)}this.setIndex(y),this.setAttribute("position",new vi(E,3)),this.setAttribute("normal",new vi(T,3)),this.setAttribute("uv",new vi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.width,e.height,e.widthSegments,e.heightSegments)}}class a0 extends rs{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let p=0;const v=[],g=new At,x=new At,y=[],E=[],T=[],S=[];for(let _=0;_<=s;_++){const A=[],P=_/s,R=d+P*h,z=e*Math.cos(R),L=Math.sqrt(e*e-z*z);let w=0;_===0&&d===0?w=.5/i:_===s&&m===Math.PI&&(w=-.5/i);for(let N=0;N<=i;N++){const Y=N/i,G=l+Y*u;g.x=-L*Math.cos(G),g.y=z,g.z=L*Math.sin(G),E.push(g.x,g.y,g.z),x.copy(g).normalize(),T.push(x.x,x.y,x.z),S.push(Y+w,1-P),A.push(p++)}v.push(A)}for(let _=0;_<s;_++)for(let A=0;A<i;A++){const P=v[_][A+1],R=v[_][A],z=v[_+1][A],L=v[_+1][A+1];(_!==0||d>0)&&y.push(P,R,L),(_!==s-1||m<Math.PI)&&y.push(R,z,L)}this.setIndex(y),this.setAttribute("position",new vi(E,3)),this.setAttribute("normal",new vi(T,3)),this.setAttribute("uv",new vi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a0(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function zo(r){const e={};for(const i in r){e[i]={};for(const s in r[i]){const l=r[i][s];if(p_(l))l.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(p_(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ri(r){const e={};for(let i=0;i<r.length;i++){const s=zo(r[i]);for(const l in s)e[l]=s[l]}return e}function p_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function wT(r){const e=[];for(let i=0;i<r.length;i++)e.push(r[i].clone());return e}function tS(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}const TT={clone:zo,merge:ri};var AT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ra extends Ef{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AT,this.fragmentShader=RT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=wT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Qe().setHex(l.value);break;case"v2":this.uniforms[s].value=new qe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new At().fromArray(l.value);break;case"v4":this.uniforms[s].value=new mn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Ee().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Rn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class CT extends ra{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class NT extends Ef{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class DT extends Ef{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ju=new At,Wu=new Fo,Ma=new At;class eS extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rn,this.projectionMatrix=new Rn,this.projectionMatrixInverse=new Rn,this.coordinateSystem=aa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ju,Wu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Wu,Ma.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(ju,Wu,Ma),Ma.x===1&&Ma.y===1&&Ma.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ju,Wu,Ma.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new At,m_=new qe,g_=new qe;class ea extends eS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(up*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fm*2*Math.atan(Math.tan(up*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,i){return this.getViewBounds(e,m_,g_),i.subVectors(g_,m_)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(up*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/p,l*=d.width/m,s*=d.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class LT extends eS{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Mo=-90,bo=1;class Bm extends Ni{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ea(Mo,bo,e,i);l.layers=this.layers,this.add(l);const u=new ea(Mo,bo,e,i);u.layers=this.layers,this.add(u);const d=new ea(Mo,bo,e,i);d.layers=this.layers,this.add(d);const h=new ea(Mo,bo,e,i);h.layers=this.layers,this.add(h);const m=new ea(Mo,bo,e,i);m.layers=this.layers,this.add(m);const p=new ea(Mo,bo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(e===aa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===hf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,v]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,3,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.mipmapsAutoUpdate=T,e.setRenderTarget(s,5,l),S&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(g,x,y),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class UT extends ea{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function x_(r,e,i,s){const l=OT(s);switch(i){case Fy:return r*e;case Hy:return r*e/l.components*l.byteLength;case $m:return r*e/l.components*l.byteLength;case Mr:return r*e*2/l.components*l.byteLength;case Qm:return r*e*2/l.components*l.byteLength;case By:return r*e*3/l.components*l.byteLength;case ia:return r*e*4/l.components*l.byteLength;case Jm:return r*e*4/l.components*l.byteLength;case Qu:case Ju:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tf:case ef:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cm:case fm:return Math.max(r,16)*Math.max(e,8)/4;case lm:case um:return Math.max(r,8)*Math.max(e,8)/2;case dm:case hm:case mm:case gm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case pm:case cf:case xm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vm:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _m:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ym:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Sm:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Mm:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case bm:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Em:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case wm:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Tm:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Am:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Rm:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Cm:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Nm:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Dm:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Lm:case Um:case Om:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Pm:case Im:return Math.ceil(r/4)*Math.ceil(e/4)*8;case uf:case zm:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function OT(r){switch(r){case xi:case Oy:return{byteLength:1,components:1};case $l:case Py:case Aa:return{byteLength:2,components:1};case Zm:case Km:return{byteLength:2,components:4};case Ta:case Ym:case wa:return{byteLength:4,components:1};case Iy:case zy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qm}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nS(){let r=null,e=!1,i=null,s=null;function l(u,d){s=r.requestAnimationFrame(l),i(u,d)}return{start:function(){e!==!0&&i!==null&&r!==null&&(s=r.requestAnimationFrame(l),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){r=u}}}function PT(r){const e=new WeakMap;function i(h,m){const p=h.array,v=h.usage,g=p.byteLength,x=r.createBuffer();r.bindBuffer(m,x),r.bufferData(m,p,v),h.onUploadCallback();let y;if(p instanceof Float32Array)y=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?y=r.HALF_FLOAT:y=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=r.SHORT;else if(p instanceof Uint32Array)y=r.UNSIGNED_INT;else if(p instanceof Int32Array)y=r.INT;else if(p instanceof Int8Array)y=r.BYTE;else if(p instanceof Uint8Array)y=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,m,p){const v=m.array,g=m.updateRanges;if(r.bindBuffer(p,h),g.length===0)r.bufferSubData(p,0,v);else{g.sort((y,E)=>y.start-E.start);let x=0;for(let y=1;y<g.length;y++){const E=g[x],T=g[y];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,g[x]=T)}g.length=x+1;for(let y=0,E=g.length;y<E;y++){const T=g[y];r.bufferSubData(p,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(r.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,h,m),p.version=h.version}}return{get:l,remove:u,update:d}}var IT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zT=`#ifdef USE_ALPHAHASH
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
#endif`,FT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kT=`#ifdef USE_AOMAP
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
#endif`,VT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XT=`#ifdef USE_BATCHING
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
#endif`,jT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZT=`#ifdef USE_IRIDESCENCE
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
#endif`,KT=`#ifdef USE_BUMPMAP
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
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s3=`#define PI 3.141592653589793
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
} // validated`,r3=`vec3 transformedNormal = objectNormal;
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
#endif`,o3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f3="gl_FragColor = linearToOutputTexel( gl_FragColor );",d3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h3=`#ifdef USE_ENVMAP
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
#endif`,p3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m3=`#ifdef USE_ENVMAP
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
#endif`,g3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x3=`#ifdef USE_ENVMAP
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
#endif`,v3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M3=`#ifdef USE_GRADIENTMAP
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
}`,b3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A3=`#ifdef USE_ENVMAP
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
#endif`,R3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L3=`PhysicalMaterial material;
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
#endif`,U3=`uniform sampler2D dfgLUT;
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
}`,O3=`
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
#endif`,P3=`#if defined( RE_IndirectDiffuse )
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
#endif`,I3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j3=`#if defined( USE_POINTS_UV )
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
#endif`,W3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z3=`#if defined( USE_MORPHCOLORS )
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
#endif`,K3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$3=`#ifdef USE_MORPHTARGETS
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
#endif`,Q3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aA=`#ifdef USE_NORMALMAP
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
#endif`,sA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yA=`float getShadowMask() {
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
}`,SA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MA=`#ifdef USE_SKINNING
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
#endif`,bA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,EA=`#ifdef USE_SKINNING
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
#endif`,wA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CA=`#ifdef USE_TRANSMISSION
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
#endif`,NA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IA=`uniform sampler2D t2D;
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform float backgroundBlurriness;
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
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`#include <common>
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
}`,kA=`#if DEPTH_PACKING == 3200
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
}`,VA=`#define DISTANCE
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
}`,XA=`#define DISTANCE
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
}`,jA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qA=`uniform float scale;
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
}`,YA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,KA=`uniform vec3 diffuse;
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
}`,$A=`#define LAMBERT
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
}`,QA=`#define LAMBERT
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
}`,JA=`#define MATCAP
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
}`,tR=`#define MATCAP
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
}`,eR=`#define NORMAL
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
}`,nR=`#define NORMAL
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
}`,iR=`#define PHONG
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
}`,aR=`#define PHONG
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
}`,sR=`#define STANDARD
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
}`,rR=`#define STANDARD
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
}`,oR=`#define TOON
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
}`,lR=`#define TOON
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
}`,cR=`uniform float size;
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
}`,uR=`uniform vec3 diffuse;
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
}`,fR=`#include <common>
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
}`,dR=`uniform vec3 color;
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
}`,hR=`uniform float rotation;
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
}`,pR=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:IT,alphahash_pars_fragment:zT,alphamap_fragment:FT,alphamap_pars_fragment:BT,alphatest_fragment:HT,alphatest_pars_fragment:GT,aomap_fragment:kT,aomap_pars_fragment:VT,batching_pars_vertex:XT,batching_vertex:jT,begin_vertex:WT,beginnormal_vertex:qT,bsdfs:YT,iridescence_fragment:ZT,bumpmap_pars_fragment:KT,clipping_planes_fragment:$T,clipping_planes_pars_fragment:QT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:t3,color_fragment:e3,color_pars_fragment:n3,color_pars_vertex:i3,color_vertex:a3,common:s3,defaultnormal_vertex:r3,displacementmap_pars_vertex:o3,displacementmap_vertex:l3,emissivemap_fragment:c3,emissivemap_pars_fragment:u3,colorspace_fragment:f3,colorspace_pars_fragment:d3,envmap_fragment:h3,envmap_common_pars_fragment:p3,envmap_pars_fragment:m3,envmap_pars_vertex:g3,envmap_physical_pars_fragment:A3,envmap_vertex:x3,fog_vertex:v3,fog_pars_vertex:_3,fog_fragment:y3,fog_pars_fragment:S3,gradientmap_pars_fragment:M3,lightmap_pars_fragment:b3,lights_lambert_fragment:E3,lights_lambert_pars_fragment:w3,lights_pars_begin:T3,lights_toon_fragment:R3,lights_toon_pars_fragment:C3,lights_phong_fragment:N3,lights_phong_pars_fragment:D3,lights_physical_fragment:L3,lights_physical_pars_fragment:U3,lights_fragment_begin:O3,lights_fragment_maps:P3,lights_fragment_end:I3,lightprobes_pars_fragment:z3,logdepthbuf_fragment:F3,logdepthbuf_pars_fragment:B3,logdepthbuf_pars_vertex:H3,logdepthbuf_vertex:G3,map_fragment:k3,map_pars_fragment:V3,map_particle_fragment:X3,map_particle_pars_fragment:j3,metalnessmap_fragment:W3,metalnessmap_pars_fragment:q3,morphinstance_vertex:Y3,morphcolor_vertex:Z3,morphnormal_vertex:K3,morphtarget_pars_vertex:$3,morphtarget_vertex:Q3,normal_fragment_begin:J3,normal_fragment_maps:tA,normal_pars_fragment:eA,normal_pars_vertex:nA,normal_vertex:iA,normalmap_pars_fragment:aA,clearcoat_normal_fragment_begin:sA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:oA,iridescence_pars_fragment:lA,opaque_fragment:cA,packing:uA,premultiplied_alpha_fragment:fA,project_vertex:dA,dithering_fragment:hA,dithering_pars_fragment:pA,roughnessmap_fragment:mA,roughnessmap_pars_fragment:gA,shadowmap_pars_fragment:xA,shadowmap_pars_vertex:vA,shadowmap_vertex:_A,shadowmask_pars_fragment:yA,skinbase_vertex:SA,skinning_pars_vertex:MA,skinning_vertex:bA,skinnormal_vertex:EA,specularmap_fragment:wA,specularmap_pars_fragment:TA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:CA,transmission_pars_fragment:NA,uv_pars_fragment:DA,uv_pars_vertex:LA,uv_vertex:UA,worldpos_vertex:OA,background_vert:PA,background_frag:IA,backgroundCube_vert:zA,backgroundCube_frag:FA,cube_vert:BA,cube_frag:HA,depth_vert:GA,depth_frag:kA,distance_vert:VA,distance_frag:XA,equirect_vert:jA,equirect_frag:WA,linedashed_vert:qA,linedashed_frag:YA,meshbasic_vert:ZA,meshbasic_frag:KA,meshlambert_vert:$A,meshlambert_frag:QA,meshmatcap_vert:JA,meshmatcap_frag:tR,meshnormal_vert:eR,meshnormal_frag:nR,meshphong_vert:iR,meshphong_frag:aR,meshphysical_vert:sR,meshphysical_frag:rR,meshtoon_vert:oR,meshtoon_frag:lR,points_vert:cR,points_frag:uR,shadow_vert:fR,shadow_frag:dR,sprite_vert:hR,sprite_frag:pR},te={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Ea={basic:{uniforms:ri([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:ri([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:ri([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:ri([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:ri([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:ri([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:ri([te.points,te.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:ri([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:ri([te.common,te.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:ri([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:ri([te.sprite,te.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:ri([te.common,te.displacementmap,{referencePosition:{value:new At},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:ri([te.lights,te.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ea.physical={uniforms:ri([Ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const qu={r:0,b:0,g:0},mR=new Rn,iS=new Ee;iS.set(-1,0,0,0,1,0,0,0,1);function gR(r,e,i,s,l,u){const d=new Qe(0);let h=l===!0?0:1,m,p,v=null,g=0,x=null;function y(A){let P=A.isScene===!0?A.background:null;if(P&&P.isTexture){const R=A.backgroundBlurriness>0;P=e.get(P,R)}return P}function E(A){let P=!1;const R=y(A);R===null?S(d,h):R&&R.isColor&&(S(R,1),P=!0);const z=r.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(r.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function T(A,P){const R=y(P);R&&R.isCubeTexture?(p===void 0&&(p=new sa(new ec(1,1,1),new ra({name:"BackgroundCubeMaterial",uniforms:zo(Ea.backgroundCube.uniforms),vertexShader:Ea.backgroundCube.vertexShader,fragmentShader:Ea.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(z,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=R,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(mR.makeRotationFromEuler(P.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(iS),p.material.toneMapped=Ve.getTransfer(R.colorSpace)!==an,(v!==R||g!==R.version||x!==r.toneMapping)&&(p.material.needsUpdate=!0,v=R,g=R.version,x=r.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new sa(new nc(2,2),new ra({name:"BackgroundMaterial",uniforms:zo(Ea.background.uniforms),vertexShader:Ea.background.vertexShader,fragmentShader:Ea.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=Ve.getTransfer(R.colorSpace)!==an,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||g!==R.version||x!==r.toneMapping)&&(m.material.needsUpdate=!0,v=R,g=R.version,x=r.toneMapping),m.layers.enableAll(),A.unshift(m,m.geometry,m.material,0,0,null))}function S(A,P){A.getRGB(qu,tS(r)),i.buffers.color.setClear(qu.r,qu.g,qu.b,P,u)}function _(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(A,P=1){d.set(A),h=P,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,S(d,h)},render:E,addToRenderList:T,dispose:_}}function xR(r,e){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,d=!1;function h(V,Z,q,H,K){let W=!1;const B=g(V,H,q,Z);u!==B&&(u=B,p(u.object)),W=y(V,H,q,K),W&&E(V,H,q,K),K!==null&&e.update(K,r.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,R(V,Z,q,H),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function m(){return r.createVertexArray()}function p(V){return r.bindVertexArray(V)}function v(V){return r.deleteVertexArray(V)}function g(V,Z,q,H){const K=H.wireframe===!0;let W=s[Z.id];W===void 0&&(W={},s[Z.id]=W);const B=V.isInstancedMesh===!0?V.id:0;let Q=W[B];Q===void 0&&(Q={},W[B]=Q);let j=Q[q.id];j===void 0&&(j={},Q[q.id]=j);let rt=j[K];return rt===void 0&&(rt=x(m()),j[K]=rt),rt}function x(V){const Z=[],q=[],H=[];for(let K=0;K<i;K++)Z[K]=0,q[K]=0,H[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:q,attributeDivisors:H,object:V,attributes:{},index:null}}function y(V,Z,q,H){const K=u.attributes,W=Z.attributes;let B=0;const Q=q.getAttributes();for(const j in Q)if(Q[j].location>=0){const ht=K[j];let Et=W[j];if(Et===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(Et=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(Et=V.instanceColor)),ht===void 0||ht.attribute!==Et||Et&&ht.data!==Et.data)return!0;B++}return u.attributesNum!==B||u.index!==H}function E(V,Z,q,H){const K={},W=Z.attributes;let B=0;const Q=q.getAttributes();for(const j in Q)if(Q[j].location>=0){let ht=W[j];ht===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(ht=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(ht=V.instanceColor));const Et={};Et.attribute=ht,ht&&ht.data&&(Et.data=ht.data),K[j]=Et,B++}u.attributes=K,u.attributesNum=B,u.index=H}function T(){const V=u.newAttributes;for(let Z=0,q=V.length;Z<q;Z++)V[Z]=0}function S(V){_(V,0)}function _(V,Z){const q=u.newAttributes,H=u.enabledAttributes,K=u.attributeDivisors;q[V]=1,H[V]===0&&(r.enableVertexAttribArray(V),H[V]=1),K[V]!==Z&&(r.vertexAttribDivisor(V,Z),K[V]=Z)}function A(){const V=u.newAttributes,Z=u.enabledAttributes;for(let q=0,H=Z.length;q<H;q++)Z[q]!==V[q]&&(r.disableVertexAttribArray(q),Z[q]=0)}function P(V,Z,q,H,K,W,B){B===!0?r.vertexAttribIPointer(V,Z,q,K,W):r.vertexAttribPointer(V,Z,q,H,K,W)}function R(V,Z,q,H){T();const K=H.attributes,W=q.getAttributes(),B=Z.defaultAttributeValues;for(const Q in W){const j=W[Q];if(j.location>=0){let rt=K[Q];if(rt===void 0&&(Q==="instanceMatrix"&&V.instanceMatrix&&(rt=V.instanceMatrix),Q==="instanceColor"&&V.instanceColor&&(rt=V.instanceColor)),rt!==void 0){const ht=rt.normalized,Et=rt.itemSize,Bt=e.get(rt);if(Bt===void 0)continue;const O=Bt.buffer,J=Bt.type,bt=Bt.bytesPerElement,Ct=J===r.INT||J===r.UNSIGNED_INT||rt.gpuType===Ym;if(rt.isInterleavedBufferAttribute){const Dt=rt.data,wt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Ht=rt.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let vt=0;vt<j.locationSize;vt++)_(j.location+vt,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let vt=0;vt<j.locationSize;vt++)S(j.location+vt);r.bindBuffer(r.ARRAY_BUFFER,O);for(let vt=0;vt<j.locationSize;vt++)P(j.location+vt,Et/j.locationSize,J,ht,wt*bt,(Ht+Et/j.locationSize*vt)*bt,Ct)}else{if(rt.isInstancedBufferAttribute){for(let Dt=0;Dt<j.locationSize;Dt++)_(j.location+Dt,rt.meshPerAttribute);V.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<j.locationSize;Dt++)S(j.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,O);for(let Dt=0;Dt<j.locationSize;Dt++)P(j.location+Dt,Et/j.locationSize,J,ht,Et*bt,Et/j.locationSize*Dt*bt,Ct)}}else if(B!==void 0){const ht=B[Q];if(ht!==void 0)switch(ht.length){case 2:r.vertexAttrib2fv(j.location,ht);break;case 3:r.vertexAttrib3fv(j.location,ht);break;case 4:r.vertexAttrib4fv(j.location,ht);break;default:r.vertexAttrib1fv(j.location,ht)}}}}A()}function z(){Y();for(const V in s){const Z=s[V];for(const q in Z){const H=Z[q];for(const K in H){const W=H[K];for(const B in W)v(W[B].object),delete W[B];delete H[K]}}delete s[V]}}function L(V){if(s[V.id]===void 0)return;const Z=s[V.id];for(const q in Z){const H=Z[q];for(const K in H){const W=H[K];for(const B in W)v(W[B].object),delete W[B];delete H[K]}}delete s[V.id]}function w(V){for(const Z in s){const q=s[Z];for(const H in q){const K=q[H];if(K[V.id]===void 0)continue;const W=K[V.id];for(const B in W)v(W[B].object),delete W[B];delete K[V.id]}}}function N(V){for(const Z in s){const q=s[Z],H=V.isInstancedMesh===!0?V.id:0,K=q[H];if(K!==void 0){for(const W in K){const B=K[W];for(const Q in B)v(B[Q].object),delete B[Q];delete K[W]}delete q[H],Object.keys(q).length===0&&delete s[Z]}}}function Y(){G(),d=!0,u!==l&&(u=l,p(u.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:G,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfObject:N,releaseStatesOfProgram:w,initAttributes:T,enableAttribute:S,disableUnusedAttributes:A}}function vR(r,e,i){let s;function l(m){s=m}function u(m,p){r.drawArrays(s,m,p),i.update(p,s,1)}function d(m,p,v){v!==0&&(r.drawArraysInstanced(s,m,p,v),i.update(p,s,v))}function h(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,p,0,v);let x=0;for(let y=0;y<v;y++)x+=p[y];i.update(x,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function _R(r,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");l=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(w){return!(w!==ia&&s.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(w){const N=w===Aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==xi&&w!==wa&&!N&&s.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function m(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(be("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const g=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),P=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),z=r.getParameter(r.MAX_SAMPLES),L=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:R,maxSamples:z,samples:L}}function yR(r){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Vs,h=new Ee,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||s!==0||l;return l=x,s=g.length,y},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,x){i=v(g,x,0)},this.setState=function(g,x,y){const E=g.clippingPlanes,T=g.clipIntersection,S=g.clipShadows,_=r.get(g);if(!l||E===null||E.length===0||u&&!S)u?v(null):p();else{const A=u?0:s,P=A*4;let R=_.clippingState||null;m.value=R,R=v(E,x,P,y);for(let z=0;z!==P;++z)R[z]=i[z];_.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=A}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,x,y,E){const T=g!==null?g.length:0;let S=null;if(T!==0){if(S=m.value,E!==!0||S===null){const _=y+T*4,A=x.matrixWorldInverse;h.getNormalMatrix(A),(S===null||S.length<_)&&(S=new Float32Array(_));for(let P=0,R=y;P!==T;++P,R+=4)d.copy(g[P]).applyMatrix4(A,h),d.normal.toArray(S,R),S[R+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}class s0 extends oa{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new $y(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ec(5,5,5),u=new ra({name:"CubemapFromEquirect",uniforms:zo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ci,blending:Lo});u.uniforms.tEquirect.value=i;const d=new sa(l,u),h=i.minFilter;return i.minFilter===is&&(i.minFilter=li),new Bm(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}const v_=256,SR=3,MR=20,aS=256,sS=16,bR=3,ER=new At,wR=new Qe;class gf{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bm(1,10,null),this._boxMesh=new sa(new ec(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=ER}=u,m=this._renderer;this._setSize(d);const p=this._allocateTarget(),v=this._getSourceTarget(!0);i>0&&(v.texture.mipmapsAutoUpdate=!1);const g=m.autoClear,x=m.autoClearColor,y=m.autoClearDepth,E=m.autoClearStencil,T=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,T===null&&(e.background=m.getClearColor(wR));const S=new Bm(s,l,v);return S.position.copy(h),S.update(m,e),m.autoClear=g,m.autoClearColor=x,m.autoClearDepth=y,m.autoClearStencil=E,e.background=T,i>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,i)),this._applyPMREM(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,i){return i>0?1-Math.sqrt(1-e/i):0}_setSize(e){this._cubeSize=Math.max(v_,Jw(e))}_fromTexture(e,i){e.mapping===Oo||e.mapping===Zl?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,i=__(e,!1,!1),s=Math.log2(e)-SR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:e>>l,height:e>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(e=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=__(i,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=i;const d=e.width>>i;e.viewport.set(0,0,d,d),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let i;e.mapping===Oo||e.mapping===Zl?(this._cubemapMaterial===null&&(this._cubemapMaterial=S_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y_()),i=this._equirectMaterial),i.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=TR(),this._integrationMaterial=AR());const i=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/sS);for(let d=0;d<=s;d++){const h=gf.lodToRoughness(d,s);if(d>s-bR)u.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const m=h>0?Math.log2(i)+.5*Math.log2(6/(aS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=m,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,i){this._blurMaterial===null&&(this._blurMaterial=RR());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(e,0,s),l.envMap.value=e.texture,this._renderCube(u,0,s)}}function __(r,e,i){return new s0(r,{minFilter:is,generateMipmaps:e,type:Aa,colorSpace:ff,depthBuffer:i})}function ic(r,e,i){return new ra({name:r,uniforms:e,vertexShader:Le.cube_vert,fragmentShader:i,side:ci,blending:Lo,depthTest:!1,depthWrite:!1})}function TR(){return ic("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${aS}u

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
	`)}function AR(){return ic("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sS}},`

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
	`)}function RR(){return ic("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MR}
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
	`)}function y_(){return ic("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S_(){return ic("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function CR(r){let e=new WeakMap,i=new WeakMap,s=null;function l(x,y=!1){return x==null?null:y?d(x):u(x)}function u(x){if(x&&x.isTexture){const y=x.mapping;if(y===rp||y===op)if(e.has(x)){const E=e.get(x).texture;return h(E,x.mapping)}else{const E=x.image;if(E&&E.height>0){const T=new s0(E.height);return T.fromEquirectangularTexture(r,x),e.set(x,T),x.addEventListener("dispose",p),h(T.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const y=x.mapping,E=y===rp||y===op,T=y===Oo||y===Zl;if(E||T){let S=i.get(x);const _=S!==void 0?S.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==_)return s===null&&(s=new gf(r)),S=E?s.fromEquirectangular(x,S):s.fromCubemap(x,S),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),S.texture;if(S!==void 0)return S.texture;{const A=x.image;return E&&A&&A.height>0||T&&A&&m(A)?(s===null&&(s=new gf(r)),S=E?s.fromEquirectangular(x):s.fromCubemap(x),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),x.addEventListener("dispose",v),S.texture):null}}}return x}function h(x,y){return y===rp?x.mapping=Oo:y===op&&(x.mapping=Zl),x}function m(x){let y=0;const E=6;for(let T=0;T<E;T++)x[T]!==void 0&&y++;return y===E}function p(x){const y=x.target;y.removeEventListener("dispose",p);const E=e.get(y);E!==void 0&&(e.delete(y),E.dispose())}function v(x){const y=x.target;y.removeEventListener("dispose",v);const E=i.get(y);E!==void 0&&(i.delete(y),E.dispose())}function g(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function NR(r){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=r.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&nf("WebGLRenderer: "+s+" extension not supported."),l}}}function DR(r,e,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(E=>delete l[E]);function h(E){m(E.target)}function m(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",h),delete l[E.id],d.unregister(E);const T=u.get(E);T&&(e.remove(T),u.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,i.memory.geometries--}function p(E,T){return l[T.id]!==void 0||(T.addEventListener("dispose",h),l[T.id]=new WeakRef(T),d.register(T,T.id,T),i.memory.geometries++),T}function v(E){const T=E.attributes;for(const S in T)e.update(T[S],r.ARRAY_BUFFER)}function g(E){const T=E.index,S=E.attributes.position;let _=0;if(S===void 0)return;const A=T!==null?T.array.length:S.array.length/3-1,P=S.count>=65535?Zy:Yy,R=new P(Math.ceil(A/3)*6,1),z=R.array;if(T!==null){const w=T.array;_=T.version;for(let N=0,Y=0;N<A;N+=3){const G=w[N+0],V=w[N+1],Z=w[N+2];z[Y++]=G,z[Y++]=V,z[Y++]=V,z[Y++]=Z,z[Y++]=Z,z[Y++]=G}}else{_=S.version;for(let w=0,N=0;w<A;w+=3){const Y=w+0,G=w+1,V=w+2;z[N++]=Y,z[N++]=G,z[N++]=G,z[N++]=V,z[N++]=V,z[N++]=Y}}R.version=_;const L=u.get(E);L&&e.remove(L),u.set(E,R)}function x(E){const T=u.get(E);if(T){const S=E.index;S!==null&&T.version<S.version&&g(E)}else g(E);return u.get(E)}function y(){for(const E in l){const T=l[E].deref();T!==void 0&&m(T)}}return{get:p,update:v,getWireframeAttribute:x,dispose:y}}function LR(r,e,i){let s;function l(g){s=g}let u,d;function h(g){u=g.type,d=g.bytesPerElement}function m(g,x){r.drawElements(s,x,u,g*d),i.update(x,s,1)}function p(g,x,y){y!==0&&(r.drawElementsInstanced(s,x,u,g*d,y),i.update(x,s,y))}function v(g,x,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,g,0,y);let T=0;for(let S=0;S<y;S++)T+=x[S];i.update(T,s,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function UR(r){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case r.TRIANGLES:i.triangles+=h*(u/3);break;case r.LINES:i.lines+=h*(u/2);break;case r.LINE_STRIP:i.lines+=h*(u-1);break;case r.LINE_LOOP:i.lines+=h*u;break;case r.POINTS:i.points+=h*u;break;default:Ke("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function OR(r,e,i){const s=new WeakMap,l=new mn;function u(d,h,m){const p=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==g){let G=function(){N.dispose(),s.delete(h),h.removeEventListener("dispose",G)};var y=G;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let R=0;E===!0&&(R=1),T===!0&&(R=2),S===!0&&(R=3);let z=h.attributes.position.count*R,L=1;z>e.maxTextureSize&&(L=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const w=new Float32Array(z*L*4*g),N=new jy(w,z,L,g);N.type=wa,N.needsUpdate=!0;const Y=R*4;for(let V=0;V<g;V++){const Z=_[V],q=A[V],H=P[V],K=z*L*4*V;for(let W=0;W<Z.count;W++){const B=W*Y;E===!0&&(l.fromBufferAttribute(Z,W),w[K+B+0]=l.x,w[K+B+1]=l.y,w[K+B+2]=l.z,w[K+B+3]=0),T===!0&&(l.fromBufferAttribute(q,W),w[K+B+4]=l.x,w[K+B+5]=l.y,w[K+B+6]=l.z,w[K+B+7]=0),S===!0&&(l.fromBufferAttribute(H,W),w[K+B+8]=l.x,w[K+B+9]=l.y,w[K+B+10]=l.z,w[K+B+11]=H.itemSize===4?l.w:1)}}x={count:g,texture:N,size:new qe(z,L)},s.set(h,x),h.addEventListener("dispose",G)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",d.morphTexture,i);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",T),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:u}}function PR(r,e,i,s,l){let u=new WeakMap;function d(p){const v=l.render.frame,g=p.geometry,x=e.get(p,g);if(u.get(x)!==v&&(e.update(x),u.set(x,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),u.get(p)!==v&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),u.set(p,v))),p.isSkinnedMesh){const y=p.skeleton;u.get(y)!==v&&(y.update(),u.set(y,v))}return x}function h(){u=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:h}}const IR={[Ty]:"LINEAR_TONE_MAPPING",[Ay]:"REINHARD_TONE_MAPPING",[Ry]:"CINEON_TONE_MAPPING",[Cy]:"ACES_FILMIC_TONE_MAPPING",[Dy]:"AGX_TONE_MAPPING",[Ly]:"NEUTRAL_TONE_MAPPING",[Ny]:"CUSTOM_TONE_MAPPING"};function zR(r,e,i,s,l,u){const d=new oa(e,i,{type:r,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const v=new rs;v.setAttribute("position",new vi([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new vi([0,2,0,0,2,0],2));const g=new CT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new sa(v,g),y=new LT(-1,1,1,-1,0,1);let E=null,T=null,S=!1,_,A=null,P=[],R=!1;this.setSize=function(z,L){d.setSize(z,L),h!==null&&h.setSize(z,L),m!==null&&m.setSize(z,L);for(let w=0;w<P.length;w++){const N=P[w];N.setSize&&N.setSize(z,L)}},this.setEffects=function(z){P=z,R=P.length>0&&P[0].isRenderPass===!0;const L=d.width,w=d.height;P.length>0&&h===null&&(h=new oa(L,w,{type:Aa,depthBuffer:!1,stencilBuffer:!1}),m=new oa(L,w,{type:Aa,depthBuffer:!1,stencilBuffer:!1}));const N=l===!0&&P.some(Y=>Y.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&p===null&&(p=new Io(L,w),u===!0&&(p.format=js,p.type=Po)),d.dispose(),d.depthTexture=N?p:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let Y=0;Y<P.length;Y++){const G=P[Y];G.setSize&&G.setSize(L,w),N&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(p)}},this.begin=function(z,L){if(S||z.toneMapping===as&&P.length===0)return!1;if(A=L,L!==null){const w=L.width,N=L.height;(d.width!==w||d.height!==N)&&this.setSize(w,N)}return R===!1&&z.setRenderTarget(d),_=z.toneMapping,z.toneMapping=as,!0},this.hasRenderPass=function(){return R},this.end=function(z,L){z.toneMapping=_,S=!0;let w=d,N=h;for(let Y=0;Y<P.length;Y++){const G=P[Y];G.enabled!==!1&&(G.render(z,N,w,L),G.needsSwap!==!1&&(w=N,N=N===h?m:h))}if(E!==z.outputColorSpace||T!==z.toneMapping){E=z.outputColorSpace,T=z.toneMapping,g.defines={},Ve.getTransfer(E)===an&&(g.defines.SRGB_TRANSFER="");const Y=IR[T];Y&&(g.defines[Y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=w.texture,z.setRenderTarget(A),z.render(x,y),A=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),v.dispose(),g.dispose()}}const rS=new ui,oS=new Io(1,1),lS=new Qy(1),cS=new jy,uS=new oT,fS=new $y,M_=[],b_=[],E_=new Float32Array(16),w_=new Float32Array(9),T_=new Float32Array(4);function Bo(r,e,i){const s=r[0];if(s<=0||s>0)return r;const l=e*i;let u=M_[l];if(u===void 0&&(u=new Float32Array(l),M_[l]=u),e!==0){s.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,r[d].toArray(u,h)}return u}function zn(r,e){if(r.length!==e.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==e[i])return!1;return!0}function Fn(r,e){for(let i=0,s=e.length;i<s;i++)r[i]=e[i]}function wf(r,e){let i=b_[e];i===void 0&&(i=new Int32Array(e),b_[e]=i);for(let s=0;s!==e;++s)i[s]=r.allocateTextureUnit();return i}function FR(r,e){const i=this.cache;i[0]!==e&&(r.uniform1f(this.addr,e),i[0]=e)}function BR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;r.uniform2fv(this.addr,e),Fn(i,e)}}function HR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(zn(i,e))return;r.uniform3fv(this.addr,e),Fn(i,e)}}function GR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;r.uniform4fv(this.addr,e),Fn(i,e)}}function kR(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;r.uniformMatrix2fv(this.addr,!1,e),Fn(i,e)}else{if(zn(i,s))return;T_.set(s),r.uniformMatrix2fv(this.addr,!1,T_),Fn(i,s)}}function VR(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;r.uniformMatrix3fv(this.addr,!1,e),Fn(i,e)}else{if(zn(i,s))return;w_.set(s),r.uniformMatrix3fv(this.addr,!1,w_),Fn(i,s)}}function XR(r,e){const i=this.cache,s=e.elements;if(s===void 0){if(zn(i,e))return;r.uniformMatrix4fv(this.addr,!1,e),Fn(i,e)}else{if(zn(i,s))return;E_.set(s),r.uniformMatrix4fv(this.addr,!1,E_),Fn(i,s)}}function jR(r,e){const i=this.cache;i[0]!==e&&(r.uniform1i(this.addr,e),i[0]=e)}function WR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;r.uniform2iv(this.addr,e),Fn(i,e)}}function qR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(zn(i,e))return;r.uniform3iv(this.addr,e),Fn(i,e)}}function YR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;r.uniform4iv(this.addr,e),Fn(i,e)}}function ZR(r,e){const i=this.cache;i[0]!==e&&(r.uniform1ui(this.addr,e),i[0]=e)}function KR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(zn(i,e))return;r.uniform2uiv(this.addr,e),Fn(i,e)}}function $R(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(zn(i,e))return;r.uniform3uiv(this.addr,e),Fn(i,e)}}function QR(r,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(zn(i,e))return;r.uniform4uiv(this.addr,e),Fn(i,e)}}function Tf(r){return r.version===0&&(r.compareFunction=Vy,r.needsUpdate=!0),r}function JR(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_2D_SHADOW?u=Tf(oS):u=rS,i.setTexture2D(e||u,l)}function tC(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||uS,l)}function eC(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Tf(lS):u=fS,i.setTextureCube(e||u,l)}function nC(r,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||cS,l)}function iC(r){switch(r){case 5126:return FR;case 35664:return BR;case 35665:return HR;case 35666:return GR;case 35674:return kR;case 35675:return VR;case 35676:return XR;case 5124:case 35670:return jR;case 35667:case 35671:return WR;case 35668:case 35672:return qR;case 35669:case 35673:return YR;case 5125:return ZR;case 36294:return KR;case 36295:return $R;case 36296:return QR;case 35678:case 36198:case 36298:case 36306:case 35682:return JR;case 35679:case 36299:case 36307:return tC;case 35680:case 36300:case 36308:case 36293:return eC;case 36289:case 36303:case 36311:case 36292:return nC}}function aC(r,e){r.uniform1fv(this.addr,e)}function sC(r,e){const i=Bo(e,this.size,2);r.uniform2fv(this.addr,i)}function rC(r,e){const i=Bo(e,this.size,3);r.uniform3fv(this.addr,i)}function oC(r,e){const i=Bo(e,this.size,4);r.uniform4fv(this.addr,i)}function lC(r,e){const i=Bo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function cC(r,e){const i=Bo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function uC(r,e){const i=Bo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function fC(r,e){r.uniform1iv(this.addr,e)}function dC(r,e){r.uniform2iv(this.addr,e)}function hC(r,e){r.uniform3iv(this.addr,e)}function pC(r,e){r.uniform4iv(this.addr,e)}function mC(r,e){r.uniform1uiv(this.addr,e)}function gC(r,e){r.uniform2uiv(this.addr,e)}function xC(r,e){r.uniform3uiv(this.addr,e)}function vC(r,e){r.uniform4uiv(this.addr,e)}function _C(r,e,i){const s=this.cache,l=e.length,u=wf(i,l);zn(s,u)||(r.uniform1iv(this.addr,u),Fn(s,u));let d;this.type===r.SAMPLER_2D_SHADOW?d=Tf(oS):d=rS;for(let h=0;h!==l;++h)i.setTexture2D(e[h]||d,u[h])}function yC(r,e,i){const s=this.cache,l=e.length,u=wf(i,l);zn(s,u)||(r.uniform1iv(this.addr,u),Fn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||uS,u[d])}function SC(r,e,i){const s=this.cache,l=e.length,u=wf(i,l);zn(s,u)||(r.uniform1iv(this.addr,u),Fn(s,u));let d;this.type===r.SAMPLER_CUBE_SHADOW?d=Tf(lS):d=fS;for(let h=0;h!==l;++h)i.setTextureCube(e[h]||d,u[h])}function MC(r,e,i){const s=this.cache,l=e.length,u=wf(i,l);zn(s,u)||(r.uniform1iv(this.addr,u),Fn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||cS,u[d])}function bC(r){switch(r){case 5126:return aC;case 35664:return sC;case 35665:return rC;case 35666:return oC;case 35674:return lC;case 35675:return cC;case 35676:return uC;case 5124:case 35670:return fC;case 35667:case 35671:return dC;case 35668:case 35672:return hC;case 35669:case 35673:return pC;case 5125:return mC;case 36294:return gC;case 36295:return xC;case 36296:return vC;case 35678:case 36198:case 36298:case 36306:case 35682:return _C;case 35679:case 36299:case 36307:return yC;case 35680:case 36300:case 36308:case 36293:return SC;case 36289:case 36303:case 36311:case 36292:return MC}}class EC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=iC(i.type)}}class wC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=bC(i.type)}}class TC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],s)}}}const Lp=/(\w+)(\])?(\[|\.)?/g;function A_(r,e){r.seq.push(e),r.map[e.id]=e}function AC(r,e,i){const s=r.name,l=s.length;for(Lp.lastIndex=0;;){const u=Lp.exec(s),d=Lp.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){A_(i,p===void 0?new EC(h,r,e):new wC(h,r,e));break}else{let g=i.map[h];g===void 0&&(g=new TC(h),A_(i,g)),i=g}}}class af{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(i,d),m=e.getUniformLocation(i,h.name);AC(h,m,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function R_(r,e,i){const s=r.createShader(e);return r.shaderSource(s,i),r.compileShader(s),s}const RC=37297;let CC=0;function NC(r,e){const i=r.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const C_=new Ee;function DC(r){Ve._getMatrix(C_,Ve.workingColorSpace,r);const e=`mat3( ${C_.elements.map(i=>i.toFixed(4))} )`;switch(Ve.getTransfer(r)){case df:return[e,"LinearTransferOETF"];case an:return[e,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function N_(r,e,i){const s=r.getShaderParameter(e,r.COMPILE_STATUS),u=(r.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+NC(r.getShaderSource(e),h)}else return u}function LC(r,e){const i=DC(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const UC={[Ty]:"Linear",[Ay]:"Reinhard",[Ry]:"Cineon",[Cy]:"ACESFilmic",[Dy]:"AgX",[Ly]:"Neutral",[Ny]:"Custom"};function OC(r,e){const i=UC[e];return i===void 0?(be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Yu=new At;function PC(){Ve.getLuminanceCoefficients(Yu);const r=Yu.x.toFixed(4),e=Yu.y.toFixed(4),i=Yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IC(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xl).join(`
`)}function zC(r){const e=[];for(const i in r){const s=r[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function FC(r,e){const i={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=r.getActiveAttrib(e,l),d=u.name;let h=1;u.type===r.FLOAT_MAT2&&(h=2),u.type===r.FLOAT_MAT3&&(h=3),u.type===r.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:r.getAttribLocation(e,d),locationSize:h}}return i}function Xl(r){return r!==""}function D_(r,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function L_(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const BC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hm(r){return r.replace(BC,HC)}function HC(r,e){const i=Le[e];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hm(i)}const GC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U_(r){return r.replace(GC,kC)}function kC(r,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function O_(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const VC={[$u]:"SHADOWMAP_TYPE_PCF",[Vl]:"SHADOWMAP_TYPE_VSM"};function XC(r){return VC[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jC={[Zl]:"ENVMAP_MODE_REFRACTION"};function WC(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":jC[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qC={[wy]:"ENVMAP_BLENDING_MULTIPLY",[Iw]:"ENVMAP_BLENDING_MIX",[zw]:"ENVMAP_BLENDING_ADD"};function YC(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":qC[r.combine]||"ENVMAP_BLENDING_NONE"}function ZC(r,e,i,s){const l=r.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=XC(i),p=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=WC(i),g=YC(i),x=IC(i),y=zC(u),E=l.createProgram();let T,S,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(T=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Xl).join(`
`),T.length>0&&(T+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y].filter(Xl).join(`
`),S.length>0&&(S+=`
`)):(T=[O_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xl).join(`
`),S=[O_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,y,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==as?"#define TONE_MAPPING":"",i.toneMapping!==as?Le.tonemapping_pars_fragment:"",i.toneMapping!==as?OC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,LC("linearToOutputTexel",i.outputColorSpace),PC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Xl).join(`
`)),d=Hm(d),d=D_(d,i),d=L_(d,i),h=Hm(h),h=D_(h,i),h=L_(h,i),d=U_(d),h=U_(h),i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,T=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,S=["#define varying in",i.glslVersion===Z1?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Z1?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const A=_+T+d,P=_+S+h,R=R_(l,l.VERTEX_SHADER,A),z=R_(l,l.FRAGMENT_SHADER,P);l.attachShader(E,R),l.attachShader(E,z),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(G){if(r.debug.checkShaderErrors){const V=l.getProgramInfoLog(E)||"",Z=l.getShaderInfoLog(R)||"",q=l.getShaderInfoLog(z)||"",H=V.trim(),K=Z.trim(),W=q.trim();let B=!0,Q=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,E,R,z);else{const j=N_(l,R,"vertex"),rt=N_(l,z,"fragment");Ke("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+H+`
`+j+`
`+rt)}else H!==""?be("WebGLProgram: Program Info Log:",H):(K===""||W==="")&&(Q=!1);Q&&(G.diagnostics={runnable:B,programLog:H,vertexShader:{log:K,prefix:T},fragmentShader:{log:W,prefix:S}})}l.deleteShader(R),l.deleteShader(z),w=new af(l,E),N=FC(l,E)}let w;this.getUniforms=function(){return w===void 0&&L(this),w};let N;this.getAttributes=function(){return N===void 0&&L(this),N};let Y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(E,RC)),Y},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=CC++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=R,this.fragmentShader=z,this}let KC=0;class $C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new QC(e),i.set(e,s)),s}}class QC{constructor(e){this.id=KC++,this.code=e,this.usedTimes=0}}function JC(r){return r===Mr||r===cf||r===uf}function tN(r,e,i,s,l,u){const d=new Wy,h=new $C,m=new Set,p=[],v=new Map,g=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return m.add(w),w===0?"uv":`uv${w}`}function E(w,N,Y,G,V,Z){const q=G.fog,H=V.geometry,K=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,W=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,B=e.get(w.envMap||K,W),Q=x[w.type];let j=s.precision;w.precision!==null&&(j=s.getMaxPrecision(w.precision),j!==w.precision&&be("WebGLProgram.getParameters:",w.precision,"not supported, using",j,"instead."));const rt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=rt!==void 0?rt.length:0;let Et=0;H.morphAttributes.position!==void 0&&(Et=1),H.morphAttributes.normal!==void 0&&(Et=2),H.morphAttributes.color!==void 0&&(Et=3);let Bt,O,J,bt;if(Q){const Yt=Ea[Q];Bt=Yt.vertexShader,O=Yt.fragmentShader}else{Bt=w.vertexShader,O=w.fragmentShader;const Yt=h.getVertexShaderStage(w),Pe=h.getFragmentShaderStage(w);h.update(w,Yt,Pe),J=Yt.id,bt=Pe.id}const Ct=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),wt=V.isInstancedMesh===!0,Ht=V.isBatchedMesh===!0,vt=!!w.map,Ft=!!w.matcap,Vt=!!B,jt=Vt&&B.isPMREMTexture===!0,ee=!!w.aoMap,mt=!!w.lightMap,lt=!!w.bumpMap&&w.wireframe===!1,It=!!w.normalMap,Qt=!!w.displacementMap,ve=!!w.emissiveMap,fe=!!w.metalnessMap,de=!!w.roughnessMap,He=w.anisotropy>0,$=w.clearcoat>0,Ge=w.diffuseRoughness>0,me=w.dispersion>0,Jt=w.retroreflectivity>0,Xt=w.iridescence>0,Re=w.sheen>0,oe=w.transmission>0,he=He&&!!w.anisotropyMap,F=$&&!!w.clearcoatMap,C=$&&!!w.clearcoatNormalMap,pt=$&&!!w.clearcoatRoughnessMap,Gt=Ge&&!!w.diffuseRoughnessMap,tt=Xt&&!!w.iridescenceMap,gt=Xt&&!!w.iridescenceThicknessMap,yt=Re&&!!w.sheenColorMap,it=Re&&!!w.sheenRoughnessMap,dt=!!w.specularMap,st=!!w.specularColorMap,I=!!w.specularIntensityMap,at=oe&&!!w.transmissionMap,ct=oe&&!!w.thicknessMap,Nt=!!w.gradientMap,Pt=!!w.alphaMap,Ut=w.alphaTest>0,ne=!!w.alphaHash,le=!!w.extensions;let kt=as;w.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(kt=r.toneMapping);const ie=jt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,_e={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Bt,fragmentShader:O,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:j,batching:Ht,batchingColor:Ht&&V._colorsTexture!==null,instancing:wt,instancingColor:wt&&V.instanceColor!==null,instancingMorph:wt&&V.morphTexture!==null,outputColorSpace:Ct===null?r.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:vt,matcap:Ft,envMap:Vt,envMapMode:Vt&&B.mapping,envMapPMREM:jt,envMapMaxLod:jt?ie.length-1:null,envMapSize:jt?ie[0].width:null,aoMap:ee,lightMap:mt,bumpMap:lt,normalMap:It,displacementMap:Qt,emissiveMap:ve,normalMapObjectSpace:It&&w.normalMapType===Hw,normalMapTangentSpace:It&&w.normalMapType===Y1,packedNormalMap:It&&w.normalMapType===Y1&&JC(w.normalMap.format),metalnessMap:fe,roughnessMap:de,anisotropy:He,anisotropyMap:he,clearcoat:$,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:pt,diffuseRoughness:Ge,diffuseRoughnessMap:Gt,dispersion:me,retroreflection:Jt,iridescence:Xt,iridescenceMap:tt,iridescenceThicknessMap:gt,sheen:Re,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:dt,specularColorMap:st,specularIntensityMap:I,transmission:oe,transmissionMap:at,thicknessMap:ct,gradientMap:Nt,opaque:w.transparent===!1&&w.blending===ql&&w.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ut,alphaHash:ne,combine:w.combine,mapUv:vt&&y(w.map.channel),aoMapUv:ee&&y(w.aoMap.channel),lightMapUv:mt&&y(w.lightMap.channel),bumpMapUv:lt&&y(w.bumpMap.channel),normalMapUv:It&&y(w.normalMap.channel),displacementMapUv:Qt&&y(w.displacementMap.channel),emissiveMapUv:ve&&y(w.emissiveMap.channel),metalnessMapUv:fe&&y(w.metalnessMap.channel),roughnessMapUv:de&&y(w.roughnessMap.channel),anisotropyMapUv:he&&y(w.anisotropyMap.channel),clearcoatMapUv:F&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:C&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&y(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Gt&&y(w.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:it&&y(w.sheenRoughnessMap.channel),specularMapUv:dt&&y(w.specularMap.channel),specularColorMapUv:st&&y(w.specularColorMap.channel),specularIntensityMapUv:I&&y(w.specularIntensityMap.channel),transmissionMapUv:at&&y(w.transmissionMap.channel),thicknessMapUv:ct&&y(w.thicknessMap.channel),alphaMapUv:Pt&&y(w.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(It||He),vertexNormals:!!H.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!H.attributes.uv&&(vt||Pt),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||H.attributes.normal===void 0&&It===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Et,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:Z.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&Y.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:vt&&w.map.isVideoTexture===!0&&Ve.getTransfer(w.map.colorSpace)===an,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(w.emissiveMap.colorSpace)===an,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ts,flipSided:w.side===ci,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&w.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _e.vertexUv1s=m.has(1),_e.vertexUv2s=m.has(2),_e.vertexUv3s=m.has(3),m.clear(),_e}function T(w){const N=[];if(w.shaderID?N.push(w.shaderID):(N.push(w.customVertexShaderID),N.push(w.customFragmentShaderID)),w.defines!==void 0)for(const Y in w.defines)N.push(Y),N.push(w.defines[Y]);return w.isRawShaderMaterial===!1&&(S(N,w),_(N,w),N.push(r.outputColorSpace)),N.push(w.customProgramCacheKey),N.join()}function S(w,N){w.push(N.precision),w.push(N.outputColorSpace),w.push(N.envMapMode),w.push(N.envMapPMREM),w.push(N.envMapMaxLod),w.push(N.envMapSize),w.push(N.mapUv),w.push(N.alphaMapUv),w.push(N.lightMapUv),w.push(N.aoMapUv),w.push(N.bumpMapUv),w.push(N.normalMapUv),w.push(N.displacementMapUv),w.push(N.emissiveMapUv),w.push(N.metalnessMapUv),w.push(N.roughnessMapUv),w.push(N.anisotropyMapUv),w.push(N.clearcoatMapUv),w.push(N.clearcoatNormalMapUv),w.push(N.clearcoatRoughnessMapUv),w.push(N.diffuseRoughnessMapUv),w.push(N.iridescenceMapUv),w.push(N.iridescenceThicknessMapUv),w.push(N.sheenColorMapUv),w.push(N.sheenRoughnessMapUv),w.push(N.specularMapUv),w.push(N.specularColorMapUv),w.push(N.specularIntensityMapUv),w.push(N.transmissionMapUv),w.push(N.thicknessMapUv),w.push(N.combine),w.push(N.fogExp2),w.push(N.sizeAttenuation),w.push(N.morphTargetsCount),w.push(N.numSunLights),w.push(N.numDirLights),w.push(N.numPointLights),w.push(N.numSpotLights),w.push(N.numSpotLightMaps),w.push(N.numHemiLights),w.push(N.numRectAreaLights),w.push(N.numSunLightShadows),w.push(N.numDirLightShadows),w.push(N.numPointLightShadows),w.push(N.numSpotLightShadows),w.push(N.numSpotLightShadowsWithMaps),w.push(N.numLightProbes),w.push(N.numLightProbeGrids),w.push(N.shadowMapType),w.push(N.toneMapping),w.push(N.numClippingPlanes),w.push(N.numClipIntersection),w.push(N.depthPacking)}function _(w,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),w.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),w.push(d.mask)}function A(w){const N=x[w.type];let Y;if(N){const G=Ea[N];Y=TT.clone(G.uniforms)}else Y=w.uniforms;return Y}function P(w,N){let Y=v.get(N);return Y!==void 0?++Y.usedTimes:(Y=new ZC(r,N,w,l),p.push(Y),v.set(N,Y)),Y}function R(w){if(--w.usedTimes===0){const N=p.indexOf(w);p[N]=p[p.length-1],p.pop(),v.delete(w.cacheKey),w.destroy()}}function z(w){h.remove(w)}function L(){h.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:A,acquireProgram:P,releaseProgram:R,releaseShaderCache:z,programs:p,dispose:L}}function eN(){let r=new WeakMap;function e(d){return r.has(d)}function i(d){let h=r.get(d);return h===void 0&&(h={},r.set(d,h)),h}function s(d){r.delete(d)}function l(d,h,m){r.get(d)[h]=m}function u(){r=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function nN(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function P_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function I_(){const r=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(x){let y=0;return x.isInstancedMesh&&(y+=2),x.isSkinnedMesh&&(y+=1),y}function h(x,y,E,T,S,_){let A=r[e];return A===void 0?(A={id:x.id,object:x,geometry:y,material:E,materialVariant:d(x),groupOrder:T,renderOrder:x.renderOrder,z:S,group:_},r[e]=A):(A.id=x.id,A.object=x,A.geometry=y,A.material=E,A.materialVariant=d(x),A.groupOrder=T,A.renderOrder=x.renderOrder,A.z=S,A.group=_),e++,A}function m(x,y,E,T,S,_,A){A.reversedDepth===!0&&(S=-S);const P=h(x,y,E,T,S,_);E.transmission>0?s.push(P):E.transparent===!0?l.push(P):i.push(P)}function p(x,y,E,T,S,_){const A=h(x,y,E,T,S,_);E.transmission>0?s.unshift(A):E.transparent===!0?l.unshift(A):i.unshift(A)}function v(x,y){i.length>1&&i.sort(x||nN),s.length>1&&s.sort(y||P_),l.length>1&&l.sort(y||P_)}function g(){for(let x=e,y=r.length;x<y;x++){const E=r[x];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:m,unshift:p,finish:g,sort:v}}function iN(){let r=new WeakMap;function e(s,l){const u=r.get(s);let d;return u===void 0?(d=new I_,r.set(s,[d])):l>=u.length?(d=new I_,u.push(d)):d=u[l],d}function i(){r=new WeakMap}return{get:e,dispose:i}}function aN(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new At,color:new Qe};break;case"SpotLight":i={position:new At,direction:new At,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new At,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new At,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":i={color:new Qe,position:new At,halfWidth:new At,halfHeight:new At};break}return r[e.id]=i,i}}}function sN(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=i,i}}}let rN=0;function oN(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function lN(r){const e=new aN,i=sN(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new At);const l=new At,u=new Rn,d=new Rn;function h(p){let v=0,g=0,x=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let y=0,E=0,T=0,S=0,_=0,A=0,P=0,R=0,z=0,L=0,w=0,N=0,Y=0,G=0;p.sort(oN);for(let Z=0,q=p.length;Z<q;Z++){const H=p[Z],K=H.color,W=H.intensity,B=H.distance;let Q=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Mr?Q=H.shadow.map.texture:Q=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=K.r*W,g+=K.g*W,x+=K.b*W;else if(H.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(H.sh.coefficients[j],W);G++}else if(H.isSunLight){const j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const rt=H.shadow,ht=i.get(H);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),s.sunShadow[E]=ht,s.sunShadowMap[E]=Q;const Et=rt.getViewportCount();for(let Bt=0;Bt<Et;Bt++)s.sunShadowMatrix[T+Bt]=rt.getMatrix(Bt),s.sunShadowCascade[T+Bt]=rt._cascadeData[Bt];T+=Et,E++}s.sun[y]=j,y++}else if(H.isDirectionalLight){const j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const rt=H.shadow,ht=i.get(H);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.directionalShadow[S]=ht,s.directionalShadowMap[S]=Q,s.directionalShadowMatrix[S]=H.shadow.matrix,z++}s.directional[S]=j,S++}else if(H.isSpotLight){const j=e.get(H);j.position.setFromMatrixPosition(H.matrixWorld),j.color.copy(K).multiplyScalar(W),j.distance=B,j.coneCos=Math.cos(H.angle),j.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),j.decay=H.decay,s.spot[A]=j;const rt=H.shadow;if(H.map&&(s.spotLightMap[N]=H.map,N++,rt.updateMatrices(H),H.castShadow&&Y++),s.spotLightMatrix[A]=rt.matrix,H.castShadow){const ht=i.get(H);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,s.spotShadow[A]=ht,s.spotShadowMap[A]=Q,w++}A++}else if(H.isRectAreaLight){const j=e.get(H);j.color.copy(K).multiplyScalar(W),j.halfWidth.set(H.width*.5,0,0),j.halfHeight.set(0,H.height*.5,0),s.rectArea[P]=j,P++}else if(H.isPointLight){const j=e.get(H);if(j.color.copy(H.color).multiplyScalar(H.intensity),j.distance=H.distance,j.decay=H.decay,H.castShadow){const rt=H.shadow,ht=i.get(H);ht.shadowIntensity=rt.intensity,ht.shadowBias=rt.bias,ht.shadowNormalBias=rt.normalBias,ht.shadowRadius=rt.radius,ht.shadowMapSize=rt.mapSize,ht.shadowCameraNear=rt.camera.near,ht.shadowCameraFar=rt.camera.far,s.pointShadow[_]=ht,s.pointShadowMap[_]=Q,s.pointShadowMatrix[_]=H.shadow.matrix,L++}s.point[_]=j,_++}else if(H.isHemisphereLight){const j=e.get(H);j.skyColor.copy(H.color).multiplyScalar(W),j.groundColor.copy(H.groundColor).multiplyScalar(W),s.hemi[R]=j,R++}}P>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=te.LTC_FLOAT_1,s.rectAreaLTC2=te.LTC_FLOAT_2):(s.rectAreaLTC1=te.LTC_HALF_1,s.rectAreaLTC2=te.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const V=s.hash;(V.sunLength!==y||V.directionalLength!==S||V.pointLength!==_||V.spotLength!==A||V.rectAreaLength!==P||V.hemiLength!==R||V.numSunShadows!==E||V.numDirectionalShadows!==z||V.numPointShadows!==L||V.numSpotShadows!==w||V.numSpotMaps!==N||V.numLightProbes!==G)&&(s.sun.length=y,s.directional.length=S,s.spot.length=A,s.rectArea.length=P,s.point.length=_,s.hemi.length=R,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=T,s.sunShadowCascade.length=T,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=L,s.pointShadowMap.length=L,s.pointShadowMatrix.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.spotLightMatrix.length=w+N-Y,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=G,V.sunLength=y,V.directionalLength=S,V.pointLength=_,V.spotLength=A,V.rectAreaLength=P,V.hemiLength=R,V.numSunShadows=E,V.numDirectionalShadows=z,V.numPointShadows=L,V.numSpotShadows=w,V.numSpotMaps=N,V.numLightProbes=G,s.version=rN++)}function m(p,v){let g=0,x=0,y=0,E=0,T=0,S=0;const _=v.matrixWorldInverse;for(let A=0,P=p.length;A<P;A++){const R=p[A];if(R.isSunLight){const z=s.sun[g];z.direction.setFromMatrixPosition(R.matrixWorld),z.direction.transformDirection(_),g++}else if(R.isDirectionalLight){const z=s.directional[x];z.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(_),x++}else if(R.isSpotLight){const z=s.spot[E];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(_),z.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(_),E++}else if(R.isRectAreaLight){const z=s.rectArea[T];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(_),d.identity(),u.copy(R.matrixWorld),u.premultiply(_),d.extractRotation(u),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),T++}else if(R.isPointLight){const z=s.point[y];z.position.setFromMatrixPosition(R.matrixWorld),z.position.applyMatrix4(_),y++}else if(R.isHemisphereLight){const z=s.hemi[S];z.direction.setFromMatrixPosition(R.matrixWorld),z.direction.transformDirection(_),S++}}}return{setup:h,setupView:m,state:s}}function z_(r){const e=new lN(r),i=[],s=[],l=[];function u(g){v.camera=g,i.length=0,s.length=0,l.length=0}function d(g){g.isLightProbeGrid?l.push(g):i.push(g)}function h(g){s.push(g)}function m(){e.setup(i),l.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function p(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function cN(r){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let h;return d===void 0?(h=new z_(r),e.set(l,[h])):u>=d.length?(h=new z_(r),d.push(h)):h=d[u],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const uN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fN=`uniform sampler2D shadow_pass;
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
}`,dN=[new At(1,0,0),new At(-1,0,0),new At(0,1,0),new At(0,-1,0),new At(0,0,1),new At(0,0,-1)],hN=[new At(0,-1,0),new At(0,-1,0),new At(0,0,1),new At(0,0,-1),new At(0,-1,0),new At(0,-1,0)],F_=new Rn,Fl=new At,Up=new At;function pN(r,e,i){let s=new mf;const l=new qe,u=new qe,d=new mn,h=new NT,m=new DT,p={},v=i.maxTextureSize,g={[Sr]:ci,[ci]:Sr,[ts]:ts},x=new ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:uN,fragmentShader:fN}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const E=new rs;E.setAttribute("position",new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new sa(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let _=this.type;this.render=function(L,w,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===xw&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$u);const Y=r.getRenderTarget(),G=r.getActiveCubeFace(),V=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(Lo),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const q=_!==this.type;q&&w.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(K=>K.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,K=L.length;H<K;H++){const W=L[H],B=W.shadow;if(B===void 0){be("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;l.copy(B.mapSize);const Q=B.getFrameExtents();l.multiply(Q),u.copy(B.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/Q.x),l.x=u.x*Q.x,B.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/Q.y),l.y=u.y*Q.y,B.mapSize.y=u.y));const j=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||q===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Vl){if(W.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new oa(l.x,l.y,{format:Mr,type:Aa,minFilter:li,magFilter:li,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Io(l.x,l.y,wa),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=qs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qn,B.map.depthTexture.magFilter=Qn}else W.isPointLight?(B.map=new s0(l.x),B.map.depthTexture=new Qy(l.x,Ta)):(B.map=new oa(l.x,l.y),B.map.depthTexture=new Io(l.x,l.y,Ta)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=qs,this.type===$u?(B.map.depthTexture.compareFunction=j?ky:Gy,B.map.depthTexture.minFilter=li,B.map.depthTexture.magFilter=li):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qn,B.map.depthTexture.magFilter=Qn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==l.x||B.map.height!==l.y)&&B.map.setSize(l.x,l.y);const rt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,N);const ht=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:N.layers;for(let Et=0;Et<rt;Et++){const Bt=B.getCamera(Et);if(W.isPointLight){const O=B.camera,J=B.matrix,bt=W.distance||O.far;bt!==O.far&&(O.far=bt,O.updateProjectionMatrix()),Fl.setFromMatrixPosition(W.matrixWorld),O.position.copy(Fl),Up.copy(O.position),Up.add(dN[Et]),O.up.copy(hN[Et]),O.lookAt(Up),O.updateMatrixWorld(),J.makeTranslation(-Fl.x,-Fl.y,-Fl.z),F_.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),B._frustum.setFromProjectionMatrix(F_,O.coordinateSystem,O.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,Et),r.clear();else{Et===0&&(r.setRenderTarget(B.map),r.clear());const O=B.getViewport(Et);d.set(u.x*O.x,u.y*O.y,u.x*O.z,u.y*O.w),Z.viewport(d)}s=B.getFrustum(Et),R(w,N,Bt,W,ht,this.type)}B.isPointLightShadow!==!0&&this.type===Vl&&A(B,N),B.needsUpdate=!1}_=this.type,S.needsUpdate=!1,r.setRenderTarget(Y,G,V)};function A(L,w){const N=e.update(T);x.defines.VSM_SAMPLES!==L.blurSamples&&(x.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null?L.mapPass=new oa(l.x,l.y,{format:Mr,type:Aa}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),x.uniforms.shadow_pass.value=L.map.depthTexture,x.uniforms.resolution.value.set(L.map.width,L.map.height),x.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(w,null,N,x,T,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value.set(L.map.width,L.map.height),y.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(w,null,N,y,T,null)}function P(L,w,N,Y){let G=null;const V=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(V!==void 0)G=V;else if(G=N.isPointLight===!0?m:h,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const Z=G.uuid,q=w.uuid;let H=p[Z];H===void 0&&(H={},p[Z]=H);let K=H[q];K===void 0&&(K=G.clone(),H[q]=K,w.addEventListener("dispose",z)),G=K}if(G.visible=w.visible,G.wireframe=w.wireframe,Y===Vl?G.side=w.shadowSide!==null?w.shadowSide:w.side:G.side=w.shadowSide!==null?w.shadowSide:g[w.side],G.alphaMap=w.alphaMap,G.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,G.map=w.map,G.clipShadows=w.clipShadows,G.clippingPlanes=w.clippingPlanes,G.clipIntersection=w.clipIntersection,G.displacementMap=w.displacementMap,G.displacementScale=w.displacementScale,G.displacementBias=w.displacementBias,G.wireframeLinewidth=w.wireframeLinewidth,G.linewidth=w.linewidth,N.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const Z=r.properties.get(G);Z.light=N}return G}function R(L,w,N,Y,G,V){if(L.visible===!1)return;if(L.layers.test(G)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&V===Vl)&&(!L.frustumCulled||L.intersectsFrustum(s))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const H=e.update(L),K=L.material;if(Array.isArray(K)){const W=H.groups;for(let B=0,Q=W.length;B<Q;B++){const j=W[B],rt=K[j.materialIndex];if(rt&&rt.visible){const ht=P(L,rt,Y,V);L.onBeforeShadow(r,L,w,N,H,ht,j),r.renderBufferDirect(N,null,H,ht,L,j),L.onAfterShadow(r,L,w,N,H,ht,j)}}}else if(K.visible){const W=P(L,K,Y,V);L.onBeforeShadow(r,L,w,N,H,W,null),r.renderBufferDirect(N,null,H,W,L,null),L.onAfterShadow(r,L,w,N,H,W,null)}}const q=L.children;for(let H=0,K=q.length;H<K;H++)R(q[H],w,N,Y,G,V)}function z(L){L.target.removeEventListener("dispose",z);for(const N in p){const Y=p[N],G=L.target.uuid;G in Y&&(Y[G].dispose(),delete Y[G])}}}function mN(r,e){function i(){let I=!1;const at=new mn;let ct=null;const Nt=new mn(0,0,0,0);return{setMask:function(Pt){ct!==Pt&&!I&&(r.colorMask(Pt,Pt,Pt,Pt),ct=Pt)},setLocked:function(Pt){I=Pt},setClear:function(Pt,Ut,ne,le,kt){kt===!0&&(Pt*=le,Ut*=le,ne*=le),at.set(Pt,Ut,ne,le),Nt.equals(at)===!1&&(r.clearColor(Pt,Ut,ne,le),Nt.copy(at))},reset:function(){I=!1,ct=null,Nt.set(-1,0,0,0)}}}function s(){let I=!1,at=!1,ct=null,Nt=null,Pt=null;return{setReversed:function(Ut){if(at!==Ut){const ne=e.get("EXT_clip_control");Ut?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),at=Ut;const le=Pt;Pt=null,this.setClear(le)}},getReversed:function(){return at},setTest:function(Ut){Ut?Dt(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(Ut){ct!==Ut&&!I&&(r.depthMask(Ut),ct=Ut)},setFunc:function(Ut){if(at&&(Ut=$w[Ut]),Nt!==Ut){switch(Ut){case tm:r.depthFunc(r.NEVER);break;case em:r.depthFunc(r.ALWAYS);break;case nm:r.depthFunc(r.LESS);break;case Yl:r.depthFunc(r.LEQUAL);break;case im:r.depthFunc(r.EQUAL);break;case am:r.depthFunc(r.GEQUAL);break;case sm:r.depthFunc(r.GREATER);break;case rm:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Nt=Ut}},setLocked:function(Ut){I=Ut},setClear:function(Ut){Pt!==Ut&&(Pt=Ut,at&&(Ut=1-Ut),r.clearDepth(Ut))},reset:function(){I=!1,ct=null,Nt=null,Pt=null,at=!1}}}function l(){let I=!1,at=null,ct=null,Nt=null,Pt=null,Ut=null,ne=null,le=null,kt=null;return{setTest:function(ie){I||(ie?Dt(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(ie){at!==ie&&!I&&(r.stencilMask(ie),at=ie)},setFunc:function(ie,_e,Yt){(ct!==ie||Nt!==_e||Pt!==Yt)&&(r.stencilFunc(ie,_e,Yt),ct=ie,Nt=_e,Pt=Yt)},setOp:function(ie,_e,Yt){(Ut!==ie||ne!==_e||le!==Yt)&&(r.stencilOp(ie,_e,Yt),Ut=ie,ne=_e,le=Yt)},setLocked:function(ie){I=ie},setClear:function(ie){kt!==ie&&(r.clearStencil(ie),kt=ie)},reset:function(){I=!1,at=null,ct=null,Nt=null,Pt=null,Ut=null,ne=null,le=null,kt=null}}}const u=new i,d=new s,h=new l;let m={};const p=new WeakMap;let v={},g={},x={},y=new WeakMap,E=[],T=null,S=!1,_=null,A=null,P=null,R=null,z=null,L=null,w=null,N=new Qe(0,0,0),Y=0,G=!1,V=null,Z=null,q=null,H=null,K=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=Q>=2);let rt=null,ht={};const Et=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),O=new mn().fromArray(Et),J=new mn().fromArray(Bt);function bt(I,at,ct,Nt){const Pt=new Uint8Array(4),Ut=r.createTexture();r.bindTexture(I,Ut),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<ct;ne++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,Nt,0,r.RGBA,r.UNSIGNED_BYTE,Pt):r.texImage2D(at+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Pt);return Ut}const Ct={};Ct[r.TEXTURE_2D]=bt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ct[r.TEXTURE_CUBE_MAP]=bt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[r.TEXTURE_2D_ARRAY]=bt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ct[r.TEXTURE_3D]=bt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Dt(r.DEPTH_TEST),d.setFunc(Yl),lt(!1),It(X1),Dt(r.CULL_FACE),ee(Lo);function Dt(I){v[I]!==!0&&(r.enable(I),v[I]=!0)}function wt(I){v[I]!==!1&&(r.disable(I),v[I]=!1)}function Ht(I,at){return x[I]!==at?(r.bindFramebuffer(I,at),x[I]=at,I===r.DRAW_FRAMEBUFFER&&(x[r.FRAMEBUFFER]=at),I===r.FRAMEBUFFER&&(x[r.DRAW_FRAMEBUFFER]=at),!0):!1}function vt(I,at){let ct=E,Nt=!1;if(I){ct=y.get(at),ct===void 0&&(ct=[],y.set(at,ct));const Pt=I.textures;if(ct.length!==Pt.length||ct[0]!==r.COLOR_ATTACHMENT0){for(let Ut=0,ne=Pt.length;Ut<ne;Ut++)ct[Ut]=r.COLOR_ATTACHMENT0+Ut;ct.length=Pt.length,Nt=!0}}else ct[0]!==r.BACK&&(ct[0]=r.BACK,Nt=!0);Nt&&r.drawBuffers(ct)}function Ft(I){return T!==I?(r.useProgram(I),T=I,!0):!1}const Vt={[Co]:r.FUNC_ADD,[_w]:r.FUNC_SUBTRACT,[yw]:r.FUNC_REVERSE_SUBTRACT};Vt[Sw]=r.MIN,Vt[Mw]=r.MAX;const jt={[bw]:r.ZERO,[Ew]:r.ONE,[ww]:r.SRC_COLOR,[by]:r.SRC_ALPHA,[Dw]:r.SRC_ALPHA_SATURATE,[Cw]:r.DST_COLOR,[Aw]:r.DST_ALPHA,[Tw]:r.ONE_MINUS_SRC_COLOR,[Ey]:r.ONE_MINUS_SRC_ALPHA,[Nw]:r.ONE_MINUS_DST_COLOR,[Rw]:r.ONE_MINUS_DST_ALPHA,[Lw]:r.CONSTANT_COLOR,[Uw]:r.ONE_MINUS_CONSTANT_COLOR,[Ow]:r.CONSTANT_ALPHA,[Pw]:r.ONE_MINUS_CONSTANT_ALPHA};function ee(I,at,ct,Nt,Pt,Ut,ne,le,kt,ie){if(I===Lo){S===!0&&(wt(r.BLEND),S=!1);return}if(S===!1&&(Dt(r.BLEND),S=!0),I!==vw){if(I!==_||ie!==G){if((A!==Co||z!==Co)&&(r.blendEquation(r.FUNC_ADD),A=Co,z=Co),ie)switch(I){case ql:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case j1:r.blendFunc(r.ONE,r.ONE);break;case W1:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case q1:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ke("WebGLState: Invalid blending: ",I);break}else switch(I){case ql:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case j1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case W1:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case q1:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",I);break}P=null,R=null,L=null,w=null,N.set(0,0,0),Y=0,_=I,G=ie}return}Pt=Pt||at,Ut=Ut||ct,ne=ne||Nt,(at!==A||Pt!==z)&&(r.blendEquationSeparate(Vt[at],Vt[Pt]),A=at,z=Pt),(ct!==P||Nt!==R||Ut!==L||ne!==w)&&(r.blendFuncSeparate(jt[ct],jt[Nt],jt[Ut],jt[ne]),P=ct,R=Nt,L=Ut,w=ne),(le.equals(N)===!1||kt!==Y)&&(r.blendColor(le.r,le.g,le.b,kt),N.copy(le),Y=kt),_=I,G=!1}function mt(I,at){I.side===ts?wt(r.CULL_FACE):Dt(r.CULL_FACE);let ct=I.side===ci;at&&(ct=!ct),lt(ct),I.blending===ql&&I.transparent===!1?ee(Lo):ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),d.setFunc(I.depthFunc),d.setTest(I.depthTest),d.setMask(I.depthWrite),u.setMask(I.colorWrite);const Nt=I.stencilWrite;h.setTest(Nt),Nt&&(h.setMask(I.stencilWriteMask),h.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),h.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ve(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Dt(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){V!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),V=I)}function It(I){I!==mw?(Dt(r.CULL_FACE),I!==Z&&(I===X1?r.cullFace(r.BACK):I===gw?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),Z=I}function Qt(I){I!==q&&(B&&r.lineWidth(I),q=I)}function ve(I,at,ct){I?(Dt(r.POLYGON_OFFSET_FILL),(H!==at||K!==ct)&&(H=at,K=ct,d.getReversed()&&(at=-at,ct=-ct),r.polygonOffset(at,ct))):wt(r.POLYGON_OFFSET_FILL)}function fe(I){I?Dt(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function de(I){I===void 0&&(I=r.TEXTURE0+W-1),rt!==I&&(r.activeTexture(I),rt=I)}function He(I,at,ct){ct===void 0&&(rt===null?ct=r.TEXTURE0+W-1:ct=rt);let Nt=ht[ct];Nt===void 0&&(Nt={type:void 0,texture:void 0},ht[ct]=Nt),(Nt.type!==I||Nt.texture!==at)&&(rt!==ct&&(r.activeTexture(ct),rt=ct),r.bindTexture(I,at||Ct[I]),Nt.type=I,Nt.texture=at)}function $(){const I=ht[rt];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ge(){try{r.compressedTexImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function me(){try{r.compressedTexImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Jt(){try{r.texSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Xt(){try{r.texSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Re(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function oe(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function he(){try{r.texStorage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function F(){try{r.texStorage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function C(){try{r.texImage2D(...arguments)}catch(I){Ke("WebGLState:",I)}}function pt(){try{r.texImage3D(...arguments)}catch(I){Ke("WebGLState:",I)}}function Gt(I){return g[I]!==void 0?g[I]:r.getParameter(I)}function tt(I,at){g[I]!==at&&(r.pixelStorei(I,at),g[I]=at)}function gt(I){O.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),O.copy(I))}function yt(I){J.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function it(I,at){let ct=p.get(at);ct===void 0&&(ct=new WeakMap,p.set(at,ct));let Nt=ct.get(I);Nt===void 0&&(Nt=r.getUniformBlockIndex(at,I.name),r.uniformBlockBinding(at,Nt,Nt),ct.set(I,Nt))}function dt(I,at,ct){const Pt=p.get(at).get(I);m[Pt]!==ct&&(r.bindBufferBase(r.UNIFORM_BUFFER,Pt,ct),m[Pt]=ct)}function st(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},g={},rt=null,ht={},x={},m={},y=new WeakMap,E=[],T=null,S=!1,_=null,A=null,P=null,R=null,z=null,L=null,w=null,N=new Qe(0,0,0),Y=0,G=!1,V=null,Z=null,q=null,H=null,K=null,O.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:Dt,disable:wt,bindFramebuffer:Ht,drawBuffers:vt,useProgram:Ft,setBlending:ee,setMaterial:mt,setFlipSided:lt,setCullFace:It,setLineWidth:Qt,setPolygonOffset:ve,setScissorTest:fe,activeTexture:de,bindTexture:He,unbindTexture:$,compressedTexImage2D:Ge,compressedTexImage3D:me,texImage2D:C,texImage3D:pt,pixelStorei:tt,getParameter:Gt,updateUBOMapping:it,uniformBlockBinding:dt,texStorage2D:he,texStorage3D:F,texSubImage2D:Jt,texSubImage3D:Xt,compressedTexSubImage2D:Re,compressedTexSubImage3D:oe,scissor:gt,viewport:yt,reset:st}}function gN(r,e,i,s,l,u,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new qe,v=new WeakMap,g=new Set;let x;const y=new WeakMap,E=new Set,T=new FinalizationRegistry(F=>E.delete(F));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,C){return S?new OffscreenCanvas(F,C):pf("canvas")}function A(F,C,pt){let Gt=1;const tt=he(F);if((tt.width>pt||tt.height>pt)&&(Gt=pt/Math.max(tt.width,tt.height)),Gt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const gt=Math.floor(Gt*tt.width),yt=Math.floor(Gt*tt.height);x===void 0&&(x=_(gt,yt));const it=C?_(gt,yt):x;return it.width=gt,it.height=yt,it.getContext("2d").drawImage(F,0,0,gt,yt),be("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+gt+"x"+yt+")."),it}else return"data"in F&&be("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),F;return F}function P(F){return F.generateMipmaps}function R(F){r.generateMipmap(F)}function z(F){return F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?r.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(F,C,pt,Gt,tt,gt=!1){if(F!==null){if(r[F]!==void 0)return r[F];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let yt;Gt&&(yt=e.get("EXT_texture_norm16"),yt||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=C;if(C===r.RED&&(pt===r.FLOAT&&(it=r.R32F),pt===r.HALF_FLOAT&&(it=r.R16F),pt===r.UNSIGNED_BYTE&&(it=r.R8),pt===r.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),pt===r.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),C===r.RED_INTEGER&&(pt===r.UNSIGNED_BYTE&&(it=r.R8UI),pt===r.UNSIGNED_SHORT&&(it=r.R16UI),pt===r.UNSIGNED_INT&&(it=r.R32UI),pt===r.BYTE&&(it=r.R8I),pt===r.SHORT&&(it=r.R16I),pt===r.INT&&(it=r.R32I)),C===r.RG&&(pt===r.FLOAT&&(it=r.RG32F),pt===r.HALF_FLOAT&&(it=r.RG16F),pt===r.UNSIGNED_BYTE&&(it=r.RG8),pt===r.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),pt===r.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),C===r.RG_INTEGER&&(pt===r.UNSIGNED_BYTE&&(it=r.RG8UI),pt===r.UNSIGNED_SHORT&&(it=r.RG16UI),pt===r.UNSIGNED_INT&&(it=r.RG32UI),pt===r.BYTE&&(it=r.RG8I),pt===r.SHORT&&(it=r.RG16I),pt===r.INT&&(it=r.RG32I)),C===r.RGB_INTEGER&&(pt===r.UNSIGNED_BYTE&&(it=r.RGB8UI),pt===r.UNSIGNED_SHORT&&(it=r.RGB16UI),pt===r.UNSIGNED_INT&&(it=r.RGB32UI),pt===r.BYTE&&(it=r.RGB8I),pt===r.SHORT&&(it=r.RGB16I),pt===r.INT&&(it=r.RGB32I)),C===r.RGBA_INTEGER&&(pt===r.UNSIGNED_BYTE&&(it=r.RGBA8UI),pt===r.UNSIGNED_SHORT&&(it=r.RGBA16UI),pt===r.UNSIGNED_INT&&(it=r.RGBA32UI),pt===r.BYTE&&(it=r.RGBA8I),pt===r.SHORT&&(it=r.RGBA16I),pt===r.INT&&(it=r.RGBA32I)),C===r.RGB&&(pt===r.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),pt===r.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),pt===r.UNSIGNED_INT_5_9_9_9_REV&&(it=r.RGB9_E5),pt===r.UNSIGNED_INT_10F_11F_11F_REV&&(it=r.R11F_G11F_B10F)),C===r.RGBA){const dt=gt?df:Ve.getTransfer(tt);pt===r.FLOAT&&(it=r.RGBA32F),pt===r.HALF_FLOAT&&(it=r.RGBA16F),pt===r.UNSIGNED_BYTE&&(it=dt===an?r.SRGB8_ALPHA8:r.RGBA8),pt===r.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),pt===r.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),pt===r.UNSIGNED_SHORT_4_4_4_4&&(it=r.RGBA4),pt===r.UNSIGNED_SHORT_5_5_5_1&&(it=r.RGB5_A1)}return(it===r.R16F||it===r.R32F||it===r.RG16F||it===r.RG32F||it===r.RGBA16F||it===r.RGBA32F)&&e.get("EXT_color_buffer_float"),it}function w(F,C){let pt;return F?C===null||C===Ta||C===Po?pt=r.DEPTH24_STENCIL8:C===wa?pt=r.DEPTH32F_STENCIL8:C===$l&&(pt=r.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ta||C===Po?pt=r.DEPTH_COMPONENT24:C===wa?pt=r.DEPTH_COMPONENT32F:C===$l&&(pt=r.DEPTH_COMPONENT16),pt}function N(F,C){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==Qn&&F.minFilter!==li?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function Y(F){const C=new WeakRef(F);s.get(F).__ref=C,E.add(C),T.register(F,C,C)}function G(F){const C=s.get(F).__ref;C!==void 0&&(E.delete(C),T.unregister(C))}function V(F){q(F.target)}function Z(F){H(F.target)}function q(F){F.removeEventListener("dispose",V),G(F),W(F),F.isVideoTexture&&v.delete(F),F.isHTMLTexture&&g.delete(F)}function H(F){F.removeEventListener("dispose",Z),G(F),Q(F)}function K(){for(const F of E){const C=F.deref();C!==void 0&&(C.isRenderTarget===!0?H(C):q(C))}E.clear(),g.clear()}function W(F){const C=s.get(F);if(C.__webglInit===void 0)return;const pt=F.source,Gt=y.get(pt);if(Gt){const tt=Gt[C.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(F),Object.keys(Gt).length===0&&y.delete(pt)}s.remove(F)}function B(F){const C=s.get(F);r.deleteTexture(C.__webglTexture);const pt=F.source,Gt=y.get(pt);delete Gt[C.__cacheKey],d.memory.textures--}function Q(F){const C=s.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();const pt=F.depthTexture;if(pt&&pt.renderTarget===F&&q(pt),F.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let gt=0;gt<C.__webglFramebuffer[tt].length;gt++)r.deleteFramebuffer(C.__webglFramebuffer[tt][gt]);else r.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)r.deleteFramebuffer(C.__webglFramebuffer[tt]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Gt=F.textures;for(let tt=0,gt=Gt.length;tt<gt;tt++){const yt=s.get(Gt[tt]);yt.__webglTexture&&(r.deleteTexture(yt.__webglTexture),d.memory.textures--),s.remove(Gt[tt])}s.remove(F)}let j=0;function rt(){j=0}function ht(){return j}function Et(F){j=F}function Bt(){const F=j;return F>=l.maxTextures&&be("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+l.maxTextures),j+=1,F}function O(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function J(F,C){const pt=s.get(F);if(F.isVideoTexture&&Re(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&pt.__version!==F.version){const Gt=F.image;if(Gt===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(Gt.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(pt,F,C);return}}else F.isExternalTexture&&(pt.__webglTexture=F.sourceTexture?F.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,pt.__webglTexture,r.TEXTURE0+C)}function bt(F,C){const pt=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&pt.__version!==F.version){mt(pt,F,C);return}else F.isExternalTexture&&(pt.__webglTexture=F.sourceTexture?F.sourceTexture:null);i.bindTexture(r.TEXTURE_2D_ARRAY,pt.__webglTexture,r.TEXTURE0+C)}function Ct(F,C){const pt=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&pt.__version!==F.version){mt(pt,F,C);return}i.bindTexture(r.TEXTURE_3D,pt.__webglTexture,r.TEXTURE0+C)}function Dt(F,C){const pt=s.get(F);if(F.version>0&&pt.__version!==F.version){lt(pt,F,C);return}i.bindTexture(r.TEXTURE_CUBE_MAP,pt.__webglTexture,r.TEXTURE0+C)}const wt={[Kl]:r.REPEAT,[ns]:r.CLAMP_TO_EDGE,[om]:r.MIRRORED_REPEAT},Ht={[Qn]:r.NEAREST,[Fw]:r.NEAREST_MIPMAP_NEAREST,[Au]:r.NEAREST_MIPMAP_LINEAR,[li]:r.LINEAR,[lp]:r.LINEAR_MIPMAP_NEAREST,[is]:r.LINEAR_MIPMAP_LINEAR},vt={[kw]:r.NEVER,[Vy]:r.ALWAYS,[Vw]:r.LESS,[Gy]:r.LEQUAL,[Xw]:r.EQUAL,[ky]:r.GEQUAL,[jw]:r.GREATER,[Ww]:r.NOTEQUAL};function Ft(F,C){if(C.type===wa&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===li||C.magFilter===lp||C.magFilter===Au||C.magFilter===is||C.minFilter===li||C.minFilter===lp||C.minFilter===Au||C.minFilter===is)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,wt[C.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,wt[C.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,wt[C.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,Ht[C.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,Ht[C.minFilter]),C.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,vt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qn||C.minFilter!==Au&&C.minFilter!==is||C.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const pt=e.get("EXT_texture_filter_anisotropic");r.texParameterf(F,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function Vt(F,C){let pt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",V),Y(C));const Gt=C.source;let tt=y.get(Gt);tt===void 0&&(tt={},y.set(Gt,tt));const gt=O(C);if(gt!==F.__cacheKey){tt[gt]===void 0&&(tt[gt]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,pt=!0),tt[gt].usedTimes++;const yt=tt[F.__cacheKey];yt!==void 0&&(tt[F.__cacheKey].usedTimes--,yt.usedTimes===0&&B(C)),F.__cacheKey=gt,F.__webglTexture=tt[gt].texture}return pt}function jt(F,C,pt){return Math.floor(Math.floor(F/pt)/C)}function ee(F,C,pt,Gt){const gt=F.updateRanges;if(gt.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,pt,Gt,C.data);else{gt.sort((I,at)=>I.start-at.start);let yt=0;for(let I=1;I<gt.length;I++){const at=gt[yt],ct=gt[I],Nt=at.start+at.count,Pt=jt(ct.start,C.width,4),Ut=jt(at.start,C.width,4);ct.start<=Nt+1&&Pt===Ut&&jt(ct.start+ct.count-1,C.width,4)===Pt?at.count=Math.max(at.count,ct.start+ct.count-at.start):(++yt,gt[yt]=ct)}gt.length=yt+1;const it=i.getParameter(r.UNPACK_ROW_LENGTH),dt=i.getParameter(r.UNPACK_SKIP_PIXELS),st=i.getParameter(r.UNPACK_SKIP_ROWS);i.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let I=0,at=gt.length;I<at;I++){const ct=gt[I],Nt=Math.floor(ct.start/4),Pt=Math.ceil(ct.count/4),Ut=Nt%C.width,ne=Math.floor(Nt/C.width),le=Pt,kt=1;i.pixelStorei(r.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(r.UNPACK_SKIP_ROWS,ne),i.texSubImage2D(r.TEXTURE_2D,0,Ut,ne,le,kt,pt,Gt,C.data)}F.clearUpdateRanges(),i.pixelStorei(r.UNPACK_ROW_LENGTH,it),i.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(r.UNPACK_SKIP_ROWS,st)}}function mt(F,C,pt){let Gt=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Gt=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Gt=r.TEXTURE_3D);const tt=Vt(F,C),gt=C.source;i.bindTexture(Gt,F.__webglTexture,r.TEXTURE0+pt);const yt=s.get(gt);if(gt.version!==yt.__version||tt===!0){if(i.activeTexture(r.TEXTURE0+pt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const kt=Ve.getPrimaries(Ve.workingColorSpace),ie=C.colorSpace===es?null:Ve.getPrimaries(C.colorSpace),_e=C.colorSpace===es||kt===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e)}i.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment);let dt=A(C.image,!1,l.maxTextureSize);dt=oe(C,dt);const st=u.convert(C.format,C.colorSpace),I=u.convert(C.type);let at=L(C.internalFormat,st,I,C.normalized,C.colorSpace,C.isVideoTexture);Ft(Gt,C);let ct;const Nt=C.mipmaps,Pt=C.isVideoTexture!==!0,Ut=yt.__version===void 0||tt===!0,ne=gt.dataReady,le=N(C,dt);if(C.isDepthTexture)at=w(C.format===js,C.type),Ut&&(Pt?i.texStorage2D(r.TEXTURE_2D,1,at,dt.width,dt.height):i.texImage2D(r.TEXTURE_2D,0,at,dt.width,dt.height,0,st,I,null));else if(C.isDataTexture)if(Nt.length>0){Pt&&Ut&&i.texStorage2D(r.TEXTURE_2D,le,at,Nt[0].width,Nt[0].height);for(let kt=0,ie=Nt.length;kt<ie;kt++)ct=Nt[kt],Pt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,ct.width,ct.height,st,I,ct.data):i.texImage2D(r.TEXTURE_2D,kt,at,ct.width,ct.height,0,st,I,ct.data);C.generateMipmaps=!1}else Pt?(Ut&&i.texStorage2D(r.TEXTURE_2D,le,at,dt.width,dt.height),ne&&ee(C,dt,st,I)):i.texImage2D(r.TEXTURE_2D,0,at,dt.width,dt.height,0,st,I,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Pt&&Ut&&i.texStorage3D(r.TEXTURE_2D_ARRAY,le,at,Nt[0].width,Nt[0].height,dt.depth);for(let kt=0,ie=Nt.length;kt<ie;kt++)if(ct=Nt[kt],C.format!==ia)if(st!==null)if(Pt){if(ne)if(C.layerUpdates.size>0){const _e=x_(ct.width,ct.height,C.format,C.type);for(const Yt of C.layerUpdates){const Pe=ct.data.subarray(Yt*_e/ct.data.BYTES_PER_ELEMENT,(Yt+1)*_e/ct.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,Yt,ct.width,ct.height,1,st,Pe)}}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,0,ct.width,ct.height,dt.depth,st,ct.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,kt,at,ct.width,ct.height,dt.depth,0,ct.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?ne&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,kt,0,0,0,ct.width,ct.height,dt.depth,st,I,ct.data):i.texImage3D(r.TEXTURE_2D_ARRAY,kt,at,ct.width,ct.height,dt.depth,0,st,I,ct.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Pt&&Ut&&i.texStorage2D(r.TEXTURE_2D,le,at,Nt[0].width,Nt[0].height);for(let kt=0,ie=Nt.length;kt<ie;kt++)ct=Nt[kt],C.format!==ia?st!==null?Pt?ne&&i.compressedTexSubImage2D(r.TEXTURE_2D,kt,0,0,ct.width,ct.height,st,ct.data):i.compressedTexImage2D(r.TEXTURE_2D,kt,at,ct.width,ct.height,0,ct.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,ct.width,ct.height,st,I,ct.data):i.texImage2D(r.TEXTURE_2D,kt,at,ct.width,ct.height,0,st,I,ct.data)}else if(C.isDataArrayTexture)if(Pt){if(Ut&&i.texStorage3D(r.TEXTURE_2D_ARRAY,le,at,dt.width,dt.height,dt.depth),ne)if(C.layerUpdates.size>0){const kt=x_(dt.width,dt.height,C.format,C.type);for(const ie of C.layerUpdates){const _e=dt.data.subarray(ie*kt/dt.data.BYTES_PER_ELEMENT,(ie+1)*kt/dt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,dt.width,dt.height,1,st,I,_e)}C.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,st,I,dt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,at,dt.width,dt.height,dt.depth,0,st,I,dt.data);else if(C.isData3DTexture)Pt?(Ut&&i.texStorage3D(r.TEXTURE_3D,le,at,dt.width,dt.height,dt.depth),ne&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,st,I,dt.data)):i.texImage3D(r.TEXTURE_3D,0,at,dt.width,dt.height,dt.depth,0,st,I,dt.data);else if(C.isFramebufferTexture){if(Ut)if(Pt)i.texStorage2D(r.TEXTURE_2D,le,at,dt.width,dt.height);else{let kt=dt.width,ie=dt.height;for(let _e=0;_e<le;_e++)i.texImage2D(r.TEXTURE_2D,_e,at,kt,ie,0,st,I,null),kt>>=1,ie>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in r){const kt=r.canvas;if(kt.hasAttribute("layoutsubtree")||kt.setAttribute("layoutsubtree","true"),dt.parentNode!==kt){kt.appendChild(dt),g.add(C),kt.onpaint=ie=>{const _e=ie.changedElements;for(const Yt of g)_e.includes(Yt.image)&&(Yt.needsUpdate=!0)},kt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,dt);else{const _e=r.RGBA,Yt=r.RGBA,Pe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,_e,Yt,Pe,dt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Pt&&Ut){const kt=he(Nt[0]);i.texStorage2D(r.TEXTURE_2D,le,at,kt.width,kt.height)}for(let kt=0,ie=Nt.length;kt<ie;kt++)ct=Nt[kt],Pt?ne&&i.texSubImage2D(r.TEXTURE_2D,kt,0,0,st,I,ct):i.texImage2D(r.TEXTURE_2D,kt,at,st,I,ct);C.generateMipmaps=!1}else if(Pt){if(Ut){const kt=he(dt);i.texStorage2D(r.TEXTURE_2D,le,at,kt.width,kt.height)}ne&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,st,I,dt)}else i.texImage2D(r.TEXTURE_2D,0,at,st,I,dt);P(C)&&C.mipmapsAutoUpdate===!0&&R(Gt),yt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function lt(F,C,pt){if(C.image.length!==6)return;const Gt=Vt(F,C),tt=C.source;i.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+pt);const gt=s.get(tt);if(tt.version!==gt.__version||Gt===!0){i.activeTexture(r.TEXTURE0+pt);const yt=Ve.getPrimaries(Ve.workingColorSpace),it=C.colorSpace===es?null:Ve.getPrimaries(C.colorSpace),dt=C.colorSpace===es||yt===it?r.NONE:r.BROWSER_DEFAULT_WEBGL;i.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const st=C.isCompressedTexture||C.image[0].isCompressedTexture,I=C.image[0]&&C.image[0].isDataTexture,at=[];for(let Yt=0;Yt<6;Yt++)!st&&!I?at[Yt]=A(C.image[Yt],!0,l.maxCubemapSize):at[Yt]=I?C.image[Yt].image:C.image[Yt],at[Yt]=oe(C,at[Yt]);const ct=at[0],Nt=u.convert(C.format,C.colorSpace),Pt=u.convert(C.type);let Ut=L(C.internalFormat,Nt,Pt,C.normalized,C.colorSpace);const ne=C.isVideoTexture!==!0,le=gt.__version===void 0||Gt===!0,kt=tt.dataReady;let ie=N(C,ct);Ft(r.TEXTURE_CUBE_MAP,C);let _e;if(C.isDepthTexture){if(Ut=w(C.format===js,C.type),le)if(ne)i.texStorage2D(r.TEXTURE_CUBE_MAP,1,Ut,ct.width,ct.height);else for(let Yt=0;Yt<6;Yt++)i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ut,ct.width,ct.height,0,Nt,Pt,null)}else if(st){ne&&le&&i.texStorage2D(r.TEXTURE_CUBE_MAP,ie,Ut,ct.width,ct.height);for(let Yt=0;Yt<6;Yt++){_e=at[Yt].mipmaps;for(let Pe=0;Pe<_e.length;Pe++){const un=_e[Pe];C.format!==ia?Nt!==null?ne?kt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe,0,0,un.width,un.height,Nt,un.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe,Ut,un.width,un.height,0,un.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe,0,0,un.width,un.height,Nt,Pt,un.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe,Ut,un.width,un.height,0,Nt,Pt,un.data)}}}else{if(_e=C.mipmaps,ne&&le){_e.length>0&&ie++;const Yt=he(at[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,ie,Ut,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(I){ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,at[Yt].width,at[Yt].height,Nt,Pt,at[Yt].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ut,at[Yt].width,at[Yt].height,0,Nt,Pt,at[Yt].data);for(let Pe=0;Pe<_e.length;Pe++){const rn=_e[Pe].image[Yt].image;ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe+1,0,0,rn.width,rn.height,Nt,Pt,rn.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe+1,Ut,rn.width,rn.height,0,Nt,Pt,rn.data)}}else{ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,Nt,Pt,at[Yt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Ut,Nt,Pt,at[Yt]);for(let Pe=0;Pe<_e.length;Pe++){const un=_e[Pe];ne?kt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe+1,0,0,Nt,Pt,un.image[Yt]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Pe+1,Ut,Nt,Pt,un.image[Yt])}}}P(C)&&C.mipmapsAutoUpdate===!0&&R(r.TEXTURE_CUBE_MAP),gt.__version=tt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function It(F,C,pt,Gt,tt,gt){const yt=u.convert(pt.format,pt.colorSpace),it=u.convert(pt.type),dt=L(pt.internalFormat,yt,it,pt.normalized,pt.colorSpace),st=s.get(C),I=s.get(pt);if(I.__renderTarget=C,!st.__hasExternalTextures){const at=Math.max(1,C.width>>gt),ct=Math.max(1,C.height>>gt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?i.texImage3D(tt,gt,dt,at,ct,C.depth,0,yt,it,null):i.texImage2D(tt,gt,dt,at,ct,0,yt,it,null)}i.bindFramebuffer(r.FRAMEBUFFER,F),Xt(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Gt,tt,I.__webglTexture,0,Jt(C)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Gt,tt,I.__webglTexture,gt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Qt(F,C,pt){if(r.bindRenderbuffer(r.RENDERBUFFER,F),C.depthBuffer){const Gt=C.depthTexture,tt=Gt&&Gt.isDepthTexture?Gt.type:null,gt=w(C.stencilBuffer,tt),yt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Xt(C)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt(C),gt,C.width,C.height):pt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt(C),gt,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,gt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,F)}else{const Gt=C.textures;for(let tt=0;tt<Gt.length;tt++){const gt=Gt[tt],yt=u.convert(gt.format,gt.colorSpace),it=u.convert(gt.type),dt=L(gt.internalFormat,yt,it,gt.normalized,gt.colorSpace);Xt(C)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Jt(C),dt,C.width,C.height):pt?r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt(C),dt,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,dt,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ve(F,C,pt){const Gt=C.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(r.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const tt=s.get(C.depthTexture);tt.__renderTarget=C;const gt=Gt?C.depthTexture.image[0]:C.depthTexture.image;(!tt.__webglTexture||gt.width!==C.width||gt.height!==C.height)&&(gt.width=C.width,gt.height=C.height,C.depthTexture.needsUpdate=!0),Gt?Dt(C.depthTexture,0):J(C.depthTexture,0);const yt=tt.__webglTexture,it=Jt(C),dt=Gt?r.TEXTURE_CUBE_MAP_POSITIVE_X+pt:r.TEXTURE_2D,st=C.depthTexture.format===js?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(C.depthTexture.format===qs)Xt(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,dt,yt,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,st,dt,yt,0);else if(C.depthTexture.format===js)Xt(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,dt,yt,0,it):r.framebufferTexture2D(r.FRAMEBUFFER,st,dt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(F){const C=s.get(F),pt=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const Gt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Gt){const tt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Gt.removeEventListener("dispose",tt)};Gt.addEventListener("dispose",tt),C.__depthDisposeCallback=tt}C.__boundDepthTexture=Gt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(pt)for(let Gt=0;Gt<6;Gt++)ve(C.__webglFramebuffer[Gt],F,Gt);else F.texture.mipmaps.length>0?ve(C.__webglFramebuffer[0],F,0):ve(C.__webglFramebuffer,F,0);else if(pt){C.__webglDepthbuffer=[];for(let Gt=0;Gt<6;Gt++)if(i.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[Gt]),C.__webglDepthbuffer[Gt]===void 0)C.__webglDepthbuffer[Gt]=r.createRenderbuffer(),Qt(C.__webglDepthbuffer[Gt],F,!1);else{const tt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[Gt];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,gt)}}else if(F.texture.mipmaps.length>0?i.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Qt(C.__webglDepthbuffer,F,!1);else{const tt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,gt)}i.bindFramebuffer(r.FRAMEBUFFER,null)}function de(F,C,pt){const Gt=s.get(F);C!==void 0&&It(Gt.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),pt!==void 0&&fe(F)}function He(F){const C=F.texture,pt=s.get(F),Gt=s.get(C);F.addEventListener("dispose",Z),Y(F);const tt=F.textures,gt=F.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(Gt.__webglTexture===void 0&&(Gt.__webglTexture=r.createTexture()),Gt.__version=C.version,d.memory.textures++),gt){pt.__webglFramebuffer=[];for(let it=0;it<6;it++)if(C.mipmaps.length>0){pt.__webglFramebuffer[it]=[];for(let dt=0;dt<C.mipmaps.length;dt++)pt.__webglFramebuffer[it][dt]=r.createFramebuffer()}else pt.__webglFramebuffer[it]=r.createFramebuffer()}else{if(C.mipmaps.length>0){pt.__webglFramebuffer=[];for(let it=0;it<C.mipmaps.length;it++)pt.__webglFramebuffer[it]=r.createFramebuffer()}else pt.__webglFramebuffer=r.createFramebuffer();if(yt)for(let it=0,dt=tt.length;it<dt;it++){const st=s.get(tt[it]);st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture(),d.memory.textures++)}if(F.samples>0&&Xt(F)===!1){pt.__webglMultisampledFramebuffer=r.createFramebuffer(),pt.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let it=0;it<tt.length;it++){const dt=tt[it];pt.__webglColorRenderbuffer[it]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,pt.__webglColorRenderbuffer[it]);const st=u.convert(dt.format,dt.colorSpace),I=u.convert(dt.type),at=L(dt.internalFormat,st,I,dt.normalized,dt.colorSpace,F.isXRRenderTarget===!0),ct=Jt(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,at,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+it,r.RENDERBUFFER,pt.__webglColorRenderbuffer[it])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&(pt.__webglDepthRenderbuffer=r.createRenderbuffer(),Qt(pt.__webglDepthRenderbuffer,F,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){i.bindTexture(r.TEXTURE_CUBE_MAP,Gt.__webglTexture),Ft(r.TEXTURE_CUBE_MAP,C);for(let it=0;it<6;it++)if(C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)It(pt.__webglFramebuffer[it][dt],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt);else It(pt.__webglFramebuffer[it],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);P(C)?R(r.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),i.unbindTexture()}else if(yt){for(let it=0,dt=tt.length;it<dt;it++){const st=tt[it],I=s.get(st);let at=r.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(at,I.__webglTexture),Ft(at,st),It(pt.__webglFramebuffer,F,st,r.COLOR_ATTACHMENT0+it,at,0),P(st)&&R(at)}i.unbindTexture()}else{let it=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(it=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(it,Gt.__webglTexture),Ft(it,C),C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)It(pt.__webglFramebuffer[dt],F,C,r.COLOR_ATTACHMENT0,it,dt);else It(pt.__webglFramebuffer,F,C,r.COLOR_ATTACHMENT0,it,0);P(C)?R(it):C.mipmaps.length>0&&r.texParameteri(it,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),i.unbindTexture()}F.depthBuffer&&fe(F)}function $(F){const C=F.textures;for(let pt=0,Gt=C.length;pt<Gt;pt++){const tt=C[pt];if(P(tt)&&tt.mipmapsAutoUpdate===!0){const gt=z(F),yt=s.get(tt).__webglTexture;i.bindTexture(gt,yt),R(gt),i.unbindTexture()}}}const Ge=[];function me(F){if(F.samples>0){if(Xt(F)===!1){const C=F.textures,pt=F.width,Gt=F.height;let tt=r.COLOR_BUFFER_BIT;const gt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=s.get(F),it=C.length>1;if(it)for(let st=0;st<C.length;st++)i.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let st=0;st<C.length;st++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),it){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[st]);const I=s.get(C[st]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0)}r.blitFramebuffer(0,0,pt,Gt,0,0,pt,Gt,tt,r.NEAREST),m===!0&&(Ge.length=0,Ge.push(r.COLOR_ATTACHMENT0+st),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Ge.push(gt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ge))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),it)for(let st=0;st<C.length;st++){i.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,yt.__webglColorRenderbuffer[st]);const I=s.get(C[st]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,I,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&m){const C=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function Jt(F){return Math.min(l.maxSamples,F.samples)}function Xt(F){const C=s.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Re(F){const C=d.render.frame;v.get(F)!==C&&(v.set(F,C),F.update())}function oe(F,C){const pt=F.colorSpace,Gt=F.format,tt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||pt!==ff&&pt!==es&&(Ve.getTransfer(pt)===an?(Gt!==ia||tt!==xi)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",pt)),C}function he(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=Bt,this.resetTextureUnits=rt,this.getTextureUnits=ht,this.setTextureUnits=Et,this.setTexture2D=J,this.setTexture2DArray=bt,this.setTexture3D=Ct,this.setTextureCube=Dt,this.rebindTextures=de,this.setupRenderTarget=He,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Xt,this.dispose=K}function xN(r,e){function i(s,l=es){let u;const d=Ve.getTransfer(l);if(s===xi)return r.UNSIGNED_BYTE;if(s===Zm)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Km)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Iy)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===zy)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Oy)return r.BYTE;if(s===Py)return r.SHORT;if(s===$l)return r.UNSIGNED_SHORT;if(s===Ym)return r.INT;if(s===Ta)return r.UNSIGNED_INT;if(s===wa)return r.FLOAT;if(s===Aa)return r.HALF_FLOAT;if(s===Fy)return r.ALPHA;if(s===By)return r.RGB;if(s===ia)return r.RGBA;if(s===qs)return r.DEPTH_COMPONENT;if(s===js)return r.DEPTH_STENCIL;if(s===Hy)return r.RED;if(s===$m)return r.RED_INTEGER;if(s===Mr)return r.RG;if(s===Qm)return r.RG_INTEGER;if(s===Jm)return r.RGBA_INTEGER;if(s===Qu||s===Ju||s===tf||s===ef)if(d===an)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Qu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ju)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===tf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ef)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Qu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ju)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===tf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ef)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lm||s===cm||s===um||s===fm)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===lm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===cm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===um)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===dm||s===hm||s===pm||s===mm||s===gm||s===cf||s===xm)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===dm||s===hm)return d===an?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===pm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===mm)return u.COMPRESSED_R11_EAC;if(s===gm)return u.COMPRESSED_SIGNED_R11_EAC;if(s===cf)return u.COMPRESSED_RG11_EAC;if(s===xm)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===vm||s===_m||s===ym||s===Sm||s===Mm||s===bm||s===Em||s===wm||s===Tm||s===Am||s===Rm||s===Cm||s===Nm||s===Dm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===vm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_m)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ym)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===bm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Em)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Tm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Am)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Rm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Cm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dm)return d===an?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Lm||s===Um||s===Om)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Lm)return d===an?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Um)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Om)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Pm||s===Im||s===uf||s===zm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Pm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Im)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===uf)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Po?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const vN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_N=`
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

}`;class yN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Jy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ra({vertexShader:vN,fragmentShader:_N,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new sa(new nc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SN extends Er{constructor(e,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,v=null,g=null,x=null,y=null,E=null;const T=typeof XRWebGLBinding<"u",S=new yN,_={},A=i.getContextAttributes();let P=null,R=null;const z=[],L=[],w=new qe;let N=null,Y=null;const G=new ea;G.viewport=new mn;const V=new ea;V.viewport=new mn;const Z=[G,V],q=new UT;let H=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=z[O];return J===void 0&&(J=new xp,z[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=z[O];return J===void 0&&(J=new xp,z[O]=J),J.getGripSpace()},this.getHand=function(O){let J=z[O];return J===void 0&&(J=new xp,z[O]=J),J.getHandSpace()};function W(O){const J=L.indexOf(O.inputSource);if(J===-1)return;const bt=z[J];bt!==void 0&&(bt.update(O.inputSource,O.frame,p||d),bt.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",B),l.removeEventListener("inputsourceschange",Q);for(let O=0;O<z.length;O++){const J=L[O];J!==null&&(L[O]=null,z[O].disconnect(J))}H=null,K=null,S.reset();for(const O in _)delete _[O];if(e.setRenderTarget(P),y=null,x=null,g=null,l=null,R=null,Bt.stop(),s.isPresenting=!1,e.setPixelRatio(N),e.setSize(w.width,w.height,!1),Y!==null){const O=Y.camera;O.fov=Y.fov,O.zoom=Y.zoom,O.updateProjectionMatrix(),Y=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){u=O,s.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){h=O,s.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(O){p=O},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(O){if(l=O,l!==null){if(P=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",B),l.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(w),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,Dt=null;A.depth&&(Dt=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=A.stencil?js:qs,Ct=A.stencil?Po:Ta);const wt={colorFormat:i.RGBA8,depthFormat:Dt,scaleFactor:u};g=this.getBinding(),x=g.createProjectionLayer(wt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),R=new oa(x.textureWidth,x.textureHeight,{format:ia,type:xi,depthTexture:new Io(x.textureWidth,x.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const bt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),R=new oa(y.framebufferWidth,y.framebufferHeight,{format:ia,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),Bt.setContext(l),Bt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function Q(O){for(let J=0;J<O.removed.length;J++){const bt=O.removed[J],Ct=L.indexOf(bt);Ct>=0&&(L[Ct]=null,z[Ct].disconnect(bt))}for(let J=0;J<O.added.length;J++){const bt=O.added[J];let Ct=L.indexOf(bt);if(Ct===-1){for(let wt=0;wt<z.length;wt++)if(wt>=L.length){L.push(bt),Ct=wt;break}else if(L[wt]===null){L[wt]=bt,Ct=wt;break}if(Ct===-1)break}const Dt=z[Ct];Dt&&Dt.connect(bt)}}function j(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(l===null)return;let J=O.near,bt=O.far;S.texture!==null&&(S.depthNear>0&&(J=S.depthNear),S.depthFar>0&&(bt=S.depthFar)),q.near=V.near=G.near=J,q.far=V.far=G.far=bt,(H!==q.near||K!==q.far)&&(l.updateRenderState({depthNear:q.near,depthFar:q.far}),H=q.near,K=q.far),q.layers.mask=O.layers.mask|6,G.layers.mask=q.layers.mask&-5,V.layers.mask=q.layers.mask&-3;const Ct=O.parent,Dt=q.cameras;j(q,Ct);for(let wt=0;wt<Dt.length;wt++)j(Dt[wt],Ct);q.projectionMatrix.copy(G.projectionMatrix),q.projectionMatrixInverse.copy(G.projectionMatrixInverse),Y===null&&O.isPerspectiveCamera&&(Y={camera:O,fov:O.fov,zoom:O.zoom}),rt(O,q,Ct)};function rt(O,J,bt){bt===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(bt.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Fm*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(x===null&&y===null))return m},this.setFoveation=function(O){m=O,x!==null&&(x.fixedFoveation=O),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=O)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(q)},this.getCameraTexture=function(O){return _[O]};let ht=null;function Et(O,J){if(v=J.getViewerPose(p||d),E=J,v!==null){const bt=v.views;y!==null&&(e.setRenderTargetFramebuffer(R,y.framebuffer),e.setRenderTarget(R));let Ct=!1;bt.length!==q.cameras.length&&(q.cameras.length=0,Ct=!0);for(let vt=0;vt<bt.length;vt++){const Ft=bt[vt];let Vt=null;if(y!==null)Vt=y.getViewport(Ft);else{const ee=g.getViewSubImage(x,Ft);Vt=ee.viewport,vt===0&&(e.setRenderTargetTextures(R,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(R))}let jt=Z[vt];jt===void 0&&(jt=new ea,jt.layers.enable(vt),jt.viewport=new mn,Z[vt]=jt),jt.matrix.fromArray(Ft.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Ft.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),vt===0&&(q.matrix.copy(jt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ct===!0&&q.cameras.push(jt)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){g=s.getBinding();const vt=g.getDepthInformation(bt[0]);vt&&vt.isValid&&vt.texture&&S.init(vt,l.renderState)}if(Dt&&Dt.includes("camera-access")&&T){e.state.unbindTexture(),g=s.getBinding();for(let vt=0;vt<bt.length;vt++){const Ft=bt[vt].camera;if(Ft){let Vt=_[Ft];Vt||(Vt=new Jy,_[Ft]=Vt);const jt=g.getCameraImage(Ft);Vt.sourceTexture=jt}}}}for(let bt=0;bt<z.length;bt++){const Ct=L[bt],Dt=z[bt];Ct!==null&&Dt!==void 0&&Dt.update(Ct,J,p||d)}ht&&ht(O,J),J.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:J}),E=null}const Bt=new nS;Bt.setAnimationLoop(Et),this.setAnimationLoop=function(O){ht=O},this.dispose=function(){}}}const MN=new Rn,dS=new Ee;dS.set(-1,0,0,0,1,0,0,0,1);function bN(r,e){function i(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function s(S,_){_.color.getRGB(S.fogColor.value,tS(r)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function l(S,_,A,P,R){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?u(S,_):_.isMeshLambertMaterial?(u(S,_),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(u(S,_),g(S,_)):_.isMeshPhongMaterial?(u(S,_),v(S,_),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(u(S,_),x(S,_),_.isMeshPhysicalMaterial&&y(S,_,R)):_.isMeshMatcapMaterial?(u(S,_),E(S,_)):_.isMeshDepthMaterial?u(S,_):_.isMeshDistanceMaterial?(u(S,_),T(S,_)):_.isMeshNormalMaterial?u(S,_):_.isLineBasicMaterial?(d(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?m(S,_,A,P):_.isSpriteMaterial?p(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function u(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,i(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===ci&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,i(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===ci&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,i(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,i(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,i(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const A=e.get(_),P=A.envMap,R=A.envMapRotation;P&&(S.envMap.value=P,S.envMapRotation.value.setFromMatrix4(MN.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(dS),S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,i(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,i(_.aoMap,S.aoMapTransform))}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function m(S,_,A,P){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*A,S.scale.value=P*.5,_.map&&(S.map.value=_.map,i(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function p(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,i(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,i(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function v(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function g(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function x(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,i(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,i(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,A){S.ior.value=_.ior,_.diffuseRoughness>0&&(S.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=_.diffuseRoughnessMap,i(_.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,i(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,i(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,i(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,i(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,i(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ci&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.retroreflectivity>0&&(S.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,i(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,i(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,i(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,i(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,i(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,i(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,i(_.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,_){_.matcap&&(S.matcap.value=_.matcap)}function T(S,_){const A=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function EN(r,e,i,s){let l={},u={};function d(A,P){const R=P.program;s.uniformBlockBinding(A,R,l[A.id])}function h(A,P){let R=l[A.id];R===void 0&&(E(A),R=m(A),l[A.id]=R,A.addEventListener("dispose",S));const z=P.program;s.updateUBOMapping(A,z);const L=e.render.frame;u[A.id]!==L&&(p(A),u[A.id]=L)}function m(A){const P=r.createBuffer(),R=A.__size,z=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,P),r.bufferData(r.UNIFORM_BUFFER,R,z),r.bindBuffer(r.UNIFORM_BUFFER,null),P}function p(A){const P=l[A.id],R=A.uniforms,z=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,P);for(let L=0,w=R.length;L<w;L++){const N=R[L];if(Array.isArray(N))for(let Y=0,G=N.length;Y<G;Y++)v(N[Y],L,Y,z);else v(N,L,0,z)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function v(A,P,R,z){if(x(A,P,R,z)===!0){const L=A.__offset,w=A.value;if(Array.isArray(w)){let N=0;for(let Y=0;Y<w.length;Y++){const G=w[Y],V=T(G,!0);g(G,A.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(w,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,L,A.__data)}}function g(A,P,R){typeof A=="number"||typeof A=="boolean"?P[R]=A:A.isMatrix3?(P[R]=A.elements[0],P[R+1]=A.elements[1],P[R+2]=A.elements[2],P[R+3]=0,P[R+4]=A.elements[3],P[R+5]=A.elements[4],P[R+6]=A.elements[5],P[R+7]=0,P[R+8]=A.elements[6],P[R+9]=A.elements[7],P[R+10]=A.elements[8],P[R+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-R),R):A.toArray(P,R)}function x(A,P,R,z){const L=A.value,w=P+"_"+R;if(Array.isArray(L)){z[w]===void 0&&(z[w]=[]);const N=z[w];let Y=!1;for(let G=0;G<L.length;G++)y(L[G],N,G)===!0&&(Y=!0);return Y}return y(L,z,w)}function y(A,P,R){if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:ArrayBuffer.isView(A)?P[R]=A.slice():P[R]=A.clone(),!0;{const z=P[R];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return P[R]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(z.equals(A)===!1)return z.copy(A),!0}}return!1}function E(A){const P=A.uniforms;let R=0;const z=16;for(let w=0,N=P.length;w<N;w++){const Y=Array.isArray(P[w])?P[w]:[P[w]];for(let G=0,V=Y.length;G<V;G++){const Z=Y[G],q=Array.isArray(Z.value)?Z.value:[Z.value],H=Array.isArray(P[w])||Array.isArray(Z.value);let K=R;for(let B=0,Q=q.length;B<Q;B++){const j=q[B],rt=T(j,H),ht=R%z,Et=ht%rt.boundary,Bt=ht+Et;R+=Et,Bt!==0&&z-Bt<rt.storage&&(R+=z-Bt),B===0&&(K=R),R+=rt.storage}const W=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new W((R-K)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=K}}const L=R%z;return L>0&&(R+=z-L),A.__size=R,A.__cache={},this}function T(A,P){const R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=16,R.storage=48):A.isMatrix4?(R.boundary=16,R.storage=64):A.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(R.boundary=16,R.storage=A.byteLength):be("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function S(A){const P=A.target;P.removeEventListener("dispose",S),r.deleteBuffer(l[P.id]),delete l[P.id],delete u[P.id]}function _(){for(const A in l)r.deleteBuffer(l[A]);l={},u={}}return{bind:d,update:h,dispose:_}}const wN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ba=null;function TN(){return ba===null&&(ba=new Ky(wN,16,16,Mr,Aa),ba.name="DFG_LUT",ba.minFilter=li,ba.magFilter=li,ba.wrapS=ns,ba.wrapT=ns,ba.generateMipmaps=!1,ba.needsUpdate=!0),ba}class AN{constructor(e={}){const{canvas:i=Zw(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:y=xi}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const T=y,S=new Set([Jm,Qm,$m]),_=new Set([xi,Ta,$l,Po,Zm,Km]),A=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let z=null,L=null;const w=[],N=[];let Y=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let V=!1,Z=null,q=null,H=null,K=null;this._outputColorSpace=Vi;let W=0,B=0,Q=null,j=-1,rt=null;const ht=new mn,Et=new mn;let Bt=null;const O=new Qe(0);let J=0,bt=i.width,Ct=i.height,Dt=1,wt=null,Ht=null;const vt=new mn(0,0,bt,Ct),Ft=new mn(0,0,bt,Ct);let Vt=!1;const jt=new mf,ee=new i0;let mt=!1,lt=!1;const It=new Rn,Qt=new At,ve=new mn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function He(){return Q===null?Dt:1}let $=s;function Ge(U,et){return i.getContext(U,et)}let me,Jt,Xt,Re,oe,he,F,C,pt,Gt,tt,gt,yt,it,dt,st,I,at,ct,Nt,Pt,Ut,ne;try{const U={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qm}`),i.addEventListener("webglcontextlost",ie,!1),i.addEventListener("webglcontextrestored",_e,!1),i.addEventListener("webglcontextcreationerror",Yt,!1),$===null){const et="webgl2";if($=Ge(et,U),$===null)throw Ge(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(U){throw i.removeEventListener("webglcontextlost",ie,!1),i.removeEventListener("webglcontextrestored",_e,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),Ke("WebGLRenderer: "+U.message),U}function le(){me=new NR($),me.init(),Pt=new xN($,me),Jt=new _R($,me,e,Pt),Xt=new mN($,me),Jt.reversedDepthBuffer&&x&&Xt.buffers.depth.setReversed(!0),q=$.createFramebuffer(),H=$.createFramebuffer(),K=$.createFramebuffer(),Re=new UR($),oe=new eN,he=new gN($,me,Xt,oe,Jt,Pt,Re),F=new CR(G),C=new PT($),Ut=new xR($,C),pt=new DR($,C,Re,Ut),Gt=new PR($,pt,C,Ut,Re),at=new OR($,Jt,he),dt=new yR(oe),tt=new tN(G,F,me,Jt,Ut,dt),gt=new bN(G,oe),yt=new iN,it=new cN(me),I=new gR(G,F,Xt,Gt,E,m),st=new pN(G,Gt,Jt),ne=new EN($,Re,Jt,Xt),ct=new vR($,me,Re),Nt=new LR($,me,Re),Re.programs=tt.programs,G.capabilities=Jt,G.extensions=me,G.properties=oe,G.renderLists=yt,G.shadowMap=st,G.state=Xt,G.info=Re}T!==xi&&(Y=new zR(T,i.width,i.height,h,l,u));const kt=new SN(G,$);this.xr=kt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const U=me.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=me.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(U){U!==void 0&&(Dt=U,this.setSize(bt,Ct,!1))},this.getSize=function(U){return U.set(bt,Ct)},this.setSize=function(U,et,Rt=!0){if(kt.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=U,Ct=et,i.width=Math.floor(U*Dt),i.height=Math.floor(et*Dt),Rt===!0&&(i.style.width=U+"px",i.style.height=et+"px"),Y!==null&&Y.setSize(i.width,i.height),this.setViewport(0,0,U,et)},this.getDrawingBufferSize=function(U){return U.set(bt*Dt,Ct*Dt).floor()},this.setDrawingBufferSize=function(U,et,Rt){bt=U,Ct=et,Dt=Rt,i.width=Math.floor(U*Rt),i.height=Math.floor(et*Rt),this.setViewport(0,0,U,et)},this.setEffects=function(U){if(T===xi){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let et=0;et<U.length;et++)if(U[et].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(ht)},this.getViewport=function(U){return U.copy(vt)},this.setViewport=function(U,et,Rt,_t){U.isVector4?vt.set(U.x,U.y,U.z,U.w):vt.set(U,et,Rt,_t),Xt.viewport(ht.copy(vt).multiplyScalar(He()).round())},this.getScissor=function(U){return U.copy(Ft)},this.setScissor=function(U,et,Rt,_t){U.isVector4?Ft.set(U.x,U.y,U.z,U.w):Ft.set(U,et,Rt,_t),Xt.scissor(Et.copy(Ft).multiplyScalar(He()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(U){Xt.setScissorTest(Vt=U)},this.setOpaqueSort=function(U){wt=U},this.setTransparentSort=function(U){Ht=U},this.getClearColor=function(U){return U.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(U=!0,et=!0,Rt=!0){let _t=0;if(U){let St=!1;if(Q!==null){const Wt=Q.texture.format;St=S.has(Wt)}if(St){const Wt=Q.texture.type,ae=_.has(Wt),qt=I.getClearColor(),Kt=I.getClearAlpha(),re=qt.r,ge=qt.g,Te=qt.b;ae?(A[0]=re,A[1]=ge,A[2]=Te,A[3]=Kt,$.clearBufferuiv($.COLOR,0,A)):(P[0]=re,P[1]=ge,P[2]=Te,P[3]=Kt,$.clearBufferiv($.COLOR,0,P))}else _t|=$.COLOR_BUFFER_BIT}et&&(_t|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(_t|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&$.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),Z=U},this.dispose=function(){i.removeEventListener("webglcontextlost",ie,!1),i.removeEventListener("webglcontextrestored",_e,!1),i.removeEventListener("webglcontextcreationerror",Yt,!1),I.dispose(),yt.dispose(),it.dispose(),he.dispose(),oe.dispose(),F.dispose(),Gt.dispose(),pt.dispose(),Ut.dispose(),ne.dispose(),tt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",_i),kt.removeEventListener("sessionend",Na),Xn.stop()};function ie(U){U.preventDefault(),$1("WebGLRenderer: Context Lost."),V=!0}function _e(){$1("WebGLRenderer: Context Restored."),V=!1;const U=Re.autoReset,et=st.enabled,Rt=st.autoUpdate,_t=st.needsUpdate,St=st.type;le(),Re.autoReset=U,st.enabled=et,st.autoUpdate=Rt,st.needsUpdate=_t,st.type=St}function Yt(U){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Pe(U){const et=U.target;et.removeEventListener("dispose",Pe),un(et)}function un(U){rn(U),oe.remove(U)}function rn(U){const et=oe.get(U).programs;et!==void 0&&(et.forEach(function(Rt){tt.releaseProgram(Rt)}),U.isShaderMaterial&&tt.releaseShaderCache(U))}this.renderBufferDirect=function(U,et,Rt,_t,St,Wt){et===null&&(et=fe);const ae=St.isMesh&&St.matrixWorld.determinantAffine()<0,qt=ac(U,et,Rt,_t,St);Xt.setMaterial(_t,ae);let Kt=Rt.index,re=1;if(_t.wireframe===!0){if(Kt=pt.getWireframeAttribute(Rt),Kt===void 0)return;re=2}const ge=Rt.drawRange,Te=Rt.attributes.position;let Zt=ge.start*re,Ue=(ge.start+ge.count)*re;Wt!==null&&(Zt=Math.max(Zt,Wt.start*re),Ue=Math.min(Ue,(Wt.start+Wt.count)*re)),Kt!==null?(Zt=Math.max(Zt,0),Ue=Math.min(Ue,Kt.count)):Te!=null&&(Zt=Math.max(Zt,0),Ue=Math.min(Ue,Te.count));const vn=Ue-Zt;if(vn<0||vn===1/0)return;Ut.setup(St,_t,qt,Rt,Kt);let Je,ke=ct;if(Kt!==null&&(Je=C.get(Kt),ke=Nt,ke.setIndex(Je)),St.isMesh)_t.wireframe===!0?(Xt.setLineWidth(_t.wireframeLinewidth*He()),ke.setMode($.LINES)):ke.setMode($.TRIANGLES);else if(St.isLine){let _n=_t.linewidth;_n===void 0&&(_n=1),Xt.setLineWidth(_n*He()),St.isLineSegments?ke.setMode($.LINES):St.isLineLoop?ke.setMode($.LINE_LOOP):ke.setMode($.LINE_STRIP)}else St.isPoints?ke.setMode($.POINTS):St.isSprite&&ke.setMode($.TRIANGLES);if(St.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ke.renderMultiDraw(St._multiDrawStarts,St._multiDrawCounts,St._multiDrawCount);else{const _n=St._multiDrawStarts,ce=St._multiDrawCounts,Bn=St._multiDrawCount,je=Kt?C.get(Kt).bytesPerElement:1,Da=oe.get(_t).currentProgram.getUniforms();for(let ye=0;ye<Bn;ye++)Da.setValue($,"_gl_DrawID",ye),ke.render(_n[ye]/je,ce[ye])}else if(St.isInstancedMesh)ke.renderInstances(Zt,vn,St.count);else if(Rt.isInstancedBufferGeometry){const _n=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,ce=Math.min(Rt.instanceCount,_n);ke.renderInstances(Zt,vn,ce)}else ke.render(Zt,vn)};function Ra(U,et,Rt,_t){Z!==null&&U.isNodeMaterial&&Z.setObject(_t,U),mt===!0&&dt.setState(U,Rt,!1),U.transparent===!0&&U.side===ts&&U.forceSinglePass===!1?(U.side=ci,U.needsUpdate=!0,ls(U,et,_t),U.side=Sr,U.needsUpdate=!0,ls(U,et,_t),U.side=ts):ls(U,et,_t)}this.compile=function(U,et,Rt=null){Rt===null&&(Rt=U),Z!==null&&Z.renderStart(U,et,Rt),L=it.get(Rt),L.init(et),N.push(L),Rt.traverseVisible(function(St){St.isLight&&St.layers.test(et.layers)&&(L.pushLight(St),St.castShadow&&L.pushShadow(St))}),U!==Rt&&U.traverseVisible(function(St){St.isLight&&St.layers.test(et.layers)&&(L.pushLight(St),St.castShadow&&L.pushShadow(St))}),L.setupLights(),Z!==null&&Z.updateLights(L.state.lightsArray),lt=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,lt),mt===!0&&dt.setGlobalState(this.clippingPlanes,et),Z!==null&&st.render(L.state.shadowsArray,Rt,et);const _t=new Set;return U.traverse(function(St){if(!(St.isMesh||St.isPoints||St.isLine||St.isSprite))return;const Wt=St.material;if(Wt)if(Array.isArray(Wt))for(let ae=0;ae<Wt.length;ae++){const qt=Wt[ae];Ra(qt,Rt,et,St),_t.add(qt)}else Ra(Wt,Rt,et,St),_t.add(Wt)}),L=N.pop(),Z!==null&&Z.renderEnd(),_t},this.compileAsync=function(U,et,Rt=null){const _t=this.compile(U,et,Rt);return new Promise(St=>{function Wt(){if(_t.forEach(function(ae){const Kt=oe.get(ae).currentProgram;(Kt===void 0||Kt.isReady())&&_t.delete(ae)}),_t.size===0){St(U);return}setTimeout(Wt,10)}me.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let gn=null;function Ca(U){gn&&gn(U)}function _i(){Xn.stop()}function Na(){Xn.start()}const Xn=new nS;Xn.setAnimationLoop(Ca),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(U){gn=U,kt.setAnimationLoop(U),U===null?Xn.stop():Xn.start()},kt.addEventListener("sessionstart",_i),kt.addEventListener("sessionend",Na),this.render=function(U,et){if(et!==void 0&&et.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(U,et);const Rt=kt.enabled===!0&&kt.isPresenting===!0,_t=Y!==null&&(Q===null||Rt)&&Y.begin(G,Q);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(et),et=kt.getCamera()),U.isScene===!0&&U.onBeforeRender(G,U,et,Q),L=it.get(U,N.length),L.init(et),L.state.textureUnits=he.getTextureUnits(),N.push(L),It.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?ee.setFromArrayCamera(et):jt.setFromProjectionMatrix(It,aa,et.reversedDepth),lt=this.localClippingEnabled,mt=dt.init(this.clippingPlanes,lt),z=yt.get(U,w.length),z.init(),w.push(z),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){const ae=G.xr.getDepthSensingMesh();ae!==null&&la(ae,et,-1/0,G.sortObjects)}la(U,et,0,G.sortObjects),z.finish(),Z!==null&&Z.updateLights(L.state.lightsArray),G.sortObjects===!0&&z.sort(wt,Ht),de=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,de&&I.addToRenderList(z,U),this.info.autoReset===!0&&this.info.reset(),mt===!0&&dt.beginShadows();const St=L.state.shadowsArray;if(st.render(St,U,et),mt===!0&&dt.endShadows(),(_t&&Y.hasRenderPass())===!1){const ae=z.opaque,qt=z.transmissive;if(L.setupLights(),et.isArrayCamera){const Kt=et.cameras;if(qt.length>0)for(let re=0,ge=Kt.length;re<ge;re++){const Te=Kt[re];Xi(ae,qt,U,Te)}de&&I.render(U);for(let re=0,ge=Kt.length;re<ge;re++){const Te=Kt[re];ca(z,U,Te,Te.viewport)}}else qt.length>0&&Xi(ae,qt,U,et),de&&I.render(U),ca(z,U,et)}Q!==null&&B===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),_t&&Y.end(G),U.isScene===!0&&U.onAfterRender(G,U,et),Ut.resetDefaultState(),j=-1,rt=null,N.pop(),N.length>0?(L=N[N.length-1],he.setTextureUnits(L.state.textureUnits),mt===!0&&dt.setGlobalState(G.clippingPlanes,L.state.camera)):L=null,w.pop(),w.length>0?z=w[w.length-1]:z=null,Z!==null&&Z.renderEnd()};function la(U,et,Rt,_t){if(U.visible===!1)return;if(U.layers.test(et.layers)){if(U.isGroup)Rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(et);else if(U.isLight)L.pushLight(U),U.castShadow&&L.pushShadow(U);else if(U.isSprite){const ae=et.isArrayCamera?ee:jt;if(!U.frustumCulled||U.intersectsFrustum(ae)){_t&&ve.setFromMatrixPosition(U.matrixWorld).applyMatrix4(It);const qt=Gt.update(U),Kt=U.material;Kt.visible&&z.push(U,qt,Kt,Rt,ve.z,null,et)}}else if(U.isMesh||U.isLine||U.isPoints){const ae=et.isArrayCamera?ee:jt;if(!U.frustumCulled||U.intersectsFrustum(ae)){const qt=Gt.update(U),Kt=U.material;if(_t&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ve.copy(U.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),ve.copy(qt.boundingSphere.center)),ve.applyMatrix4(U.matrixWorld).applyMatrix4(It)),Array.isArray(Kt)){const re=qt.groups;for(let ge=0,Te=re.length;ge<Te;ge++){const Zt=re[ge],Ue=Kt[Zt.materialIndex];Ue&&Ue.visible&&z.push(U,qt,Ue,Rt,ve.z,Zt,et)}}else Kt.visible&&z.push(U,qt,Kt,Rt,ve.z,null,et)}}}const Wt=U.children;for(let ae=0,qt=Wt.length;ae<qt;ae++)la(Wt[ae],et,Rt,_t)}function ca(U,et,Rt,_t){const{opaque:St,transmissive:Wt,transparent:ae}=U;L.setupLightsView(Rt),mt===!0&&dt.setGlobalState(G.clippingPlanes,Rt),_t&&Xt.viewport(ht.copy(_t)),St.length>0&&os(St,et,Rt),Wt.length>0&&os(Wt,et,Rt),ae.length>0&&os(ae,et,Rt),Xt.buffers.depth.setTest(!0),Xt.buffers.depth.setMask(!0),Xt.buffers.color.setMask(!0),Xt.setPolygonOffset(!1)}function Xi(U,et,Rt,_t){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[_t.id]===void 0){const Zt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[_t.id]=new oa(1,1,{generateMipmaps:!0,type:Zt?Aa:xi,minFilter:is,samples:Math.max(4,Jt.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}const Wt=L.state.transmissionRenderTarget[_t.id],ae=_t.viewport||ht;Wt.setSize(ae.z*G.transmissionResolutionScale,ae.w*G.transmissionResolutionScale);const qt=G.getRenderTarget(),Kt=G.getActiveCubeFace(),re=G.getActiveMipmapLevel();G.setRenderTarget(Wt),G.getClearColor(O),J=G.getClearAlpha(),J<1&&G.setClearColor(16777215,.5),G.clear(),de&&I.render(Rt);const ge=G.toneMapping;G.toneMapping=as;const Te=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),L.setupLightsView(_t),mt===!0&&dt.setGlobalState(G.clippingPlanes,_t),os(U,Rt,_t),he.updateMultisampleRenderTarget(Wt),he.updateRenderTargetMipmap(Wt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ue=0,vn=et.length;Ue<vn;Ue++){const Je=et[Ue],{object:ke,geometry:_n,material:ce,group:Bn}=Je;if(ce.side===ts&&ke.layers.test(_t.layers)){const je=ce.side;ce.side=ci,ce.needsUpdate=!0,Ho(ke,Rt,_t,_n,ce,Bn),ce.side=je,ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(he.updateMultisampleRenderTarget(Wt),he.updateRenderTargetMipmap(Wt))}G.setRenderTarget(qt,Kt,re),G.setClearColor(O,J),Te!==void 0&&(_t.viewport=Te),G.toneMapping=ge}function os(U,et,Rt){const _t=et.isScene===!0?et.overrideMaterial:null;for(let St=0,Wt=U.length;St<Wt;St++){const ae=U[St],{object:qt,geometry:Kt,group:re}=ae;let ge=ae.material;ge.allowOverride===!0&&_t!==null&&(ge=_t),qt.layers.test(Rt.layers)&&Ho(qt,et,Rt,Kt,ge,re)}}function Ho(U,et,Rt,_t,St,Wt){Z!==null&&St.isNodeMaterial&&Z.setObject(U,St),U.onBeforeRender(G,et,Rt,_t,St,Wt),U.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),St.onBeforeRender(G,et,Rt,_t,U,Wt),St.transparent===!0&&St.side===ts&&St.forceSinglePass===!1?(St.side=ci,St.needsUpdate=!0,G.renderBufferDirect(Rt,et,_t,St,U,Wt),St.side=Sr,St.needsUpdate=!0,G.renderBufferDirect(Rt,et,_t,St,U,Wt),St.side=ts):G.renderBufferDirect(Rt,et,_t,St,U,Wt),U.onAfterRender(G,et,Rt,_t,St,Wt)}function Go(U){let et=0;for(const Rt of U)Rt.texture!==null&&et++;return et}function ls(U,et,Rt){et.isScene!==!0&&(et=fe);const _t=oe.get(U),St=L.state.lights,Wt=L.state.shadowsArray,ae=St.state.version,qt=tt.getParameters(U,St.state,Wt,et,Rt,L.state.lightProbeGridArray),Kt=tt.getProgramCacheKey(qt);let re=_t.programs;_t.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?et.environment:null,_t.fog=et.fog;const ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;_t.envMap=F.get(U.envMap||_t.environment,ge),_t.envMapRotation=_t.environment!==null&&U.envMap===null?et.environmentRotation:U.envMapRotation,re===void 0&&(U.addEventListener("dispose",Pe),re=new Map,_t.programs=re,_t.programVariants=new Map);let Te=re.get(Kt);if(Te!==void 0){if(_t.currentProgram===Te&&_t.lightsStateVersion===ae)return Vo(U,qt),Te}else qt.uniforms=tt.getUniforms(U),Z!==null&&U.isNodeMaterial&&Z.build(U,Rt,qt),U.onBeforeCompile(qt,G),Te=tt.acquireProgram(qt,Kt),re.set(Kt,Te),_t.uniforms=qt.uniforms;const Zt=_t.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Zt.clippingPlanes=dt.uniform),Vo(U,qt),_t.needsLights=On(U),_t.lightsStateVersion=ae,_t.needsLights&&(Zt.ambientLightColor.value=St.state.ambient,Zt.lightProbe.value=St.state.probe,Zt.sunLights.value=St.state.sun,Zt.sunLightShadows.value=St.state.sunShadow,Zt.directionalLights.value=St.state.directional,Zt.directionalLightShadows.value=St.state.directionalShadow,Zt.spotLights.value=St.state.spot,Zt.spotLightShadows.value=St.state.spotShadow,Zt.rectAreaLights.value=St.state.rectArea,Zt.ltc_1.value=St.state.rectAreaLTC1,Zt.ltc_2.value=St.state.rectAreaLTC2,Zt.pointLights.value=St.state.point,Zt.pointLightShadows.value=St.state.pointShadow,Zt.hemisphereLights.value=St.state.hemi,Zt.sunShadowMatrix.value=St.state.sunShadowMatrix,Zt.sunShadowCascade.value=St.state.sunShadowCascade,Zt.directionalShadowMatrix.value=St.state.directionalShadowMatrix,Zt.spotLightMatrix.value=St.state.spotLightMatrix,Zt.spotLightMap.value=St.state.spotLightMap,Zt.pointShadowMatrix.value=St.state.pointShadowMatrix),_t.numLightProbeGrids=Go(L.state.lightProbeGridArray),_t.currentProgram=Te,_t.uniformsList=null,Te}function ko(U,et,Rt,_t,St){const Wt=oe.get(U),ae=Wt.currentProgram.id+","+_t+","+St;let qt=Wt.programVariants.get(ae);return qt===void 0?(qt=ls(U,et,Rt),Wt.programVariants.set(ae,qt)):(Wt.currentProgram=qt,Wt.uniformsList=null,Wt.outputColorSpace=_t,Wt.toneMapping=St),qt}function wr(U){if(U.uniformsList===null){const et=U.currentProgram.getUniforms();U.uniformsList=af.seqWithValue(et.seq,U.uniforms)}return U.uniformsList}function Vo(U,et){const Rt=oe.get(U);Rt.outputColorSpace=et.outputColorSpace,Rt.batching=et.batching,Rt.batchingColor=et.batchingColor,Rt.instancing=et.instancing,Rt.instancingColor=et.instancingColor,Rt.instancingMorph=et.instancingMorph,Rt.skinning=et.skinning,Rt.morphTargets=et.morphTargets,Rt.morphNormals=et.morphNormals,Rt.morphColors=et.morphColors,Rt.morphTargetsCount=et.morphTargetsCount,Rt.numClippingPlanes=et.numClippingPlanes,Rt.numIntersection=et.numClipIntersection,Rt.vertexAlphas=et.vertexAlphas,Rt.vertexTangents=et.vertexTangents,Rt.toneMapping=et.toneMapping}function ac(U,et,Rt,_t,St){et.isScene!==!0&&(et=fe),he.resetTextureUnits();const Wt=et.fog,ae=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?et.environment:null,qt=Q===null?G.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ve.workingColorSpace,Kt=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,re=F.get(_t.envMap||ae,Kt),ge=_t.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Te=!!Rt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Zt=!!Rt.morphAttributes.position,Ue=!!Rt.morphAttributes.normal,vn=!!Rt.morphAttributes.color;let Je=as;_t.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Je=G.toneMapping);const ke=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,_n=ke!==void 0?ke.length:0,ce=oe.get(_t),Bn=L.state.lights;if(mt===!0&&(lt===!0||U!==rt)){const pn=U===rt&&_t.id===j;dt.setState(_t,U,pn)}let je=!1,Da=!1;_t.version===ce.__version?ce.needsLights&&ce.lightsStateVersion!==Bn.state.version||St.isBatchedMesh&&ce.batching===!1||!St.isBatchedMesh&&ce.batching===!0||St.isBatchedMesh&&ce.batchingColor===!0&&St._colorsTexture===null||St.isBatchedMesh&&ce.batchingColor===!1&&St._colorsTexture!==null||St.isInstancedMesh&&ce.instancing===!1||!St.isInstancedMesh&&ce.instancing===!0||St.isSkinnedMesh&&ce.skinning===!1||!St.isSkinnedMesh&&ce.skinning===!0||St.isInstancedMesh&&ce.instancingColor===!0&&St.instanceColor===null||St.isInstancedMesh&&ce.instancingColor===!1&&St.instanceColor!==null||St.isInstancedMesh&&ce.instancingMorph===!0&&St.morphTexture===null||St.isInstancedMesh&&ce.instancingMorph===!1&&St.morphTexture!==null||ce.envMap!==re||_t.fog===!0&&ce.fog!==Wt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==dt.numPlanes||ce.numIntersection!==dt.numIntersection)||ce.vertexAlphas!==ge||ce.vertexTangents!==Te||ce.morphTargets!==Zt||ce.morphNormals!==Ue||ce.morphColors!==vn||ce.morphTargetsCount!==_n||ce.numLightProbeGrids!==Go(L.state.lightProbeGridArray)?je=!0:(ce.outputColorSpace!==qt||ce.toneMapping!==Je)&&(Da=!0):(je=!0,ce.__version=_t.version);let ye=ce.currentProgram;(je===!0||Da===!0)&&(ye=Da===!0?ko(_t,et,St,qt,Je):ls(_t,et,St),Z&&_t.isNodeMaterial&&Z.onUpdateProgram(_t,ye,ce));let Ys=!1,yi=!1,Di=!1;const Ae=ye.getUniforms(),Ye=ce.uniforms;if(Xt.useProgram(ye.program)&&(Ys=!0,yi=!0,Di=!0),_t.id!==j&&(j=_t.id,yi=!0),Ys||rt!==U){Xt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ae.setValue($,"projectionMatrix",U.projectionMatrix),Ae.setValue($,"viewMatrix",U.matrixWorldInverse);const Sn=Ae.map.cameraPosition;Sn!==void 0&&Sn.setValue($,Qt.setFromMatrixPosition(U.matrixWorld)),Jt.logarithmicDepthBuffer&&Ae.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Ae.setValue($,"isOrthographic",U.isOrthographicCamera===!0),rt!==U&&(rt=U,yi=!0,Di=!0)}if(ce.needsLights&&(Bn.state.sunShadowMap.length>0&&Ae.setValue($,"sunShadowMap",Bn.state.sunShadowMap,he),Bn.state.directionalShadowMap.length>0&&Ae.setValue($,"directionalShadowMap",Bn.state.directionalShadowMap,he),Bn.state.spotShadowMap.length>0&&Ae.setValue($,"spotShadowMap",Bn.state.spotShadowMap,he),Bn.state.pointShadowMap.length>0&&Ae.setValue($,"pointShadowMap",Bn.state.pointShadowMap,he)),St.isSkinnedMesh){Ae.setOptional($,St,"bindMatrix"),Ae.setOptional($,St,"bindMatrixInverse");const pn=St.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ae.setValue($,"boneTexture",pn.boneTexture,he))}St.isBatchedMesh&&(Ae.setOptional($,St,"batchingTexture"),Ae.setValue($,"batchingTexture",St._matricesTexture,he),Ae.setOptional($,St,"batchingIdTexture"),Ae.setValue($,"batchingIdTexture",St._indirectTexture,he),Ae.setOptional($,St,"batchingColorTexture"),St._colorsTexture!==null&&Ae.setValue($,"batchingColorTexture",St._colorsTexture,he));const fi=Rt.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&at.update(St,Rt,ye),(yi||ce.receiveShadow!==St.receiveShadow)&&(ce.receiveShadow=St.receiveShadow,Ae.setValue($,"receiveShadow",St.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&et.environment!==null&&(Ye.envMapIntensity.value=et.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=TN()),yi){if(Ae.setValue($,"toneMappingExposure",G.toneMappingExposure),ce.needsLights&&ji(Ye,Di),Wt&&_t.fog===!0&&gt.refreshFogUniforms(Ye,Wt),gt.refreshMaterialUniforms(Ye,_t,Dt,Ct,L.state.transmissionRenderTarget[U.id]),ce.needsLights&&ce.numLightProbeGrids>0){const pn=R;let Sn=0;for(const Li of L.state.lightProbeGridArray)Li.texture!==null&&(pn.textures[Sn]=Li.texture,pn.min[Sn]=Li.boundingBox.min,pn.max[Sn]=Li.boundingBox.max,pn.resolution[Sn]=Li.resolution,Sn++);for(const Li in pn)pn[Li].length=Sn;Ye.probesSH.value=pn.textures,Ye.probesMin.value=pn.min,Ye.probesMax.value=pn.max,Ye.probesResolution.value=pn.resolution}af.upload($,wr(ce),Ye,he)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(af.upload($,wr(ce),Ye,he),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Ae.setValue($,"center",St.center),Ae.setValue($,"modelViewMatrix",St.modelViewMatrix),Ae.setValue($,"normalMatrix",St.normalMatrix),Ae.setValue($,"modelMatrix",St.matrixWorld),_t.uniformsGroups!==void 0){const pn=_t.uniformsGroups;for(let Sn=0,Li=pn.length;Sn<Li;Sn++){const sc=pn[Sn];ne.update(sc,ye),ne.bind(sc,ye)}}return ye}function ji(U,et){U.ambientLightColor.needsUpdate=et,U.lightProbe.needsUpdate=et,U.sunLights.needsUpdate=et,U.sunLightShadows.needsUpdate=et,U.directionalLights.needsUpdate=et,U.directionalLightShadows.needsUpdate=et,U.pointLights.needsUpdate=et,U.pointLightShadows.needsUpdate=et,U.spotLights.needsUpdate=et,U.spotLightShadows.needsUpdate=et,U.rectAreaLights.needsUpdate=et,U.hemisphereLights.needsUpdate=et}function On(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(U,et,Rt){const _t=oe.get(U);_t.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),oe.get(U.texture).__webglTexture=et,oe.get(U.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:Rt,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,et){const Rt=oe.get(U);Rt.__webglFramebuffer=et,Rt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(U,et=0,Rt=0){Q=U,W=et,B=Rt;let _t=null,St=!1,Wt=!1;if(U){const qt=oe.get(U);if(qt.__useDefaultFramebuffer!==void 0){Xt.bindFramebuffer($.FRAMEBUFFER,qt.__webglFramebuffer),ht.copy(U.viewport),Et.copy(U.scissor),Bt=U.scissorTest,Xt.viewport(ht),Xt.scissor(Et),Xt.setScissorTest(Bt),j=-1;return}else if(qt.__webglFramebuffer===void 0)he.setupRenderTarget(U);else if(qt.__hasExternalTextures)he.rebindTextures(U,oe.get(U.texture).__webglTexture,oe.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ge=U.depthTexture;if(qt.__boundDepthTexture!==ge){if(ge!==null&&oe.has(ge)&&(U.width!==ge.image.width||U.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(U)}}const Kt=U.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Wt=!0);const re=oe.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(re[et])?_t=re[et][Rt]:_t=re[et],St=!0):U.samples>0&&he.useMultisampledRTT(U)===!1?_t=oe.get(U).__webglMultisampledFramebuffer:Array.isArray(re)?_t=re[Rt]:_t=re,ht.copy(U.viewport),Et.copy(U.scissor),Bt=U.scissorTest}else ht.copy(vt).multiplyScalar(Dt).floor(),Et.copy(Ft).multiplyScalar(Dt).floor(),Bt=Vt;if(Rt!==0&&(_t=q),Xt.bindFramebuffer($.FRAMEBUFFER,_t)&&Xt.drawBuffers(U,_t),Xt.viewport(ht),Xt.scissor(Et),Xt.setScissorTest(Bt),St){const qt=oe.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+et,qt.__webglTexture,Rt)}else if(Wt){const qt=et;for(let Kt=0;Kt<U.textures.length;Kt++){const re=oe.get(U.textures[Kt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Kt,re.__webglTexture,Rt,qt)}}else if(U!==null&&Rt!==0){const qt=oe.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,qt.__webglTexture,Rt)}j=-1};function jn(U){const et=oe.get(U);return(et.__readFormat!==U.format||et.__readType!==U.type)&&(et.__readFormat=U.format,et.__readType=U.type,et.__formatReadable=Jt.textureFormatReadable(U.format),et.__typeReadable=Jt.textureTypeReadable(U.type)),et}this.readRenderTargetPixels=function(U,et,Rt,_t,St,Wt,ae,qt=0){if(!(U&&U.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=oe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ae!==void 0&&(Kt=Kt[ae],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){Xt.bindFramebuffer($.FRAMEBUFFER,Kt);try{const re=U.textures[qt],ge=re.format,Te=re.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+qt);const Zt=jn(re);if(Zt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=U.width-_t&&Rt>=0&&Rt<=U.height-St&&$.readPixels(et,Rt,_t,St,Pt.convert(ge),Pt.convert(Te),Wt)}finally{const re=Q!==null?oe.get(Q).__webglFramebuffer:null;Xt.bindFramebuffer($.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(U,et,Rt,_t,St,Wt,ae,qt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=oe.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ae!==void 0&&(Kt=Kt[ae],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(et>=0&&et<=U.width-_t&&Rt>=0&&Rt<=U.height-St){Xt.bindFramebuffer($.FRAMEBUFFER,Kt);const re=U.textures[qt],ge=re.format,Te=re.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+qt);const Zt=jn(re);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ue),$.bufferData($.PIXEL_PACK_BUFFER,Wt.byteLength,$.STREAM_READ),$.readPixels(et,Rt,_t,St,Pt.convert(ge),Pt.convert(Te),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const vn=Q!==null?oe.get(Q).__webglFramebuffer:null;Xt.bindFramebuffer($.FRAMEBUFFER,vn);const Je=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Kw($,Je,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ue),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Wt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Ue),$.deleteSync(Je),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,et=null,Rt=0){const _t=Math.pow(2,-Rt),St=Math.floor(U.image.width*_t),Wt=Math.floor(U.image.height*_t),ae=et!==null?et.x:0,qt=et!==null?et.y:0;he.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,Rt,0,0,ae,qt,St,Wt),Xt.unbindTexture()},this.copyTextureToTexture=function(U,et,Rt=null,_t=null,St=0,Wt=0){let ae,qt,Kt,re,ge,Te,Zt,Ue,vn;const Je=U.isCompressedTexture?U.mipmaps[Wt]:U.image;if(Rt!==null)ae=Rt.max.x-Rt.min.x,qt=Rt.max.y-Rt.min.y,Kt=Rt.isBox3?Rt.max.z-Rt.min.z:1,re=Rt.min.x,ge=Rt.min.y,Te=Rt.isBox3?Rt.min.z:0;else{const Ae=Math.pow(2,-St);ae=Math.floor(Je.width*Ae),qt=Math.floor(Je.height*Ae),U.isDataArrayTexture?Kt=Je.depth:U.isData3DTexture?Kt=Math.floor(Je.depth*Ae):Kt=1,re=0,ge=0,Te=0}_t!==null?(Zt=_t.x,Ue=_t.y,vn=_t.z):(Zt=0,Ue=0,vn=0);const ke=Pt.convert(et.format),_n=Pt.convert(et.type);let ce;et.isData3DTexture?(he.setTexture3D(et,0),ce=$.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(he.setTexture2DArray(et,0),ce=$.TEXTURE_2D_ARRAY):(he.setTexture2D(et,0),ce=$.TEXTURE_2D),Xt.activeTexture($.TEXTURE0),Xt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,et.flipY),Xt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Xt.pixelStorei($.UNPACK_ALIGNMENT,et.unpackAlignment);const Bn=Xt.getParameter($.UNPACK_ROW_LENGTH),je=Xt.getParameter($.UNPACK_IMAGE_HEIGHT),Da=Xt.getParameter($.UNPACK_SKIP_PIXELS),ye=Xt.getParameter($.UNPACK_SKIP_ROWS),Ys=Xt.getParameter($.UNPACK_SKIP_IMAGES);Xt.pixelStorei($.UNPACK_ROW_LENGTH,Je.width),Xt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Je.height),Xt.pixelStorei($.UNPACK_SKIP_PIXELS,re),Xt.pixelStorei($.UNPACK_SKIP_ROWS,ge),Xt.pixelStorei($.UNPACK_SKIP_IMAGES,Te);const yi=U.isDataArrayTexture||U.isData3DTexture,Di=et.isDataArrayTexture||et.isData3DTexture;if(U.isDepthTexture){const Ae=oe.get(U),Ye=oe.get(et),fi=oe.get(Ae.__renderTarget),pn=oe.get(Ye.__renderTarget);Xt.bindFramebuffer($.READ_FRAMEBUFFER,fi.__webglFramebuffer),Xt.bindFramebuffer($.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Sn=0;Sn<Kt;Sn++)yi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(U).__webglTexture,St,Te+Sn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(et).__webglTexture,Wt,vn+Sn)),$.blitFramebuffer(re,ge,re+ae,ge+qt,Zt,Ue,Zt+ae,Ue+qt,$.DEPTH_BUFFER_BIT,$.NEAREST);Xt.bindFramebuffer($.READ_FRAMEBUFFER,null),Xt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(St!==0||U.isRenderTargetTexture||oe.has(U)){const Ae=oe.get(U),Ye=oe.get(et);Xt.bindFramebuffer($.READ_FRAMEBUFFER,H),Xt.bindFramebuffer($.DRAW_FRAMEBUFFER,K);for(let fi=0;fi<Kt;fi++)yi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ae.__webglTexture,St,Te+fi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ae.__webglTexture,St),Di?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ye.__webglTexture,Wt,vn+fi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ye.__webglTexture,Wt),St!==0?$.blitFramebuffer(re,ge,re+ae,ge+qt,Zt,Ue,Zt+ae,Ue+qt,$.COLOR_BUFFER_BIT,$.NEAREST):Di?$.copyTexSubImage3D(ce,Wt,Zt,Ue,vn+fi,re,ge,ae,qt):$.copyTexSubImage2D(ce,Wt,Zt,Ue,re,ge,ae,qt);Xt.bindFramebuffer($.READ_FRAMEBUFFER,null),Xt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Di?U.isDataTexture||U.isData3DTexture?$.texSubImage3D(ce,Wt,Zt,Ue,vn,ae,qt,Kt,ke,_n,Je.data):et.isCompressedArrayTexture?$.compressedTexSubImage3D(ce,Wt,Zt,Ue,vn,ae,qt,Kt,ke,Je.data):$.texSubImage3D(ce,Wt,Zt,Ue,vn,ae,qt,Kt,ke,_n,Je):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Wt,Zt,Ue,ae,qt,ke,_n,Je.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Wt,Zt,Ue,Je.width,Je.height,ke,Je.data):$.texSubImage2D($.TEXTURE_2D,Wt,Zt,Ue,ae,qt,ke,_n,Je);Xt.pixelStorei($.UNPACK_ROW_LENGTH,Bn),Xt.pixelStorei($.UNPACK_IMAGE_HEIGHT,je),Xt.pixelStorei($.UNPACK_SKIP_PIXELS,Da),Xt.pixelStorei($.UNPACK_SKIP_ROWS,ye),Xt.pixelStorei($.UNPACK_SKIP_IMAGES,Ys),Wt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&$.generateMipmap(ce),Xt.unbindTexture()},this.initRenderTarget=function(U){oe.get(U).__webglFramebuffer===void 0&&he.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?he.setTextureCube(U,0):U.isData3DTexture?he.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?he.setTexture2DArray(U,0):he.setTexture2D(U,0),Xt.unbindTexture()},this.resetState=function(){W=0,B=0,Q=null,Xt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ve._getUnpackColorSpace()}}const r0=`
uniform vec3 uZen;
uniform vec3 uHor;
uniform vec3 uWarm;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uMoonDir;
uniform vec3 uMoonCol;
uniform vec3 uAmb;
uniform vec3 uHaze;
uniform vec4 uStar;    // x vis, y milky way, z sky rotation, w reflection weight
uniform vec3 uCloud;   // x mist drift
uniform float uBreath; // ~1 ± a few %, very slow: the sea-line light breathing
uniform float uPixAng; // radians per drawing-buffer pixel
uniform vec2 uRes;     // drawing-buffer size

const vec3 POLE = vec3(-0.8192, 0.5736, 0.0);
const vec3 MW_N = vec3(-0.630, -0.678, -0.378);
const vec3 MW_B1 = vec3(0.514, 0.0, -0.857);
const vec3 MW_B2 = vec3(-0.581, 0.734, -0.348);

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(17.1, 9.3);
    a *= 0.5;
  }
  return s / 0.875;
}

vec3 rotAxis(vec3 v, vec3 k, float a) {
  float c = cos(a);
  float s = sin(a);
  return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
}

float sunAz(vec3 d) {
  vec2 dh = normalize(d.xz + vec2(1e-5, 0.0));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5, 0.0));
  float az = 0.5 + 0.5 * dot(dh, sh);
  return az * az * az;
}

/* sharp sky gradient (what you see) */
vec3 skyBase(vec3 d) {
  float e = max(d.y, 0.0);
  // long, silky fall from blue-black zenith to cool slate
  vec3 c = mix(uHor, uZen, 1.0 - exp(-e * 4.6));
  // cool airglow lifting off the sea line
  c += uHor * 0.26 * exp(-e * 15.0);
  // barely-there horizontal mist strata (very wide, very soft, drifting)
  float x = d.x / max(-d.z, 0.25);
  float v = fbm3(vec2(x * 0.42 + uCloud.x, e * 10.0 + 3.7));
  float band = smoothstep(0.012, 0.07, e) * (1.0 - smoothstep(0.2, 0.5, e));
  c *= 1.0 + (v - 0.5) * 0.11 * band;
  // the razor-thin pale-gold sea-line band + a faint halo, breathing slowly
  float az3 = sunAz(d);
  float w = exp(-e * 120.0) * 0.85 + exp(-e * 32.0) * 0.09;
  c += uWarm * w * (0.25 + 0.75 * az3) * uBreath;
  return c;
}

/* broad, pre-blurred environment (what the honed stone reflects / is lit by) */
vec3 skyEnv(vec3 d) {
  float e = d.y;
  float eu = max(e, 0.0);
  vec3 c = mix(uHor, uZen, 1.0 - exp(-eu * 3.2));
  float az3 = sunAz(d);
  c += uWarm * 0.12 * exp(-abs(e) * 8.0) * (0.25 + 0.75 * az3);
  // below the horizon: the sea, a darker mirror of the sky
  c = mix(c, uHor * 0.38 + uZen * 0.3 + uAmb * 0.1, smoothstep(0.0, 0.3, -e));
  c += uSunCol * 0.06 * pow(max(dot(d, uSunDir), 0.0), 6.0);
  c += uMoonCol * 0.05 * pow(max(dot(d, uMoonDir), 0.0), 4.0);
  return c;
}

vec3 starLayer(vec2 uv, float face, float scale, float dens, float gain, float seed, float spread) {
  vec2 g = uv * scale;
  vec2 id = floor(g);
  vec2 sd = id + face * 137.13 + seed;
  if (hash12(sd) > dens) return vec3(0.0);
  vec2 pos = id + 0.25 + 0.5 * vec2(hash12(sd + 3.1), hash12(sd + 7.7));
  float ang = length(g - pos) / scale;
  float sig0 = max(uPixAng * 0.8, 0.00025);
  float sig = min(sig0 + spread, 0.2 / scale);
  float m = hash12(sd + 11.3);
  float mag = gain * (0.025 + 0.36 * pow(m, 6.0) + 1.2 * pow(m, 28.0));
  vec3 tint = mix(vec3(0.82, 0.9, 1.08), vec3(1.04, 0.98, 0.88), hash12(sd + 5.9));
  return tint * mag * exp(-ang * ang / (sig * sig)) * (sig0 * sig0) / (sig * sig);
}

vec3 stars(vec3 s, float spread) {
  vec3 a = abs(s);
  vec2 uv;
  float face;
  if (a.x > a.y && a.x > a.z) { uv = s.yz / a.x; face = s.x > 0.0 ? 1.0 : 2.0; }
  else if (a.y > a.z) { uv = s.xz / a.y; face = s.y > 0.0 ? 3.0 : 4.0; }
  else { uv = s.xy / a.z; face = s.z > 0.0 ? 5.0 : 6.0; }
  return starLayer(uv, face, 120.0, 0.05, 0.45, 0.0, spread) +
         starLayer(uv, face, 40.0, 0.07, 0.9, 71.7, spread);
}

float milkyWay(vec3 s) {
  float y = dot(s, MW_N);
  float band = exp(-y * y / 0.03);
  if (band < 0.02) return 0.0;
  float lon = atan(dot(s, MW_B2), dot(s, MW_B1));
  return band * (0.25 + fbm3(vec2(lon * 3.0, y * 10.0)));
}

/* full sky (direction d, angular blur 'spread', star weight) */
vec3 skyColor(vec3 d, float spread, float starW) {
  vec3 c = skyBase(d);
  float e = max(d.y, 0.0);
  float ext = smoothstep(0.02, 0.2, e);
  float sv = uStar.x * starW * ext;
  if (sv > 0.003) {
    vec3 s = rotAxis(d, POLE, -uStar.z);
    c += stars(s, spread) * sv;
    if (uStar.y > 0.003) c += vec3(0.006, 0.0075, 0.012) * milkyWay(s) * uStar.y * ext * starW;
  }
  float aa = uPixAng * 1.5 + spread;
  // sun: restrained glow + disc
  float mu = max(dot(d, uSunDir), 0.0);
  c += uSunCol * (0.028 * pow(mu, 8.0) + 0.13 * pow(mu, 90.0) + 0.55 * pow(mu, 900.0));
  float ds = length(d - uSunDir);
  float rS = 0.0095;
  float disc = 1.0 - smoothstep(rS - aa, rS + aa, ds);
  c += uSunCol * disc * (6.0 - 2.2 * ds / rS) * (rS * rS) / ((rS + spread) * (rS + spread));
  // moon
  float mm = max(dot(d, uMoonDir), 0.0);
  c += uMoonCol * (0.03 * pow(mm, 12.0) + 0.1 * pow(mm, 260.0));
  float dm = length(d - uMoonDir);
  float rM = 0.0082;
  float mdisc = 1.0 - smoothstep(rM - aa, rM + aa, dm);
  float maria = 0.84 + 0.16 * vnoise((d.xy - uMoonDir.xy) * 900.0 + 4.0);
  c += uMoonCol * mdisc * 2.3 * maria * (rM * rM) / ((rM + spread) * (rM + spread));
  return c;
}

/* display transform: soft shoulder, deep vignette, gamma, static print grain */
vec3 displayOut(vec3 c) {
  vec2 fc = gl_FragCoord.xy;
  vec2 q = (fc - 0.5 * uRes) / uRes.y;
  c = c / (1.0 + c * 0.24);
  c *= mix(1.0, 0.72, smoothstep(0.32, 1.15, length(q * vec2(0.78, 1.06))));
  c = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
  // matte print grain: fine pixel grain + a softer 2-px tooth, luma only,
  // strongest in the mid-darks, fixed to the screen (never animates)
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  float gr = (hash12(fc) - 0.5) + 0.55 * (hash12(floor(fc * 0.5) + 41.7) - 0.5);
  c += gr * (2.6 / 255.0) * (0.55 + 1.8 * l * (1.0 - l));
  c += (hash12(fc * 1.37 + 19.1) - 0.5) * (0.8 / 255.0);
  return c;
}
`,RN=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`,CN=`
${r0}
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyColor(d, 0.0, 1.0);
  gl_FragColor = vec4(displayOut(c), 1.0);
}
`,B_=`
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vNL;
void main() {
  vL = position;
  vNL = normal;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,H_=`
${r0}
uniform sampler2D uStone;
uniform float uLitY;
varying vec3 vW;
varying vec3 vN;
varying vec3 vL;
varying vec3 vNL;

// cool, diffuse sky key from the open sky behind the viewer (front-left)
const vec3 KEY_DIR = vec3(-0.6337, 0.2945, 0.7153);

void main() {
  vec3 N = normalize(vN);
  vec3 P = vW;
  vec3 V = normalize(cameraPosition - vW);
  float dist = length(cameraPosition - vW);
#ifdef MIRROR
  // shade the mirrored copy as the original seen from the mirror camera
  N.y = -N.y;
  V.y = -V.y;
  P.y = -P.y;
  // only what stands above the sea is reflected
  if (P.y < 0.0) discard;
#endif

  // honed micro relief: restrained, planar per face (faces are flat)
  vec3 nl = normalize(vNL);
  vec2 tl = normalize(vec2(-nl.z, nl.x) + vec2(1e-4, 0.0));
  vec2 uv = abs(nl.y) > 0.9 ? vL.xz : vec2(dot(vL.xz, tl), vL.y);
  vec4 st = texture2D(uStone, uv * 0.13);
  vec4 st2 = texture2D(uStone, uv * 0.47 + vec2(0.37, 0.11));
  vec2 sl = (st.xy * 2.0 - 1.0) * 0.6 + (st2.xy * 2.0 - 1.0) * 0.4;
  vec3 T = normalize(vec3(-N.z, 0.0, N.x) + vec3(1e-4, 0.0, 0.0));
  vec3 B = normalize(cross(N, T));
  N = normalize(N + (T * sl.x + B * sl.y) * 0.06);

  float mott = st.a * 0.7 + st2.a * 0.3;
  float alb = 0.13 * (0.86 + 0.28 * mott);
  float y = P.y;
  float ao = mix(0.72, 1.0, smoothstep(-0.2, 2.6, y)) * mix(0.9, 1.0, st.b);

  // low ambient sky: the shadow face sinks into velvet black
  vec3 irr = skyEnv(normalize(N + vec3(0.0, 0.42, 0.0))) * 0.4;
  // the key: one face takes the cool sky light, the other falls away →
  // one crisp vertical ridge down the middle of the stone
  float kd = max(dot(N, KEY_DIR), 0.0);
  irr += (uHor * 1.5 + uZen * 0.6 + uMoonCol * 0.05) * kd * mix(1.0, 0.9, smoothstep(4.0, 20.0, y));
  // a breath of light bounced off the sea at the foot
  irr += (uHor * 0.5 + uWarm * 0.08) * exp(-max(y, 0.0) / 1.6) * 0.2;
  vec3 col = alb * irr * ao;

  // first light: warm, wraps onto the other face and slides down from the apex
  vec3 sunL = normalize(vec3(uSunDir.x + 0.75, max(uSunDir.y, 0.0) + 0.22, uSunDir.z + 1.05));
  float lit = smoothstep(uLitY - 2.2, uLitY + 2.2, y);
  col += alb * uSunCol * max(dot(N, sunL), 0.0) * lit * 0.7;
  // moon (stopwatch): silver on the same face
  vec3 moonL = normalize(vec3(uMoonDir.x + 0.75, max(uMoonDir.y, 0.0) + 0.22, uMoonDir.z + 1.05));
  col += alb * uMoonCol * max(dot(N, moonL), 0.0) * 0.5;

  // honed-surface sky reflection (matte: weak)
  vec3 R = reflect(-V, N);
  float cosv = clamp(dot(N, V), 0.0, 1.0);
  float F = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
  col += skyEnv(R) * F * mix(0.38, 0.62, mott) * ao;
  vec3 H = normalize(sunL + V);
  col += uSunCol * pow(max(dot(N, H), 0.0), 60.0) * 0.18 * lit * F;

  // aerial perspective (light: keep the stone dark and sculpted)
  float fog = 1.0 - exp(-dist * 0.0007);
  col = mix(col, uHaze, 0.015 + 0.8 * fog);

#ifdef MIRROR
  gl_FragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
#else
  gl_FragColor = vec4(displayOut(col), 1.0);
#endif
}
`,NN=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,DN=`
${r0}
uniform sampler2D uRipple;
uniform sampler2D uRefl;
uniform vec4 uWater;   // x water clock, y wind, z swell, w contact rings
uniform vec4 uMono;    // obelisk x, z, half width, half depth
uniform vec2 uMonoRot; // cos / sin of yaw
uniform float uF;      // focal length (screen-height units)
varying vec3 vW;

// ripple coordinates stretched along x: crests run parallel to the sea line
const float AX = 0.22;

vec2 slopeAt(vec2 uv) {
  return texture2D(uRipple, uv).xy * 2.0 - 1.0;
}

void main() {
  vec3 toP = vW - cameraPosition;
  float dist = length(toP);
  vec3 V = toP / dist;
  float dy = max(-V.y, 0.004);
  // world size of one pixel on the water along the view direction
  float fw = dist * uPixAng / dy;

  float t = uWater.x;
  float wind = uWater.y;
  float swell = uWater.z;
  vec2 p = vW.xz;
  vec2 pa = vec2(p.x * AX, p.y);

  // near-still glass: long, low undulations, band-limited (mipmapped)
  float l1 = exp(-fw * 0.4);
  float l2 = exp(-fw * 1.1);
  float l3 = exp(-fw * 0.05);
  vec2 s1 = slopeAt(pa * 0.1 + t * vec2(0.003, 0.012));
  vec2 s2 = slopeAt(mat2(0.94, -0.34, 0.34, 0.94) * pa * 0.29 + t * vec2(-0.006, 0.021));
  vec2 s3 = slopeAt(pa * 0.026 + t * vec2(0.001, 0.0045));
  float a1 = 0.002 + 0.013 * wind;
  float a2 = 0.0015 + 0.009 * wind;
  float a3 = 0.007 * swell;
  vec2 g = s1 * a1 * l1 + s2 * a2 * l2 + s3 * a3 * l3;
  g.x *= AX;
  float rough = a1 * (1.0 - l1) + a2 * (1.0 - l2) + a3 * (1.0 - l3) * 0.5;

  // stone footprint (rotated box SDF in the water plane)
  vec2 rel = p - uMono.xy;
  vec2 lp = vec2(rel.x * uMonoRot.x - rel.y * uMonoRot.y, rel.x * uMonoRot.y + rel.y * uMonoRot.x);
  vec2 qd = abs(lp) - uMono.zw;
  float dB = max(length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0), 0.0);
  // very slow, very faint rings leaving the stone
  vec2 rdir = normalize(rel + vec2(1e-4, 0.0));
  float ring = sin(dB * 3.2 - t * 1.4) * exp(-dB * 0.22) * uWater.w * l1;
  g += rdir * ring;

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));

  // reflected direction (flat mirror R0 and rippled R)
  vec3 R = reflect(V, n);
  R.y = abs(R.y);
  vec3 R0 = vec3(V.x, -V.y, V.z);

  // sky: unresolved micro-slope tilts reflections up → crisp, slightly darker sea line
  vec3 dS = normalize(vec3(R.x, R.y + 0.002 + rough * 0.25, R.z));
  float spread = 0.0002 + rough * 0.4 + wind * 0.0012;
  vec3 skyR = skyColor(dS, spread, uStar.w);

  // mirrored stone: straight, dissolving softly as it sinks into the dark sea
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 o = uF * (R.xy / max(-R.z, 0.05) - R0.xy / max(-R0.z, 0.05));
  float kD = clamp((dB + 0.15) / 7.0, 0.0, 1.0);
  vec2 off = vec2(o.x * uRes.y / uRes.x, -o.y) * kD;
  float soft = smoothstep(0.0, 45.0, dB);
  float sv = (0.0006 + rough * 0.2 + wind * 0.003 + 0.0075 * soft) * (0.25 + 0.75 * kD);
  float sh = (0.0004 + 0.0022 * soft) * uRes.y / uRes.x;
  vec4 m = texture2D(uRefl, uv + off) * 0.32
         + (texture2D(uRefl, uv + off + vec2(0.0, sv)) + texture2D(uRefl, uv + off - vec2(0.0, sv))) * 0.22
         + (texture2D(uRefl, uv + off + vec2(sh, 0.0)) + texture2D(uRefl, uv + off - vec2(sh, 0.0))) * 0.12;
  vec3 mLin = pow(max(m.rgb, vec3(0.0)), vec3(2.2));
  vec3 refl = skyR * (1.0 - m.a) + mLin;

  // Fresnel over a dark, shallow sea body
  float cosi = clamp(dot(-V, n), 0.0, 1.0);
  float F = 0.02 + 0.98 * pow(1.0 - cosi, 5.0);
  vec3 body = uAmb * vec3(0.05, 0.085, 0.1);
  float bed = 0.86 + 0.28 * vnoise(p * 0.25 + n.xz * 2.0);
  body *= mix(1.0, bed, exp(-fw * 3.0));
  vec3 col = mix(body, refl, F);

  // sun / moon glitter paths (narrow on calm water)
  float shg = 0.00008 + 0.0008 * wind + rough * rough * 1.5;
  float svg = shg * 25.0 + 0.002;
  vec2 dSun = vec2(R.x / max(-R.z, 0.05) - uSunDir.x / max(-uSunDir.z, 0.05), R.y - uSunDir.y);
  col += uSunCol * 0.45 * exp(-dSun.x * dSun.x / shg - dSun.y * dSun.y / svg);
  vec2 dMoon = vec2(R.x / max(-R.z, 0.05) - uMoonDir.x / max(-uMoonDir.z, 0.05), R.y - uMoonDir.y);
  col += uMoonCol * 0.3 * exp(-dMoon.x * dMoon.x / (shg * 0.8) - dMoon.y * dMoon.y / (svg * 0.8));

  // the water hugging the stone is a touch darker (its shadow / wet shade)
  col *= 1.0 - 0.2 * exp(-dB / 1.4);

  // light lying on the water: one soft line at the stone's foot running right,
  // broken into hair-fine horizontal glints, + a thin contact glow at the base
  vec3 sheenCol = uWarm * 0.55 + uHor * 0.5 + uMoonCol * 0.12;
  float along = rel.x;
  float reach = exp(-max(along, 0.0) / 24.0) * exp(min(along, 0.0) / 4.0) * (0.45 + 0.55 * smoothstep(-2.0, 1.5, along));
  float thin = exp(-rel.y * rel.y / 72.0);
  float brk = 0.5 + 0.5 * vnoise(vec2(p.x * 0.3 + t * 0.03, p.y * 1.4));
  col += sheenCol * reach * thin * brk * 0.42 * uBreath;
  col += sheenCol * 0.14 * exp(-dB / 0.5);

  // a faint silver-gold whisper just under the sea line
  float brk2 = 0.6 + 0.4 * vnoise(vec2(p.x * 0.004, dy * 900.0));
  col += (uWarm * 0.06 + uHor * 0.02) * exp(-dy * 260.0) * brk2 * uBreath;

  // distance haze into the sea line (light: keep the horizon crisp)
  col = mix(col, uHaze, (1.0 - exp(-dist * 0.0011)) * 0.35);

  gl_FragColor = vec4(displayOut(col), 1.0);
}
`;function G_(r,e,i,s){return[[r,s,-e+i],[r,s,e-i],[r-i,s,e],[-r+i,s,e],[-r,s,e-i],[-r,s,-e+i],[-r+i,s,-e],[r-i,s,-e]]}function LN(r){const e=[],i=[],s=(g,x,y,E)=>{const T=x[0]-g[0],S=x[1]-g[1],_=x[2]-g[2],A=y[0]-g[0],P=y[1]-g[1],R=y[2]-g[2];let z=S*R-_*P,L=_*A-T*R,w=T*P-S*A;const N=Math.hypot(z,L,w);if(N<1e-9)return;z/=N,L/=N,w/=N;let Y=x,G=y;z*E[0]+L*E[1]+w*E[2]<0&&(Y=y,G=x,z=-z,L=-L,w=-w),e.push(...g,...Y,...G);for(let V=0;V<3;V++)i.push(z,L,w)},l=(g,x,y,E,T)=>{s(g,x,y,T),s(g,y,E,T)},u=(g,x,y=0)=>[(g[0]+x[0])/2,y,(g[2]+x[2])/2],d=r.chamfer*(r.hwT/r.hwB),h=G_(r.hwB,r.hdB,r.chamfer,r.bottom),m=G_(r.hwT,r.hdT,d,r.shaftTop);for(let g=0;g<8;g++){const x=(g+1)%8;l(h[g],h[x],m[x],m[g],u(h[g],h[x]))}let p=m;if(r.apex!==null){const g=[0,r.apex,0];for(let x=0;x<8;x++){const y=(x+1)%8;s(p[x],p[y],g,u(p[x],p[y],.3))}}else{const g=[0,r.shaftTop,0];for(let x=0;x<8;x++)s(p[x],p[(x+1)%8],g,[0,1,0])}const v=new rs;return v.setAttribute("position",new vi(e,3)),v.setAttribute("normal",new vi(i,3)),v.computeBoundingSphere(),v}const Ql=20,Hs={hwB:.8,hdB:.8,hwT:.5,hdT:.5,chamfer:.026,bottom:-1.4,shaftTop:18.7,apex:Ql};function o0(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function hS(r,e,i){const s=new Ky(r,e,e,ia,xi);return s.wrapS=Kl,s.wrapT=Kl,s.magFilter=li,s.minFilter=is,s.generateMipmaps=!0,s.anisotropy=i,s.colorSpace=es,s.needsUpdate=!0,s}function UN(r){const i=o0(1514),s=[];for(let p=0;p<34;p++){const v=2.5+Math.pow(i(),1.7)*21,g=Math.PI/2+(i()-.5)*2.2;let x=Math.round(Math.cos(g)*v),y=Math.round(Math.sin(g)*v);x===0&&y===0&&(y=3),i()<.5&&(x=-x,y=-y);const E=Math.hypot(x,y);s.push({kx:x,ky:y,amp:Math.pow(E,-1.45),ph:i()*Math.PI*2})}const l=new Float32Array(256*256),u=new Float32Array(256*256);let d=1e-6;const h=Math.PI*2;for(let p=0;p<256;p++)for(let v=0;v<256;v++){let g=0,x=0;for(const E of s){const T=h*(E.kx*v+E.ky*p)/256+E.ph,S=Math.cos(T)+.22*Math.cos(2*T+.6);g+=E.amp*E.kx*S,x+=E.amp*E.ky*S}const y=p*256+v;l[y]=g,u[y]=x,d=Math.max(d,Math.abs(g),Math.abs(x))}const m=new Uint8Array(256*256*4);for(let p=0;p<256*256;p++)m[p*4]=Math.round(127.5+127*(l[p]/d)),m[p*4+1]=Math.round(127.5+127*(u[p]/d)),m[p*4+2]=128,m[p*4+3]=255;return hS(m,256,r)}function Op(r){const e=o0(r),i=new Float32Array(512*512);for(let s=0;s<i.length;s++)i[s]=e();return(s,l,u,d)=>{const h=Math.floor(s),m=Math.floor(l),p=s-h,v=l-m,g=p*p*(3-2*p),x=v*v*(3-2*v),y=(h%u+u)%u,E=(m%d+d)%d,T=(y+1)%u,S=(E+1)%d,_=i[E*512+y],A=i[E*512+T],P=i[S*512+y],R=i[S*512+T];return _+(A-_)*g+(P-_)*x+(_-A-P+R)*g*x}}function ON(r){const i=Op(11),s=Op(23),l=Op(37),u=o0(91),d=new Float32Array(256*256),h=new Float32Array(256*256);for(let v=0;v<256;v++)for(let g=0;g<256;g++){const x=g/256,y=v/256;let E=0,T=.5,S=0;for(let z=0,L=4;z<5;z++,L*=2)E+=T*i(x*L,y*L,L,L),S+=T,T*=.55;E/=S;const _=Math.sin(Math.PI*2*(y*7+.35*s(x*4,y*4,4,4))),A=u();d[v*256+g]=E*.8+_*.05+A*.12;const P=s(x*6,y*6,6,6)*.6+s(x*16,y*16,16,16)*.4,R=l(x*48,y*3,48,3);h[v*256+g]=P*.55+R*.3+A*.15}const m=new Uint8Array(256*256*4),p=2.4;for(let v=0;v<256;v++)for(let g=0;g<256;g++){const x=(g+256-1)%256,y=(g+1)%256,E=(v+256-1)%256,T=(v+1)%256,S=(d[v*256+y]-d[v*256+x])*p,_=(d[T*256+g]-d[E*256+g])*p,A=(v*256+g)*4;m[A]=Math.round(127.5+127*Math.max(-1,Math.min(1,S))),m[A+1]=Math.round(127.5+127*Math.max(-1,Math.min(1,_))),m[A+2]=Math.round(255*Math.max(0,Math.min(1,d[v*256+g]))),m[A+3]=Math.round(255*Math.max(0,Math.min(1,h[v*256+g])))}return hS(m,256,r)}const jl=Math.PI/180,PN=.5*jl/60,Pp=1,k_=17,IN={zen:[.0016,.0027,.006],hor:[.0095,.0138,.022],warm:[.003,.003,.003]},V_={zen:[.0042,.0085,.0175],hor:[.074,.098,.132],warm:[.42,.35,.21]},zN={zen:[.02,.04,.085],hor:[.15,.165,.19],warm:[1.05,.62,.28]},Ip=.35,xf=(r,e,i)=>[hn(r[0],e[0],i),hn(r[1],e[1],i),hn(r[2],e[2],i)],_r=(r,e)=>[r[0]*e,r[1]*e,r[2]*e],zp=(r,e)=>[r[0]+e[0],r[1]+e[1],r[2]+e[2]],FN=r=>{const e=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/e,r[1]/e,r[2]/e]};function Fp(r,e){return r<=Ip?xf(IN[e],V_[e],In(0,Ip,r)):xf(V_[e],zN[e],In(Ip,1,r))}function X_(r,e){const i=r/Math.max(1,e),s=In(.66,1.3,i),l=In(.45,.66,i),u=hn(1.22,1.55,s),d=hn(hn(.6,.585,l),.6,s),h=hn(hn(.4,.36,l),.235,s),m=hn(.034,.058,s),p=hn(hn(.4,.375,l),.33,s),v=d-h,g=Ql*u/(v+m),x=Ql*m/(v+m),y=.5-d,E=S=>(S-.5)*i,T=S=>.5-S;return{aspect:i,f:u,hY:y,camH:x,monoX:E(p)*g/u,monoZ:g,sunQx0:E(hn(.66,.6,s)),sunQx1:E(hn(.74,.68,s)),moonQx0:E(hn(.62,.62,s)),moonQx1:E(hn(.8,.8,s)),moonTop:T(hn(.3,.24,s))-y}}function En(r){return{value:r}}class BN{constructor(e,i,s){De(this,"renderer");De(this,"scene",new l_);De(this,"mirrorScene",new l_);De(this,"camera",new ea(36,1,1,6e4));De(this,"rt");De(this,"comp",X_(16,9));De(this,"size",new qe(1,1));De(this,"waterT",0);De(this,"clock",0);De(this,"lost",!1);De(this,"shared",{uZen:En(new At),uHor:En(new At),uWarm:En(new At),uSunDir:En(new At(0,-.2,-1)),uSunCol:En(new At),uMoonDir:En(new At(0,-.2,-1)),uMoonCol:En(new At),uAmb:En(new At),uHaze:En(new At),uStar:En(new mn),uCloud:En(new At),uBreath:En(1),uPixAng:En(.001),uRes:En(new qe(1,1))});De(this,"uLitY",En(Ql*1.1));De(this,"uWater",En(new mn));De(this,"uMono",En(new mn));De(this,"uMonoRot",En(new qe(Math.cos(Pp),Math.sin(Pp))));De(this,"uF",En(1.5));De(this,"sky");De(this,"water");De(this,"obelisk");De(this,"obeliskM");De(this,"disposables",[]);De(this,"onLost",()=>{this.lost=!0});De(this,"onRestored",()=>{this.lost=!1});this.canvas=e,this.eco=s,this.renderer=i,i.autoClear=!0;const l=Math.max(1,Math.min(8,i.capabilities.getMaxAnisotropy())),u=UN(l),d=ON(l);this.rt=new oa(1,1,{type:xi,samples:s?0:4,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});const h=this.shared,m=new ra({vertexShader:RN,fragmentShader:CN,uniforms:{...h},side:ci,depthTest:!1,depthWrite:!1}),p={...h,uStone:En(d),uLitY:this.uLitY},v=new ra({vertexShader:B_,fragmentShader:H_,uniforms:p}),g=new ra({vertexShader:B_,fragmentShader:H_,uniforms:p,defines:{MIRROR:""}}),x=new ra({vertexShader:NN,fragmentShader:DN,uniforms:{...h,uRipple:En(u),uRefl:En(this.rt.texture),uWater:this.uWater,uMono:this.uMono,uMonoRot:this.uMonoRot,uF:this.uF}}),y=new a0(1,64,32),E=new nc(1,1,1,1).rotateX(-Math.PI/2),T=LN(Hs);this.disposables.push(u,d,this.rt,m,v,g,x,y,E,T),this.sky=new sa(y,m),this.sky.scale.setScalar(100),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.water=new sa(E,x),this.water.scale.set(5e4,1,5e4),this.water.renderOrder=10,this.water.frustumCulled=!1;const S=new No,_=new No;_.scale.y=-1,this.obelisk=new sa(T,v),this.obeliskM=new sa(T,g);for(const A of[this.obelisk,this.obeliskM])A.rotation.y=Pp;S.add(this.obelisk),_.add(this.obeliskM),this.scene.add(this.sky,S,this.water),this.mirrorScene.add(_),e.addEventListener("webglcontextlost",this.onLost,!1),e.addEventListener("webglcontextrestored",this.onRestored,!1)}resize(e,i,s){let l=this.eco?Math.min(s,1.5):Math.min(s,2);const u=this.eco?21e5:44e5;e*i*l*l>u&&(l=Math.sqrt(u/(e*i))),this.renderer.setPixelRatio(l),this.renderer.setSize(Math.max(1,e),Math.max(1,i),!1),this.renderer.getDrawingBufferSize(this.size),this.rt.setSize(this.size.x,this.size.y),this.shared.uRes.value.copy(this.size);const d=this.comp=X_(e,i),h=this.camera;h.aspect=d.aspect,h.fov=2*Math.atan(.5/d.f)/jl,h.updateProjectionMatrix(),h.projectionMatrix.elements[9]=-2*d.hY,h.projectionMatrixInverse.copy(h.projectionMatrix).invert(),this.shared.uPixAng.value=1/(d.f*this.size.y),this.uF.value=d.f;for(const p of[this.obelisk,this.obeliskM])p.position.set(d.monoX,0,-d.monoZ);const m=(0-Hs.bottom)/(Hs.shaftTop-Hs.bottom);this.uMono.value.set(d.monoX,-d.monoZ,hn(Hs.hwB,Hs.hwT,m),hn(Hs.hdB,Hs.hdT,m))}render(e){if(this.lost)return;const i=this.comp,s=this.shared,l=e.stopwatch,u=sn(e.progress,0,1),d=-11+12.3*u+.8*e.finish,h=hn(d,-15.5,l),m=sn((h+18)/20,0,1),p=Math.atan(hn(i.sunQx0,i.sunQx1,u)/i.f),v=[Math.sin(p)*Math.cos(h*jl),Math.sin(h*jl),-Math.cos(p)*Math.cos(h*jl)],g=In(-9,1,h),x=xf([1,.36,.12],[1,.62,.32],In(-1,2.5,h)),y=_r(x,(.035+1.2*g*g)*(1+.3*e.finish)*(1-l)),E=Fp(m,"zen"),T=Fp(m,"hor"),S=Fp(m,"warm"),_=1-Math.exp(-Math.max(0,e.hours)*1.3),A=hn(-.03,i.moonTop,_),P=FN([hn(i.moonQx0,i.moonQx1,_),A,-i.f]),R=In(-.03,.02,A),z=_r([.7,.78,.92],.8*l*(.25+.75*R)),L=zp(zp(_r(xf(T,E,.45),.9),_r(z,.06)),_r(y,.1)),w=zp(_r(T,.92),_r(S,.05)),N=sn(e.idle*.3+e.run*.5+e.finish*.4,0,1)*(1-.85*e.pause),Y=.35+.65*(1-e.pause);this.waterT+=e.dt*(.2+.8*N)*(e.reduced?.3:1),this.waterT>1e4&&(this.waterT-=1e4),this.clock=(this.clock+e.dt)%(k_*1e3);const G=1+(e.reduced?.025:.05)*Math.sin(this.clock/k_*Math.PI*2),V=1-In(.12,.4,m),Z=(1-In(.08,.26,m))*(1-.5*R*l),q=1-In(.05,.45,N);s.uZen.value.set(...E),s.uHor.value.set(...T),s.uWarm.value.set(...S),s.uSunDir.value.set(...v),s.uSunCol.value.set(...y),s.uMoonDir.value.set(...P),s.uMoonCol.value.set(...z),s.uAmb.value.set(...L),s.uHaze.value.set(...w),s.uStar.value.set(V,Z,e.flow*PN,q),s.uCloud.value.set(e.flow*9e-4,0,0),s.uBreath.value=G,this.uWater.value.set(this.waterT,N,Y,.0012+.003*N),this.uLitY.value=hn(Ql*1.08,-2,In(-2.8,1,h));const H=this.camera;H.position.set(e.px*.6,i.camH-e.py*.12,0),H.updateMatrixWorld(),this.sky.position.copy(H.position),this.water.position.set(H.position.x,0,H.position.z);const K=this.renderer;K.setRenderTarget(this.rt),K.setClearColor(0,0),K.render(this.mirrorScene,H),K.setRenderTarget(null),K.setClearColor(329483,1),K.render(this.scene,H)}dispose(){this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored);for(const e of this.disposables)e.dispose();this.renderer.dispose()}}function HN(r,e){let i;try{i=new AN({canvas:r,antialias:!0,alpha:!1,depth:!0,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:e.eco?"low-power":"high-performance"})}catch(s){return console.warn("[focus] WebGL unavailable",s),null}return new BN(r,i,e.eco)}const GN="linear-gradient(180deg, #111922 0%, #1c2632 36%, #3b4755 56.5%, #9a917a 59.85%, #384350 60.15%, #1b232e 78%, #0c1118 100%)";function Ws(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}const Se=r=>{const e=parseInt(r.slice(1),16);return[e>>16&255,e>>8&255,e&255]},cn=(r,e=1)=>e>=1?`rgb(${r[0]},${r[1]},${r[2]})`:`rgba(${r[0]},${r[1]},${r[2]},${e.toFixed(3)})`,zt={sky:["#0f0d0c","#14110e","#1a1511","#201913","#271e16","#2f2319","#38291c","#43301f"].map(Se),water:["#241a12","#1d1610","#17110d","#120d0a","#0d0908","#0a0706"].map(Se),pyrL:Se("#30251c"),pyrR:Se("#2a2019"),pyrLine:Se("#251c16"),far:{body:Se("#251c16"),rim:Se("#2e231a"),dark:Se("#211913")},mid:{body:Se("#18130f"),rim:Se("#261c15"),dark:Se("#130f0c")},near:{body:Se("#0d0b09"),rim:Se("#1b1510"),dark:Se("#090807")},fig:Se("#060505"),figRim:Se("#2a1f17"),amber:Se("#f0a44a"),amberHi:Se("#ffd49a"),amberMid:Se("#c27a36"),amberDim:Se("#7d4e25"),amberFaint:Se("#4e331d"),ringOff:Se("#3b2a1d"),haze:Se("#4a3526"),glow:[255,170,82]},kN=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],pS=(r,e)=>(kN[(e&3)*4+(r&3)]+.5)/16;function An(r,e){const i=document.createElement("canvas");return i.width=Math.max(1,r),i.height=Math.max(1,e),i}function oi(r){const e=r.getContext("2d");if(!e)throw new Error("2d context unavailable");return e.imageSmoothingEnabled=!1,e}function vf(r,e,i,s){const l=Math.min(.9999,Math.max(0,e))*(r.length-1),u=Math.floor(l);return l-u>pS(i,s)?r[Math.min(r.length-1,u+1)]:r[u]}function j_(r,e){const i=An(r,r),s=i.getContext("2d"),l=r/2,u=s.createRadialGradient(l,l,0,l,l,l);return u.addColorStop(0,cn(e,1)),u.addColorStop(.18,cn(e,.55)),u.addColorStop(.45,cn(e,.18)),u.addColorStop(.75,cn(e,.05)),u.addColorStop(1,cn(e,0)),s.fillStyle=u,s.fillRect(0,0,r,r),i}function VN(r){const s=An(64,256),l=s.getContext("2d"),u=l.createImageData(64,256);for(let d=0;d<256;d++){const h=d/255,m=Math.min(1,h/.12)*Math.min(1,(1-h)/.06);for(let p=0;p<64;p++){const v=(p+.5)/64-.5,g=Math.exp(-(v*v)/.0025),x=Math.exp(-(v*v)/.03)*.35,y=Math.min(1,(g+x)*m),E=(d*64+p)*4;u.data[E]=r[0],u.data[E+1]=r[1],u.data[E+2]=r[2],u.data[E+3]=Math.round(y*255)}}return l.putImageData(u,0,0),s}const Zu=r=>r-Math.floor(r),sf=Math.PI*2,Ku=(r,e,i=0)=>.5+.5*Math.sin(r/Math.max(4,e)*sf+i),Gm=[["100","110","000","011","001"],["010","001","101","100","000"],["001","011","000","110","100"],["110","000","111","000","011"],["101","000","010","000","101"],["011","000","110","100","000"],["001","000","011","000","110"],["100","111","001","110","001"],["010","000","101","101","000"],["110","010","000","001","011"],["100","001","010","100","001"],["011","100","010","001","110"],["101","001","110","000","101"],["010","011","100","000","010"],["001","101","000","110","010"],["100","000","111","000","001"]],mS=["..........rK...........","........rKK321.........","......rKK32122110......",".....r3...000..........","..........0a3..........",".........r1233.........",".........41A234........","........r1122334.......","........411222344......",".......r1112222334.....",".......011122222334....",".......a.11222222334...",".......w.112222222334..","......w..411222222333..","......w..0112222334....",".....w...0112233.......","....W.....3101.........","...W......31.1.........","..W.......31.0.........",".g........31.0.........",".........30..0........."],XN=mS.length,jN=[[[21,13],[22,13],[20,14],[21,14]],[[21,12],[22,13],[21,13],[19,14],[20,14]],[[21,13],[20,14],[21,14],[22,14]]],WN=Se("#443428"),qN={0:Se("#0a0807"),1:Se("#191410"),2:Se("#2c221b"),3:Se("#443428"),4:Se("#5d4533"),K:Se("#6c4e36"),r:Se("#9b6c42")},YN={w:{c:zt.amberHi,a:.96,e:.82,core:!0},W:{c:zt.amber,a:.88,e:.62,core:!0},g:{c:zt.amberMid,a:.72,e:.42,core:!1},a:{c:zt.amber,a:.94,e:.76,core:!0},A:{c:zt.amberMid,a:.82,e:.42,core:!1}},ZN=[[1,-2],[0,-1],[2,-1],[1,0]];function W_(r){const e=new Map;let i=r,s=0,l=1-r;const u=(h,m)=>e.set(`${h},${m}`,[h,m]);for(;i>=s;)u(i,s),u(s,i),u(-s,i),u(-i,s),u(-i,-s),u(-s,-i),u(s,-i),u(i,-s),s++,l<0?l+=2*s+1:(i--,l+=2*(s-i)+1);const d=[...e.values()].map(([h,m])=>{let p=Math.atan2(h,-m);return p<0&&(p+=Math.PI*2),{x:h,y:m,a:p/(Math.PI*2)}});return d.sort((h,m)=>h.a-m.a),d}function KN(r){const e=[];for(let i=-r;i<=r;i++)for(let s=-r;s<=r;s++)s*s+i*i<=r*r+r*.6&&e.push([s,i]);return e}const Qa=520,Bp=64,$N=24;function QN(r,e,i){const s=Math.max(2,Math.min(8,Math.round(Math.min(r,e)/245))),l=Math.ceil(r/s),u=Math.ceil(e/s),d=Math.floor((r-l*s)/2),h=e-u*s,m=Math.floor(l/2),p=Math.round(Math.min(130,Math.max(60,u*.285))),v=u-p,g=12,x=Math.ceil(70*Math.max(1,i)/s),y=Math.max(x+g+8,40),E=Math.max(64,Math.min(100,v-(y+22))),T=v-E,S=24+Math.round(Math.min(72,Math.max(0,(u-250)*.35))),_=Math.max(y,T-S),A=l<340,P=A?x+Math.ceil(100*Math.max(1,i)/s):0;return{S:s,devW:r,devH:e,W:l,H:u,ox:d,oy:h,cx:m,horizon:v,waterH:p,pyrH:E,slope:1.5,apexY:T,ringY:_,R:g,impactY:v+4,M:10,safeTop:x,narrow:A,lineTop:P}}const JN=(r,e)=>!!r&&r.S===e.S&&r.W===e.W&&r.H===e.H&&r.devW===e.devW&&r.devH===e.devH;class t5{constructor(e,i,s){this.g=e,this.e=i,this.ox=s}rect(e,i,s,l,u,d=1){s<=0||l<=0||(this.g.fillStyle=cn(u,d),this.g.fillRect(Math.round(e)+this.ox,Math.round(i),s,l))}light(e,i,s,l=1,u=1,d=1){this.rect(e,i,u,d,s,l),this.e&&(this.e.fillStyle=cn(s,l),this.e.fillRect(Math.round(e)+this.ox,Math.round(i),u,d))}}const wn=(r,e,i)=>e+Math.floor(r()*(i-e+1)),e5=(r,e)=>{let i=r();for(const[s,l]of e){if(i<l)return s;i-=l}return e[e.length-1][0]};function n5(r){const e=Ws(r.seed),i=[];let s=-Qa;for(;s<Qa;){const l=wn(e,r.w[0],r.w[1]),u=wn(e,r.gap[0],r.gap[1]),d=e5(e,r.kinds),h=s+l/2,m=Math.round(r.env(Math.abs(h),e));if(r.exclude>0&&s+l>-r.exclude&&s<r.exclude){s=r.exclude+u;continue}i.push({x:s,w:l,h:m,kind:d}),s+=l+u}return i}function i5(r,e,i,s,l,u,d,h){const m=d.detail>=1?3:4,p=Math.max(0,Math.floor((s-1)/2));if(!(p<=0))for(let v=l+2;v<u-1;v+=m){const g=e()<d.winP,x=wn(e,0,p-1),y=wn(e,1,4);for(let E=0;E<p;E++){const T=i+1+E*2;if(T>=i+s-1)break;if(g&&E>=x&&E<x+y){const S=d.winCols[Math.floor(e()*d.winCols.length)],_=d.detail===2&&e()<.3?2:1;r.light(T,v,S,1,Math.min(_,i+s-1-T),1)}else e()<d.dynP&&h.push({x:T+r.ox,y:v,th:.04+e()*.92,c:d.winCols[Math.floor(e()*d.winCols.length)]})}}}function Hp(r,e,i,s,l,u,d){const h=u.pal;if(d||e()<.5){const m=i+wn(e,1,Math.max(1,s-2)),p=d?wn(e,10,24):wn(e,3,12);r.rect(m,l-p,1,p,h.body),e()<.6&&r.rect(m-1,l-p+2+wn(e,0,2),3,1,h.body),p>8&&e()<.4&&r.rect(m-1,l-Math.round(p/2),3,1,h.body),u.detail>=1&&e()<.55&&r.light(m,l-p-1,zt.amberDim,.8)}if(u.detail>=1&&s>=7&&e()<.35){const m=i+wn(e,1,s-5);r.rect(m,l-4,4,3,h.body),r.rect(m,l-4,4,1,h.rim),r.rect(m,l-1,1,1,h.body),r.rect(m+3,l-1,1,1,h.body)}if(s>=5&&e()<.35)for(let m=i;m<i+s;m+=2)r.rect(m,l-1,1,1,h.body);if(u.detail>=1&&s>=6&&e()<.22){const m=i+wn(e,0,s-3);r.rect(m,l-3,3,1,h.rim),r.rect(m+1,l-2,1,2,h.body)}}function rf(r,e,i,s,l,u){const d=s.pal,h=e.x+e.w/2<0,m=i-e.h;if(e.kind==="slant"){const E=Math.max(3,Math.round(e.w*.38)),T=e.x+e.w;for(let S=m;S<i;S++){const _=(S-m)/Math.max(1,e.h),A=Math.round(E+(e.w-E)*Math.min(1,_*1.25)),P=h?e.x:T-A;if(r.rect(P,S,A,1,d.body),r.rect(h?P+A-1:P,S,1,1,d.rim,.85),s.detail>=1&&(S-m)%6===4&&A>6){const R=Math.max(2,Math.round(A*(.25+l()*.35))),z=h?P+2:P+A-2-R;r.light(z,S,l()<.4?zt.amberMid:zt.amberDim,.75,R,1)}}r.rect(h?e.x:T-E,m,E,1,d.rim),Hp(r,l,h?e.x:T-E,E,m,s,!1);return}if(e.kind==="stack"){const E=Math.max(2,Math.round(e.w*.34)),T=e.x+Math.round((e.w-E)/2),S=wn(l,5,9);r.rect(T,m+S,E,e.h-S,d.body),r.rect(h?T+E-1:T,m+S,1,e.h-S,d.rim,.5),r.rect(e.x,m,e.w,S,d.body),r.rect(e.x,m,e.w,1,d.rim),r.rect(e.x+1,m+S,e.w-2,1,d.dark);for(let _=1;_<=3;_++)r.rect(T-_,m+S+_-1,1,1,d.body),r.rect(T+E-1+_,m+S+_-1,1,1,d.body);if(l()<.75){const _=wn(l,2,Math.max(2,e.w-4)),A=e.x+wn(l,1,Math.max(1,e.w-_-1));r.light(A,m+Math.floor(S/2),l()<.5?zt.amberMid:zt.amberDim,.9,_,1)}s.detail>=1&&l()<.6&&r.rect(T+E+1,m+S+4,1,e.h-S-4,d.dark),Hp(r,l,e.x,e.w,m,s,!1);return}let p=e.x,v=e.w,g=i,x=e.h;const y=e.kind==="spire"?1:1+(l()<.55?1:0)+(l()<.25?1:0);for(let E=0;E<y&&v>=3&&x>0;E++){const T=E===y-1?x:Math.max(4,Math.round(x*(.5+l()*.25))),S=g-T;if(r.rect(p,S,v,T,d.body),r.rect(p,S,v,1,d.rim),r.rect(h?p+v-1:p,S,1,T,d.rim,.5),s.detail>=1){for(let _=S+wn(l,4,7);_<g-2;_+=wn(l,7,12))r.rect(p+1,_,v-2,1,d.dark);v>=8&&l()<.45&&r.rect(p+wn(l,2,v-3),S+2,1,T-2,d.dark)}if(i5(r,l,p,v,S,g,s,u),s.detail>=1){const _=wn(l,0,2);for(let A=0;A<_;A++){const P=S+wn(l,3,Math.max(3,T-4)),R=l()<.5;r.rect(R?p-2:p+v,P,2,2,d.body),r.rect(R?p-2:p+v,P,2,1,d.rim,.6)}l()<.35&&r.rect(h?p-1:p+v,S+wn(l,2,Math.max(2,T-6)),1,T,d.body)}if(x-=T,g=S,E<y-1){const _=1+Math.floor(l()*Math.max(1,v/5));p+=_,v-=_*2}}Hp(r,l,p,Math.max(1,v),g,s,e.kind==="spire")}function Gp(r,e,i){const s=r.W+r.M*2,l=r.horizon+1,u=An(s,l),d=An(s,l),h=new t5(oi(u),oi(d),r.cx+r.M),m=n5(e),p=Ws(e.seed*7+3),v=[],g=r.horizon;for(const x of m)rf(h,x,g,e,p,v);return i==null||i(h,p,m),{color:u,emit:d,dyn:v.filter(x=>x.x>=0&&x.x<s),par:e.par}}function Eo(r,e,i,s){const l=r.length,u=1,d=e?3:l*4-1,h=e?l*6-1:5,m=d+2+u*2,p=h+2+u*2,v=i?3:0,g=s?5:0,x=An(m+v*2,p+v*2+g),y=oi(x),E=v,T=v+g,S=(_,A,P,R=1)=>{y.fillStyle=cn(P,R),y.fillRect(_,A,1,1)};for(let _=1;_<m-1;_++)S(E+_,T,zt.amberMid,.9),S(E+_,T+p-1,zt.amberMid,.9);for(let _=1;_<p-1;_++)S(E,T+_,zt.amberMid,.9),S(E+m-1,T+_,zt.amberMid,.9);if(y.fillStyle=cn(zt.amberFaint,.35),y.fillRect(E+1,T+1,m-2,p-2),r.forEach((_,A)=>{const P=Gm[_%Gm.length],R=E+1+u+(e?0:A*4),z=T+1+u+(e?A*6:0);for(let L=0;L<5;L++)for(let w=0;w<3;w++)P[L][w]==="1"&&S(R+w,z+L,zt.amber,1)}),S(E+m+1,T+2,zt.amberDim,.7),S(E-2,T+p-3,zt.amberMid,.5),s||S(E+2+r[0]%Math.max(1,m-4),T+p+1,zt.amberFaint,.6),i&&(S(E+m+1,T-2,zt.amberMid,.9),S(E+m+2,T-3,zt.amberMid,.9),S(E+m-1,T-2,zt.amberMid,.9),S(E+m,T-3,zt.amberMid,.9),S(E-2,T+p+1,zt.amberMid,.9),S(E-3,T+p+2,zt.amberMid,.9),S(E,T+p+1,zt.amberMid,.9),S(E-1,T+p+2,zt.amberMid,.9)),s){const _=E+Math.floor(m/2);S(_,0,zt.amber,1),S(_,1,zt.amberMid,.9),S(_,2,zt.amberDim,.9),S(_-1,3,zt.amberDim,.9),S(_+1,3,zt.amberDim,.9),S(_,3,zt.amberDim,.9),S(_,4,zt.amberDim,.9)}return x}const of=(r,e,i)=>[Math.round(r[0]+(e[0]-r[0])*i),Math.round(r[1]+(e[1]-r[1])*i),Math.round(r[2]+(e[2]-r[2])*i)];function a5(r){const{W:e,H:i,cx:s,horizon:l,ringY:u,R:d}=r,h=An(e,i),m=oi(h),p=m.createImageData(e,i),v=p.data,g=Math.max(120,e*.42);for(let y=0;y<i;y++){const E=Math.min(1,Math.max(0,y/Math.max(1,l))),T=Math.pow(E,1.35)*.82,S=Math.max(0,(y-(l-130))/130);for(let _=0;_<e;_++){const A=(_-s)/g;let P=T+Math.exp(-A*A)*S*S*.2;const R=Math.hypot(_-s,y-u);R>d&&(P+=Math.exp(-((R-d)*(R-d))/120)*.09);const z=vf(zt.sky,P,_,y),L=(y*e+_)*4;v[L]=z[0],v[L+1]=z[1],v[L+2]=z[2],v[L+3]=255}}m.putImageData(p,0,0);const x=Ws(404);for(let y=0;y<70;y++){const E=Math.round((x()-.5)*2*Qa),T=40+Math.round(x()*560),S=x()<.25,_=s+E,A=l-T;_<0||_>=e||A<2||A>=l-30||Math.hypot(_-s,A-u)<d+10||(m.fillStyle=cn(S?zt.sky[7]:zt.sky[5]),m.fillRect(_,A,1,1))}m.fillStyle=cn(Se("#0a0807"));for(const[y,E]of KN(d-1))m.fillRect(s+y,u+E,1,1);return h}function s5(r){const{W:e,M:i,cx:s,horizon:l,apexY:u,pyrH:d,slope:h}=r,m=e+i*2,p=An(m,l+1),v=oi(p),g=s+i,x=["#3b2d22","#33271d","#2c2119","#272018"].map(Se),y=["#2f241b","#2a2019","#241b15","#211913"].map(Se),E=[],T=v.createImageData(m,l+1),S=T.data;for(let A=u;A<=l;A++){const P=A-u,R=Math.floor(P*h),z=g+Math.round(P*h*.3),L=P/d,w=P>3&&P%7===0;for(let N=g-R;N<=g+R;N++){if(N<0||N>=m)continue;let Y=N<=z?vf(x,L,N,A):vf(y,L,N,A);w&&(Y=of(Y,zt.pyrLine,.6)),(N===g-R||N===g+R)&&(Y=of(Y,Se("#45342a"),.55)),N===z&&P>1&&(Y=of(Y,Se("#3e2f24"),.5));const G=(A*m+N)*4;S[G]=Y[0],S[G+1]=Y[1],S[G+2]=Y[2],S[G+3]=255}E.push({x:g-R,y:A,t:L},{x:g+R,y:A,t:L})}v.putImageData(T,0,0);const _=[.34,.6].map(A=>{const P=u+Math.round(d*A),R=Math.floor((P-u)*h);return{y:P,x0:g-R+1,x1:g+R-1}});return{pyramid:p,ridge:E,bands:_}}function r5(r){const{W:e,waterH:i,horizon:s}=r,l=An(e,i),u=oi(l),d=u.createImageData(e,i),h=d.data,m=Math.max(4,Math.round(i*.24)),p=Se("#3f2b1c");for(let T=0;T<i;T++){const S=Math.pow(T/Math.max(1,i-1),.75),_=T>0&&T<m?(1-T/m)*.42:0;for(let A=0;A<e;A++){let P=T===0?Se("#33241a"):vf(zt.water,S,A,T+s);_>0&&pS(A,T+s)<_&&(P=of(P,p,.4));const R=(T*e+A)*4;h[R]=P[0],h[R+1]=P[1],h[R+2]=P[2],h[R+3]=255}}u.putImageData(d,0,0);const v=Ws(77);for(let T=0;T<Math.round(e/9);T++){const S=2+Math.floor(Math.pow(v(),1.6)*(i-4)),_=3+Math.floor(v()*16);u.fillStyle=cn(zt.sky[4],.55*(1-S/i)),u.fillRect(Math.floor(v()*e),S,_,1)}const g=Ws(78);for(let T=0;T<Math.round(e/14);T++){const S=1+Math.floor(g()*6),_=2+Math.floor(g()*4);u.fillStyle=cn(zt.amberFaint,.5*(1-S/7)),u.fillRect(Math.floor(g()*e),S,_,1)}const x=An(e,i),y=oi(x),E=Ws(131);for(let T=0;T<i;T++){const S=T/Math.max(1,i-1),_=.9-S*.45,A=(T%3===2?.45:1)*(1-S*.55);let P=-Math.floor(E()*8);for(;P<e;){const R=2+Math.floor(E()*(26-S*16));E()<_&&(y.fillStyle=`rgba(0,0,0,${(A*(.45+E()*.55)).toFixed(3)})`,y.fillRect(P,T,R,1)),P+=R+1+Math.floor(E()*(2+S*6))}}return{water:l,mask:x}}function o5(r){const e=a5(r),i=s5(r),s=Gp(r,{seed:11,pal:zt.far,env:(x,y)=>x<36?20+y()*16:y()<.1?70+y()*26:28+y()*36,exclude:0,w:[7,18],gap:[0,3],kinds:[["block",.8],["spire",.12],["stack",.08]],detail:0,winP:.12,dynP:.03,winCols:[zt.amberDim,zt.amberFaint,zt.amberFaint],par:1.5}),l=Gp(r,{seed:23,pal:zt.mid,env:(x,y)=>{if(x<44)return 16+y()*16;const E=Math.min(1,(x-44)/80),T=22+30*E,S=38+52*E;return T+y()*(S-T)},exclude:0,w:[8,20],gap:[0,4],kinds:[["block",.66],["slant",.1],["stack",.14],["spire",.1]],detail:1,winP:.2,dynP:.06,winCols:[zt.amber,zt.amberMid,zt.amberMid,zt.amberDim,zt.amberDim],par:3},(x,y,E)=>{const T=r.horizon;rf(x,{x:-36,w:20,h:56,kind:"slant"},T,c5,y,[]);for(let _=0;_<E.length-1;_++){const A=E[_],P=E[_+1],R=A.x+A.w,z=P.x-R,L=Math.min(A.h,P.h);if(z>0&&z<10&&L>18&&y()<.35){const w=T-wn(y,10,L-6);x.rect(R,w,z,2,zt.mid.body),x.rect(R,w,z,1,zt.mid.rim)}}const S=[[-300,300,T-66],[-180,40,T-47]];for(const[_,A,P]of S){const R=(A-_)/2,z=(_+A)/2;for(let L=_;L<=A;L++){const w=(L-z)/R,N=Math.round(P+9*(1-w*w));(L-_)%3!==2&&x.rect(L,N,1,1,Se("#1c1611")),(L-_)%47===23&&x.light(L,N+1,zt.amberDim,.85)}}x.rect(-67,T-37,1,37,zt.mid.body),x.rect(-68,T-37,3,1,zt.mid.rim)}),u={seed:37,pal:zt.near,env:(x,y)=>Math.min(150,84+Math.min(60,(x-72)*.45)+y()*34),exclude:72,w:[14,30],gap:[2,10],kinds:[["block",.7],["stack",.2],["slant",.1]],detail:2,winP:.16,dynP:.05,winCols:[zt.amber,zt.amberMid,zt.amberDim,zt.amberDim],par:5},d=Gp(r,u,(x,y)=>{const E=r.horizon;rf(x,{x:-118,w:28,h:132,kind:"block"},E,u,y,[]),rf(x,{x:92,w:24,h:104,kind:"block"},E,u,y,[]),x.rect(-90,E-108,3,1,zt.near.body),x.rect(-90,E-90,3,1,zt.near.body),x.rect(90,E-92,2,1,zt.near.body),x.rect(90,E-80,2,1,zt.near.body),x.rect(-Qa,E-3,Qa*2,3,zt.near.body),x.rect(-Qa,E-3,Qa*2,1,zt.near.rim);for(let T=-Qa+wn(y,4,12);T<Qa;T+=wn(y,14,30))T>54&&T<90||x.rect(T,E-5,1,2,zt.near.body)}),h=r5(r),m=Ws(919),p=x=>Array.from({length:x},()=>Math.floor(m()*Gm.length)),v=[{sprite:Eo(p(4),!0,!1,!0),wx:-88,up:118,layer:"near",period:9,phase:0},{sprite:Eo(p(4),!1,!0,!1),wx:27,up:87,layer:"mid",period:11,phase:2.1},{sprite:Eo(p(2),!0,!1,!1),wx:-70,up:52,layer:"mid",period:8,phase:4.2},{sprite:Eo(p(3),!0,!1,!1),wx:84,up:96,layer:"near",period:10,phase:1.3},{sprite:Eo(p(3),!1,!1,!1),wx:-176,up:70,layer:"near",period:12,phase:3.3},{sprite:Eo(p(2),!1,!0,!1),wx:150,up:46,layer:"near",period:9.5,phase:5.1}],g={x:Bp-4,w:$N,deckY:r.horizon-2,posts:[3,11,19].map(x=>Bp-4+x)};return{L:r,sky:e,...i,far:s,mid:l,near:d,...h,signs:v,ronin:{x:Bp,y:r.horizon-19},pier:g}}function l5(r,e){const i=zt.haze,s=r.createLinearGradient(0,0,0,e.horizon);s.addColorStop(0,cn(i,.35)),s.addColorStop(.7,cn(i,.9)),s.addColorStop(1,cn(i,.6));const l=r.createLinearGradient(0,e.horizon-72,0,e.horizon);l.addColorStop(0,cn(Se("#5a3d28"),0)),l.addColorStop(.6,cn(Se("#5a3d28"),.55)),l.addColorStop(1,cn(Se("#5a3d28"),.8));const u=r.createLinearGradient(0,e.horizon-40,0,e.horizon);return u.addColorStop(0,cn(Se("#7a4a26"),0)),u.addColorStop(1,cn(Se("#7a4a26"),1)),{high:s,low:l,glow:u}}const c5={pal:zt.mid,detail:1,winP:.2,dynP:0,winCols:[zt.amberMid,zt.amberDim]},u5="linear-gradient(180deg, #100e0c 0%, #1d1712 45%, #33251a 70%, #0c0a09 100%)",q_=[-52,64,-88,100,-31,37,-112,121,-70,82,-140,150,-165,176],f5=[.5,.36,.62,.44,.3,.55,.4,.66,.48,.34,.58,.42,.52,.38],d5=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,gS=[],xS=[],km=[],kp=jN.map(r=>r.map(([e,i])=>({x:e,y:i,c:WN})));mS.forEach((r,e)=>{let i=!0;for(let s=0;s<r.length;s++){const l=r[s];if(l===".")continue;const u=YN[l];if(u){xS.push({x:s,y:e,c:u.c,a:u.a,e:u.e,core:u.core});continue}const d=qN[l];d&&(gS.push({x:s,y:e,c:d}),i?km.push({x:s,y:e,w:.82}):l==="K"&&km.push({x:s,y:e,w:.42}),i=!1)}});const h5=[{up:96,from:.9,to:.34,period:34,travel:15,phase:.04},{up:57,from:.1,to:.56,period:46,travel:19,phase:.62}],p5=Se("#2f241a"),m5=Se("#16110d"),Y_=Se("#0e0b08"),Z_=Se("#261d16");function g5(r,e){const i=r.getContext("2d",{alpha:!1});if(!i)return null;const s=e.eco;let l=null,u=null,d=An(1,1),h=oi(d),m=An(1,1),p=oi(m),v=An(1,1),g=oi(v),x=An(1,1),y=oi(x),E=An(1,1),T=E.getContext("2d"),S=An(1,1),_=S.getContext("2d"),A=null,P=null,R=W_(12);const z=typeof T.filter=="string",L=j_(128,zt.glow),w=j_(128,Se("#6a5040")),N=VN(zt.glow),Y=Ws(555),G=Array.from({length:s?14:28},()=>({life:2.4+Y()*2.6,phase:Y(),vx:(Y()-.5)*(Y()<.3?16:7),vy:4+Y()*11,sway:.6+Y()*1.4,hot:Y()<.35}));let V=0,Z=!1;const q=(B,Q,j,rt,ht,Et=1,Bt=1)=>{ht<=.004||(B.fillStyle=cn(rt,Math.min(1,ht)),B.fillRect(Q,j,Et,Bt))},H=(B,Q,j,rt,ht=rt,Et=1,Bt=1)=>{q(h,B,Q,j,rt,Et,Bt),q(p,B,Q,j,ht,Et,Bt)};function K(B,Q,j){const rt=Math.max(1,Math.round(B*j)),ht=Math.max(1,Math.round(Q*j));r.width!==rt&&(r.width=rt),r.height!==ht&&(r.height=ht);const Et=QN(rt,ht,j);if(JN(u,Et)&&l)return;u=Et,l=o5(u),R=W_(u.R),d=An(u.W,u.H),h=oi(d),m=An(u.W,u.H),p=oi(m),v=An(u.W,u.waterH),g=oi(v),x=An(u.W,u.waterH),y=oi(x),E=An(Math.ceil(u.W/2),Math.ceil(u.H/2)),T=E.getContext("2d"),S=An(Math.ceil(u.W/4),Math.ceil(u.H/4)),_=S.getContext("2d"),A=l5(h,u);const Bt=Math.hypot(rt,ht)/2;P=i.createRadialGradient(rt/2,ht*.46,Bt*.35,rt/2,ht*.46,Bt*1.05),P.addColorStop(0,"rgba(6,5,4,0)"),P.addColorStop(1,"rgba(6,5,4,0.55)")}function W(B){if(!l||!u||!A)return;const Q=l,{W:j,H:rt,S:ht,cx:Et,horizon:Bt,ringY:O,R:J,impactY:bt,M:Ct,apexY:Dt}=u,wt=B.reduced?0:B.flow;B.status==="finished"?(Z||(V=B.reduced?6:0),V+=B.dt,Z=!0):(Z=!1,B.finish<.01?V=0:V+=B.dt);const Ht=sn(B.run+B.pause,0,1),vt=sn(B.stopwatch,0,1),Ft=1-vt,Vt=1-.4*B.pause,jt=sn(B.progress,0,1),ee=sn(B.finish,0,1),mt=Math.min(1,B.hours/2),lt=Math.max(Ft*jt*Ht+vt*mt*Ht,ee),It=ee*In(0,.5,V),Qt=d5(sn((V-.15)/1.5,0,1)),fe=V-1.55,de=It*(.9+.1*Ku(wt,6.5)),He=fe>0?1+.55*Math.exp(-fe/1.4)*In(0,.35,fe):1,$=tt=>Math.round(-B.px*tt),Ge=$(1);h.globalCompositeOperation="source-over",h.globalAlpha=1,p.globalCompositeOperation="source-over",p.globalAlpha=1,p.clearRect(0,0,j,rt),h.drawImage(Q.sky,0,0);const me=Math.min(q_.length,Math.ceil(B.sessions-.001));for(let tt=0;tt<me;tt++){const gt=sn(B.sessions-tt,0,1);if(gt<.01)continue;const yt=Et+q_[tt];if(yt<0||yt>=j)continue;const it=Math.round(hn(0,Math.max(u.safeTop+12,(Bt-40)*f5[tt]+(rt-Bt)*.05),1-Math.pow(1-gt,3))),dt=u.narrow?u.lineTop+tt%3*5:0;if(it<=dt+8)continue;const st=.3*gt*Vt,I=Math.max(8,u.safeTop*.8),at=h.createLinearGradient(0,dt,0,it);at.addColorStop(0,cn(zt.amberMid,0)),at.addColorStop(Math.min(.9,I/(it-dt)),cn(zt.amberMid,st*.35)),at.addColorStop(1,cn(zt.amberMid,st)),h.fillStyle=at,h.fillRect(yt,dt,1,it-dt),q(p,yt,it-6,zt.amberMid,st*.6,1,6),H(yt,it,zt.amber,.75*gt*Vt,.9*gt*Vt)}h.drawImage(Q.pyramid,Ge-Ct,0);{const tt=.05+.04*(1-B.idle);for(const gt of Q.ridge){const yt=sn((lt-(1-gt.t))*9,0,1),it=(tt+.26*yt*(1-ee)+.5*ee*sn(Qt*1.2-gt.t*.2,0,1))*Vt;it<.02||H(gt.x+Ge-Ct,gt.y,zt.amber,it*.8,it*.55)}for(const gt of Q.bands){const yt=(.05+.1*lt+.12*ee)*Vt;q(h,gt.x0+Ge-Ct,gt.y,zt.amberDim,yt,gt.x1-gt.x0+1,1),q(p,gt.x0+Ge-Ct,gt.y,zt.amberDim,yt*.5,gt.x1-gt.x0+1,1)}H(Et+Ge,Dt,zt.amberMid,(.35+.45*lt+.2*ee)*Vt)}h.globalAlpha=sn(.1+.16*B.idle+.18*B.pause-.05*lt,0,.5),h.fillStyle=A.high,h.fillRect(0,0,j,Bt),h.globalAlpha=1;{const tt=R.length,gt=(.42+.12*Ku(wt,7.5))*(1-Ht)*(1-ee),yt=Math.max(gt,.55*Ht,ee),it=.34*vt*Ht*(1-ee),dt=jt*tt,st=Math.floor(dt),I=Zu(B.hours)*tt;for(let at=0;at<tt;at++){const ct=R[at],Nt=Et+ct.x,Pt=O+ct.y;q(h,Nt,Pt,zt.ringOff,yt),gt>.01&&H(Nt,Pt,zt.amberDim,gt*.45,gt*.3);let Ut=sn(dt-at,0,1)*Ft*Ht;if(Ut=Math.max(Ut,it),vt>.01&&Ht>.01){let le=I-at;le<-1&&(le+=tt);const kt=le>=-1&&le<0?le+1:le>=0&&le<5?1-le/5:0;Ut=Math.max(Ut,kt*vt*Ht)}if(Ut=Math.max(Ut,ee)*Vt,Ut<.01)continue;const ne=Ft*Ht>.5&&at===st-1&&jt<.999||ee>.5;H(Nt,Pt,ne?zt.amberHi:zt.amber,Ut,Ut)}if(vt>.01&&Ht>.01){const at=Math.min(12,Math.floor(B.hours+1e-6));for(let ct=0;ct<at;ct++){const Nt=ct/12*sf,Pt=Et+Math.round(Math.sin(Nt)*(J+4)),Ut=O-Math.round(Math.cos(Nt)*(J+4));H(Pt,Ut,zt.amberMid,.75*vt*Ht*Vt,.5*vt*Ht*Vt)}}if(de>.01){const at=J-3;H(Et-at,O,zt.amberMid,.55*de,.6*de,at*2+1,1),H(Et-1,O-1,zt.amberHi,.8*de,1*de,3,3)}}const Jt=(tt,gt)=>{const yt=$(tt.par)-Ct;h.drawImage(tt.color,yt,0),p.globalAlpha=gt,p.drawImage(tt.emit,yt,0),p.globalAlpha=1;for(const it of tt.dyn){const dt=sn((lt*1.1-it.th)*7,0,1)*Vt;if(dt<.02)continue;const st=it.x+yt;st<0||st>=j||H(st,it.y,it.c,dt,dt)}return yt},Xt=(tt,gt)=>{for(const yt of Q.signs){if(yt.layer!==tt)continue;const it=(.7+.22*Ku(wt,yt.period,yt.phase))*Vt*(.9+.1*lt),dt=Et+Ct+yt.wx+gt,st=Bt-yt.up;h.globalAlpha=it,h.drawImage(yt.sprite,dt,st),p.globalAlpha=it*.9,p.drawImage(yt.sprite,dt,st)}h.globalAlpha=1,p.globalAlpha=1};if(Jt(Q.far,.6*Vt),h.globalAlpha=sn(.32+.12*B.pause+.08*B.idle,0,.6),h.fillStyle=A.low,h.fillRect(0,Bt-72,j,72),h.globalAlpha=1,!B.reduced)for(const tt of h5){const gt=tt.travel/tt.period,yt=Zu(wt/tt.period+tt.phase);if(yt>=gt)continue;const it=yt/gt,dt=Math.round(hn(tt.from*j,tt.to*j,it)),st=Bt-tt.up,at=.5*(In(0,.16,it)*(1-In(.78,1,it)))*Vt;if(at<.02)continue;const ct=tt.to>tt.from?-1:1;q(h,dt,st,zt.amberDim,at),q(h,dt,st-1,zt.amberFaint,at*.5),q(h,dt+ct,st,zt.amberFaint,at*.4),q(h,dt+ct*2,st,zt.amberFaint,at*.18),q(p,dt,st,zt.amberDim,at*.4)}const Re=Jt(Q.mid,.9*Vt);Xt("mid",Re),h.globalAlpha=(.12+.06*lt)*Vt,h.fillStyle=A.glow,h.fillRect(0,Bt-40,j,40),h.globalAlpha=1;const oe=Jt(Q.near,1*Vt);Xt("near",oe);{const tt=Et+Ct+Q.ronin.x+oe-3,gt=Q.pier.deckY-XN;for(const Nt of gS)q(h,tt+Nt.x,gt+Nt.y,Nt.c,1);const yt=Math.floor(Zu(wt/6)*kp.length)%kp.length;for(const Nt of kp[yt])q(h,tt+Nt.x,gt+Nt.y,Nt.c,1);const it=.86+.14*Ku(wt,8),dt=Math.max(.8+.2*lt,ee),st=ee>.5;for(const Nt of xS){const Pt=(Nt.core?dt:1)*it*Vt,Ut=Nt.core&&st&&Nt.c===zt.amber?zt.amberHi:Nt.c;H(tt+Nt.x,gt+Nt.y,Ut,Nt.a*Pt,Nt.e*Pt)}const I=Math.round(Math.sin(wt/9*sf)*.9),at=(.64+.18*lt)*it*Vt;for(const[Nt,Pt]of ZN)H(tt+Nt,gt+Pt+I,zt.amberMid,at,at*.65);const ct=(.12*lt+.52*de*In(0,.6,fe))*Vt;if(ct>.02)for(const Nt of km)H(tt+Nt.x,gt+Nt.y,zt.amberMid,ct*Nt.w,ct*Nt.w*.45)}const he=Math.round(hn(O,bt,Qt));if(de>.01){const tt=O+J+1;he>tt&&(H(Et,tt,zt.amberHi,.95*de,1*de,1,he-tt),H(Et-1,tt,zt.amber,.4*de,.55*de,1,he-tt),H(Et+1,tt,zt.amber,.4*de,.55*de,1,he-tt));const gt=u.safeTop+10,yt=Math.max(gt,O-J-Math.round((O-J-gt)*Qt)),it=O-J-1;if(it>yt){const dt=h.createLinearGradient(0,yt,0,it);dt.addColorStop(0,cn(zt.amber,0)),dt.addColorStop(1,cn(zt.amber,.7*de)),h.fillStyle=dt,h.fillRect(Et,yt,1,it-yt),p.fillStyle=dt,p.fillRect(Et,yt,1,it-yt)}}{const tt=u.waterH;g.globalCompositeOperation="source-over",y.globalCompositeOperation="source-over",g.clearRect(0,0,j,tt),y.clearRect(0,0,j,tt);for(let gt=0;gt<tt;gt++){const yt=Bt-1-Math.floor(gt*.82);if(yt<0)break;const it=Math.min(3,.35+gt*.04),dt=Math.round(Math.sin(gt*.73+wt*1.05)*it+Math.sin(gt*.21-wt*.55)*it*.6);g.drawImage(d,0,yt,j,1,dt,gt,j,1),y.drawImage(m,0,yt,j,1,dt,gt,j,1)}g.globalCompositeOperation="destination-in",g.drawImage(Q.mask,0,0),y.globalCompositeOperation="destination-in",y.drawImage(Q.mask,0,0),g.globalCompositeOperation="source-over",y.globalCompositeOperation="source-over",h.drawImage(Q.water,0,Bt),h.globalAlpha=.5,h.drawImage(v,0,Bt),h.globalCompositeOperation="lighter",h.globalAlpha=.55,h.drawImage(x,0,Bt),h.globalCompositeOperation="source-over",p.globalAlpha=.55,p.drawImage(x,0,Bt),h.globalAlpha=1,p.globalAlpha=1}{const tt=Q.pier,gt=Et+Ct+tt.x+oe;q(h,gt,tt.deckY,p5,Vt,tt.w,1),q(h,gt,tt.deckY+1,m5,Vt,tt.w,1),q(h,gt+1,tt.deckY+2,zt.fig,.78*Vt,tt.w-2,1);for(let dt=0;dt<tt.posts.length;dt++){const st=Et+Ct+tt.posts[dt]+oe;q(h,st,Bt+1,Y_,Vt,1,3),q(h,st,Bt+4,Y_,.55*Vt);const I=dt%2===0?1:-1;q(h,st+I,Bt+6,Z_,.34*Vt),q(h,st-I,Bt+9,Z_,.2*Vt)}const yt=Et+Ct+Q.ronin.x+oe+1,it=Math.round(Math.sin(wt*.7)*.6);q(h,yt-1+it,Bt+2,zt.amberMid,.3*Vt,2,1),q(h,yt+1-it,Bt+5,zt.amberFaint,.22*Vt),q(h,yt-2+it,Bt+8,zt.amberFaint,.14*Vt),q(p,yt-1+it,Bt+2,zt.amberMid,.18*Vt,2,1)}if(de>.01&&Qt>.98){const tt=de*In(0,.4,fe)*Math.min(1.4,He);H(Et,Bt,zt.amberHi,.9*tt,1*tt,1,bt-Bt+1);for(let gt=-4;gt<=4;gt++){const yt=Math.round((3.2-Math.abs(gt)*.7+Math.sin(wt*1.7+gt*1.9)*.8)*tt);if(yt<=0)continue;const it=(1-Math.abs(gt)/5.5)*tt;H(Et+gt,bt-yt+1,Math.abs(gt)<2?zt.amberHi:zt.amber,it*.85,it,1,yt)}if(H(Et-6,bt,zt.amberMid,.6*tt,.7*tt,13,1),!B.reduced)for(let yt=0;yt<3;yt++){const it=fe-yt*1.5333333333333332;if(it<0)continue;const dt=Zu(it/4.6),st=4+dt*36,I=st*.2,at=(1-dt)*(1-dt)*.45*tt,ct=Math.round(st*2.4);for(let Nt=0;Nt<ct;Nt++){if(Nt%3===2)continue;const Pt=Nt/ct*sf,Ut=Et+Math.round(Math.cos(Pt)*st),ne=bt+Math.round(Math.sin(Pt)*I);ne<Bt+1||H(Ut,ne,zt.amberMid,at,at*.8)}}if(fe>0)for(let gt=0;gt<G.length;gt++){const yt=G[gt],it=fe-yt.phase*yt.life*.7;if(it<0)continue;const dt=it%yt.life,st=dt/yt.life,I=Math.round(Et+yt.vx*dt+Math.sin(dt*1.3+gt)*yt.sway),at=Math.round(bt-1-yt.vy*dt+.6*dt*dt);if(at>bt+1)continue;const ct=Math.pow(1-st,1.4)*In(0,.12,st)*tt;H(I,at,yt.hot&&st<.45?zt.amberHi:zt.amber,ct*.9,ct)}}const F=u.ox,C=u.oy;i.globalCompositeOperation="source-over",i.globalAlpha=1,i.imageSmoothingEnabled=!1,i.drawImage(d,0,0,j,rt,F,C,j*ht,rt*ht);const pt=tt=>C+tt*ht,Gt=tt=>F+tt*ht;i.imageSmoothingEnabled=!0;{const tt=(.07+.05*B.idle+.07*B.pause)*(s?.8:1),gt=[[Bt-58,30,1.2,.9],[Bt-26,20,-.8,1.1],[Bt-6,12,.5,.8]],yt=j+240;for(let it=0;it<(s?2:3);it++){const[dt,st,I,at]=gt[it];for(let ct=0;ct<6;ct++){const Nt=((ct*97+it*53+wt*I*1.6)%yt+yt)%yt-120,Pt=150+ct*37%60;i.globalAlpha=tt*at*(.75+.25*Math.sin(ct*2.3+it)),i.drawImage(w,Math.round(Gt(Nt-Pt/2)),Math.round(pt(dt-st/2)),Math.round(Pt*ht),Math.round(st*ht))}}i.globalAlpha=1}i.globalCompositeOperation="lighter";{const tt=E.width,gt=E.height;if(T.globalCompositeOperation="copy",z&&(T.filter="blur(1.5px)"),T.imageSmoothingEnabled=!0,T.drawImage(m,0,0,j/2,rt/2),z&&(T.filter="none"),i.globalAlpha=.85,i.drawImage(E,0,0,tt,gt,F,C,tt*2*ht,gt*2*ht),!s){const yt=S.width,it=S.height;_.globalCompositeOperation="copy",z&&(_.filter="blur(3px)"),_.imageSmoothingEnabled=!0,_.drawImage(m,0,0,j/4,rt/4),z&&(_.filter="none"),i.globalAlpha=.6,i.drawImage(S,0,0,yt,it,F,C,yt*4*ht,it*4*ht)}}{const tt=(.06+.12*lt+.2*ee)*Vt,gt=J*7*ht;i.globalAlpha=tt,i.drawImage(L,Gt(Et+.5)-gt/2,pt(O+.5)-gt/2,gt,gt)}if(de>.01){const tt=pt(O-J-Math.round((O-J-u.safeTop-10)*Qt*.7)),gt=pt(he+3),yt=Gt(Et+.5);if(i.globalAlpha=.5*de,i.drawImage(N,yt-12*ht,tt,24*ht,gt-tt),i.globalAlpha=.18*de,i.drawImage(N,yt-48*ht,tt,96*ht,gt-tt),Qt>.98){const it=de*In(0,.5,fe)*He;i.globalAlpha=Math.min(1,.55*it),i.drawImage(L,yt-46*ht,pt(bt)-9*ht,92*ht,18*ht),i.globalAlpha=Math.min(1,.22*it),i.drawImage(L,yt-30*ht,pt(bt)-26*ht,60*ht,40*ht)}i.globalAlpha=.08*de,i.drawImage(L,yt-110*ht,pt(Dt+20)-70*ht,220*ht,140*ht)}i.globalCompositeOperation="source-over",i.globalAlpha=1,P&&(i.fillStyle=P,i.fillRect(0,0,r.width,r.height)),B.pause>.01&&(i.fillStyle=`rgba(8,6,5,${(.16*B.pause).toFixed(3)})`,i.fillRect(0,0,r.width,r.height))}return{resize:K,render:W,dispose(){l=null,u=null;for(const B of[d,m,v,x,E,S])B.width=1,B.height=1}}}const _f=[{id:"eclipse",name:"日蚀",title:"日蚀巨塔",backdrop:u5,ambient:{finished:"光柱落入水面 · 这一段完成了",paused:"雾沉下来 · 蚀环停在此刻",running:"蚀环正在闭合",stopwatch:"光点绕塔巡行"},create:g5},{id:"sea",name:"浅海",title:"无尽浅海与孤碑",backdrop:GN,create:HN}],vS="eclipse",_S="airdesk:focus_scene:v3";function x5(r){return _f.some(e=>e.id===r)}function Vm(r){return _f.find(e=>e.id===r)??_f[0]}function K_(r){return!!Vm(r).create}const v5=["idle","running","paused","finished"],_5={sea:"sea",a:"sea",1:"sea",eclipse:"eclipse",b:"eclipse",2:"eclipse",sanctum:"eclipse"};let wo;function l0(){if(wo!==void 0)return wo;if(typeof window>"u")return null;const r=new URLSearchParams(window.location.search),e=r.get("focusPreview"),i=r.get("focusState");if(e===null&&i===null)return wo=null,wo;const s=v5.includes(i)?i:null,l=(d,h)=>{const m=Number(r.get(d));return Number.isFinite(m)&&r.get(d)!==null?m:h},u=r.get("focusHours");return wo={scene:e?_5[e.toLowerCase()]??null:null,state:s,progress:Math.min(1,Math.max(0,l("focusProgress",.42))),hours:u!==null&&Number.isFinite(Number(u))?Math.min(48,Math.max(0,Number(u))):null,mode:r.get("focusMode")==="stopwatch"?"stopwatch":"countdown",minutes:Math.min(180,Math.max(1,Math.round(l("focusMin",25)))),sessions:Math.min(24,Math.max(0,Math.round(l("focusSessions",3)))),label:r.get("focusLabel"),ui:r.get("focusUi")!=="0",freeze:r.get("focusFreeze")==="1"},wo}function Vp(r,e){const i=Date.now();return Array.from({length:r},(s,l)=>({id:`preview-${l}`,label:e,mode:"countdown",durationMs:25*6e4,endedAt:i-(r-l)*40*6e4}))}function y5(r){const e=X.useMemo(l0,[]),i=!!(e!=null&&e.state),[s,l]=X.useState(()=>{const p=e,v=(p==null?void 0:p.label)||r.label||"专注",g=((p==null?void 0:p.minutes)??25)*6e4,x=(p==null?void 0:p.state)??"idle",y=(p==null?void 0:p.mode)??"countdown",E=x==="idle"?0:x==="finished"?g:Math.round(y==="stopwatch"?((p==null?void 0:p.hours)??(p==null?void 0:p.progress)??.4)*36e5:((p==null?void 0:p.progress)??.4)*g);return{status:x,mode:y,label:v,totalMs:g,elapsedMs:E,sessions:Vp((p==null?void 0:p.sessions)??3,v)}}),u=X.useRef(0),d=!!(e!=null&&e.freeze);if(X.useEffect(()=>{if(!i||d||s.status!=="running")return;u.current=Date.now();const p=window.setInterval(()=>{const v=Date.now(),g=v-u.current;u.current=v,l(x=>{if(x.status!=="running")return x;const y=x.elapsedMs+g;return x.mode==="countdown"&&y>=x.totalMs?{...x,status:"finished",elapsedMs:x.totalMs,sessions:[...x.sessions,...Vp(1,x.label)]}:{...x,elapsedMs:y}})},250);return()=>window.clearInterval(p)},[i,d,s.status]),!i)return r;const h=s.mode==="countdown"?Math.max(0,s.totalMs-s.elapsedMs):0,m=()=>l(p=>({...p,status:"idle",elapsedMs:0}));return{status:s.status,mode:s.mode,label:s.label,totalMs:s.totalMs,remainingMs:h,elapsedMs:s.elapsedMs,needsAttention:s.status==="finished",todaySessions:s.sessions,start:(p,v)=>l(g=>({...g,status:"running",mode:"countdown",label:v||g.label,totalMs:Math.round(Math.max(1/6,Math.min(180,p))*6e4),elapsedMs:0})),startStopwatch:p=>l(v=>({...v,status:"running",mode:"stopwatch",label:p||v.label,elapsedMs:0})),setLabel:p=>l(v=>({...v,label:p.trim().slice(0,16)||v.label})),setPresetMinutes:p=>l(v=>v.status==="idle"?{...v,mode:"countdown",totalMs:Math.max(1,Math.min(180,Math.round(p)))*6e4}:v),togglePause:()=>l(p=>p.status==="running"?{...p,status:"paused"}:p.status==="paused"?{...p,status:"running"}:p),finishSession:()=>l(p=>({...p,status:"idle",elapsedMs:0,sessions:p.elapsedMs>=6e4?[...p.sessions,...Vp(1,p.label)]:p.sessions})),reset:m,dismiss:m}}const S5=7,M5=6,b5=3,E5=1,w5={0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00010","00100","01000","11111"],3:["11111","00010","00100","00010","00001","10001","01110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["00110","01000","10000","11110","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00010","01100"]},T5=["0","1","0","0","0","1","0"],A5="linear-gradient(180deg, rgba(240,164,74,0) 0%, rgba(240,164,74,0.5) 24%, rgba(255,212,154,0.9) 50%, rgba(240,164,74,0.5) 76%, rgba(240,164,74,0) 100%)",R5={idle:{color:"rgba(240,164,74,0.62)",glow:"drop-shadow(0 0 5px rgba(240,164,74,0.16))",edgeOpacity:.42,edgeClass:""},running:{color:"rgba(255,218,170,0.97)",glow:"drop-shadow(0 0 8px rgba(240,164,74,0.34))",edgeOpacity:.9,edgeClass:"ad-fd-edge"},paused:{color:"rgba(184,164,144,0.5)",glow:"none",edgeOpacity:.3,edgeClass:""},finished:{color:"rgba(255,232,196,1)",glow:"drop-shadow(0 0 11px rgba(240,164,74,0.44))",edgeOpacity:.78,edgeClass:""}},C5={idle:{opacity:.74,glow:"none"},running:{opacity:.93,glow:"drop-shadow(0 0 10px rgba(196,216,255,0.16))"},paused:{opacity:.5,glow:"none"},finished:{opacity:.98,glow:"drop-shadow(0 0 12px rgba(255,228,194,0.24))"}},N5="linear-gradient(180deg, #ffffff 0%, #e9edf4 44%, #c3cad7 80%, #a8b1c0 100%)",D5="linear-gradient(180deg, #f5f8ff 0%, #dde5f2 44%, #b4bed1 80%, #98a3b7 100%)";function L5({text:r,unit:e,live:i}){const s=X.useMemo(()=>{let d=0;const h=[],m=[];for(const p of r)if(p===":")m.push(d+E5),d+=b5;else if(p===" ")d+=3;else{const v=w5[p];v&&h.push({x:d,rows:v}),d+=M5}return{digits:h,colons:m,width:Math.max(1,d-1)}},[r]),l=s.width*e,u=S5*e;return M.jsxs("svg",{"aria-hidden":!0,className:"block shrink-0",width:l,height:u,viewBox:`0 0 ${l} ${u}`,shapeRendering:"crispEdges",children:[M.jsx("g",{fill:"currentColor",children:s.digits.map(d=>d.rows.map((h,m)=>[...h].map((p,v)=>p==="1"?M.jsx("rect",{x:(d.x+v)*e,y:m*e,width:e,height:e},`d${d.x}-${v}-${m}`):null)))}),M.jsx("g",{fill:"currentColor",className:i?"ad-fd-colon":void 0,opacity:i?void 0:.82,children:s.colons.map(d=>T5.map((h,m)=>h==="1"?M.jsx("rect",{x:d*e,y:m*e,width:e,height:e},`c${d}-${m}`):null))})]})}function U5({value:r,scene:e,status:i,mode:s,className:l=""}){const u=i==="finished"?"ad-fd-settle":"",d=s==="stopwatch"&&i!=="idle";if(e==="eclipse"){const m=R5[i];return M.jsxs("span",{className:`relative inline-flex h-[30px] items-center ${u} ${l}`,style:{filter:m.glow},children:[M.jsx("span",{className:"sr-only",children:r}),M.jsx("span",{"aria-hidden":!0,className:"pointer-events-none absolute -left-3 top-1/2 h-[22px] w-[2px] -translate-y-1/2",style:{opacity:m.edgeOpacity},children:M.jsx("span",{className:`block h-full w-full ${d&&i==="running"?"ad-fd-travel":m.edgeClass}`,style:{background:A5,backgroundSize:"100% 260%",backgroundPosition:"50% 50%"}})}),M.jsx("span",{style:{color:m.color},className:"flex",children:M.jsx(L5,{text:r,unit:3,live:i==="running"})})]})}const h=C5[i];return M.jsx("span",{className:`inline-block tabular-nums ${u} ${l}`,style:{fontSize:30,fontWeight:200,lineHeight:1,letterSpacing:"0.012em",backgroundImage:d?D5:N5,WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent",opacity:h.opacity,filter:h.glow},children:r})}const O5={eclipse:{base:"group relative min-h-[44px] shrink-0 px-3 text-[12px] tracking-[0.34em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-25",plain:"text-[rgba(204,176,146,0.6)] hover:text-[rgba(255,214,164,0.95)]",strong:"text-[rgba(246,206,164,0.92)] hover:text-[rgba(255,238,212,1)]"},sea:{base:"group relative min-h-[44px] shrink-0 px-3 text-[12px] tracking-[0.3em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-25",plain:"text-[rgba(255,255,255,0.52)] hover:text-[rgba(255,255,255,0.86)]",strong:"text-[rgba(255,255,255,0.92)] hover:text-white"}},P5={eclipse:{label:"text-[rgba(216,192,168,0.66)] hover:text-[rgba(255,214,164,0.95)]",state:"text-[rgba(255,214,164,0.88)]",today:"text-[rgba(214,190,166,0.46)]",ambient:"text-[rgba(240,182,124,0.48)]",music:"text-[rgba(212,184,152,0.5)] hover:text-[rgba(255,216,170,0.94)]",musicOn:"text-[rgba(250,208,158,0.72)]"},sea:{label:"text-white/60 hover:text-white/85",state:"text-white/78",today:"text-white/48",ambient:"text-white/42",music:"text-white/45 hover:text-white/70",musicOn:"text-white/60"}};function I5({scene:r,variant:e,pulse:i}){const s="pointer-events-none absolute bottom-[9px] h-px";if(r==="eclipse"){const l=e==="dashed"?{backgroundImage:"repeating-linear-gradient(90deg, rgba(240,164,74,0.6) 0 2px, rgba(240,164,74,0) 2px 5px)"}:{background:"linear-gradient(90deg, rgba(240,164,74,0.16) 0%, rgba(255,212,154,0.66) 50%, rgba(240,164,74,0.16) 100%)"};return M.jsx("span",{"aria-hidden":!0,className:`${s} inset-x-2.5 ${i?"ad-fd-soft":""}`,style:l})}return M.jsx("span",{"aria-hidden":!0,className:`${s} left-1/2 w-3 -translate-x-1/2 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-5 ${i?"ad-fd-soft":""}`,style:{background:e==="dashed"?"repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0 2px, rgba(255,255,255,0) 2px 5px)":"rgba(255,255,255,0.46)"}})}function Gs({scene:r,kind:e="plain",underline:i="none",pulse:s=!1,className:l="",children:u,...d}){const h=O5[r];return M.jsxs("button",{type:"button",...d,className:`${h.base} ${h[e]} ${l}`,children:[M.jsx("span",{className:"relative z-10",children:u}),i!=="none"&&M.jsx(I5,{scene:r,variant:i,pulse:s})]})}function To({scene:r,className:e=""}){return M.jsx("span",{"aria-hidden":!0,className:`inline-block shrink-0 align-middle ${r==="eclipse"?"h-[3px] w-[3px] bg-[rgba(240,164,74,0.42)]":"h-[2px] w-[2px] rounded-full bg-[rgba(255,255,255,0.3)]"} ${e}`})}function z5({scene:r}){return M.jsx("span",{"aria-hidden":!0,className:`px-1 ${r==="eclipse"?"text-[rgba(240,164,74,0.22)]":"text-white/15"}`,children:"/"})}function F5({scene:r}){return M.jsx("span",{"aria-hidden":!0,className:`mx-2.5 h-3 w-px shrink-0 ${r==="eclipse"?"bg-[rgba(240,164,74,0.24)]":"bg-white/15"}`})}function B5({active:r,onPick:e}){const i=r==="eclipse";return M.jsx("div",{role:"radiogroup","aria-label":"专注场景",className:`flex items-center text-[11px] ${i?"tracking-[0.34em]":"tracking-[0.3em]"}`,children:_f.map((s,l)=>{const u=!!s.create,d=s.id===r;return M.jsxs("span",{className:"flex items-center",children:[l>0&&M.jsx("span",{className:i?"px-0.5 text-[rgba(240,164,74,0.22)]":"px-0.5 text-white/15",children:"/"}),M.jsxs("button",{type:"button",role:"radio","aria-checked":d,disabled:!u,title:u?s.title:`${s.title} · 即将开放`,onClick:()=>e(s.id),className:`relative flex min-h-[40px] items-center px-2.5 transition-colors duration-300 disabled:cursor-default ${i?d?"text-[rgba(255,214,164,0.95)]":u?"text-[rgba(206,180,152,0.36)] hover:text-[rgba(255,214,164,0.82)]":"text-[rgba(206,180,152,0.18)]":d?"text-white/85":u?"text-white/35":"text-white/18"}`,children:[i&&M.jsx("span",{"aria-hidden":!0,className:`mr-2 h-[3px] w-[3px] transition-opacity duration-500 ${d?"bg-[rgba(255,212,154,0.9)] opacity-100":"opacity-0"}`}),M.jsx("span",{children:s.name}),M.jsx("span",{"aria-hidden":!0,className:`absolute bottom-[6px] h-px transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${i?`left-2.5 right-2.5 ${d?"opacity-100":"opacity-0"}`:`left-1/2 -translate-x-1/2 ${d?"w-4 opacity-100":"w-0 opacity-0"}`}`,style:{background:i?"rgba(240,164,74,0.52)":"rgba(255,255,255,0.45)"}})]})]},s.id)})})}const Xm=[5,15,25,45,60,90,120,180],H5=["专注","学习","编码","阅读","写作","休息"],Ja=180,yS=Math.sqrt(Ja),Xp=36e5,G5=7e3,Bl=r=>(Math.sqrt(sn(r,1,Ja))-1)/(yS-1),k5=r=>{const e=1+sn(r,0,1)*(yS-1);return e*e};function V5(r){let e=Xm[0];for(const i of Xm)Math.abs(i-r)<Math.abs(e-r)&&(e=i);return Math.abs(e-r)<=Math.max(1.5,e*.06)?{m:e,snapped:!0}:{m:sn(Math.round(r),1,Ja),snapped:!1}}function jp(r){const e=Math.max(0,Math.floor(r)),i=Math.floor(e/3600),s=Math.floor(e%3600/60),l=String(e%60).padStart(2,"0");return i>0?`${i}:${String(s).padStart(2,"0")}:${l}`:`${String(s).padStart(2,"0")}:${l}`}function X5(){var e;const r=(e=l0())==null?void 0:e.scene;if(r)return r;try{const i=window.localStorage.getItem(_S);if(x5(i))return i}catch{}return vS}function j5(r,e){const i=e-88;return{w:r,h:e,narrow:r<480,rowY:i,railY:i-54}}function W5({pomodoro:r,media:e,visible:i,ecoMode:s,pureFocus:l,onOpenMusic:u}){const d=y5(r),h=X.useMemo(l0,[]),m=(h==null?void 0:h.ui)??!0,p=X.useRef(null),v=X.useRef(null),g=X.useRef(null),x=X.useRef(null),y=X.useRef(null),[E,T]=X.useState(null),[S,_]=X.useState(X5),A=K_(S)?S:vS,P=Vm(A),[R,z]=X.useState(!1),[L,w]=X.useState(d.mode),[N,Y]=X.useState(null),[G,V]=X.useState(!1),[Z,q]=X.useState(""),[H,K]=X.useState(!1),[W,B]=X.useState(0),Q=d.status,j=Q==="idle"?L:d.mode,rt=d.label||"专注",ht=N??sn(Math.round(d.totalMs/6e4),1,Ja),Et=Q==="idle"&&j==="countdown",Bt=d.todaySessions.length,O=X.useMemo(()=>Math.round(d.todaySessions.reduce((st,I)=>st+I.durationMs,0)/6e4),[d.todaySessions]),J=A==="eclipse",bt=P5[A],Ct=X.useRef({pomodoro:d,mode:j,sessions:Bt});Ct.current={pomodoro:d,mode:j,sessions:Bt};const Dt=X.useRef({ms:d.elapsedMs,at:performance.now()});X.useEffect(()=>{Dt.current={ms:d.elapsedMs,at:performance.now()}},[d.elapsedMs,d.status]);const wt=X.useRef({tx:0,ty:0}),Ht=X.useRef(!1),vt=X.useRef(null),Ft=()=>Math.min(window.devicePixelRatio||1,3);X.useEffect(()=>{const st=v.current,I=Vm(A);if(z(!1),!st||!I.create)return;let at=null;try{at=I.create(st,{eco:s})}catch(Nt){console.warn("[focus] scene init failed",Nt),at=null}x.current=at;const ct=y.current;return at&&ct&&at.resize(ct.w,ct.h,Ft()),()=>{at==null||at.dispose(),x.current===at&&(x.current=null)}},[A,s]),X.useEffect(()=>{const st=p.current;if(!st)return;const I=()=>{var Ut;const ct=st.clientWidth,Nt=st.clientHeight;if(!ct||!Nt)return;const Pt=j5(ct,Nt);y.current=Pt,T(Pt),(Ut=x.current)==null||Ut.resize(ct,Nt,Ft())};I();const at=new ResizeObserver(I);return at.observe(st),()=>at.disconnect()},[]),X.useEffect(()=>{if(!i)return;const st=window.matchMedia("(prefers-reduced-motion: reduce)"),I={p:0,hours:0,run:0,pause:0,finish:0,idle:1,sw:0,n:0,flow:0,px:0,py:0,init:!1};let at=0,ct=0,Nt=Dt.current.ms,Pt=!1;const Ut={time:0,dt:0,status:"idle",mode:"countdown",progress:0,hours:0,idle:1,run:0,pause:0,finish:0,stopwatch:0,sessions:0,flow:0,px:0,py:0,eco:s,reduced:!1},ne=_e=>{at=requestAnimationFrame(ne);const{pomodoro:Yt,mode:Pe,sessions:un}=Ct.current,rn=Yt.status,Ra=s?66:rn==="paused"?49:32.5;if(_e-ct<Ra)return;const gn=ct?sn((_e-ct)/1e3,0,.1):0;ct=_e;const Ca=x.current;if(!Ca)return;const _i=rn==="running",Na=Dt.current;let Xn=_i?Na.ms+sn(_e-Na.at,0,1e3):Na.ms;Pe==="countdown"&&Yt.totalMs>0&&(Xn=Math.min(Xn,Yt.totalMs)),_i&&(Xn=Math.max(Xn,Nt)),Nt=Xn;const la=rn==="finished"?1:rn==="idle"||Pe!=="countdown"?0:Yt.totalMs>0?sn(Xn/Yt.totalMs,0,1):0,ca=Pe==="stopwatch"&&rn!=="idle"?Xn/Xp:0,Xi=Pe==="stopwatch"?1:0;if(!I.init)I.p=la,I.hours=ca,I.sw=Xi,I.n=un,I.run=rn==="running"?1:0,I.pause=rn==="paused"?1:0,I.finish=rn==="finished"?1:0,I.idle=rn==="idle"?1:0,I.init=!0;else{const os=Math.abs(la-I.p)<.01;I.p=Sa(I.p,la,_i&&os?12:1.6,gn),I.hours=Sa(I.hours,ca,_i&&Math.abs(ca-I.hours)<.01?12:1.6,gn),I.sw=Sa(I.sw,Xi,1.2,gn),I.n=Sa(I.n,un,.9,gn),I.run=Sa(I.run,rn==="running"?1:0,1.4,gn),I.pause=Sa(I.pause,rn==="paused"?1:0,1.1,gn),I.finish=Sa(I.finish,rn==="finished"?1:0,.8,gn),I.idle=Sa(I.idle,rn==="idle"?1:0,1.4,gn)}I.flow+=gn*(1-I.pause),I.px=Sa(I.px,wt.current.tx,1.6,gn),I.py=Sa(I.py,wt.current.ty,1.6,gn),Ut.time=_e/1e3,Ut.dt=gn,Ut.status=rn,Ut.mode=Pe,Ut.progress=I.p,Ut.hours=I.hours,Ut.idle=I.idle,Ut.run=I.run,Ut.pause=I.pause,Ut.finish=I.finish,Ut.stopwatch=I.sw,Ut.sessions=I.n,Ut.flow=I.flow,Ut.px=I.px,Ut.py=I.py,Ut.reduced=st.matches,Ca.render(Ut),Pt||(Pt=!0,z(!0))},le=()=>{at||document.hidden||(ct=0,at=requestAnimationFrame(ne))},kt=()=>{cancelAnimationFrame(at),at=0},ie=()=>document.hidden?kt():le();return document.addEventListener("visibilitychange",ie),le(),()=>{kt(),document.removeEventListener("visibilitychange",ie)}},[i,s,A]);const Vt=X.useRef(0),jt=X.useCallback(()=>{K(!1),window.clearTimeout(Vt.current),Ct.current.pomodoro.status==="running"&&(Vt.current=window.setTimeout(()=>K(!0),G5))},[]);X.useEffect(()=>(jt(),()=>window.clearTimeout(Vt.current)),[Q,jt]),X.useEffect(()=>{G&&jt()},[G,jt]);const ee=H&&Q==="running"&&!G,mt=()=>{if(j==="stopwatch"){d.startStopwatch(rt);return}const st=rt==="休息"?"break":void 0;d.start(ht,rt,st)},lt=()=>{Q==="idle"?mt():Q==="finished"?d.dismiss():d.togglePause()},It=X.useRef(lt);It.current=lt;const Qt=X.useRef(!1),ve=X.useRef(0),fe=X.useRef(0),de=st=>{if(!K_(st)||st===S)return;const I=()=>{_(st);try{window.localStorage.setItem(_S,st)}catch{}};if(window.clearTimeout(ve.current),window.clearTimeout(fe.current),window.matchMedia("(prefers-reduced-motion: reduce)").matches){I();return}Qt.current=!0,B(1),ve.current=window.setTimeout(I,120),fe.current=window.setTimeout(()=>{Qt.current=!1,B(0)},620)};X.useEffect(()=>{if(!Qt.current||!R)return;Qt.current=!1;const st=window.setTimeout(()=>B(0),40);return()=>window.clearTimeout(st)},[R]),X.useEffect(()=>()=>{window.clearTimeout(ve.current),window.clearTimeout(fe.current)},[]),X.useEffect(()=>{if(!i)return;const st=I=>{const at=I.target;if(!(at&&(at.tagName==="INPUT"||at.tagName==="TEXTAREA"||at.isContentEditable))&&I.code==="Space"&&!I.repeat){if(at&&at.tagName==="BUTTON")return;I.preventDefault(),jt(),It.current()}};return window.addEventListener("keydown",st),()=>window.removeEventListener("keydown",st)},[i,jt]),X.useEffect(()=>{if(!i||Q!=="idle"||j!=="countdown")return;let st=0,I=null;const at=ct=>{if(ct.target instanceof HTMLInputElement)return;const Nt=ct.deltaY||ct.deltaX;if(Nt===0)return;ct.preventDefault();const Pt=I??sn(Math.round(Ct.current.pomodoro.totalMs/6e4),1,Ja);I=sn(Pt+(ct.shiftKey?5:1)*(Nt<0?1:-1),1,Ja),Y(I),window.clearTimeout(st),st=window.setTimeout(()=>{I!==null&&Ct.current.pomodoro.setPresetMinutes(I),I=null,Y(null)},500)};return window.addEventListener("wheel",at,{passive:!1}),()=>{window.removeEventListener("wheel",at),window.clearTimeout(st)}},[i,Q,j]);const He=st=>{const I=y.current;I&&((st.pointerType==="mouse"||st.buttons)&&(wt.current.tx=sn(st.clientX/I.w*2-1,-1,1),wt.current.ty=sn(st.clientY/I.h*2-1,-1,1)),st.pointerType==="mouse"&&H&&jt())},$=()=>jt(),Ge=st=>{st.pointerType!=="mouse"&&(wt.current={tx:0,ty:0})},me=st=>{var Nt,Pt;const I=(Nt=g.current)==null?void 0:Nt.getBoundingClientRect();if(!I)return;const{m:at,snapped:ct}=V5(k5((st-I.left)/Math.max(1,I.width)));at!==vt.current&&ct&&((Pt=navigator.vibrate)==null||Pt.call(navigator,8)),vt.current=at,Y(at)},Jt=st=>{st.stopPropagation(),st.currentTarget.setPointerCapture(st.pointerId),Ht.current=!0,me(st.clientX)},Xt=()=>{Ht.current&&(Ht.current=!1,vt.current!==null&&d.setPresetMinutes(vt.current),vt.current=null,Y(null))},Re=st=>{const I=st.trim();I&&d.setLabel(I),V(!1)},oe=Math.ceil(Math.max(0,d.totalMs-d.elapsedMs)/1e3),he=jp(Q==="finished"?d.totalMs/1e3:j==="countdown"?Q==="idle"?ht*60:oe:d.elapsedMs/1e3),F=Q==="finished"?"已完成":Q==="paused"?"已暂停":Q==="idle"?j==="stopwatch"?"正计时":"倒计时":j==="stopwatch"?"已专注":"剩余",C=P.ambient,pt=Q==="finished"?(C==null?void 0:C.finished)??"日出 · 这一段完成了":Q==="paused"?(C==null?void 0:C.paused)??"风停了 · 海面静止":Q==="running"?j==="stopwatch"?(C==null?void 0:C.stopwatch)??"夜海 · 月在升起":(C==null?void 0:C.running)??"黎明在靠近":"",Gt=(E==null?void 0:E.narrow)??!1,tt=Gt?64:14,gt=!l&&m,yt=!l&&e.isAvailable&&!!e.title,it="transition-opacity duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",dt=j==="stopwatch"&&Q!=="idle"&&d.elapsedMs>=Xp?Math.floor(d.elapsedMs/Xp)+1:null;return M.jsxs("div",{ref:p,className:"relative h-full w-full select-none overflow-hidden",style:{background:P.backdrop},onPointerMove:He,onPointerDown:$,onPointerUp:Ge,onPointerCancel:Ge,onPointerLeave:()=>wt.current={tx:0,ty:0},children:[M.jsx("canvas",{ref:v,"aria-hidden":!0,className:`pointer-events-none absolute inset-0 h-full w-full transition-opacity ease-out ${W>0?"duration-0":"duration-[1200ms]"} ${R?"opacity-100":"opacity-0"}`},`${A}-${s?"eco":"hq"}`),M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-black/40 via-black/12 to-transparent"}),M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute left-0 top-0 h-[200px] w-[380px] max-w-[85%] bg-[radial-gradient(ellipse_at_top_left,rgba(0,0,0,0.36),transparent_70%)]"}),M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-10 bg-[#0b0807] transition-opacity duration-[150ms] ease-out",style:{opacity:W}}),m&&M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:`absolute left-5 z-20 flex flex-col ${Gt?"max-w-[72%]":"max-w-[min(250px,40%)]"} ${it} ${ee?"opacity-55":"opacity-100"}`,style:{top:tt,textShadow:J?"0 1px 10px rgba(0,0,0,0.5)":"0 1px 10px rgba(0,0,0,0.38)"},children:[M.jsx(U5,{value:he,scene:A,status:Q,mode:j}),G?M.jsxs("div",{className:"mt-1 flex w-[min(300px,72vw)] flex-col gap-0.5",children:[M.jsx("input",{autoFocus:!0,value:Z,maxLength:16,onChange:st=>q(st.target.value),onBlur:()=>Re(Z),onKeyDown:st=>{st.key==="Enter"&&Re(Z),st.key==="Escape"&&V(!1)},className:"w-full border-b border-white/15 bg-transparent pb-1 text-[13px] tracking-[0.25em] text-white/85 caret-white/60 outline-none placeholder:text-white/25",placeholder:"此刻在做什么"}),M.jsx("div",{className:"-ml-2 flex flex-wrap items-center text-[11px] tracking-[0.25em] text-white/45",children:H5.map(st=>M.jsx("button",{type:"button",onMouseDown:I=>I.preventDefault(),onClick:()=>Re(st),className:"min-h-[36px] px-2 transition-colors hover:text-white/85",children:st},st))})]}):M.jsxs("button",{type:"button","aria-label":"编辑专注标签",onClick:()=>{q(d.label),V(!0)},className:`-ml-1 mt-2 flex min-h-[28px] items-center self-start truncate px-1 text-left text-[11px] tracking-[0.24em] transition-colors ${bt.label}`,children:[rt,M.jsx(To,{scene:A,className:"mx-2 opacity-80"}),M.jsx("span",{className:Q==="paused"||Q==="finished"?bt.state:"",children:F})]}),!G&&M.jsxs("div",{className:`mt-1 flex items-center text-[10px] tracking-[0.18em] ${bt.today}`,children:[M.jsxs("span",{children:["今日 ",Bt," 段"]}),O>0&&M.jsxs(M.Fragment,{children:[M.jsx(To,{scene:A,className:"mx-1.5 opacity-70"}),M.jsxs("span",{children:[O," 分钟"]})]}),dt!==null&&M.jsxs(M.Fragment,{children:[M.jsx(To,{scene:A,className:"mx-1.5 opacity-70"}),M.jsxs("span",{children:["第 ",dt," 小时"]})]})]}),!G&&pt&&M.jsx("div",{className:`mt-2 text-[10px] tracking-[0.3em] ${bt.ambient} ${it} ${ee?"opacity-0":""}`,children:pt}),!G&&yt&&M.jsxs("button",{type:"button",onClick:u,className:`-ml-1 mt-1 flex min-h-[32px] max-w-full items-center gap-2 self-start truncate px-1 text-[10px] tracking-[0.16em] transition-colors ${bt.music} ${it} ${ee?"opacity-0":""}`,children:[M.jsx("span",{className:e.isPlaying?bt.musicOn:"",children:"♪"}),M.jsx("span",{className:"truncate",children:e.artist?`${e.title} · ${e.artist}`:e.title})]})]}),gt&&M.jsx("div",{className:`absolute right-3 z-20 ${it} ${ee?"pointer-events-none opacity-0":"opacity-100"}`,style:{top:((E==null?void 0:E.w)??930)<700?Math.max(60,tt-4):8},children:M.jsx(B5,{active:A,onPick:de})}),E&&Et&&M.jsx("div",{onPointerDown:st=>st.stopPropagation(),className:"absolute left-1/2 z-20 w-[min(400px,78vw)] -translate-x-1/2 -translate-y-1/2",style:{top:E.railY},children:M.jsxs("div",{ref:g,onPointerDown:Jt,onPointerMove:st=>Ht.current&&me(st.clientX),onPointerUp:Xt,onPointerCancel:Xt,className:"relative h-11 w-full cursor-ew-resize touch-none",role:"slider",tabIndex:0,"aria-label":"专注时长（分钟）","aria-valuemin":1,"aria-valuemax":Ja,"aria-valuenow":ht,onKeyDown:st=>{const I=st.shiftKey?5:1;if(st.key==="ArrowRight"||st.key==="ArrowUp")d.setPresetMinutes(sn(ht+I,1,Ja));else if(st.key==="ArrowLeft"||st.key==="ArrowDown")d.setPresetMinutes(sn(ht-I,1,Ja));else return;st.preventDefault()},children:[M.jsx("div",{"aria-hidden":!0,className:`absolute inset-x-0 top-1/2 h-px -translate-y-1/2 ${J?"bg-[rgba(240,164,74,0.16)]":"bg-white/12"}`}),M.jsx("div",{"aria-hidden":!0,className:`absolute left-0 top-1/2 -translate-y-1/2 ${J?"h-[2px] bg-[rgba(255,212,154,0.5)]":"h-px bg-white/45"}`,style:{width:`${Bl(ht)*100}%`}}),Xm.map(st=>{const I=st<=ht,at=st===ht;return M.jsxs("div",{children:[J?M.jsx("div",{"aria-hidden":!0,className:`absolute top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 ${at?"bg-[#ffd49a]":I?"bg-[rgba(240,164,74,0.46)]":"bg-[rgba(240,164,74,0.2)]"}`,style:{left:`${Bl(st)*100}%`}}):M.jsx("div",{"aria-hidden":!0,className:`absolute top-1/2 w-px -translate-x-1/2 -translate-y-1/2 ${at?"h-2.5 bg-white/60":I?"h-2 bg-white/32":"h-2 bg-white/18"}`,style:{left:`${Bl(st)*100}%`}}),M.jsx("div",{"aria-hidden":!0,className:`absolute top-1/2 -translate-x-1/2 translate-y-[7px] whitespace-nowrap text-[9px] ${J?"font-mono tracking-[0.06em]":"tracking-[0.04em]"} ${at?J?"text-[rgba(255,214,164,0.92)]":"text-white/72":J?"text-[rgba(214,190,164,0.32)]":"text-white/26"}`,style:{left:`${Bl(st)*100}%`},children:st})]},st)}),M.jsx("div",{"aria-hidden":!0,className:`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out ${J?"h-[7px] w-[7px] bg-[#ffd49a]":"h-[9px] w-[9px] rounded-full bg-white/85"} ${N!==null?"scale-[1.4]":""}`,style:{left:`${Bl(ht)*100}%`,boxShadow:J?"0 0 0 1px rgba(240,164,74,0.4), 0 0 12px rgba(240,164,74,0.35)":"0 0 14px rgba(255,255,255,0.32)"}})]})}),E&&M.jsxs("div",{onPointerDown:st=>st.stopPropagation(),className:`absolute left-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap ${it} ${ee?"pointer-events-none opacity-0":Q==="paused"?"opacity-90":"opacity-100"}`,style:{top:E.rowY},children:[Q==="idle"&&M.jsxs(M.Fragment,{children:[M.jsx(Gs,{scene:A,kind:L==="countdown"?"strong":"plain",underline:L==="countdown"?"solid":"none","aria-pressed":L==="countdown",onClick:()=>w("countdown"),children:"倒计时"}),M.jsx(z5,{scene:A}),M.jsx(Gs,{scene:A,kind:L==="stopwatch"?"strong":"plain",underline:L==="stopwatch"?"solid":"none","aria-pressed":L==="stopwatch",onClick:()=>w("stopwatch"),children:"正计时"}),M.jsx(F5,{scene:A}),M.jsx(Gs,{scene:A,kind:"strong",underline:"solid",onClick:mt,children:"开始"})]}),(Q==="running"||Q==="paused")&&M.jsxs(M.Fragment,{children:[M.jsx(Gs,{scene:A,kind:"strong",underline:Q==="paused"?"dashed":"solid",pulse:Q==="running",onClick:d.togglePause,children:Q==="running"?"暂停":"继续"}),M.jsx(To,{scene:A,className:"mx-2.5"}),M.jsx(Gs,{scene:A,title:"结束并记入今日（满 1 分钟）",disabled:d.elapsedMs<6e4,onClick:d.finishSession,children:"结束"}),M.jsx(To,{scene:A,className:"mx-2.5"}),M.jsx(Gs,{scene:A,onClick:d.reset,children:"重置"})]}),Q==="finished"&&M.jsxs(M.Fragment,{children:[M.jsx(Gs,{scene:A,underline:"solid",onClick:mt,children:"再来一轮"}),M.jsx(To,{scene:A,className:"mx-2.5"}),M.jsx(Gs,{scene:A,kind:"strong",underline:"solid",pulse:!0,onClick:d.dismiss,children:"好"})]})]})]})]})}const ks=20,Xs=224,Wp=14,Hl=180,q5=700,Gl=124,qp=34,Y5=400,Ao=24,Z5=30,Yp="cubic-bezier(0.22,1,0.36,1)",K5=`url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,$5=()=>Math.min(1.5,window.devicePixelRatio||1),Q5=()=>{var r;return((r=window.matchMedia)==null?void 0:r.call(window,"(prefers-reduced-motion: reduce)").matches)??!1},Zp=r=>r<=0?0:r>=1?1:r*r*(3-2*r);function J5(r,e,i){r.beginPath(),r.roundRect(0,0,e,e,i)}function tD(r,e){const i=r.naturalWidth,s=r.naturalHeight,l=Math.min(i,s);if(!l||e<=0)return null;const u=document.createElement("canvas");u.width=u.height=Xs;const d=u.getContext("2d");return d?(J5(d,Xs,Z5*Xs/e),d.clip(),d.imageSmoothingQuality="high",d.drawImage(r,(i-l)/2,(s-l)/2,l,l,0,0,Xs,Xs),u):null}function eD(r){try{const e=document.createElement("canvas");e.width=e.height=6;const i=e.getContext("2d",{willReadFrequently:!0});if(!i)return[];i.drawImage(r,0,0,6,6);const s=i.getImageData(0,0,6,6).data,l=[];for(let u=0;u<s.length;u+=4).299*s[u]+.587*s[u+1]+.114*s[u+2]>40&&l.push([s[u],s[u+1],s[u+2]]);return l}catch{return[]}}function nD({trackKey:r,src:e,playing:i,visible:s=!0,onTintChange:l}){const[u,d]=X.useState(null),[h,m]=X.useState(!1),[p,v]=X.useState(!1),[g,x]=X.useState(null),y=X.useRef(null),E=X.useRef(null),T=X.useRef(null),S=X.useRef(0),_=X.useRef(null),A=X.useRef(null),P=X.useRef([]),R=X.useRef(null),z=X.useRef(0),L=X.useRef("emerge"),w=Z=>{const q=T.current,H=y.current,K=q==null?void 0:q.getContext("2d");if(!q||!H||!K)return!1;const W=H.clientWidth,B=$5(),Q=tD(Z,W);if(!Q||W<=0)return!1;q.width=Math.round((W+qp)*B),q.height=Math.round((W+Gl)*B);const j=W/ks,rt=Xs/ks,ht=W+qp-1,Et=new Float32Array(ks*ks*4*Wp);let Bt=0,O=0;const J=(wt,Ht,vt,Ft,Vt,jt,ee,mt)=>{const lt=Bt++*Wp,It=Math.sin(Ft*.071+Vt*.113)*.5+Math.sin(Ft*.023-Vt*.041)*.3+(Math.random()-.5)*.4,Qt=Hl+(q5-Hl)*Math.max(0,Math.min(1,ee*.84+It*.12+.04)),ve=(mt?760:800)+Math.random()*150,fe=6+Math.random()*6,de=mt?.7+Math.random()*.4:.75+Math.random()*.5,He=jt*de*.75+fe*.71+2,$=Math.max(0,Math.min(55+Math.random()*60,ht-Ft-He)),Ge=Math.max(-(60+Math.random()*45),-(Vt+Gl-He-10));Et[lt]=wt,Et[lt+1]=Ht,Et[lt+2]=vt,Et[lt+3]=Ft,Et[lt+4]=Vt,Et[lt+5]=jt,Et[lt+6]=Qt,Et[lt+7]=ve,Et[lt+8]=$,Et[lt+9]=Ge,Et[lt+10]=fe,Et[lt+11]=Math.random()*6.2832,Et[lt+12]=(Math.random()*2-1)*.244,Et[lt+13]=de,O=Math.max(O,Qt+ve)};for(let wt=0;wt<ks;wt++)for(let Ht=0;Ht<ks;Ht++){const vt=(Ht+(ks-1-wt))/(2*(ks-1));if(Math.random()<.12)for(let Ft=0;Ft<4;Ft++){const Vt=Ft&1,jt=Ft>>1;J(Ht*rt+Vt*rt/2,wt*rt+jt*rt/2,rt/2,Ht*j+(Vt+.5)*j/2,wt*j+(jt+.5)*j/2,j/2,vt,!0)}else J(Ht*rt,wt*rt,rt,(Ht+.5)*j,(wt+.5)*j,j,vt,!1)}const bt={raf:0,t:0,last:performance.now(),speed:1,end:O};R.current=bt,v(!0);const Ct=W/2,Dt=wt=>{bt.t+=Math.min(48,wt-bt.last)*bt.speed,bt.last=wt;const Ht=bt.t;if(K.setTransform(1,0,0,1,0,0),K.clearRect(0,0,q.width,q.height),Ht>=bt.end){R.current=null,v(!1);return}const vt=1-.015*Zp(Ht/Hl),Ft=Gl*B;if(Ht<Hl){K.setTransform(B*vt,0,0,B*vt,Ct*(1-vt)*B,Ft+Ct*(1-vt)*B),K.drawImage(Q,0,0,Xs,Xs,0,0,W,W);const Vt=.09*Math.sin(Math.PI*Ht/Hl),jt=K.createLinearGradient(0,W,W,0);jt.addColorStop(0,"rgba(255,255,255,0)"),jt.addColorStop(.5,`rgba(255,255,255,${Vt.toFixed(3)})`),jt.addColorStop(1,"rgba(255,255,255,0)"),K.globalCompositeOperation="source-atop",K.fillStyle=jt,K.fillRect(0,0,W,W),K.globalCompositeOperation="source-over"}else{for(let Vt=0;Vt<Bt;Vt++){const jt=Vt*Wp,ee=(Ht-Et[jt+6])/Et[jt+7];if(ee>=1)continue;const mt=Ct+(Et[jt+3]-Ct)*vt,lt=Ct+(Et[jt+4]-Ct)*vt;if(ee<=0){const me=Et[jt+5]*vt+.6;K.setTransform(B,0,0,B,mt*B,Ft+lt*B),K.globalAlpha=1,K.drawImage(Q,Et[jt],Et[jt+1],Et[jt+2],Et[jt+2],-me/2,-me/2,me,me);continue}const It=ee*ee,Qt=Math.sin(Math.PI*ee)*Math.sin(Et[jt+11]+ee*5)*Et[jt+10]*.71,ve=mt+Et[jt+8]*It+Qt,fe=lt+Et[jt+9]*It-8*ee+Qt,de=Et[jt+5]*vt*(1+(Et[jt+13]-1)*Zp(ee*3))*(1-.3*It),He=Et[jt+12]*(.3+.7*It),$=Math.cos(He)*B,Ge=Math.sin(He)*B;K.setTransform($,Ge,-Ge,$,ve*B,Ft+fe*B),K.globalAlpha=ee<.55?1:1-Zp((ee-.55)/.45),K.drawImage(Q,Et[jt],Et[jt+1],Et[jt+2],Et[jt+2],-de/2,-de/2,de,de)}K.globalAlpha=1}bt.raf=requestAnimationFrame(Dt)};return Dt(bt.last),!0},N=(Z,q)=>{const H=performance.now(),K=H-z.current<300;z.current=H;const W=A.current;A.current=q,P.current=q?eD(q):[];const B=P.current;x(B.length?B.reduce((Q,j)=>[Q[0]+j[0],Q[1]+j[1],Q[2]+j[2]],[0,0,0]).map(Q=>Math.round(Q/B.length)):null),R.current?(R.current.speed=1.8,L.current=K?"fade":"wind"):W&&!K&&s&&!Q5()&&w(W)?L.current="wind":L.current=W?"fade":"emerge",d(Z)};X.useEffect(()=>{if(window.clearTimeout(S.current),!e)return A.current&&(S.current=window.setTimeout(()=>N(null,null),Y5)),()=>window.clearTimeout(S.current);if(u&&u.src===e){u.key!==r&&d({key:r,src:e});return}let Z=!1;const q=new Image;q.src=e;const H=()=>{Z||N({key:r,src:e},q.naturalWidth?q:null)};return(typeof q.decode=="function"?q.decode():Promise.reject()).then(H,()=>{q.complete?H():(q.onload=H,q.onerror=H)}),()=>{Z=!0}},[r,e]),X.useLayoutEffect(()=>{var H;const Z=E.current;if(!Z||!u)return;L.current==="fade"?Z.animate([{opacity:0},{opacity:1}],{duration:220,easing:"ease-out"}):L.current==="wind"?Z.animate([{transform:"scale(0.985)",filter:"blur(7px)",opacity:0},{transform:"scale(1)",filter:"blur(0px)",opacity:1}],{duration:1e3,delay:320,easing:Yp,fill:"backwards"}):Z.animate([{transform:"scale(1.025)",filter:"blur(6px)",opacity:.4},{transform:"scale(1)",filter:"blur(0px)",opacity:1}],{duration:800,easing:Yp});const q=(H=_.current)==null?void 0:H.getContext("2d");if(q&&A.current){const K=A.current,W=Math.min(K.naturalWidth,K.naturalHeight);q.imageSmoothingEnabled=!1,q.clearRect(0,0,Ao,Ao),q.drawImage(K,(K.naturalWidth-W)/2,(K.naturalHeight-W)/2,W,W,0,0,Ao,Ao)}},[u==null?void 0:u.src]),X.useEffect(()=>{if(i||!u){m(!1);return}const Z=window.setTimeout(()=>m(!0),3e3);return()=>window.clearTimeout(Z)},[i,u]),X.useEffect(()=>{l==null||l(g?`${g[0]},${g[1]},${g[2]}`:null)},[g]),X.useEffect(()=>()=>{R.current&&cancelAnimationFrame(R.current.raf)},[]);const Y=!!u&&u.key!==r,G=u==null?void 0:u.src,V=g?`${g[0]},${g[1]},${g[2]}`:"0,0,0";return M.jsxs("div",{ref:y,className:"relative aspect-square w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{transform:i?"translate3d(0,-3px,0) scale(1)":"translate3d(0,3px,0) scale(0.93)"},children:[G&&M.jsx("img",{src:G,alt:"","aria-hidden":!0,draggable:!1,className:`pointer-events-none absolute -inset-[10%] h-[120%] w-[120%] rounded-full object-cover transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${i?"ad-cover-tide":""}`,style:{filter:"blur(52px) saturate(140%)",opacity:i?.39:.2}}),M.jsxs("div",{className:"relative h-full w-full overflow-hidden rounded-[30px] transition-shadow duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{boxShadow:i?`0 24px 56px -26px rgba(${V},0.42)`:`0 14px 36px -24px rgba(${V},0.22)`},children:[G?M.jsx("img",{ref:E,src:G,alt:"专辑封面",draggable:!1,className:"h-full w-full object-cover transition-opacity duration-300",style:{opacity:Y?.32:1}},G):M.jsx("div",{"aria-hidden":!0,className:"absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,#1c2030_0%,rgba(14,16,22,0.72)_34%,transparent_68%)]"}),M.jsx("canvas",{ref:_,width:Ao,height:Ao,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 h-full w-full",style:{imageRendering:"pixelated",filter:"saturate(0.72) brightness(0.92)",opacity:h&&G&&!Y?1:0,transition:`opacity ${h?1500:400}ms ${Yp}`}}),M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay",style:{backgroundImage:K5}})]}),M.jsx("canvas",{ref:T,"aria-hidden":!0,className:"pointer-events-none absolute left-0",style:{top:-Gl,width:`calc(100% + ${qp}px)`,height:`calc(100% + ${Gl}px)`,visibility:p?"visible":"hidden"}})]})}const iD=["周日","周一","周二","周三","周四","周五","周六"];function $_(r){const e=r.toLowerCase();return!r||e==="auto"?"自动跟随":e.includes("cloudmusic")?"网易云音乐":e.includes("qqmusic")?"QQ 音乐":e.includes("kugou")?"酷狗音乐":e.includes("spotify")?"Spotify":e.includes("applemusic")?"Apple Music":e.includes("msedge")?"Edge":e.includes("chrome")?"Chrome":e.includes("firefox")?"Firefox":r.replace(/\.exe$/i,"").slice(0,16)}function Q_(r){const e=Math.max(0,Math.floor(r/1e3)),i=Math.floor(e/60),s=e%60;return`${i}:${String(s).padStart(2,"0")}`}function aD(r){const e=r/1e3;return Math.abs(r)<50?"0.0s":`${e>0?"+":""}${e.toFixed(e%.5===0?1:2)}s`}function sD(r,e){let i=0,s=r.length-1,l=-1;for(;i<=s;){const u=i+s>>1;r[u].timeMs<=e?(l=u,i=u+1):s=u-1}return l}function rD(){const[r,e]=X.useState(()=>new Date);X.useEffect(()=>{const u=window.setInterval(()=>e(new Date),1e3);return()=>window.clearInterval(u)},[]);const i=String(r.getHours()).padStart(2,"0"),s=String(r.getMinutes()).padStart(2,"0"),l=`${r.getMonth()+1}/${r.getDate()} ${iD[r.getDay()]}`;return M.jsxs("div",{className:"pointer-events-none absolute left-5 top-4 z-20 flex flex-col",children:[M.jsxs("div",{className:"flex items-baseline font-light tabular-nums tracking-[-0.02em] text-white/88 text-[25px] leading-none",children:[M.jsx("span",{children:i}),M.jsx("span",{className:"ad-colon mx-[1.5px] -translate-y-[1.5px] text-white/45",children:":"}),M.jsx("span",{children:s})]}),M.jsx("span",{className:"mt-1 text-[11px] font-normal tracking-[0.06em] text-white/38",children:l})]})}function oD({playing:r}){const e=["0s","0.28s","0.14s","0.42s"],i=["60%","100%","78%","46%"];return M.jsx("span",{className:"inline-flex h-3 items-end gap-[2.5px] opacity-65","aria-hidden":!0,children:e.map((s,l)=>M.jsx("span",{className:`w-[2px] rounded-full bg-white/75 transition-all duration-500 ${r?"ad-eq":""}`,style:{height:r?i[l]:"2px",animationDelay:s,animationDuration:`${1.15+l*.14}s`}},l))})}const J_=260;function lD({trackKey:r,src:e,playing:i,visible:s,onTintChange:l,sendCommand:u,onLike:d}){const h=X.useRef(null),m=X.useRef(null),p=X.useRef(void 0),[v,g]=X.useState(!1),[x,y]=X.useState(0),[E,T]=X.useState(null);X.useEffect(()=>()=>{var L;window.clearTimeout((L=m.current)==null?void 0:L.timer),window.clearTimeout(p.current)},[]),X.useEffect(()=>{var L;window.clearTimeout((L=m.current)==null?void 0:L.timer),m.current=null},[r,s]);const S=L=>{window.clearTimeout(p.current),T(w=>({kind:L,revision:((w==null?void 0:w.revision)??0)+1})),p.current=window.setTimeout(()=>T(null),850)},_=()=>{var L;window.clearTimeout((L=m.current)==null?void 0:L.timer),m.current=null},A=()=>{u({type:"media_play_pause"}),S(i?"pause":"play")},P=L=>{var w;((w=h.current)==null?void 0:w.id)===L.pointerId&&(h.current=null,g(!1),y(0))},R=L=>{const w=h.current;if((w==null?void 0:w.id)!==L.pointerId)return;P(L);const N=L.clientX-w.x,Y=L.clientY-w.y;if(Math.abs(N)>=44&&Math.abs(N)>Math.abs(Y)*1.3)_(),u({type:N<0?"media_next":"media_prev"}),S(N<0?"下一首":"上一首");else if(!w.moved&&Math.hypot(N,Y)<12){const G=performance.now();m.current&&G-m.current.time<=J_?(_(),d(),S("heart")):m.current={time:G,timer:window.setTimeout(()=>{m.current=null,A()},J_)}}},z=(E==null?void 0:E.kind)==="heart"?hy:(E==null?void 0:E.kind)==="play"?Mf:(E==null?void 0:E.kind)==="pause"?Sf:null;return M.jsx("div",{"data-cover-gesture":"true",className:"relative select-none",style:{touchAction:"none"},onPointerDown:L=>{!L.isPrimary||L.button!==0||L.clientX<24||L.clientX>window.innerWidth-24||(L.currentTarget.setPointerCapture(L.pointerId),h.current={id:L.pointerId,x:L.clientX,y:L.clientY,moved:!1},g(!0))},onPointerMove:L=>{const w=h.current;if((w==null?void 0:w.id)!==L.pointerId)return;const N=L.clientX-w.x,Y=L.clientY-w.y;Math.hypot(N,Y)>=12&&(w.moved=!0),y(Math.abs(N)>Math.abs(Y)?Math.max(-26,Math.min(26,N)):0)},onPointerUp:R,onPointerCancel:P,onLostPointerCapture:P,children:M.jsxs("div",{style:{transform:`translateX(${x}px)`},className:v?void 0:"transition-transform duration-300 ease-[cubic-bezier(0.2,1.4,0.4,1)] motion-reduce:transition-none",children:[M.jsx(nD,{trackKey:r,src:e,playing:i,visible:s,onTintChange:l}),E&&M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 grid place-items-center",children:M.jsx("div",{className:"ad-cover-feedback ad-glass grid place-items-center rounded-full px-3.5 py-2 text-sm text-white/80",children:z?M.jsx(z,{className:`h-8 w-8 ${E.kind==="heart"?"text-rose-200/80":""}`,fill:"currentColor",strokeWidth:1.4}):E.kind})},E.revision)]})})}const ty={headphones:uE,display:wE,speaker:O1,virtual:O1};function cD({media:r,sendCommand:e}){const[i,s]=X.useState(!1),[l,u]=X.useState(!1),[d,h]=X.useState(null),m=X.useRef(null),p=X.useRef(null),v=X.useRef(!1),g=X.useRef(0),x=X.useRef(null),y=X.useRef(null),E=X.useRef(null),T=d??(r.isMuted?0:r.volume),S=d==null?r.isMuted:d===0,_=r.audioOutputs??[],A=_.length>=2,P=_.find(Z=>Z.id===r.activeAudioOutputId)??_.find(Z=>Z.isDefault),R=ty[(P==null?void 0:P.kind)??"speaker"],z=()=>{E.current!==null&&window.clearTimeout(E.current),E.current=null},L=()=>{z(),v.current=!1,s(!1),u(!1)},w=(Z=4e3)=>{z(),v.current||(E.current=window.setTimeout(L,Z))};X.useEffect(()=>{if(!i)return;const Z=q=>{var H;(H=m.current)!=null&&H.contains(q.target)||L()};return window.addEventListener("pointerdown",Z),()=>window.removeEventListener("pointerdown",Z)},[i]),X.useEffect(()=>{!v.current&&p.current!=null&&r.volume===p.current&&(y.current!==null&&window.clearTimeout(y.current),y.current=null,p.current=null,h(null))},[r.volume,r.isMuted]),X.useEffect(()=>()=>{x.current!==null&&window.clearTimeout(x.current),y.current!==null&&window.clearTimeout(y.current),E.current!==null&&window.clearTimeout(E.current)},[]);const N=()=>{v.current=!0,z(),y.current!==null&&window.clearTimeout(y.current),y.current=null},Y=Z=>{const q=Math.max(0,Math.min(100,Math.round(Z)));p.current=q,h(q),y.current!==null&&window.clearTimeout(y.current),y.current=null,v.current||w(l?8e3:4e3);const H=performance.now(),K=40-(H-g.current);K<=0?(x.current!==null&&(window.clearTimeout(x.current),x.current=null),g.current=H,e({type:"media_volume",volume:q})):x.current===null&&(x.current=window.setTimeout(()=>{x.current=null,p.current!=null&&(g.current=performance.now(),e({type:"media_volume",volume:p.current}))},K))},G=()=>{v.current=!1,x.current!==null&&(window.clearTimeout(x.current),x.current=null);const Z=p.current;Z!=null&&(e({type:"media_volume",volume:Z}),y.current!==null&&window.clearTimeout(y.current),y.current=window.setTimeout(()=>{v.current||(p.current=null,h(null)),y.current=null},900)),w(l?8e3:4e3)},V=S||T===0?$E:T<50?qE:ZE;return M.jsxs("div",{ref:m,className:"relative flex shrink-0 items-center",children:[M.jsx("button",{type:"button","aria-label":"音量设置","aria-expanded":i,onClick:()=>{i?L():(s(!0),w())},className:`flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 portrait:h-9 portrait:w-9 ${i?"bg-white/[0.08] text-white/90":"text-white/55 hover:text-white/85"}`,children:M.jsx(V,{className:"h-[19px] w-[19px]",strokeWidth:1.7})}),i&&M.jsxs("div",{className:`ad-rise ad-obsidian absolute bottom-[calc(100%+10px)] right-0 z-30 flex items-center gap-2 rounded-full !bg-[#0b0d13]/95 px-2.5 py-1.5 ${A?"w-[264px] portrait:w-[238px]":"w-[216px] portrait:w-[196px]"}`,children:[M.jsx("button",{type:"button","aria-label":r.isMuted?"取消静音":"静音",onClick:()=>{p.current=null,h(null),e({type:"media_mute_toggle"}),w(l?8e3:4e3)},className:"grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white/90",children:M.jsx(V,{className:"h-4 w-4",strokeWidth:1.7})}),M.jsx("input",{type:"range",min:0,max:100,step:1,value:T,"aria-label":"音量",onPointerDown:N,onTouchStart:N,onChange:Z=>Y(Number(Z.currentTarget.value)),onPointerUp:G,onPointerCancel:G,onTouchEnd:G,className:"ad-range h-8 min-w-0 flex-1",style:{"--fill":`${T}%`}}),M.jsx("span",{className:"w-7 shrink-0 text-right font-mono text-[11px] tabular-nums text-white/55",children:S?"—":Math.round(T)}),A&&M.jsx("button",{type:"button","aria-label":"切换音频输出设备",title:"切换耳机 / 音箱输出","aria-expanded":l,onClick:()=>{u(!l),w(8e3)},className:`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/10 hover:text-white/90 ${l?"bg-white/10 text-white/90":"text-white/65"}`,children:M.jsx(R,{className:"h-4 w-4",strokeWidth:1.7})}),A&&l&&M.jsxs("div",{className:"ad-audio-outputs ad-rise ad-obsidian absolute bottom-[calc(100%+8px)] right-0 z-40 w-[236px] max-h-[210px] overflow-y-auto ad-no-scrollbar rounded-[18px] !bg-[#0b0d13]/96 p-1.5",children:[M.jsx("div",{className:"text-[10px] tracking-[0.18em] text-white/35 px-2.5 py-1",children:"输出设备"}),_.map(Z=>{const q=ty[Z.kind];return M.jsxs("button",{type:"button","aria-pressed":Z.isDefault,title:Z.name,onClick:()=>{e({type:"media_set_audio_output",deviceId:Z.id}),u(!1),w(4e3)},className:`flex h-9 w-full items-center gap-2 rounded-[12px] px-2.5 text-left text-[12px] transition-colors hover:bg-white/[0.06] hover:text-white ${Z.kind==="virtual"?"text-white/45":"text-white/75"}`,children:[M.jsx(q,{className:"h-3.5 w-3.5 shrink-0",strokeWidth:1.7}),M.jsx("span",{className:"min-w-0 flex-1 truncate",children:Z.name}),Z.isDefault&&M.jsx(Do,{className:"h-3.5 w-3.5 shrink-0 text-[#93e3bf]",strokeWidth:2.2})]},Z.id)})]})]})]})}const kl="cubic-bezier(0.22, 1, 0.36, 1)",jm=4500,ey=300,ny=600,iy="#fffcf7",ay="#ced9ea";function uD(r){const e=Math.min(1,Math.max(0,(r-1600)/5400));return e*e*(3-2*e)}function fD(r){const e=Math.min(1,Math.max(0,(r-jm)/(12e3-jm)));return e*e*(3-2*e)}function dD({lines:r,positionMs:e,lyricOffsetMs:i,showTranslation:s,lyricRhythm:l,coverTint:u,onActiveLineChange:d}){const h=X.useRef(null),m=X.useRef([]),[p,v]=X.useState(0),g=e+i,x=sD(r,g);X.useEffect(()=>{d(x)},[x,d]);const y=()=>{const S=h.current,_=Math.max(0,x),A=m.current[_];if(!S||!A)return;const P=S.clientHeight*.38,R=parseFloat(getComputedStyle(A).paddingBottom)||0;v(P-(A.offsetTop+(A.offsetHeight-R)/2))};X.useLayoutEffect(y,[x,r,s]),X.useEffect(()=>{const S=h.current;if(!S)return;const _=new ResizeObserver(()=>y());return _.observe(S),()=>_.disconnect()},[x,r,s]);const E=(S,_)=>{const A=Math.min(S,6)*32;return`transform 680ms ${kl} ${A}ms, opacity ${_}ms ${kl} ${A}ms`},T=u??"255,244,224";return M.jsx("div",{ref:h,className:"ad-mask-y relative -ml-3 h-full w-[calc(100%+0.75rem)] overflow-hidden pl-6 portrait:pl-4",children:M.jsx("div",{className:"absolute inset-x-0 top-0 pl-6 portrait:pl-4",children:r.map((S,_)=>{const A=x<0?_+1:Math.abs(_-x),P=_===x,R=x>=0&&_===x-1,z=S.timeMs-g,L=_===x+1&&z>0&&z<=ey,w=P?1:A===1?.36:Math.max(.12,.28-(A-1)*.055),N=L?Math.min(1,w+.18):w,Y=R?ny:L?ey:560,G=S.text||"♪",V=r[_+1],Z=V?Math.max(0,V.timeMs-S.timeMs):0,q=V?uD(Z):.5,H=!!V&&Z>jm;return M.jsxs("div",{ref:K=>{m.current[_]=K},className:`ad-lyric-line max-w-[560px] pr-4 portrait:pr-2 ${H?"is-interlude":""}`,style:{"--breath":q.toFixed(3),"--rest":H?fD(Z).toFixed(3):"0",opacity:N,transform:`translate3d(0, ${p}px, 0)`,transition:E(A,Y)},children:[M.jsx("div",{className:`ad-lyric-text text-[clamp(24px,2.75vw,40px)] portrait:text-[clamp(19px,3.35vw,27px)] ${P&&l?"ad-lyric-active":""}`,style:{color:P?iy:ay,transform:P?"translate3d(var(--ad-lyric-nudge), 0, 0) scale(1.045)":"translate3d(0, 0, 0) scale(1)",textShadow:P&&l?`0 0 24px rgba(${T}, 0.28), 0 0 10px rgba(255,252,247,0.18)`:`0 0 24px rgba(${T}, 0), 0 0 10px rgba(255,252,247,0)`,transitionDuration:`${R?ny:560}ms`},children:G}),s&&S.translation&&M.jsx("div",{className:"ad-lyric-serif mt-1 text-[clamp(14.5px,1.4vw,20px)] portrait:text-[13px]",style:{color:P?iy:ay,opacity:P?.56:.28,transform:P?"translate3d(var(--ad-lyric-nudge), 0, 0)":"translate3d(0, 0, 0)",transition:`transform ${Y}ms ${kl}, opacity ${Y}ms ${kl}, color ${Y}ms ${kl}`},children:S.translation})]},`${S.timeMs}-${_}`)})})})}function hD({media:r,positionMs:e,lyricOffsetMs:i,showTranslation:s,lyricRhythm:l,coverTint:u,onActiveLineChange:d}){const{lyricsStatus:h,lyrics:m}=r,[p,v]=X.useState(!1);return X.useEffect(()=>{if(h!=="loading"){v(!1);return}const g=window.setTimeout(()=>v(!0),500);return()=>window.clearTimeout(g)},[h,r.title]),h==="loading"?M.jsxs("div",{className:"flex h-full flex-col items-start justify-center pr-10 transition-opacity duration-500",style:{opacity:p?1:0},children:[M.jsx("div",{className:"text-[clamp(26px,2.7vw,40px)] font-semibold leading-tight tracking-[-0.01em] text-white/75",children:r.title}),r.artist&&M.jsx("div",{className:"mt-2 text-[18px] text-white/40",children:r.artist}),M.jsxs("div",{className:"mt-6 flex items-center gap-2 text-[13px] tracking-[0.18em] text-white/35",children:[M.jsx("span",{className:"ad-breathe-dot h-1.5 w-1.5 rounded-full bg-white/50"}),M.jsx("span",{children:"静候歌词同步"})]})]}):h==="synced"&&m.length>0?M.jsx(dD,{lines:m,positionMs:e,lyricOffsetMs:i,showTranslation:s,lyricRhythm:l,coverTint:u,onActiveLineChange:d}):h==="plain"&&m.length>0?M.jsx("div",{className:"ad-mask-y ad-no-scrollbar h-full overflow-y-auto py-[22%] pr-8",children:m.map((g,x)=>M.jsxs("div",{className:"py-2",children:[M.jsx("div",{className:"text-[clamp(20px,1.9vw,27px)] font-medium leading-snug text-white/72",children:g.text}),s&&g.translation&&M.jsx("div",{className:"mt-1 text-[16px] text-white/40",children:g.translation})]},x))}):M.jsxs("div",{className:"flex h-full flex-col items-start justify-center pr-10",children:[M.jsx("div",{className:"text-[clamp(28px,2.9vw,44px)] font-semibold leading-tight tracking-[-0.01em] text-white/85",children:r.title||"未在播放"}),r.artist&&M.jsx("div",{className:"mt-2 text-[19px] text-white/45",children:r.artist}),M.jsx("div",{className:"mt-7 text-[13px] tracking-[0.2em] text-white/30",children:h==="not_found"?"未找到歌词 · 静享旋律":"纯音乐 · 暂无歌词"})]})}function pD({media:r,weather:e,pureFocus:i=!1,visible:s=!0,offline:l=!1,postControl:u,livePositionMs:d,showTranslation:h,setShowTranslation:m,lyricOffsetMs:p,setLyricOffsetMs:v,lyricRhythm:g,setLyricRhythm:x,sendCommand:y}){var Ct,Dt;const[E,T]=X.useState(!1),[S,_]=X.useState(!1),[A,P]=X.useState(0),[R,z]=X.useState(!1),[L,w]=X.useState(null),[N,Y]=X.useState(null),G=X.useRef(-1),V=X.useRef(null);X.useEffect(()=>()=>{V.current!==null&&window.clearTimeout(V.current)},[]),X.useEffect(()=>{i&&(T(!1),_(!1))},[i]);const Z=`${r.title}|${r.artist}|${r.durationMs}`,q=X.useCallback(wt=>{w(wt),V.current!==null&&window.clearTimeout(V.current),V.current=window.setTimeout(()=>w(null),2600)},[]),H=X.useCallback(async()=>{if(!R){z(!0),P(wt=>wt+1);try{const wt=new AbortController,Ht=window.setTimeout(()=>wt.abort(),2500),vt=await u({type:"media_like_toggle"},wt.signal);window.clearTimeout(Ht);const Ft=await vt.json();Ft.status==="hotkey_not_registered"?q("请在网易云 设置 → 快捷键 启用「全局快捷键」"):Ft.status==="access_denied"?q("请双击 start_airdesk.bat 在正常桌面权限下运行"):Ft.ok||Ft.status==="sent"?q(r.isLiked?"已取消红心":"已发送到网易云红心"):q("红心触发失败，请确认网易云正在播放")}catch{q("红心操作超时，请重试")}finally{window.setTimeout(()=>z(!1),500)}}},[R,r.isLiked,u,q]),K=Math.max(0,r.durationMs),W=Math.min(d,K||d),B=K>0?W/K*100:0,Q=Math.max(0,K-W),j=r.preferredSource||"auto",rt=j!=="auto",ht=$_(r.sourceApp||j),Et=X.useMemo(()=>{const wt=new Set(["cloudmusic.exe"]);for(const Ht of r.availableSources??[])Ht&&wt.add(Ht);return r.sourceApp&&wt.add(r.sourceApp),j!=="auto"&&wt.add(j),["auto",...Array.from(wt)]},[r.availableSources,r.sourceApp,j]),Bt=X.useMemo(()=>r.lyrics.some(wt=>!!wt.translation),[r.lyrics]),O=r.lyrics.length>0&&(r.lyricsStatus==="synced"||Bt),J=X.useCallback(wt=>{wt>=0&&wt!==G.current&&(G.current=wt)},[]),bt="flex items-center justify-center rounded-full text-white/80 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white active:scale-90";return M.jsxs("div",{className:"ad-music-shell relative flex h-full w-full items-center justify-center px-[5.5vw] pb-[80px] pt-[78px] portrait:px-[5vw] portrait:pb-[74px] portrait:pt-[76px]",children:[M.jsx(rD,{}),!i&&O&&M.jsxs("div",{className:"absolute right-5 top-5 z-30",children:[M.jsx("button",{type:"button",onClick:()=>{_(wt=>!wt),T(!1)},"aria-label":"歌词与律动设置","aria-expanded":S,className:`ad-glass flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 active:scale-90 ${S?"opacity-100 text-white":"opacity-50 text-white/80 hover:opacity-95"}`,children:M.jsx(HE,{className:"h-[15px] w-[15px]",strokeWidth:1.8})}),S&&M.jsxs("div",{className:"ad-drop ad-obsidian absolute right-0 top-11 w-[228px] rounded-[20px] !bg-[#0b0d13]/96 p-2.5",children:[M.jsx("div",{className:"px-1.5 pb-2 text-[10px] tracking-[0.18em] text-white/35",children:"歌词与律动"}),r.lyricsStatus==="synced"&&M.jsxs("div",{className:"flex items-center justify-between rounded-[14px] bg-white/[0.03] px-2.5 py-2",children:[M.jsx("span",{className:"text-[12px] text-white/65",children:"时间微调"}),M.jsxs("div",{className:"flex items-center gap-1",children:[M.jsx("button",{type:"button",onClick:()=>v(p-500),"aria-label":"歌词延后 0.5 秒",className:"flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white active:scale-90",children:M.jsx(bE,{className:"h-3 w-3",strokeWidth:2})}),M.jsx("button",{type:"button",onClick:()=>v(oy),title:"点击重置 (+0.35s)",className:"min-w-[44px] rounded-full px-1 py-0.5 text-center font-mono text-[11px] tabular-nums text-white/85 hover:bg-white/[0.08]",children:aD(p)}),M.jsx("button",{type:"button",onClick:()=>v(p+500),"aria-label":"歌词提前 0.5 秒",className:"flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-white/75 hover:bg-white/[0.12] hover:text-white active:scale-90",children:M.jsx(UE,{className:"h-3 w-3",strokeWidth:2})})]})]}),M.jsxs("div",{className:"mt-1.5 space-y-1",children:[Bt&&M.jsxs("button",{type:"button",onClick:()=>m(!h),className:"flex h-9 w-full items-center justify-between rounded-[12px] px-2.5 text-[12.5px] text-white/75 transition-colors hover:bg-white/[0.06]",children:[M.jsxs("span",{className:"flex items-center gap-2",children:[M.jsx(hE,{className:"h-3.5 w-3.5 text-white/55",strokeWidth:1.8}),M.jsx("span",{children:"双语译文"})]}),M.jsx("span",{className:`text-[11px] font-medium ${h?"text-[#93e3bf]":"text-white/35"}`,children:h?"开":"关"})]}),r.lyricsStatus==="synced"&&M.jsxs("button",{type:"button",onClick:()=>x(!g),className:"flex h-9 w-full items-center justify-between rounded-[12px] px-2.5 text-[12.5px] text-white/75 transition-colors hover:bg-white/[0.06]",children:[M.jsxs("span",{className:"flex items-center gap-2",children:[M.jsx(O2,{className:"h-3.5 w-3.5 text-white/55",strokeWidth:1.8}),M.jsx("span",{children:"月光微律动"})]}),M.jsx("span",{className:`text-[11px] font-medium ${g?"text-[#93e3bf]":"text-white/35"}`,children:g?"开":"关"})]})]})]})]}),!i&&(E||S)&&M.jsx("button",{type:"button","aria-label":"关闭弹出菜单",className:"fixed inset-0 z-20 cursor-default",onClick:()=>{T(!1),_(!1)}}),M.jsxs("div",{className:"ad-music-grid flex h-full w-full max-w-[1280px] items-center justify-center gap-[7.5vw] portrait:gap-[6.5vw]",children:[M.jsx("div",{className:"ad-music-left flex h-full w-[39%] shrink-0 flex-col items-center justify-center portrait:w-[42%]",children:M.jsxs("div",{className:"ad-music-cover-row relative w-full max-w-[360px]",children:[M.jsx("div",{className:"ad-music-cover-wrap mx-auto w-full max-w-[min(360px,41vh)] portrait:max-w-full",children:M.jsx(lD,{trackKey:Z,src:r.coverDataUrl,playing:r.isPlaying,visible:s,onTintChange:Y,sendCommand:y,onLike:H})}),L&&M.jsx("div",{className:"ad-rise ad-obsidian pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full !bg-[#0b0d13]/95 px-3.5 py-1.5 text-[11.5px] text-white/85",children:L}),M.jsxs("div",{className:"ad-music-meta mt-4 flex items-end justify-between gap-3 portrait:flex-col portrait:items-start portrait:gap-1.5",children:[M.jsxs("div",{className:"min-w-0 portrait:w-full",children:[M.jsx("div",{className:"truncate text-[clamp(19px,2.2vw,23px)] font-semibold leading-tight tracking-[-0.01em] text-white/95 portrait:text-[18px]",children:r.title||"未知曲目"}),M.jsxs("div",{className:"mt-0.5 flex items-center gap-2.5",children:[M.jsx("span",{className:"truncate text-[clamp(14px,1.5vw,16px)] text-white/50 portrait:text-[13.5px]",children:r.artist||"未知艺人"}),!i&&g&&r.isAvailable&&M.jsx(oD,{playing:r.isPlaying&&!l}),l&&M.jsx("span",{role:"status",className:"shrink-0 whitespace-nowrap text-[10px] text-white/45",children:"等待电脑重连"})]})]}),!i&&M.jsxs("div",{className:"relative z-30 mb-0.5 shrink-0",children:[M.jsxs("button",{type:"button",onClick:()=>{T(wt=>!wt),_(!1)},title:"点击选择或锁定默认媒体源",className:`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] tracking-[0.04em] transition-colors duration-300 ${rt?"border-white/[0.16] bg-white/[0.1] text-white/80":"border-white/[0.08] bg-white/[0.04] text-white/45 hover:bg-white/[0.08] hover:text-white/75"}`,children:[rt&&M.jsx(xE,{className:"h-2.5 w-2.5 text-white/70",strokeWidth:2.2}),M.jsx("span",{children:ht}),!rt&&(((Ct=r.availableSources)==null?void 0:Ct.length)??0)>=2&&M.jsxs("span",{className:"font-mono text-[9.5px] text-white/35",children:["· ",(Dt=r.availableSources)==null?void 0:Dt.length]})]}),E&&M.jsxs("div",{className:"ad-rise ad-obsidian absolute bottom-9 right-0 w-[196px] rounded-[18px] !bg-[#0b0d13]/96 p-1.5",children:[M.jsx("div",{className:"px-2.5 pb-1 pt-1 text-[10px] tracking-[0.14em] text-white/35",children:"媒体源（点选可锁定）"}),Et.map(wt=>{const Ht=j.toLowerCase()===wt.toLowerCase();return M.jsxs("button",{type:"button",onClick:()=>{y({type:"media_set_source",source:wt}),T(!1)},className:`flex h-9 w-full items-center justify-between rounded-[12px] px-2.5 text-left text-[12.5px] transition-colors ${Ht?"bg-white/[0.1] text-white":"text-white/65 hover:bg-white/[0.05] hover:text-white"}`,children:[M.jsx("span",{className:"truncate",children:$_(wt)}),Ht&&M.jsx(Do,{className:"h-3.5 w-3.5 shrink-0 text-[#93e3bf]",strokeWidth:2.2})]},wt)})]})]})]}),M.jsxs("div",{className:"ad-music-scrubber mt-3.5",children:[M.jsx("div",{className:"group relative h-[4px] w-full overflow-hidden rounded-full bg-white/[0.12]",children:M.jsx("div",{className:"absolute inset-y-0 left-0 rounded-full bg-white/80 transition-[width] duration-150 ease-linear",style:{width:`${B}%`}})}),M.jsxs("div",{className:"mt-1.5 flex justify-between font-mono text-[11px] tabular-nums text-white/40",children:[M.jsx("span",{children:Q_(W)}),M.jsxs("span",{children:["-",Q_(Q)]})]})]}),!i&&M.jsxs("div",{inert:l,className:`ad-music-controls mt-2.5 flex items-center justify-between portrait:mt-3 ${l?"pointer-events-none opacity-40":""}`,children:[M.jsx("div",{className:"flex w-12 justify-start portrait:w-9",children:r.canLike?M.jsx("button",{type:"button","aria-label":r.isLiked?"取消红心收藏":"收藏到我喜欢的音乐",title:r.isLiked?"已收藏到我喜欢的音乐":"收藏到我喜欢的音乐 (Ctrl+Alt+L)",onPointerDown:wt=>{wt.preventDefault(),H()},style:{touchAction:"manipulation"},className:`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 active:scale-90 portrait:h-9 portrait:w-9 ${R?"opacity-65":""} ${r.isLiked?"text-[#fb7185] hover:bg-[#fb7185]/10":"text-white/50 hover:bg-white/[0.06] hover:text-white/85"}`,children:M.jsx(hy,{className:`h-[20px] w-[20px] portrait:h-[18px] portrait:w-[18px] ${A>0?"ad-heart-pop":""}`,fill:r.isLiked?"currentColor":"none",strokeWidth:1.8,style:r.isLiked?{filter:"drop-shadow(0 0 10px rgba(251, 113, 133, 0.55))"}:void 0},A)}):M.jsx("div",{className:"w-12 portrait:w-9"})}),M.jsxs("div",{className:"flex items-center gap-4 portrait:gap-1.5",children:[M.jsx("button",{type:"button","aria-label":"上一首",onClick:()=>y({type:"media_prev"}),className:`${bt} h-12 w-12 portrait:h-9 portrait:w-9`,children:M.jsx(IE,{className:"h-[24px] w-[24px] portrait:h-[20px] portrait:w-[20px]",fill:"currentColor",strokeWidth:1.2})}),M.jsx("button",{type:"button","aria-label":r.isPlaying?"暂停":"播放",onClick:()=>y({type:"media_play_pause"}),className:`${bt} h-[64px] w-[64px] bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-white/[0.13] portrait:h-[48px] portrait:w-[48px]`,children:r.isPlaying?M.jsx(Sf,{className:"h-[26px] w-[26px] portrait:h-[20px] portrait:w-[20px]",fill:"currentColor",strokeWidth:0}):M.jsx(Mf,{className:"ml-1 h-[26px] w-[26px] portrait:h-[20px] portrait:w-[20px]",fill:"currentColor",strokeWidth:0})}),M.jsx("button",{type:"button","aria-label":"下一首",onClick:()=>y({type:"media_next"}),className:`${bt} h-12 w-12 portrait:h-9 portrait:w-9`,children:M.jsx(FE,{className:"h-[24px] w-[24px] portrait:h-[20px] portrait:w-[20px]",fill:"currentColor",strokeWidth:1.2})})]}),M.jsx("div",{className:"relative flex w-12 justify-end portrait:w-9",children:M.jsx(cD,{media:r,sendCommand:y})})]}),(e==null?void 0:e.available)&&e.tempC!=null&&M.jsx("div",{className:"ad-music-weather mt-6 hidden items-center justify-center gap-2 text-[11.5px] tracking-[0.08em] text-white/30 portrait:flex",children:M.jsxs("span",{children:[e.city?`${e.city} · `:"",e.tempC,"° ",e.label]})})]})}),M.jsx("div",{className:"ad-music-right relative h-full min-w-0 flex-1",children:M.jsx(hD,{media:r,positionMs:W,lyricOffsetMs:p,showTranslation:h,lyricRhythm:g,coverTint:N,onActiveLineChange:J})})]})]})}const Kp=r=>r==null||!Number.isFinite(r)?"—":`${Math.round(r)}%`;function mD({system:r,hiddenByDock:e=!1}){const[i,s]=X.useState(!0),l=r.vramUsedGb!=null&&r.vramTotalGb!=null&&r.vramTotalGb>0?`${r.vramUsedGb.toFixed(1)}/${Math.round(r.vramTotalGb)}G`:null,u=(r.gpuTempC??0)>=82||r.cpuPercent>=92;return M.jsxs("button",{type:"button",onClick:()=>s(d=>!d),disabled:e,"aria-expanded":i,"aria-label":i?"收起系统状态":"展开系统状态","aria-hidden":e,className:`ad-glass fixed bottom-5 right-5 z-20 flex h-10 items-center overflow-hidden rounded-full transition-[opacity,transform,scale,padding] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${e?"pointer-events-none opacity-0":"opacity-55 hover:opacity-85 active:scale-[0.96]"}`,style:{transform:e?"translate3d(0,12px,0) scale(0.95)":void 0,paddingLeft:i?14:0,paddingRight:i?16:0,width:i?void 0:40,justifyContent:i?void 0:"center"},children:[M.jsx(L2,{className:`h-[14px] w-[14px] shrink-0 ${u?"text-[#f5b862]":"text-white/60"}`,strokeWidth:1.8}),i&&M.jsxs("span",{className:"ad-rise ml-2.5 flex items-center gap-2 whitespace-nowrap font-mono text-[11px] tabular-nums tracking-tight text-white/75",children:[M.jsxs("span",{children:[M.jsx("span",{className:"text-white/40",children:"CPU "}),Kp(r.cpuPercent)]}),M.jsx("span",{className:"text-white/25",children:"·"}),r.gpuAvailable?M.jsxs(M.Fragment,{children:[M.jsxs("span",{children:[M.jsx("span",{className:"text-white/40",children:"GPU "}),Kp(r.gpuPercent)]}),l&&M.jsxs(M.Fragment,{children:[M.jsx("span",{className:"ad-sys-vram text-white/25",children:"·"}),M.jsxs("span",{className:"ad-sys-vram",children:[M.jsx("span",{className:"text-white/40",children:"VRAM "}),l]})]}),r.gpuTempC!=null&&M.jsxs(M.Fragment,{children:[M.jsx("span",{className:"text-white/25",children:"·"}),M.jsxs("span",{className:r.gpuTempC>=82?"text-[#f7cd8f]":void 0,children:[Math.round(r.gpuTempC),"°C"]})]})]}):M.jsxs("span",{children:[M.jsx("span",{className:"text-white/40",children:"RAM "}),Kp(r.ramPercent)]})]})]})}const gD=[{mode:"auto",label:"自动感应"},{mode:"landscape",label:"横屏"},{mode:"portrait",label:"竖屏"}];function xD(){var r,e;try{const i=((e=(r=window.AirDeskNative)==null?void 0:r.getOrientation)==null?void 0:e.call(r))??localStorage.getItem("airdesk:orientation");if(i==="landscape"||i==="portrait"||i==="auto")return i}catch{}return"auto"}const vD={wifi:!0,bluetooth:!0,refresh60hz:!0,dnd:!0,backgroundSync:!0},_D=[{key:"wifi",label:"暂停 Wi-Fi",hint:"纯 USB 零流量"},{key:"bluetooth",label:"暂停蓝牙",hint:"连蓝牙外设可关"},{key:"refresh60hz",label:"降至 60Hz",hint:"降低屏幕功耗"},{key:"dnd",label:"开启勿扰",hint:"屏蔽弹窗通知"},{key:"backgroundSync",label:"清理后台与同步",hint:"减少后台唤醒"}],yD=[{minutes:25,label:"番茄专注"},{minutes:45,label:"深度工作"},{minutes:15,label:"短冲刺"},{minutes:5,label:"短暂休息",kind:"break"}],SD=8e3,MD={always:{label:"常驻",next:"auto"},auto:{label:"高负载显示",next:"hidden"},hidden:{label:"隐藏",next:"always"}},sy=[{mode:"auto",label:"自动",Icon:JE},{mode:"clock",label:"时钟",Icon:k2},{mode:"music",label:"音乐",Icon:CE},{mode:"focus",label:"专注",Icon:Wl}],bD=[{label:"实时模式",enabled:!1},{label:"待机时钟",enabled:!0,preset:"idle"},{label:"音乐歌词",enabled:!0,preset:"music"},{label:"AI 执行中",enabled:!0,preset:"ai_working"},{label:"AI 等你确认",enabled:!0,preset:"ai_waiting"},{label:"AI 已完成",enabled:!0,preset:"ai_done"}];function ED({viewMode:r,setViewMode:e,dimLevel:i,setDimLevel:s,isFullscreen:l,toggleFullscreen:u,connected:d,usbConnected:h,ecoMode:m,ecoApplied:p,ecoOptions:v=vD,demoMode:g,pomodoro:x,dockOpen:y,onDockOpenChange:E,pureFocus:T,setPureFocus:S,autoNightDim:_,setAutoNightDim:A,systemBadgeMode:P,setSystemBadgeMode:R,sendCommand:z,daily:L,onOpenDaily:w}){const[N,Y]=X.useState(!1),[G,V]=X.useState(!1),[Z,q]=X.useState(!1),[H,K]=X.useState(!1),[W,B]=X.useState("实时模式"),[Q,j]=X.useState(xD),rt=X.useRef(null),ht=X.useCallback(lt=>{var It,Qt,ve;j(lt);try{localStorage.setItem("airdesk:orientation",lt)}catch{}if((It=window.AirDeskNative)!=null&&It.setOrientation){try{window.AirDeskNative.setOrientation(lt)}catch{}return}try{const fe=screen.orientation;lt==="auto"?(Qt=fe.unlock)==null||Qt.call(fe):(ve=fe.lock)==null||ve.call(fe,lt).catch(()=>{})}catch{}},[]),Et=X.useRef(null),Bt=N||G||Z||H,O=X.useCallback(()=>{Y(!1),V(!1),q(!1),K(!1),E(!1)},[E]),J=X.useCallback(()=>{window.clearTimeout(rt.current??void 0),rt.current=y&&!Bt?window.setTimeout(O,SD):null},[y,Bt,O]);X.useEffect(()=>(J(),()=>window.clearTimeout(rt.current??void 0)),[J]);const bt=()=>{T&&S(!1),E(!0)},Ct=lt=>{!lt.isPrimary||lt.button!==0||!y&&lt.clientY<window.innerHeight-56||(Et.current={id:lt.pointerId,x:lt.clientX,y:lt.clientY},lt.target.setPointerCapture(lt.pointerId))},Dt=lt=>{const It=Et.current;if((It==null?void 0:It.id)!==lt.pointerId)return;const Qt=lt.clientY-It.y;Math.abs(Qt)<=Math.abs(lt.clientX-It.x)||(y?Qt<32:Qt>-36)||(Et.current=null,y?O():bt())},wt=lt=>{var It;((It=Et.current)==null?void 0:It.id)===lt.pointerId&&(Et.current=null)},Ht={onPointerDown:Ct,onPointerMove:Dt,onPointerUp:wt,onPointerCancel:wt,onLostPointerCapture:wt};X.useEffect(()=>{g||B("实时模式")},[g]);const vt=d?h?"#5fd4a1":"#f5b862":"#f27a8f",Ft=d?h?"USB 已连接":"网络连接":"连接中断",Vt=sy.findIndex(lt=>lt.mode===r),jt=Math.round(i*100),ee=MD[P],mt=lt=>`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 ${lt?"bg-white/[0.1] text-white/90":"text-white/50 hover:bg-white/[0.05] hover:text-white/85"}`;return M.jsxs(M.Fragment,{children:[!y&&M.jsx("div",{"aria-hidden":!0,className:"fixed inset-x-0 bottom-0 z-[11] h-14 touch-none",...Ht}),!y&&!T&&M.jsxs("button",{type:"button","aria-label":`展开快捷栏 · ${Ft}`,"aria-expanded":!1,title:Ft,onClick:bt,...Ht,className:"ad-glass fixed bottom-4 left-1/2 z-30 flex h-7 w-14 -translate-x-1/2 touch-none items-center justify-center gap-1.5 rounded-full text-white/55 opacity-65 transition-opacity hover:opacity-100 portrait:bottom-5 portrait:left-5 portrait:translate-x-0",children:[M.jsx("span",{className:"h-1.5 w-1.5 rounded-full",style:{background:vt}}),h&&M.jsx(P1,{"aria-hidden":!0,className:"h-2.5 w-2.5"}),M.jsx(F2,{"aria-hidden":!0,className:"h-3 w-3",strokeWidth:1.6})]}),y&&!T&&M.jsx("button",{type:"button",tabIndex:-1,"aria-label":"关闭快捷栏",className:"fixed inset-0 z-20 cursor-default",onClick:O}),!T&&M.jsxs("div",{inert:!y,"aria-hidden":!y,className:`fixed bottom-5 left-1/2 z-30 -translate-x-1/2 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${y?"translate-y-0 opacity-100":"pointer-events-none translate-y-4 opacity-0"}`,onPointerDown:J,onPointerMove:J,onFocus:J,onKeyDown:lt=>{lt.key==="Escape"?O():J()},children:[N&&M.jsxs("div",{className:"ad-rise ad-obsidian absolute bottom-[calc(100%+8px)] right-0 w-[220px] rounded-[22px] !bg-[#0b0d13]/95 p-1.5",children:[M.jsx("div",{className:"px-3 pb-1 pt-2 text-[10.5px] tracking-[0.2em] text-white/35",children:"演示预设"}),bD.map(lt=>{const It=W===lt.label;return M.jsxs("button",{type:"button",onClick:()=>{B(lt.label),z(lt.preset?{type:"demo_mode",enabled:lt.enabled,preset:lt.preset}:{type:"demo_mode",enabled:lt.enabled}),Y(!1)},className:`flex h-11 w-full items-center justify-between rounded-[14px] px-3 text-left text-[13.5px] transition-colors duration-300 ${It?"bg-white/[0.08] text-white":"text-white/65 hover:bg-white/[0.05] hover:text-white/90"}`,children:[M.jsxs("span",{className:"flex items-center gap-2.5",children:[lt.preset?M.jsx(my,{className:"h-3.5 w-3.5 text-white/35",strokeWidth:1.8}):M.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#5fd4a1]"}),lt.label]}),It&&M.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-white/80"})]},lt.label)})]}),Z&&M.jsxs("div",{className:"ad-rise ad-obsidian absolute bottom-[calc(100%+8px)] left-1/2 w-[250px] -translate-x-1/2 rounded-[22px] !bg-[#0b0d13]/95 p-2",children:[M.jsx("div",{className:"px-2.5 pb-1.5 pt-1 text-[10.5px] tracking-[0.2em] text-white/35",children:"灵动岛番茄钟"}),M.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:yD.map(lt=>M.jsxs("button",{type:"button",onClick:()=>{x.start(lt.minutes,lt.label,lt.kind),q(!1)},className:"flex flex-col items-start rounded-[14px] border border-white/[0.05] bg-white/[0.03] px-3 py-2.5 text-left transition-colors hover:bg-white/[0.08]",children:[M.jsxs("span",{className:"font-mono text-[15px] font-medium tabular-nums text-white/90",children:[lt.minutes,"m"]}),M.jsx("span",{className:"text-[11px] text-white/45",children:lt.label})]},lt.minutes))}),M.jsxs("button",{type:"button",onClick:()=>{x.startStopwatch(),q(!1)},className:"mt-1.5 flex w-full items-center justify-between rounded-[14px] border border-white/[0.05] bg-white/[0.03] px-3 py-2 text-left text-[12px] text-white/75 transition-colors hover:bg-white/[0.08] hover:text-white",children:[M.jsx("span",{children:"正向计时 · 心流不设限"}),M.jsx("span",{className:"font-mono text-[11px] text-white/45",children:"00:00 → ∞"})]}),x.status!=="idle"&&M.jsxs("div",{className:"mt-2 flex items-center gap-1.5 border-t border-white/[0.06] pt-2",children:[M.jsxs("button",{type:"button",onClick:x.togglePause,className:"flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/[0.1] text-[12px] text-white hover:bg-white/[0.15]",children:[x.status==="running"?M.jsx(Sf,{className:"h-3.5 w-3.5"}):M.jsx(Mf,{className:"h-3.5 w-3.5"}),x.status==="running"?"暂停":"继续"]}),M.jsxs("button",{type:"button",onClick:()=>{x.reset(),q(!1)},className:"flex h-9 items-center justify-center gap-1 rounded-full bg-white/[0.05] px-3 text-[12px] text-white/60 hover:bg-white/[0.1] hover:text-white",children:[M.jsx(py,{className:"h-3.5 w-3.5"})," 结束"]})]}),M.jsx("button",{type:"button",onClick:()=>{e("focus"),O()},className:"mt-2 flex w-full items-center justify-center rounded-[14px] border border-white/[0.06] bg-white/[0.04] px-3 py-2.5 text-[12px] text-white/60 transition-colors hover:bg-white/[0.09] hover:text-white",children:"进入沉浸专注页 →"})]}),G&&M.jsxs("div",{className:"ad-rise ad-obsidian absolute bottom-[calc(100%+8px)] left-1/2 w-[260px] -translate-x-1/2 rounded-[22px] !bg-[#0b0d13]/95 px-4 py-3.5",children:[M.jsxs("div",{className:"flex items-center justify-between text-[11px] tracking-[0.14em] text-white/45",children:[M.jsx("span",{children:"夜间调暗"}),M.jsxs("span",{className:"font-mono tabular-nums text-white/65",children:[jt,"%"]})]}),M.jsx("input",{type:"range",min:0,max:75,step:1,value:jt,"aria-label":"夜间调暗",onChange:lt=>s(Number(lt.currentTarget.value)/100),className:"ad-range mt-2 w-full",style:{"--fill":`${jt/75*100}%`}}),M.jsxs("button",{type:"button",role:"switch","aria-checked":_,onClick:()=>A(!_),className:"mt-2.5 flex w-full items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-left text-[11px] text-white/75 hover:text-white",children:[M.jsx("span",{children:"夜间自动护眼 (22:30–07:00)"}),M.jsx("span",{"aria-hidden":!0,className:`rounded-full px-2 py-0.5 ${_?"bg-emerald-400/15 text-emerald-200":"bg-white/[0.08] text-white/50"}`,children:_?"开":"关"})]}),M.jsxs("button",{type:"button","aria-label":`硬件监控：${ee.label}`,onClick:()=>R(ee.next),className:"mt-2.5 flex w-full items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-left text-[11px] text-white/75 hover:text-white",children:[M.jsx("span",{children:"硬件监控"}),M.jsx("span",{"aria-live":"polite",className:`rounded-full px-2 py-0.5 transition-colors ${P==="hidden"?"bg-white/[0.08] text-white/50":"bg-emerald-400/15 text-emerald-200"}`,children:ee.label})]}),w&&M.jsxs("button",{type:"button","aria-label":"打开今日足迹",onClick:()=>{O(),w()},className:"mt-2.5 flex w-full items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-left text-[11px] text-white/75 hover:text-white",children:[M.jsx("span",{children:"今日足迹"}),M.jsx("span",{className:"px-2 tabular-nums text-white/50",children:L&&bf(L)?`${L.songsPlayed} 首 · ${L.aiCompleted} AI`:"查看"})]}),M.jsxs("div",{className:"mt-2.5 border-t border-white/[0.08] pt-2.5",children:[M.jsx("div",{className:"mb-1.5 text-[10.5px] tracking-[0.14em] text-white/45",children:"屏幕方向"}),M.jsx("div",{className:"grid grid-cols-3 gap-1 rounded-full bg-white/[0.04] p-1",children:gD.map(lt=>M.jsx("button",{type:"button",onClick:()=>ht(lt.mode),"aria-pressed":Q===lt.mode,className:`h-7 rounded-full text-[11px] font-medium transition-colors ${Q===lt.mode?"bg-white/[0.16] text-white":"text-white/50 hover:text-white/80"}`,children:lt.label},lt.mode))})]})]}),H&&M.jsxs("div",{id:"quickbar-eco",className:"ad-rise ad-obsidian absolute bottom-[calc(100%+8px)] right-0 w-[276px] rounded-[22px] p-3.5",children:[M.jsxs("div",{className:"flex items-center justify-between gap-2",children:[M.jsx("h2",{className:"text-[13px] font-medium text-white/90",children:"副屏省电模式"}),M.jsx("span",{role:"status",className:`rounded-full px-2 py-1 text-[11px] ${m?p?"bg-emerald-400/15 text-emerald-200":"bg-amber-400/10 text-amber-200":"bg-white/[0.06] text-white/55"}`,children:m?p?"已生效":"待接入平板":"已关闭"})]}),M.jsx("div",{className:"mt-2 grid gap-0.5",role:"group","aria-label":"省电项目",children:_D.map(({key:lt,label:It,hint:Qt})=>M.jsxs("button",{type:"button",role:"switch","aria-checked":v[lt],"aria-label":It,"aria-describedby":`eco-hint-${lt}`,onClick:()=>z({type:"tablet_eco_options",ecoOptions:{...v,[lt]:!v[lt]}}),className:"flex w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-emerald-300",children:[M.jsxs("span",{className:"leading-tight",children:[M.jsx("span",{className:"block text-[12px] text-white/85",children:It}),M.jsx("span",{id:`eco-hint-${lt}`,className:"block text-[10px] text-white/50",children:Qt})]}),M.jsx("span",{"aria-hidden":"true",className:`relative h-4 w-7 shrink-0 rounded-full transition-colors ${v[lt]?"bg-emerald-400/40 shadow-[0_0_8px_rgba(52,211,153,0.24)]":"bg-white/[0.12]"}`,children:M.jsx("span",{className:`absolute left-0.5 top-0.5 h-3 w-3 rounded-full transition-transform ${v[lt]?"translate-x-3 bg-emerald-200":"bg-white/45"}`})})]},lt))}),M.jsx("p",{className:"mt-2 px-2 text-[11px] text-white/50",children:"轻量渲染随省电模式自动开启"}),M.jsx("button",{type:"button",onClick:()=>z({type:"tablet_eco_mode",enabled:!m}),className:"mt-3 h-10 w-full rounded-full bg-emerald-400/15 text-[12px] font-medium text-emerald-100 transition-colors hover:bg-emerald-400/25",children:m?"恢复平板正常模式":"开启副屏省电"})]}),M.jsxs("div",{className:"ad-glass ad-quickbar flex max-w-[calc(100vw-20px)] touch-none items-center gap-1 rounded-full p-1.5 portrait:gap-0.5 portrait:p-1",...Ht,children:[M.jsxs("div",{className:"ad-quickbar-connection flex h-11 items-center gap-2 pl-3 pr-2 portrait:h-10 portrait:pl-2.5 portrait:pr-1.5",title:Ft,"aria-label":Ft,children:[M.jsxs("span",{className:"relative flex h-2 w-2",children:[!d&&M.jsx("span",{className:"ad-halo absolute inset-0 rounded-full",style:{background:vt}}),M.jsx("span",{className:"relative h-2 w-2 rounded-full",style:{background:vt,boxShadow:`0 0 8px ${vt}`}})]}),h&&d&&M.jsx(P1,{className:"h-3.5 w-3.5 text-white/40",strokeWidth:1.8})]}),M.jsx("span",{className:"ad-quickbar-divider mx-1 h-5 w-px bg-white/[0.08] portrait:mx-0.5"}),M.jsxs("div",{className:"ad-quickbar-views relative flex rounded-full bg-white/[0.035] p-[3px]",children:[M.jsx("span",{"aria-hidden":!0,className:"absolute bottom-[3px] top-[3px] w-[64px] rounded-full bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] portrait:w-[54px]",style:{transform:`translate3d(${Math.max(0,Vt)*100}%,0,0)`}}),sy.map(({mode:lt,label:It,Icon:Qt})=>M.jsxs("button",{type:"button",onClick:()=>e(lt),"aria-pressed":r===lt,className:`relative z-10 flex h-[38px] w-[64px] shrink-0 items-center justify-center gap-1.5 rounded-full text-[13px] transition-colors duration-300 portrait:h-[36px] portrait:w-[54px] portrait:gap-1 portrait:text-[12px] ${r===lt?"text-white":"text-white/45 hover:text-white/75"}`,children:[M.jsx(Qt,{className:"h-[14px] w-[14px] portrait:h-[13px] portrait:w-[13px]",strokeWidth:1.8}),It]},lt))]}),M.jsx("span",{className:"ad-quickbar-divider mx-1 h-5 w-px bg-white/[0.08] portrait:mx-0.5"}),M.jsx("button",{type:"button","aria-label":"番茄钟倒计时",onClick:()=>{q(lt=>!lt),V(!1),Y(!1),K(!1)},className:mt(Z||x.status!=="idle"),children:M.jsx(Wl,{className:"h-[17px] w-[17px]",strokeWidth:1.7})}),M.jsx("button",{type:"button","aria-label":"夜间调暗",onClick:()=>{V(lt=>!lt),Y(!1),q(!1),K(!1)},className:mt(G||i>0||_),children:M.jsx(AE,{className:"h-[17px] w-[17px]",strokeWidth:1.7})}),M.jsx("button",{type:"button","aria-label":"省电模式",title:"省电模式","aria-expanded":H,"aria-controls":H?"quickbar-eco":void 0,onClick:()=>{K(lt=>!lt),V(!1),q(!1),Y(!1)},className:mt(H||m),children:M.jsx(mE,{className:"h-[17px] w-[17px]",strokeWidth:1.7})}),M.jsx("button",{type:"button","aria-label":l?"退出全屏":"全屏",onClick:u,className:mt(!1),children:l?M.jsx(SE,{className:"h-[16px] w-[16px]",strokeWidth:1.7}):M.jsx(_E,{className:"h-[16px] w-[16px]",strokeWidth:1.7})}),M.jsxs("button",{type:"button","aria-label":"演示",onClick:()=>{Y(lt=>!lt),V(!1),q(!1),K(!1)},className:`ad-quickbar-demo flex h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 ${N||g?"bg-white/[0.1] text-white/90":"text-white/50 hover:bg-white/[0.05] hover:text-white/85"}`,children:[M.jsx(rE,{className:"h-[15px] w-[15px] shrink-0",strokeWidth:1.7}),M.jsx("span",{className:"ad-quickbar-demo-label whitespace-nowrap text-[12.5px]",children:"演示"}),g&&M.jsx("span",{className:"h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5b862]"})]}),M.jsx("button",{type:"button","aria-label":"纯净专注模式",title:"纯净专注",onClick:()=>{O(),S(!0)},className:mt(!1),children:M.jsx(aE,{className:"h-[17px] w-[17px]",strokeWidth:1.7})}),M.jsx("button",{type:"button","aria-label":"收起快捷栏",title:"收起快捷栏",onClick:O,className:"flex h-9 w-8 shrink-0 items-center justify-center rounded-full text-white/40 hover:bg-white/[0.05] hover:text-white/85",children:M.jsx(Jp,{"aria-hidden":!0,className:"h-4 w-4",strokeWidth:1.7})})]})]})]})}const wD=!0,TD=2e4,AD=1e4,RD='button, input, a, select, textarea, [contenteditable], [data-cover-gesture], [role="dialog"]',$p=r=>r instanceof Element&&!r.closest(RD);function CD(r,e,i){const s=r&&e,[l,u]=X.useState(s),d=X.useRef(s);return s&&(d.current=!0),X.useEffect(()=>{if(s){u(!0);return}if(!d.current)return;u(!0);const h=r?TD:AD,m=window.setTimeout(()=>{d.current=!1,u(!1)},h);return()=>window.clearTimeout(m)},[s,r,i]),s||l}function ND({submitLanPin:r,error:e}){const[i,s]=X.useState(""),[l,u]=X.useState(!1);return M.jsx("div",{className:"fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4 backdrop-blur-sm",children:M.jsxs("form",{role:"dialog","aria-modal":"true","aria-labelledby":"lan-pin-label",className:"ad-obsidian w-full max-w-[340px] rounded-[24px] !bg-[#0b0d13]/96 p-6",onSubmit:async d=>{d.preventDefault(),!(l||i.length!==4)&&(u(!0),await r(i)||u(!1))},children:[M.jsx("label",{id:"lan-pin-label",htmlFor:"lan-pin",className:"text-sm text-white/85",children:"输入电脑托盘中的 4 位局域网配对码"}),M.jsx("input",{autoFocus:!0,id:"lan-pin",type:"password",inputMode:"numeric",autoComplete:"off","aria-invalid":!!e,"aria-describedby":e?"lan-pin-error":void 0,maxLength:4,value:i,onChange:d=>s(d.currentTarget.value.replace(/\D/g,"")),className:"mt-4 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-center font-mono text-lg tracking-[0.28em] focus:border-white/35 focus:outline-none"}),e&&M.jsx("p",{id:"lan-pin-error",role:"alert",className:"mt-2 text-xs text-rose-200/85",children:e}),M.jsx("button",{type:"submit",disabled:l||i.length!==4,className:"mt-4 w-full rounded-full bg-white/10 py-2 text-sm text-white/90 hover:bg-white/15 disabled:opacity-40",children:l?"正在验证…":"连接"})]})})}function DD(){const{snapshot:r,hydrated:e,connected:i,livePositionMs:s,viewMode:l,setViewMode:u,dimLevel:d,setDimLevel:h,effectiveDimLevel:m,autoNightDim:p,setAutoNightDim:v,pureFocus:g,setPureFocus:x,systemBadgeMode:y,setSystemBadgeMode:E,lanAuthRequired:T,lanAuthError:S,submitLanPin:_,postControl:A,showTranslation:P,setShowTranslation:R,lyricOffsetMs:z,setLyricOffsetMs:L,lyricRhythm:w,setLyricRhythm:N,isFullscreen:Y,toggleFullscreen:G,sendCommand:V}=m2(),Z=X.useCallback(Jt=>V({type:"pomodoro_completed",minutes:Jt}),[V]),q=v2(Z);X.useEffect(()=>{new URLSearchParams(window.location.search).has("focusPreview")&&u("focus")},[u]);const[H,K]=X.useState(!1),W=H&&!!r.daily&&!g&&!T,B=()=>K(!0),Q=X.useCallback(()=>K(!1),[]);X.useEffect(()=>{(g||T)&&K(!1)},[g,T]);const[j,rt]=X.useState(!1),[ht,Et]=X.useState(!1),Bt=!i&&!T&&ht;X.useEffect(()=>{if(i||T){Et(!1);return}const Jt=window.setTimeout(()=>Et(!0),5e3);return()=>window.clearTimeout(Jt)},[i,T]);const[O,J]=X.useState(!1),[bt,Ct]=X.useState(wD),Dt=X.useRef(null),wt=X.useRef(null),Ht=Jt=>{x(Jt),J(Jt)};X.useEffect(()=>{g||(Dt.current=null,wt.current=null)},[g]),X.useEffect(()=>{if(!g||!O)return;const Jt=window.setTimeout(()=>J(!1),2500);return()=>window.clearTimeout(Jt)},[g,O]);const{media:vt,ai:Ft,system:Vt,meta:jt}=r,ee=!!jt.tabletEcoMode,mt=`${vt.title}|${vt.artist}|${vt.durationMs}`,lt=CD(vt.isAvailable,vt.isPlaying,mt),It=l==="focus",Qt=!It&&(l==="music"||l==="auto"&&lt&&!Bt),ve=!It&&!Qt,fe=Vt.vramTotalGb??0,de=(Vt.gpuTempC??0)>=72||Vt.cpuPercent>=80||fe>0&&(Vt.vramUsedGb??0)/fe>=.85,He=!g&&(y==="always"||y==="auto"&&de),$=Ft.activeTask,Ge=$&&$.needsAttention&&$.status!=="idle"?$.status:null,me=Jt=>({opacity:Jt?1:0,transform:Jt?"scale(1) translate3d(0,0,0)":"scale(0.965) translate3d(0,0,0)",filter:Jt?"blur(0px)":"blur(10px)",pointerEvents:Jt?"auto":"none",transition:"opacity 1100ms cubic-bezier(0.22,1,0.36,1), transform 1300ms cubic-bezier(0.22,1,0.36,1), filter 1100ms cubic-bezier(0.22,1,0.36,1)"});return M.jsxs("main",{className:"relative h-dvh w-screen overflow-hidden bg-[#07080b] text-white",onDoubleClick:Jt=>{g&&$p(Jt.target)&&Ht(!1)},onPointerDown:Jt=>{if(!(!g||Jt.pointerType!=="touch"||!Jt.isPrimary)){if(!$p(Jt.target)){Dt.current=null,wt.current=null;return}Dt.current={id:Jt.pointerId,x:Jt.clientX,y:Jt.clientY}}},onPointerMove:Jt=>{const Xt=Dt.current;(Xt==null?void 0:Xt.id)===Jt.pointerId&&Math.hypot(Jt.clientX-Xt.x,Jt.clientY-Xt.y)>=12&&(Dt.current=null,wt.current=null)},onPointerCancel:()=>{Dt.current=null,wt.current=null},onPointerUp:Jt=>{const Xt=Dt.current;if(!g||(Xt==null?void 0:Xt.id)!==Jt.pointerId)return;if(Dt.current=null,!$p(Jt.target)||Math.hypot(Jt.clientX-Xt.x,Jt.clientY-Xt.y)>=12){wt.current=null;return}const Re=wt.current;Re&&Jt.timeStamp-Re.time<=300&&Math.hypot(Jt.clientX-Re.x,Jt.clientY-Re.y)<32?Ht(!1):wt.current={x:Jt.clientX,y:Jt.clientY,time:Jt.timeStamp}},children:[M.jsxs("div",{className:"contents",inert:T||W,children:[M.jsx(w2,{coverDataUrl:vt.coverDataUrl,useCover:Qt&&vt.isAvailable,attention:g?null:Ge,ecoMode:ee}),M.jsx("section",{className:"absolute inset-0 z-10",style:me(e&&ve),inert:!e||!ve||j,"aria-hidden":!e||!ve,children:M.jsx(pw,{media:vt,weather:r.weather,showNowPlaying:!g&&l==="clock"&&vt.isAvailable&&vt.isPlaying,onOpenMusic:()=>u("music"),daily:r.daily,onOpenDaily:g?void 0:B})}),M.jsx("section",{className:"absolute inset-0 z-10",style:me(e&&Qt),inert:!e||!Qt||j,"aria-hidden":!e||!Qt,children:M.jsx(pD,{media:vt,weather:r.weather,livePositionMs:s,visible:e&&Qt,offline:Bt,postControl:A,pureFocus:g,showTranslation:P,setShowTranslation:R,lyricOffsetMs:z,setLyricOffsetMs:L,lyricRhythm:w,setLyricRhythm:N,sendCommand:V})}),M.jsx("section",{className:"absolute inset-0 z-10",style:me(e&&It),inert:!e||!It||j,"aria-hidden":!e||!It,children:M.jsx(W5,{pomodoro:q,media:vt,visible:e&&It,ecoMode:ee,pureFocus:g,onOpenMusic:()=>u("music")})}),!g&&M.jsx("div",{inert:j,children:M.jsx(ow,{activeTask:$,tasks:Ft.tasks,connected:i,pomodoro:q,suppressStandalonePomo:It&&q.status!=="finished",sendCommand:V})}),M.jsx(ED,{viewMode:l,setViewMode:u,dimLevel:d,setDimLevel:h,isFullscreen:Y,toggleFullscreen:G,connected:i,usbConnected:jt.usbConnected,ecoMode:ee,ecoApplied:!!jt.tabletEcoApplied,ecoOptions:jt.tabletEcoOptions,demoMode:!!jt.demoMode,pomodoro:q,dockOpen:j,onDockOpenChange:rt,pureFocus:g,setPureFocus:Ht,autoNightDim:p,setAutoNightDim:v,systemBadgeMode:y,setSystemBadgeMode:E,daily:r.daily,onOpenDaily:B,sendCommand:V}),bt&&!g&&!j&&M.jsxs("div",{className:"pointer-events-none fixed bottom-16 left-5 z-30 flex items-center gap-2 rounded-full border border-white/12 bg-[#0b0d13]/85 px-3.5 py-1.5 text-[11px] text-white/75 shadow-lg backdrop-blur-md",children:[M.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#5fd4a1]"}),M.jsx("span",{children:"原版成品前端在线体验 · 点切歌/滑封面看 400 粒子 · 底栏「演示」切 AI 状态"}),M.jsx("button",{type:"button","aria-label":"关闭提示",onClick:()=>Ct(!1),className:"pointer-events-auto ml-1 text-white/45 transition hover:text-white",children:"×"})]}),He&&M.jsx(mD,{system:Vt,hiddenByDock:j}),g&&O&&M.jsx("div",{className:"pointer-events-none fixed inset-x-0 bottom-[4.5rem] z-30 flex justify-center px-4",children:M.jsx("div",{role:"status",className:"ad-glass ad-focus-toast rounded-full px-4 py-2 text-center text-xs text-white/75",children:"已进入纯净专注 · 双击空白处或底边上滑退出"})})]}),W&&r.daily&&M.jsx(uw,{daily:r.daily,onClose:Q}),T&&M.jsx(ND,{submitLanPin:_,error:S}),M.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-[60] bg-black transition-opacity duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]",style:{opacity:m}})]})}class LD extends X.Component{constructor(){super(...arguments);De(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(i){return{hasError:!0,message:(i==null?void 0:i.message)||"Unexpected render error"}}componentDidCatch(i,s){console.error("[AirDesk] Render error:",i,s.componentStack)}render(){return this.state.hasError?M.jsxs("div",{className:"flex h-screen w-screen flex-col items-center justify-center gap-4 bg-[#07090f] px-6 text-center text-white/85",children:[M.jsx("div",{className:"text-[17px] font-medium",children:"AirDesk 界面遇到了一点意外"}),M.jsx("div",{className:"max-w-md text-[12px] text-white/45",children:this.state.message}),M.jsx("button",{type:"button",onClick:()=>window.location.reload(),className:"rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[13px] font-medium text-white transition hover:bg-white/15",children:"重新加载"})]}):this.props.children}}u2.createRoot(document.getElementById("root")).render(M.jsx(X.StrictMode,{children:M.jsx(LD,{children:M.jsx(DD,{})})}));
