(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();var Kd={exports:{}},il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function rM(){if(z_)return il;z_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return il.Fragment=n,il.jsx=a,il.jsxs=a,il}var P_;function sM(){return P_||(P_=1,Kd.exports=rM()),Kd.exports}var me=sM(),Jd={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function oM(){if(I_)return ue;I_=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,g={};function L(w,W,gt){this.props=w,this.context=W,this.refs=g,this.updater=gt||A}L.prototype.isReactComponent={},L.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},L.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function N(){}N.prototype=L.prototype;function D(w,W,gt){this.props=w,this.context=W,this.refs=g,this.updater=gt||A}var V=D.prototype=new N;V.constructor=D,y(V,L.prototype),V.isPureReactComponent=!0;var B=Array.isArray;function z(){}var P={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function R(w,W,gt){var ft=gt.ref;return{$$typeof:o,type:w,key:W,ref:ft!==void 0?ft:null,props:gt}}function F(w,W){return R(w.type,W,w.props)}function ct(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function rt(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(gt){return W[gt]})}var et=/\/+/g;function nt(w,W){return typeof w=="object"&&w!==null&&w.key!=null?rt(""+w.key):W.toString(36)}function H(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(z,z):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function J(w,W,gt,ft,Dt){var It=typeof w;(It==="undefined"||It==="boolean")&&(w=null);var Xt=!1;if(w===null)Xt=!0;else switch(It){case"bigint":case"string":case"number":Xt=!0;break;case"object":switch(w.$$typeof){case o:case n:Xt=!0;break;case S:return Xt=w._init,J(Xt(w._payload),W,gt,ft,Dt)}}if(Xt)return Dt=Dt(w),Xt=ft===""?"."+nt(w,0):ft,B(Dt)?(gt="",Xt!=null&&(gt=Xt.replace(et,"$&/")+"/"),J(Dt,W,gt,"",function(Re){return Re})):Dt!=null&&(ct(Dt)&&(Dt=F(Dt,gt+(Dt.key==null||w&&w.key===Dt.key?"":(""+Dt.key).replace(et,"$&/")+"/")+Xt)),W.push(Dt)),1;Xt=0;var Ct=ft===""?".":ft+":";if(B(w))for(var Nt=0;Nt<w.length;Nt++)ft=w[Nt],It=Ct+nt(ft,Nt),Xt+=J(ft,W,gt,It,Dt);else if(Nt=E(w),typeof Nt=="function")for(w=Nt.call(w),Nt=0;!(ft=w.next()).done;)ft=ft.value,It=Ct+nt(ft,Nt++),Xt+=J(ft,W,gt,It,Dt);else if(It==="object"){if(typeof w.then=="function")return J(H(w),W,gt,ft,Dt);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Xt}function q(w,W,gt){if(w==null)return w;var ft=[],Dt=0;return J(w,ft,"","",function(It){return W.call(gt,It,Dt++)}),ft}function St(w){if(w._status===-1){var W=w._result,gt=W();gt.then(function(ft){(w._status===0||w._status===-1)&&(w._status=1,w._result=ft,gt.status===void 0&&(gt.status="fulfilled",gt.value=ft))},function(ft){(w._status===0||w._status===-1)&&(w._status=2,w._result=ft,gt.status===void 0&&(gt.status="rejected",gt.reason=ft))}),w._status===-1&&(w._status=0,w._result=gt)}if(w._status===1)return w._result.default;throw w._result}var xt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function kt(w){var W=P.T,gt={};gt.types=W!==null?W.types:null,P.T=gt;try{var ft=w(),Dt=P.S;Dt!==null&&Dt(gt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(z,xt)}catch(It){xt(It)}finally{W!==null&&gt.types!==null&&(W.types=gt.types),P.T=W}}function ne(w){var W=P.T;if(W!==null){var gt=W.types;gt===null?W.types=[w]:gt.indexOf(w)===-1&&gt.push(w)}else kt(ne.bind(null,w))}var ce={map:q,forEach:function(w,W,gt){q(w,function(){W.apply(this,arguments)},gt)},count:function(w){var W=0;return q(w,function(){W++}),W},toArray:function(w){return q(w,function(W){return W})||[]},only:function(w){if(!ct(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ue.Activity=p,ue.Children=ce,ue.Component=L,ue.Fragment=a,ue.Profiler=u,ue.PureComponent=D,ue.StrictMode=s,ue.Suspense=m,ue.ViewTransition=x,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ue.__COMPILER_RUNTIME={__proto__:null,c:function(w){return P.H.useMemoCache(w)}},ue.addTransitionType=ne,ue.cache=function(w){return function(){return w.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(w,W,gt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ft=y({},w.props),Dt=w.key;if(W!=null)for(It in W.key!==void 0&&(Dt=""+W.key),W)!U.call(W,It)||It==="key"||It==="__self"||It==="__source"||It==="ref"&&W.ref===void 0||(ft[It]=W[It]);var It=arguments.length-2;if(It===1)ft.children=gt;else if(1<It){for(var Xt=Array(It),Ct=0;Ct<It;Ct++)Xt[Ct]=arguments[Ct+2];ft.children=Xt}return R(w.type,Dt,ft)},ue.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ue.createElement=function(w,W,gt){var ft,Dt={},It=null;if(W!=null)for(ft in W.key!==void 0&&(It=""+W.key),W)U.call(W,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Dt[ft]=W[ft]);var Xt=arguments.length-2;if(Xt===1)Dt.children=gt;else if(1<Xt){for(var Ct=Array(Xt),Nt=0;Nt<Xt;Nt++)Ct[Nt]=arguments[Nt+2];Dt.children=Ct}if(w&&w.defaultProps)for(ft in Xt=w.defaultProps,Xt)Dt[ft]===void 0&&(Dt[ft]=Xt[ft]);return R(w,It,Dt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(w){return{$$typeof:d,render:w}},ue.isValidElement=ct,ue.lazy=function(w){return{$$typeof:S,_payload:{_status:-1,_result:w},_init:St}},ue.memo=function(w,W){return{$$typeof:_,type:w,compare:W===void 0?null:W}},ue.startTransition=kt,ue.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ue.use=function(w){return P.H.use(w)},ue.useActionState=function(w,W,gt){return P.H.useActionState(w,W,gt)},ue.useCallback=function(w,W){return P.H.useCallback(w,W)},ue.useContext=function(w){return P.H.useContext(w)},ue.useDebugValue=function(){},ue.useDeferredValue=function(w,W){return P.H.useDeferredValue(w,W)},ue.useEffect=function(w,W){return P.H.useEffect(w,W)},ue.useEffectEvent=function(w){return P.H.useEffectEvent(w)},ue.useId=function(){return P.H.useId()},ue.useImperativeHandle=function(w,W,gt){return P.H.useImperativeHandle(w,W,gt)},ue.useInsertionEffect=function(w,W){return P.H.useInsertionEffect(w,W)},ue.useLayoutEffect=function(w,W){return P.H.useLayoutEffect(w,W)},ue.useMemo=function(w,W){return P.H.useMemo(w,W)},ue.useOptimistic=function(w,W){return P.H.useOptimistic(w,W)},ue.useReducer=function(w,W,gt){return P.H.useReducer(w,W,gt)},ue.useRef=function(w){return P.H.useRef(w)},ue.useState=function(w){return P.H.useState(w)},ue.useSyncExternalStore=function(w,W,gt){return P.H.useSyncExternalStore(w,W,gt)},ue.useTransition=function(){return P.H.useTransition()},ue.version="19.3.1",ue}var B_;function Sp(){return B_||(B_=1,Jd.exports=oM()),Jd.exports}var Mt=Sp(),$d={exports:{}},al={},th={exports:{}},eh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function lM(){return F_||(F_=1,(function(o){function n(H,J){var q=H.length;H.push(J);t:for(;0<q;){var St=q-1>>>1,xt=H[St];if(0<u(xt,J))H[St]=J,H[q]=xt,q=St;else break t}}function a(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var J=H[0],q=H.pop();if(q!==J){H[0]=q;t:for(var St=0,xt=H.length,kt=xt>>>1;St<kt;){var ne=2*(St+1)-1,ce=H[ne],w=ne+1,W=H[w];if(0>u(ce,q))w<xt&&0>u(W,ce)?(H[St]=W,H[w]=q,St=w):(H[St]=ce,H[ne]=q,St=ne);else if(w<xt&&0>u(W,q))H[St]=W,H[w]=q,St=w;else break t}}return J}function u(H,J){var q=H.sortIndex-J.sortIndex;return q!==0?q:H.id-J.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],_=[],S=1,p=null,x=3,M=!1,E=!1,A=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(H){for(var J=a(_);J!==null;){if(J.callback===null)s(_);else if(J.startTime<=H)s(_),J.sortIndex=J.expirationTime,n(m,J);else break;J=a(_)}}function V(H){if(A=!1,D(H),!E)if(a(m)!==null)E=!0,B||(B=!0,ct());else{var J=a(_);J!==null&&nt(V,J.startTime-H)}}var B=!1,z=-1,P=5,U=-1;function R(){return y?!0:!(o.unstable_now()-U<P)}function F(){if(y=!1,B){var H=o.unstable_now();U=H;var J=!0;try{t:{E=!1,A&&(A=!1,L(z),z=-1),M=!0;var q=x;try{e:{for(D(H),p=a(m);p!==null&&!(p.expirationTime>H&&R());){var St=p.callback;if(typeof St=="function"){p.callback=null,x=p.priorityLevel;var xt=St(p.expirationTime<=H);if(H=o.unstable_now(),typeof xt=="function"){p.callback=xt,D(H),J=!0;break e}p===a(m)&&s(m),D(H)}else s(m);p=a(m)}if(p!==null)J=!0;else{var kt=a(_);kt!==null&&nt(V,kt.startTime-H),J=!1}}break t}finally{p=null,x=q,M=!1}J=void 0}}finally{J?ct():B=!1}}}var ct;if(typeof N=="function")ct=function(){N(F)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,et=rt.port2;rt.port1.onmessage=F,ct=function(){et.postMessage(null)}}else ct=function(){g(F,0)};function nt(H,J){z=g(function(){H(o.unstable_now())},J)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(H){H.callback=null},o.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(H){switch(x){case 1:case 2:case 3:var J=3;break;default:J=x}var q=x;x=J;try{return H()}finally{x=q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(H,J){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=x;x=H;try{return J()}finally{x=q}},o.unstable_scheduleCallback=function(H,J,q){var St=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?St+q:St):q=St,H){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=q+xt,H={id:S++,callback:J,priorityLevel:H,startTime:q,expirationTime:xt,sortIndex:-1},q>St?(H.sortIndex=q,n(_,H),a(m)===null&&H===a(_)&&(A?(L(z),z=-1):A=!0,nt(V,q-St))):(H.sortIndex=xt,n(m,H),E||M||(E=!0,B||(B=!0,ct()))),H},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(H){var J=x;return function(){var q=x;x=J;try{return H.apply(this,arguments)}finally{x=q}}}})(eh)),eh}var H_;function uM(){return H_||(H_=1,th.exports=lM()),th.exports}var nh={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function cM(){if(G_)return On;G_=1;var o=Sp();function n(S){var p="https://react.dev/errors/"+S;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+S+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:S,containerInfo:p,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(S,p){if(S==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(S){return{$$typeof:f,_reason:S}},On.createPortal=function(S,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return d(S,p,null,x)},On.flushSync=function(S){var p=m.T,x=s.p;try{if(m.T=null,s.p=2,S)return S()}finally{m.T=p,s.p=x,s.d.f()}},On.preconnect=function(S,p){typeof S=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(S,p))},On.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},On.preinit=function(S,p){if(typeof S=="string"&&p&&typeof p.as=="string"){var x=p.as,M=_(x,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(S,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(S,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},On.preinitModule=function(S,p){if(typeof S=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=_(p.as,p.crossOrigin);s.d.M(S,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(S)},On.preload=function(S,p){if(typeof S=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=_(x,p.crossOrigin);s.d.L(S,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},On.preloadModule=function(S,p){if(typeof S=="string")if(p){var x=_(p.as,p.crossOrigin);s.d.m(S,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(S)},On.requestFormReset=function(S){s.d.r(S)},On.unstable_batchedUpdates=function(S,p){return S(p)},On.useFormState=function(S,p,x){return m.H.useFormState(S,p,x)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var V_;function fM(){if(V_)return nh.exports;V_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),nh.exports=cM(),nh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function dM(){if(X_)return al;X_=1;var o=uM(),n=Sp(),a=fM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function _(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return m(l),t;if(c===r)return m(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var v=!1,T=l.child;T;){if(T===i){v=!0,i=l,r=c;break}if(T===r){v=!0,r=l,i=c;break}T=T.sibling}if(!v){for(T=c.child;T;){if(T===i){v=!0,i=c,r=l;break}if(T===r){v=!0,r=c,i=l;break}T=T.sibling}if(!v)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function S(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=S(t),e!==null)return e;t=t.sibling}return null}function p(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&p(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function E(t){var e=[null,null],i=x(t);return i===null||A(e,t,i.child,{foundSelf:!1}),e}function A(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&A(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var g=null,L=null;function N(t,e,i){return t===i?!0:t===e?(g=t,!0):!1}function D(t,e,i){return t===i?(L=t,!1):t===e?(L!==null&&(g=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var z=Object.assign,P=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ct=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),et=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),ne=Symbol.for("react.legacy_hidden"),ce=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),gt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function It(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case rt:return"Profiler";case ct:return"StrictMode";case J:return"Suspense";case q:return"SuspenseList";case kt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case nt:return t.displayName||"Context";case et:return(t._context.displayName||"Context")+".Consumer";case H:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:It(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return It(t(e))}catch{}}return null}var Xt=Array.isArray,Ct=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re={pending:!1,data:null,method:null,action:null},k=[],an=-1;function re(t){return{current:t}}function Jt(t){0>an||(t.current=k[an],k[an]=null,an--)}function Tt(t,e){an++,k[an]=t.current,t.current=e}var _e=re(null),Wt=re(null),O=re(null),b=re(null);function it(t,e){switch(Tt(O,e),Tt(Wt,t),Tt(_e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?k0(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=k0(e),t=Y0(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(_e),Tt(_e,t)}function vt(){Jt(_e),Jt(Wt),Jt(O)}function yt(t){var e=t.memoizedState;e!==null&&(Os._currentValue=e.memoizedState,Tt(b,t)),e=_e.current;var i=Y0(e,t.type);e!==i&&(Tt(Wt,t),Tt(_e,i))}function _t(t){Wt.current===t&&(Jt(_e),Jt(Wt)),b.current===t&&(Jt(b),Os._currentValue=Re)}var Qt,Ht;function Gt(t){if(Qt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Qt=e&&e[1]||"",Ht=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Qt+t+Ht}var bt=!1;function dt(t,e){if(!t||bt)return"";bt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Bt){var Y=Bt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Bt){Y=Bt}mt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){Y=Bt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Bt){if(Bt&&Y&&typeof Bt.stack=="string")return[Bt.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),v=c[0],T=c[1];if(v&&T){var I=v.split(`
`),j=T.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===j.length)for(r=I.length-1,l=j.length-1;1<=r&&0<=l&&I[r]!==j[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==j[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==j[l]){var at=`
`+I[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=l);break}}}finally{bt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Gt(i):""}function wt(t,e){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==e&&e!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return dt(t.type,!1);case 11:return dt(t.type.render,!1);case 1:return dt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function Yt(t){try{var e="",i=null;do e+=wt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Zt=Object.prototype.hasOwnProperty,Et=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ot=o.unstable_shouldYield,se=o.unstable_requestPaint,G=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,ht=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,zt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,He=o.log,ln=o.unstable_setDisableYieldValue,ve=null,Ge=null;function rn(t){if(typeof He=="function"&&ln(t),Ge&&typeof Ge.setStrictMode=="function")try{Ge.setStrictMode(ve,t)}catch{}}var yn=Math.clz32?Math.clz32:di,pr=Math.log,ti=Math.LN2;function di(t){return t>>>=0,t===0?32:31-(pr(t)/ti|0)|0}var Ke=256,Ve=262144,gn=4194304;function ei(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function hi(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~c,r!==0?l=ei(r):(v&=T,v!==0?l=ei(v):i||(i=T&~t,i!==0&&(l=ei(i))))):(T=r&~c,T!==0?l=ei(T):v!==0?l=ei(v):i||(i=r&~t,i!==0&&(l=ei(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Fi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function mr(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-yn(i),l=1<<r;e|=t[r],i&=~l}return e}function Ca(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yl(){var t=gn;return gn<<=1,(gn&62914560)===0&&(gn=4194304),t}function po(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function gr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function bc(t,e,i,r,l,c){var v=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var T=t.entanglements,I=t.expirationTimes,j=t.hiddenUpdates;for(i=v&~i;0<i;){var at=31-yn(i),mt=1<<at;T[at]=0,I[at]=-1;var Y=j[at];if(Y!==null)for(j[at]=null,at=0;at<Y.length;at++){var tt=Y[at];tt!==null&&(tt.lane&=-536870913)}i&=~mt}r!==0&&Ml(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(v&~e))}function Ml(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-yn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function C(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-yn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function Q(t,e){var i=e&-e;return i=(i&42)!==0?1:st(i),(i&(t.suspendedLanes|e))!==0?0:i}function st(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:C_(t.type))}function Rt(t,e){var i=Nt.p;try{return Nt.p=t,e()}finally{Nt.p=i}}var Pt=Math.random().toString(36).slice(2),Lt="__reactFiber$"+Pt,Ft="__reactProps$"+Pt,ie="__reactContainer$"+Pt,le="__reactEvents$"+Pt,ee="__reactListeners$"+Pt,Ae="__reactHandles$"+Pt,we="__reactResources$"+Pt,We="__reactMarker$"+Pt,Xe="__reactLoad$"+Pt;function Se(t){delete t[Lt],delete t[Ft],delete t[ee],delete t[Ae]}function Kt(t){var e;if(e=t[Lt])return e;for(var i=t.parentNode;i;){if(e=i[ie]||i[Lt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=l_(t);t!==null;){if(i=t[Lt])return i;t=l_(t)}return e}t=i,i=t.parentNode}return null}function Je(t){if(t=t[Lt]||t[ie]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Me(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Mn(t){var e=t[we];return e||(e=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Qe(t){t[We]=!0}function zn(t){t[Xe]=void 0}var wa=new Set,ke={};function un(t,e){_n(t,e),_n(t+"Capture",e)}function _n(t,e){for(ke[t]=e,t=0;t<e.length;t++)wa.add(e[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},Kr={};function ea(t){return Zt.call(Kr,t)?!0:Zt.call(Cn,t)?!1:Rn.test(t)?Kr[t]=!0:(Cn[t]=!0,!1)}var De=!1;function Dp(){var t=De;return De=!1,t}function El(t,e,i){if(ea(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Tl(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function na(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Up(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(v){i=""+v,c.call(this,v)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(v){i=""+v},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ac(t){if(!t._valueTracker){var e=Up(t)?"checked":"value";t._valueTracker=bS(t,e,""+t[e])}}function Np(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Up(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var AS=/[\n"\\]/g;function pi(t){return t.replace(AS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Rc(t,e,i,r,l,c,v,T){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),e!=null?v==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ni(e)):t.value!==""+ni(e)&&(t.value=""+ni(e)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),e!=null?v==="number"&&t.value==e?Cc(t,ni(t.value)):Cc(t,ni(e)):i!=null?Cc(t,ni(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function Lp(t,e,i,r,l,c,v,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Ac(t);return}i=i!=null?""+ni(i):"",e=e!=null?""+ni(e):i,T||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),Ac(t)}function Cc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Jr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ni(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Op(t,e,i){if(e!=null&&(e=""+ni(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+ni(i):""}function zp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Xt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=ni(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Ac(t)}function $r(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var RS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||RS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Ip(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Pp(t,l,r),De=!0)}else for(var c in e)e.hasOwnProperty(c)&&Pp(t,c,e[c])}function wc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var CS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return wS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Hi(){}var Dc=null;function Uc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ts=null,es=null;function Bp(t){var e=Je(t);if(e&&(t=e.stateNode)){var i=t[Ft]||null;t:switch(t=e.stateNode,e.type){case"input":if(Rc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+pi(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Ft]||null;if(!l)throw Error(s(90));Rc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Np(r)}break t;case"textarea":Op(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Jr(t,!!i.multiple,e,!1)}}}var Nc=!1;function Fp(t,e,i){if(Nc)return t(e,i);Nc=!0;try{var r=t(e);return r}finally{if(Nc=!1,(ts!==null||es!==null)&&(bu(),ts&&(e=ts,t=es,es=ts=null,Bp(e),t)))for(e=0;e<t.length;e++)Bp(t[e])}}function mo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Ft]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lc=!1;if(ia)try{var go={};Object.defineProperty(go,"passive",{get:function(){Lc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Lc=!1}var Da=null,Oc=null,Al=null;function Hp(){if(Al)return Al;var t,e=Oc,i=e.length,r,l="value"in Da?Da.value:Da.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var v=i-t;for(r=1;r<=v&&e[i-r]===l[c-r];r++);return Al=l.slice(t,1<r?1-r:void 0)}function Rl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cl(){return!0}function Gp(){return!1}function Fn(t){function e(i,r,l,c,v){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=v,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(i=t[T],this[T]=i?i(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Cl:Gp,this.isPropagationStopped=Gp,this}return z(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Cl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Cl)},persist:function(){},isPersistent:Cl}),e}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wl=Fn(Ua),_o=z({},Ua,{view:0,detail:0}),DS=Fn(_o),zc,Pc,vo,Dl=z({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(zc=t.screenX-vo.screenX,Pc=t.screenY-vo.screenY):Pc=zc=0,vo=t),zc)},movementY:function(t){return"movementY"in t?t.movementY:Pc}}),Vp=Fn(Dl),US=z({},Dl,{dataTransfer:0}),NS=Fn(US),LS=z({},_o,{relatedTarget:0}),Ic=Fn(LS),OS=z({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),zS=Fn(OS),PS=z({},Ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),IS=Fn(PS),BS=z({},Ua,{data:0}),Xp=Fn(BS),FS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},GS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function VS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=GS[t])?!!e[t]:!1}function Bc(){return VS}var XS=z({},_o,{key:function(t){if(t.key){var e=FS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Rl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?HS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bc,charCode:function(t){return t.type==="keypress"?Rl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Rl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kS=Fn(XS),YS=z({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),kp=Fn(YS),qS=z({},Ua,{submitter:0}),WS=Fn(qS),ZS=z({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bc}),jS=Fn(ZS),QS=z({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),KS=Fn(QS),JS=z({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=Fn(JS),tx=z({},Ua,{newState:0,oldState:0,source:0}),ex=Fn(tx),nx=[9,13,27,32],Fc=ia&&"CompositionEvent"in window,So=null;ia&&"documentMode"in document&&(So=document.documentMode);var ix=ia&&"TextEvent"in window&&!So,Yp=ia&&(!Fc||So&&8<So&&11>=So),qp=" ",Wp=!1;function Zp(t,e){switch(t){case"keyup":return nx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ns=!1;function ax(t,e){switch(t){case"compositionend":return jp(e);case"keypress":return e.which!==32?null:(Wp=!0,qp);case"textInput":return t=e.data,t===qp&&Wp?null:t;default:return null}}function rx(t,e){if(ns)return t==="compositionend"||!Fc&&Zp(t,e)?(t=Hp(),Al=Oc=Da=null,ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yp&&e.locale!=="ko"?null:e.data;default:return null}}var sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sx[t.type]:e==="textarea"}function Kp(t,e,i,r){ts?es?es.push(r):es=[r]:ts=r,e=Uu(e,"onChange"),0<e.length&&(i=new wl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var xo=null,yo=null;function ox(t){B0(t,0)}function Ul(t){var e=Me(t);if(Np(e))return t}function Jp(t,e){if(t==="change")return e}var $p=!1;if(ia){var Hc;if(ia){var Gc="oninput"in document;if(!Gc){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),Gc=typeof tm.oninput=="function"}Hc=Gc}else Hc=!1;$p=Hc&&(!document.documentMode||9<document.documentMode)}function em(){xo&&(xo.detachEvent("onpropertychange",nm),yo=xo=null)}function nm(t){if(t.propertyName==="value"&&Ul(yo)){var e=[];Kp(e,yo,t,Uc(t)),Fp(ox,e)}}function lx(t,e,i){t==="focusin"?(em(),xo=e,yo=i,xo.attachEvent("onpropertychange",nm)):t==="focusout"&&em()}function ux(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ul(yo)}function cx(t,e){if(t==="click")return Ul(e)}function fx(t,e){if(t==="input"||t==="change")return Ul(e)}function dx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ii=typeof Object.is=="function"?Object.is:dx;function Mo(t,e){if(ii(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Zt.call(e,l)||!ii(t[l],e[l]))return!1}return!0}function Vc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function am(t,e){var i=im(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=im(i)}}function rm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?rm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Vc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Vc(t.document)}return e}function Xc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var hx=ia&&"documentMode"in document&&11>=document.documentMode,is=null,kc=null,Eo=null,Yc=!1;function om(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Yc||is==null||is!==Vc(r)||(r=is,"selectionStart"in r&&Xc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Eo&&Mo(Eo,r)||(Eo=r,r=Uu(kc,"onSelect"),0<r.length&&(e=new wl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=is)))}function _r(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var as={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},qc={},lm={};ia&&(lm=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function vr(t){if(qc[t])return qc[t];if(!as[t])return t;var e=as[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in lm)return qc[t]=e[i];return t}var um=vr("animationend"),cm=vr("animationiteration"),fm=vr("animationstart"),px=vr("transitionrun"),mx=vr("transitionstart"),gx=vr("transitioncancel"),dm=vr("transitionend"),hm=new Map,Wc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wc.push("scrollEnd");function bi(t,e){hm.set(t,e),un(e,[t])}var _x=0;function aa(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=wi.identifierPrefix;var i=_x++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function pm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ts;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ra(t,e){return t=pm(t),e=pm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Nl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mi=[],rs=0,Zc=0;function Ll(){for(var t=rs,e=Zc=rs=0;e<t;){var i=mi[e];mi[e++]=null;var r=mi[e];mi[e++]=null;var l=mi[e];mi[e++]=null;var c=mi[e];if(mi[e++]=null,r!==null&&l!==null){var v=r.pending;v===null?l.next=l:(l.next=v.next,v.next=l),r.pending=l}c!==0&&mm(i,l,c)}}function Ol(t,e,i,r){mi[rs++]=t,mi[rs++]=e,mi[rs++]=i,mi[rs++]=r,Zc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function jc(t,e,i,r){return Ol(t,e,i,r),zl(t)}function Sr(t,e){return Ol(t,null,null,e),zl(t)}function mm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-yn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function zl(t){if(50<Yo)throw Yo=0,Tu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ss={};function vx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,i,r){return new vx(t,e,i,r)}function Qc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,e){var i=t.alternate;return i===null?(i=qn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function gm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Pl(t,e,i,r,l,c){var v=0;if(r=t,typeof r=="function")Qc(r)&&(v=1);else if(typeof r=="string")v=qy(t,i,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case kt:return t=qn(31,i,e,l),t.elementType=kt,t.lanes=c,t;case F:return xr(i.children,l,c,e);case ct:v=8,l|=24;break;case rt:return t=qn(12,i,e,l|2),t.elementType=rt,t.lanes=c,t;case J:return t=qn(13,i,e,l),t.elementType=J,t.lanes=c,t;case q:return t=qn(19,i,e,l),t.elementType=q,t.lanes=c,t;case ne:case w:return t=l|32,t=qn(30,i,e,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case nt:v=10;break t;case et:v=9;break t;case H:v=11;break t;case St:v=14;break t;case xt:v=16,r=null;break t}v=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=qn(v,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function xr(t,e,i,r){return t=qn(7,t,r,e),t.lanes=i,t}function Kc(t,e,i){return t=qn(6,t,null,e),t.lanes=i,t}function _m(t){var e=qn(18,null,null,0);return e.stateNode=t,e}function Jc(t,e,i){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var vm=new WeakMap;function gi(t,e){if(typeof t=="object"&&t!==null){var i=vm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Yt(e)},vm.set(t,e),e)}return{value:t,source:e,stack:Yt(e)}}var os=[],ls=0,Il=null,To=0,_i=[],vi=0,Na=null,Gi=1,Vi="";function oa(t,e){os[ls++]=To,os[ls++]=Il,Il=t,To=e}function Sm(t,e,i){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Na,Na=t;var r=Gi;t=Vi;var l=32-yn(r)-1;r&=~(1<<l),i+=1;var c=32-yn(e)+l;if(30<c){var v=l-l%5;c=(r&(1<<v)-1).toString(32),r>>=v,l-=v,Gi=1<<32-yn(e)+l|i<<l|r,Vi=c+t}else Gi=1<<c|i<<l|r,Vi=t}function Bl(t){t.return!==null&&(oa(t,1),Sm(t,1,0))}function $c(t){for(;t===Il;)Il=os[--ls],os[ls]=null,To=os[--ls],os[ls]=null;for(;t===Na;)Na=_i[--vi],_i[vi]=null,Vi=_i[--vi],_i[vi]=null,Gi=_i[--vi],_i[vi]=null}function xm(t,e){_i[vi++]=Gi,_i[vi++]=Vi,_i[vi++]=Na,Gi=e.id,Vi=e.overflow,Na=t}var En=null,Ze=null,ge=!1,La=null,Si=!1,tf=Error(s(519));function Oa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bo(gi(e,t)),tf}function ym(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Lt]=t,e[Ft]=r,i){case"dialog":ye("cancel",e),ye("close",e);break;case"iframe":case"object":case"embed":ye("load",e);break;case"video":case"audio":for(i=0;i<Wo.length;i++)ye(Wo[i],e);break;case"source":ye("error",e);break;case"img":case"image":case"link":ye("error",e),ye("load",e);break;case"details":ye("toggle",e);break;case"input":ye("invalid",e),Lp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",e);break;case"textarea":ye("invalid",e),zp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||V0(e.textContent,i)?(r.popover!=null&&(ye("beforetoggle",e),ye("toggle",e)),r.onScroll!=null&&ye("scroll",e),r.onScrollEnd!=null&&ye("scrollend",e),r.onClick!=null&&(e.onclick=Hi),e=!0):e=!1,e||Oa(t,!0)}function Fl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:En=En.return}}function us(t){if(t!==En)return!1;if(!ge)return Fl(t),ge=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ud(t.type,t.memoizedProps)),i=!i),i&&Ze&&Oa(t),Fl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=o_(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=o_(t)}else e===27?(e=Ze,Qa(t.type)?(t=Hd,Hd=null,Ze=t):Ze=e):Ze=En?yi(t.stateNode.nextSibling):null;return!0}function yr(){Ze=En=null,ge=!1}function ef(){var t=La;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),La=null),t}function bo(t){La===null?La=[t]:La.push(t)}var nf=re(null),Mr=null,la=null;function za(t,e,i){Tt(nf,e._currentValue),e._currentValue=i}function ua(t){t._currentValue=nf.current,Jt(nf)}function Hl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function af(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var v=l.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=l;for(var I=0;I<e.length;I++)if(T.context===e[I]){c.lanes|=i,T=c.alternate,T!==null&&(T.lanes|=i),Hl(c.return,i,t),r||(v=null);break t}c=T.next}}else if(l.tag===18){if(v=l.return,v===null)throw Error(s(341));v.lanes|=i,c=v.alternate,c!==null&&(c.lanes|=i),Hl(v,i,t),v=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,v=l.alternate,v!==null&&(v.lanes|=i),Hl(l.return,i,t),v=l.child,v=v!==null?v.sibling:null):v=l.child;if(v!==null)v.return=l;else for(v=l;v!==null;){if(v===t){v=null;break}if(l=v.sibling,l!==null){l.return=v.return,v=l;break}v=v.return}l=v}}function Er(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var v=l.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var T=l.type;ii(l.pendingProps.value,v.value)||(t!==null?t.push(T):t=[T])}}else if(l===b.current){if(v=l.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Os):t=[Os])}l=l.return}return t!==null&&af(e,t,i,r),e.flags|=262144,t!==null}function Gl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){Mr=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function wn(t){return Mm(Mr,t)}function Vl(t,e){return Mr===null&&Tr(t),Mm(t,e)}function Mm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},la===null){if(t===null)throw Error(s(308));la=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else la=la.next=e;return i}var Sx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},xx=o.unstable_scheduleCallback,yx=o.unstable_NormalPriority,cn={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rf(){return{controller:new Sx,data:new Map,refCount:0}}function Ao(t){t.refCount--,t.refCount===0&&xx(yx,function(){t.controller.abort()})}function Em(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Ro=null;function Mx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Co=null,sf=0,br=0,cs=null;function Ex(t,e){if(Co===null){var i=Co=[];sf=0,br=Md(),cs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return sf++,e.then(Tm,Tm),e}function Tm(){if(--sf===0&&(Ro=null,Co!==null)){cs!==null&&(cs.status="fulfilled");var t=Co;Co=null,br=0,cs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Tx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var bm=Ct.S;Ct.S=function(t,e){if(_0=G(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Ex(t,e),Ro!==null)for(var i=Cs;i!==null;)Em(i,Ro),i=i.next;if(i=t.types,i!==null){for(var r=Cs;r!==null;)Em(r,i),r=r.next;if(br!==0){r=Ro,r===null&&(r=Ro=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}bm!==null&&bm(t,e)};var Ar=re(null);function of(){var t=Ar.current;return t!==null?t:Ye.pooledCache}function Xl(t,e){e===null?Tt(Ar,Ar.current):Tt(Ar,e.pool)}function Am(){var t=of();return t===null?null:{parent:cn._currentValue,pool:t}}var fs=Error(s(460)),lf=Error(s(474)),kl=Error(s(542)),Yl={then:function(){}};function Rm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Hi,Hi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Hi,Hi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dm(t),t}throw Cr=e,fs}}function Rr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cr=i,fs):i}}var Cr=null;function wm(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function Dm(t){if(t===fs||t===kl)throw Error(s(483))}var ds=null,wo=0;function ql(t){var e=wo;return wo+=1,ds===null&&(ds=[]),Cm(ds,t,e)}function Pa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Wl(t,e){throw e.$$typeof===P?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Um(t){function e(Z,X){if(t){var $=Z.deletions;$===null?(Z.deletions=[X],Z.flags|=16):$.push(X)}}function i(Z,X){if(!t)return null;for(;X!==null;)e(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key===null?X.set(Z.index,Z):X.set(Z.key,Z),Z=Z.sibling;return X}function l(Z,X){return Z=sa(Z,X),Z.index=0,Z.sibling=null,Z}function c(Z,X,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<X?(Z.flags|=2,X):$):(Z.flags|=134217730,X)):(Z.flags|=1048576,X)}function v(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function T(Z,X,$,pt){return X===null||X.tag!==6?(X=Kc($,Z.mode,pt),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function I(Z,X,$,pt){var qt=$.type;return qt===F?(Z=at(Z,X,$.props.children,pt,$.key),Pa(Z,$),Z):X!==null&&(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type)?(X=l(X,$.props),Pa(X,$),X.return=Z,X):(X=Pl($.type,$.key,$.props,null,Z.mode,pt),Pa(X,$),X.return=Z,X)}function j(Z,X,$,pt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=Jc($,Z.mode,pt),X.return=Z,X):(X=l(X,$.children||[]),X.return=Z,X)}function at(Z,X,$,pt,qt){return X===null||X.tag!==7?(X=xr($,Z.mode,pt,qt),X.return=Z,X):(X=l(X,$),X.return=Z,X)}function mt(Z,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Kc(""+X,Z.mode,$),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case U:return $=Pl(X.type,X.key,X.props,null,Z.mode,$),Pa($,X),$.return=Z,$;case R:return X=Jc(X,Z.mode,$),X.return=Z,X;case xt:return X=Rr(X),mt(Z,X,$)}if(Xt(X)||ft(X))return X=xr(X,Z.mode,$,null),X.return=Z,X;if(typeof X.then=="function")return mt(Z,ql(X),$);if(X.$$typeof===nt)return mt(Z,Vl(Z,X),$);Wl(Z,X)}return null}function Y(Z,X,$,pt){var qt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:T(Z,X,""+$,pt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case U:return $.key===qt?I(Z,X,$,pt):null;case R:return $.key===qt?j(Z,X,$,pt):null;case xt:return $=Rr($),Y(Z,X,$,pt)}if(Xt($)||ft($))return qt!==null?null:at(Z,X,$,pt,null);if(typeof $.then=="function")return Y(Z,X,ql($),pt);if($.$$typeof===nt)return Y(Z,X,Vl(Z,$),pt);Wl(Z,$)}return null}function tt(Z,X,$,pt,qt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get($)||null,T(X,Z,""+pt,qt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case U:return Z=Z.get(pt.key===null?$:pt.key)||null,I(X,Z,pt,qt);case R:return Z=Z.get(pt.key===null?$:pt.key)||null,j(X,Z,pt,qt);case xt:return pt=Rr(pt),tt(Z,X,$,pt,qt)}if(Xt(pt)||ft(pt))return Z=Z.get($)||null,at(X,Z,pt,qt,null);if(typeof pt.then=="function")return tt(Z,X,$,ql(pt),qt);if(pt.$$typeof===nt)return tt(Z,X,$,Vl(X,pt),qt);Wl(X,pt)}return null}function Bt(Z,X,$,pt){for(var qt=null,Te=null,te=X,ae=X=0,hn=null;te!==null&&ae<$.length;ae++){te.index>ae?(hn=te,te=null):hn=te.sibling;var Ce=Y(Z,te,$[ae],pt);if(Ce===null){te===null&&(te=hn);break}t&&te&&Ce.alternate===null&&e(Z,te),X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce,te=hn}if(ae===$.length)return i(Z,te),ge&&oa(Z,ae),qt;if(te===null){for(;ae<$.length;ae++)te=mt(Z,$[ae],pt),te!==null&&(X=c(te,X,ae),Te===null?qt=te:Te.sibling=te,Te=te);return ge&&oa(Z,ae),qt}for(te=r(te);ae<$.length;ae++)hn=tt(te,Z,ae,$[ae],pt),hn!==null&&(t&&(Ce=hn.alternate,Ce!==null&&te.delete(Ce.key===null?ae:Ce.key)),X=c(hn,X,ae),Te===null?qt=hn:Te.sibling=hn,Te=hn);return t&&te.forEach(function(er){return e(Z,er)}),ge&&oa(Z,ae),qt}function jt(Z,X,$,pt){if($==null)throw Error(s(151));for(var qt=null,Te=null,te=X,ae=X=0,hn=null,Ce=$.next();te!==null&&!Ce.done;ae++,Ce=$.next()){te.index>ae?(hn=te,te=null):hn=te.sibling;var er=Y(Z,te,Ce.value,pt);if(er===null){te===null&&(te=hn);break}t&&te&&er.alternate===null&&e(Z,te),X=c(er,X,ae),Te===null?qt=er:Te.sibling=er,Te=er,te=hn}if(Ce.done)return i(Z,te),ge&&oa(Z,ae),qt;if(te===null){for(;!Ce.done;ae++,Ce=$.next())Ce=mt(Z,Ce.value,pt),Ce!==null&&(X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce);return ge&&oa(Z,ae),qt}for(te=r(te);!Ce.done;ae++,Ce=$.next())Ce=tt(te,Z,ae,Ce.value,pt),Ce!==null&&(t&&(hn=Ce.alternate,hn!==null&&te.delete(hn.key===null?ae:hn.key)),X=c(Ce,X,ae),Te===null?qt=Ce:Te.sibling=Ce,Te=Ce);return t&&te.forEach(function(aM){return e(Z,aM)}),ge&&oa(Z,ae),qt}function de(Z,X,$,pt){if(typeof $=="object"&&$!==null&&$.type===F&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case U:t:{for(var qt=$.key;X!==null;){if(X.key===qt){if(qt=$.type,qt===F){if(X.tag===7){i(Z,X.sibling),pt=l(X,$.props.children),Pa(pt,$),pt.return=Z,Z=pt;break t}}else if(X.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&Rr(qt)===X.type){i(Z,X.sibling),pt=l(X,$.props),Pa(pt,$),pt.return=Z,Z=pt;break t}i(Z,X);break}else e(Z,X);X=X.sibling}$.type===F?(pt=xr($.props.children,Z.mode,pt,$.key),Pa(pt,$),pt.return=Z,Z=pt):(pt=Pl($.type,$.key,$.props,null,Z.mode,pt),Pa(pt,$),pt.return=Z,Z=pt)}return v(Z);case R:t:{for(qt=$.key;X!==null;){if(X.key===qt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){i(Z,X.sibling),pt=l(X,$.children||[]),pt.return=Z,Z=pt;break t}else{i(Z,X);break}else e(Z,X);X=X.sibling}pt=Jc($,Z.mode,pt),pt.return=Z,Z=pt}return v(Z);case xt:return $=Rr($),de(Z,X,$,pt)}if(Xt($))return Bt(Z,X,$,pt);if(ft($)){if(qt=ft($),typeof qt!="function")throw Error(s(150));return $=qt.call($),jt(Z,X,$,pt)}if(typeof $.then=="function")return de(Z,X,ql($),pt);if($.$$typeof===nt)return de(Z,X,Vl(Z,$),pt);Wl(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(i(Z,X.sibling),pt=l(X,$),pt.return=Z,Z=pt):(i(Z,X),pt=Kc($,Z.mode,pt),pt.return=Z,Z=pt),v(Z)):i(Z,X)}return function(Z,X,$,pt){try{wo=0;var qt=de(Z,X,$,pt);return ds=null,qt}catch(te){if(te===fs||te===kl)throw te;var Te=qn(29,te,null,Z.mode);return Te.lanes=pt,Te.return=Z,Te}finally{}}}var wr=Um(!0),Nm=Um(!1),Ia=!1;function uf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=zl(t),mm(t,null,i),e}return Ol(t,r,e,i),zl(t)}function Do(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,C(t,i)}}function ff(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var v={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=v:c=c.next=v,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var df=!1;function Uo(){if(df){var t=cs;if(t!==null)throw t}}function No(t,e,i,r){df=!1;var l=t.updateQueue;Ia=!1;var c=l.firstBaseUpdate,v=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var I=T,j=I.next;I.next=null,v===null?c=j:v.next=j,v=I;var at=t.alternate;at!==null&&(at=at.updateQueue,T=at.lastBaseUpdate,T!==v&&(T===null?at.firstBaseUpdate=j:T.next=j,at.lastBaseUpdate=I))}if(c!==null){var mt=l.baseState;v=0,at=j=I=null,T=c;do{var Y=T.lane&-536870913,tt=Y!==T.lane;if(tt?(Ee&Y)===Y:(r&Y)===Y){Y!==0&&Y===br&&(df=!0),at!==null&&(at=at.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Bt=t,jt=T;Y=e;var de=i;switch(jt.tag){case 1:if(Bt=jt.payload,typeof Bt=="function"){mt=Bt.call(de,mt,Y);break t}mt=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=jt.payload,Y=typeof Bt=="function"?Bt.call(de,mt,Y):Bt,Y==null)break t;mt=z({},mt,Y);break t;case 2:Ia=!0}}Y=T.callback,Y!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[Y]:tt.push(Y))}else tt={lane:Y,tag:T.tag,payload:T.payload,callback:T.callback,next:null},at===null?(j=at=tt,I=mt):at=at.next=tt,v|=Y;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;tt=T,T=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);at===null&&(I=mt),l.baseState=I,l.firstBaseUpdate=j,l.lastBaseUpdate=at,c===null&&(l.shared.lanes=0),qa|=v,t.lanes=v,t.memoizedState=mt}}function Lm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Om(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Lm(i[t],e)}var Ha=re(null),Zl=re(0);function zm(t,e){t=pa,Tt(Zl,t),Tt(Ha,e),pa=t|e.baseLanes}function hf(){Tt(Zl,pa),Tt(Ha,Ha.current)}function pf(){pa=Zl.current,Jt(Ha),Jt(Zl)}var Dn=re(null),Pn=null;function Ga(t){var e=t.alternate;Tt(Un,Un.current&1),Tt(Dn,t),Pn===null&&(e===null||Ha.current!==null||e.memoizedState!==null)&&(Pn=t)}function mf(t){Tt(Un,Un.current),Tt(Dn,t),Pn===null&&(Pn=t)}function Pm(t){t.tag===22?(Tt(Un,Un.current),Tt(Dn,t),Pn===null&&(Pn=t)):Va()}function Va(){Tt(Un,Un.current),Tt(Dn,Dn.current)}function ai(t){Jt(Dn),Pn===t&&(Pn=null),Jt(Un)}var Un=re(0);function Lo(t,e){Tt(Dn,Dn.current),Tt(Un,e)}function gf(t){Jt(Un),Jt(Dn),Pn===t&&(Pn=null)}function jl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Bd(i)||Fd(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ca=0,fe=null,Be=null,fn=null,Ql=!1,hs=!1,Dr=!1,Kl=0,Oo=0,ps=null,bx=0;function en(){throw Error(s(321))}function _f(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!ii(t[i],e[i]))return!1;return!0}function vf(t,e,i,r,l,c){return ca=c,fe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ct.H=t===null||t.memoizedState===null?Sg:xg,Dr=!1,c=i(r,l),Dr=!1,hs&&(c=Bm(e,i,r,l)),Im(t),c}function Im(t){Ct.H=au;var e=Be!==null&&Be.next!==null;if(ca=0,fn=Be=fe=null,Ql=!1,Oo=0,ps=null,e)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&Gl(t)&&(dn=!0))}function Bm(t,e,i,r){fe=t;var l=0;do{if(hs&&(ps=null),Oo=0,hs=!1,25<=l)throw Error(s(301));if(l+=1,fn=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=Lx,c=e(i,r)}while(hs);return c}function Ax(){var t=Ct.H,e=t.useState()[0];return e=typeof e.then=="function"?zo(e):e,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(fe.flags|=1024),e}function Sf(){var t=Kl!==0;return Kl=0,t}function xf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function yf(t){if(Ql){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Ql=!1}ca=0,fn=Be=fe=null,hs=!1,Oo=Kl=0,ps=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?fe.memoizedState=fn=t:fn=fn.next=t,fn}function sn(){if(Be===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var e=fn===null?fe.memoizedState:fn.next;if(e!==null)fn=e,Be=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},fn===null?fe.memoizedState=fn=t:fn=fn.next=t}return fn}function Jl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var e=Oo;return Oo+=1,ps===null&&(ps=[]),t=Cm(ps,t,e),e=fe,(fn===null?e.memoizedState:fn.next)===null&&(e=e.alternate,Ct.H=e===null||e.memoizedState===null?Sg:xg),t}function $l(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===W)return;if(t.$$typeof===nt)return wn(t)}throw Error(s(438,String(t)))}function Mf(t){var e=null,i=fe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Jl(),fe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ce;return e.index++,i}function fa(t,e){return typeof e=="function"?e(t):e}function tu(t){var e=sn();return Ef(e,Be,t)}function Ef(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var v=l.next;l.next=c.next,c.next=v}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var T=v=null,I=null,j=e,at=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Ee&mt)===mt:(ca&mt)===mt){var Y=j.revertLane;if(Y===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===br&&(at=!0);else if((ca&Y)===Y){j=j.next,Y===br&&(at=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(T=I=mt,v=c):I=I.next=mt,fe.lanes|=Y,qa|=Y;mt=j.action,Dr&&i(c,mt),c=j.hasEagerState?j.eagerState:i(c,mt)}else Y={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},I===null?(T=I=Y,v=c):I=I.next=Y,fe.lanes|=mt,qa|=mt;j=j.next}while(j!==null&&j!==e);if(I===null?v=c:I.next=T,!ii(c,t.memoizedState)&&(dn=!0,at&&(i=cs,i!==null)))throw i;t.memoizedState=c,t.baseState=v,t.baseQueue=I,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Tf(t){var e=sn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var v=l=l.next;do c=t(c,v.action),v=v.next;while(v!==l);ii(c,e.memoizedState)||(dn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Fm(t,e,i){var r=fe,l=sn(),c=ge;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var v=!ii((Be||l).memoizedState,i);if(v&&(l.memoizedState=i,dn=!0),l=l.queue,Rf(Vm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||v||fn!==null&&(fn.memoizedState.tag&1)!==0,ms(t?9:8,{destroy:void 0},Gm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));c||(ca&127)!==0||Hm(r,e,i)}return i}function Hm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=fe.updateQueue,e===null?(e=Jl(),fe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Gm(t,e,i,r){e.value=i,e.getSnapshot=r,Xm(e)&&km(t)}function Vm(t,e,i){return i(function(){Xm(e)&&km(t)})}function Xm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!ii(t,i)}catch{return!0}}function km(t){var e=Sr(t,2);e!==null&&Qn(e,t,2)}function bf(t){var e=Hn();if(typeof t=="function"){var i=t;if(t=i(),Dr){rn(!0);try{i()}finally{rn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},e}function Ym(t,e,i,r){return t.baseState=i,Ef(t,Be,typeof r=="function"?r:fa)}function Rx(t,e,i,r,l){if(iu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){c.listeners.push(v)}};Ct.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,qm(e,c)):(c.next=i.next,e.pending=i.next=c)}}function qm(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Ct.T,v={};v.types=c!==null?c.types:null,Ct.T=v;try{var T=i(l,r),I=Ct.S;I!==null&&I(v,T),Wm(t,e,T)}catch(j){Af(t,e,j)}finally{c!==null&&v.types!==null&&(c.types=v.types),Ct.T=c}}else try{c=i(l,r),Wm(t,e,c)}catch(j){Af(t,e,j)}}function Wm(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){Zm(t,e,r)},function(r){return Af(t,e,r)}):Zm(t,e,i)}function Zm(t,e,i){e.status="fulfilled",e.value=i,jm(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,qm(t,i)))}function Af(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,jm(e),e=e.next;while(e!==r)}t.action=null}function jm(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Qm(t,e){return e}function Km(t,e){if(ge){var i=Ye.formState;if(i!==null){t:{var r=fe;if(ge){if(Ze){e:{for(var l=Ze,c=Si;l.nodeType!==8;){if(!c){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=yi(l.nextSibling),r=l.data==="F!";break t}}Oa(r)}r=!1}r&&(e=i[0])}}return i=Hn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qm,lastRenderedState:e},i.queue=r,i=gg.bind(null,fe,r),r.dispatch=i,r=bf(!1),c=Nf.bind(null,fe,!1,r.queue),r=Hn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Rx.bind(null,fe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function Jm(t){var e=sn();return $m(e,Be,t)}function $m(t,e,i){if(e=Ef(t,e,Qm)[0],t=tu(fa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=zo(e)}catch(v){throw v===fs?kl:v}else r=e;e=sn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(fe.flags|=2048,ms(9,{destroy:void 0},Cx.bind(null,l,i),null)),[r,c,t]}function Cx(t,e){t.action=e}function tg(t){var e=sn(),i=Be;if(i!==null)return $m(e,i,t);sn(),e=e.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ms(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=fe.updateQueue,e===null&&(e=Jl(),fe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function eg(){return sn().memoizedState}function eu(t,e,i,r){var l=Hn();fe.flags|=t,l.memoizedState=ms(1|e,{destroy:void 0},i,r===void 0?null:r)}function nu(t,e,i,r){var l=sn();r=r===void 0?null:r;var c=l.memoizedState.inst;Be!==null&&r!==null&&_f(r,Be.memoizedState.deps)?l.memoizedState=ms(e,c,i,r):(fe.flags|=t,l.memoizedState=ms(1|e,c,i,r))}function ng(t,e){eu(8390656,8,t,e)}function Rf(t,e){nu(2048,8,t,e)}function wx(t){fe.flags|=4;var e=fe.updateQueue;if(e===null)e=Jl(),fe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function ig(t){var e=sn().memoizedState;return wx({ref:e,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ag(t,e){return nu(4,2,t,e)}function rg(t,e){return nu(4,4,t,e)}function sg(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function og(t,e,i){i=i!=null?i.concat([t]):null,nu(4,4,sg.bind(null,e,t),i)}function Cf(){}function lg(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&_f(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function ug(t,e){var i=sn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&_f(e,r[1]))return r[0];if(r=t(),Dr){rn(!0);try{t()}finally{rn(!1)}}return i.memoizedState=[r,e],r}function wf(t,e,i){return i===void 0||(ca&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=S0(),fe.lanes|=t,qa|=t,i)}function cg(t,e,i,r){return ii(i,e)?i:Ha.current!==null?(t=wf(t,i,r),ii(t,e)||(dn=!0),t):(ca&106)===0||(ca&1073741824)!==0&&(Ee&261930)===0?(dn=!0,t.memoizedState=i):(t=S0(),fe.lanes|=t,qa|=t,e)}function fg(t,e,i,r,l){var c=Nt.p;Nt.p=c!==0&&8>c?c:8;var v=Ct.T,T={};T.types=v!==null?v.types:null,Ct.T=T,Nf(t,!1,e,i);try{var I=l(),j=Ct.S;if(j!==null&&j(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var at=Tx(I,r);Po(t,e,at,li(t))}else Po(t,e,r,li(t))}catch(mt){Po(t,e,{then:function(){},status:"rejected",reason:mt},li())}finally{Nt.p=c,v!==null&&T.types!==null&&(v.types=T.types),Ct.T=v}}function Dx(){}function Df(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=dg(t).queue;fg(t,l,e,Re,i===null?Dx:function(){return hg(t),i(r)})}function dg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Re,baseState:Re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:Re},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function hg(t){var e=dg(t);e.next===null&&(e=t.alternate.memoizedState),Po(t,e.next.queue,{},li())}function Uf(){return wn(Os)}function pg(){return sn().memoizedState}function mg(){return sn().memoizedState}function Ux(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=li();t=Ba(i);var r=Fa(e,t,i);r!==null&&(Qn(r,e,i),Do(r,e,i)),e={cache:rf()},t.payload=e;return}e=e.return}}function Nx(t,e,i){var r=li();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},iu(t)?_g(e,i):(i=jc(t,e,i,r),i!==null&&(Qn(i,t,r),vg(i,e,r)))}function gg(t,e,i){var r=li();Po(t,e,i,r)}function Po(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(iu(t))_g(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var v=e.lastRenderedState,T=c(v,i);if(l.hasEagerState=!0,l.eagerState=T,ii(T,v))return Ol(t,e,l,0),Ye===null&&Ll(),!1}catch{}finally{}if(i=jc(t,e,l,r),i!==null)return Qn(i,t,r),vg(i,e,r),!0}return!1}function Nf(t,e,i,r){if(r={lane:2,revertLane:Md(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},iu(t)){if(e)throw Error(s(479))}else e=jc(t,i,r,2),e!==null&&Qn(e,t,2)}function iu(t){var e=t.alternate;return t===fe||e!==null&&e===fe}function _g(t,e){hs=Ql=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function vg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,C(t,i)}}var au={readContext:wn,use:$l,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},Sg={readContext:wn,use:$l,useCallback:function(t,e){return Hn().memoizedState=[t,e===void 0?null:e],t},useContext:wn,useEffect:ng,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,eu(4194308,4,sg.bind(null,e,t),i)},useLayoutEffect:function(t,e){return eu(4194308,4,t,e)},useInsertionEffect:function(t,e){eu(4,2,t,e)},useMemo:function(t,e){var i=Hn();e=e===void 0?null:e;var r=t();if(Dr){rn(!0);try{t()}finally{rn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Hn();if(i!==void 0){var l=i(e);if(Dr){rn(!0);try{i(e)}finally{rn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=Nx.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var e=Hn();return t={current:t},e.memoizedState=t},useState:function(t){t=bf(t);var e=t.queue,i=gg.bind(null,fe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Cf,useDeferredValue:function(t,e){var i=Hn();return wf(i,t,e)},useTransition:function(){var t=bf(!1);return t=fg.bind(null,fe,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=fe,l=Hn();if(ge){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ye===null)throw Error(s(349));(Ee&127)!==0||Hm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,ng(Vm.bind(null,r,c,t),[t]),r.flags|=2048,ms(9,{destroy:void 0},Gm.bind(null,r,c,i,e),null),i},useId:function(){var t=Hn(),e=Ye.identifierPrefix;if(ge){var i=Vi,r=Gi;i=(r&~(1<<32-yn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Kl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=bx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Uf,useFormState:Km,useActionState:Km,useOptimistic:function(t){var e=Hn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Nf.bind(null,fe,!0,i),i.dispatch=e,[t,e]},useMemoCache:Mf,useCacheRefresh:function(){return Hn().memoizedState=Ux.bind(null,fe)},useEffectEvent:function(t){var e=Hn(),i={impl:t};return e.memoizedState=i,function(){if((Ne&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},xg={readContext:wn,use:$l,useCallback:lg,useContext:wn,useEffect:Rf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:tu,useRef:eg,useState:function(){return tu(fa)},useDebugValue:Cf,useDeferredValue:function(t,e){var i=sn();return cg(i,Be.memoizedState,t,e)},useTransition:function(){var t=tu(fa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Uf,useFormState:Jm,useActionState:Jm,useOptimistic:function(t,e){var i=sn();return Ym(i,Be,t,e)},useMemoCache:Mf,useCacheRefresh:mg,useEffectEvent:ig},Lx={readContext:wn,use:$l,useCallback:lg,useContext:wn,useEffect:Rf,useImperativeHandle:og,useInsertionEffect:ag,useLayoutEffect:rg,useMemo:ug,useReducer:Tf,useRef:eg,useState:function(){return Tf(fa)},useDebugValue:Cf,useDeferredValue:function(t,e){var i=sn();return Be===null?wf(i,t,e):cg(i,Be.memoizedState,t,e)},useTransition:function(){var t=Tf(fa)[0],e=sn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Fm,useId:pg,useHostTransitionStatus:Uf,useFormState:tg,useActionState:tg,useOptimistic:function(t,e){var i=sn();return Be!==null?Ym(i,Be,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Mf,useCacheRefresh:mg,useEffectEvent:ig};function Lf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:z({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Of={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=li(),l=Ba(r);l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&(Qn(e,t,r),Do(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=li(),l=Ba(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Fa(t,l,r),e!==null&&(Qn(e,t,r),Do(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=li(),r=Ba(i);r.tag=2,e!=null&&(r.callback=e),e=Fa(t,r,i),e!==null&&(Qn(e,t,i),Do(e,t,i))}};function yg(t,e,i,r,l,c,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,v):e.prototype&&e.prototype.isPureReactComponent?!Mo(i,r)||!Mo(l,c):!0}function Mg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Of.enqueueReplaceState(e,e.state,null)}function Ur(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=z({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Eg(t){Nl(t)}function Tg(t){console.error(t)}function bg(t){Nl(t)}function ru(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Ag(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function zf(t,e,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){ru(t,e)},i}function Rg(t){return t=Ba(t),t.tag=3,t}function Cg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Ag(e,i,r)}}var v=i.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){Ag(e,i,r),typeof l!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function Ox(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&Er(e,i,l,!0),i=Dn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Au():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Sd(t,r,l)),!1;case 22:return i.flags|=65536,r===Yl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Sd(t,r,l)),!1}throw Error(s(435,i.tag))}return Sd(t,r,l),Au(),!1}if(ge)return e=Dn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==tf&&(t=Error(s(422),{cause:r}),bo(gi(t,i)))):(r!==tf&&(e=Error(s(423),{cause:r}),bo(gi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=gi(r,i),l=zf(t.stateNode,r,l),ff(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=gi(c,i),ko===null?ko=[c]:ko.push(c),nn!==4&&(nn=2),e===null)return!0;r=gi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=zf(i.stateNode,r,t),ff(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Wa===null||!Wa.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Rg(l),Cg(l,t,i,r),ff(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Pf=Error(s(461)),dn=!1;function vn(t,e,i,r){e.child=t===null?Nm(e,null,i,r):wr(e,t.child,i,r)}function wg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var v={};for(var T in r)T!=="ref"&&(v[T]=r[T])}else v=r;return Tr(e),r=vf(t,e,i,v,c,l),T=Sf(),t!==null&&!dn?(xf(t,e,l),da(t,e,l)):(ge&&T&&Bl(e),e.flags|=1,vn(t,e,r,l),e.child)}function Dg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Qc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Ug(t,e,c,r,l)):(t=Pl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!kf(t,l)){var v=c.memoizedProps;if(i=i.compare,i=i!==null?i:Mo,i(v,r)&&t.ref===e.ref)return da(t,e,l)}return e.flags|=1,t=sa(c,r),t.ref=e.ref,t.return=e,e.child=t}function Ug(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Mo(c,r)&&t.ref===e.ref)if(dn=!1,e.pendingProps=r=c,kf(t,l))(t.flags&131072)!==0&&(dn=!0);else return e.lanes=t.lanes,da(t,e,l)}return If(t,e,i,r,l)}function Ng(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return Lg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xl(e,c!==null?c.cachePool:null),c!==null?zm(e,c):hf(),Pm(e);else return r=e.lanes=536870912,Lg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Xl(e,c.cachePool),zm(e,c),Va(),e.memoizedState=null):(t!==null&&Xl(e,null),hf(),Va());return vn(t,e,l,i),e.child}function Io(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Lg(t,e,i,r,l){var c=of();return c=c===null?null:{parent:cn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Xl(e,null),hf(),Pm(e),t!==null&&Er(t,e,r,!0),e.childLanes=l,null}function su(t,e){return e=ou({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Og(t,e,i){return wr(e,t.child,null,i),t=su(e,e.pendingProps),t.flags|=2,ai(e),e.memoizedState=null,t}function zx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ge){if(r.mode==="hidden")return t=su(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(mf(e),(t=Ze)?(t=s_(t,Si),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,En=e,Ze=null)):t=null,t===null)throw Oa(e);return e.lanes=536870912,null}return su(e,r)}var c=t.memoizedState;if(c!==null){var v=c.dehydrated;if(mf(e),l)if(e.flags&256)e.flags&=-257,e=Og(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(dn||Er(t,e,i,!1),l=(i&t.childLanes)!==0,dn||l){if(Ha.current===null){if(r=Ye,r!==null&&(v=Q(r,i),v!==0&&v!==c.retryLane))throw c.retryLane=v,Sr(t,v),Qn(r,t,v),Pf;Au()}e=Og(t,e,i)}else t=c.treeContext,Ze=yi(v.nextSibling),En=e,ge=!0,La=null,Si=!1,t!==null&&xm(e,t),e=su(e,r),e.flags|=134221824;return e}return t=sa(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function gs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function If(t,e,i,r,l){return Tr(e),i=vf(t,e,i,r,void 0,l),r=Sf(),t!==null&&!dn?(xf(t,e,l),da(t,e,l)):(ge&&r&&Bl(e),e.flags|=1,vn(t,e,i,l),e.child)}function zg(t,e,i,r,l,c){return Tr(e),e.updateQueue=null,i=Bm(e,r,i,l),Im(t),r=Sf(),t!==null&&!dn?(xf(t,e,c),da(t,e,c)):(ge&&r&&Bl(e),e.flags|=1,vn(t,e,i,c),e.child)}function Pg(t,e,i,r,l){if(Tr(e),e.stateNode===null){var c=ss,v=i.contextType;typeof v=="object"&&v!==null&&(c=wn(v)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Of,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},uf(e),v=i.contextType,c.context=typeof v=="object"&&v!==null?wn(v):ss,c.state=e.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Lf(e,i,v,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(v=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),v!==c.state&&Of.enqueueReplaceState(c,c.state,null),No(e,r,c,l),Uo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var T=e.memoizedProps,I=Ur(i,T);c.props=I;var j=c.context,at=i.contextType;v=ss,typeof at=="object"&&at!==null&&(v=wn(at));var mt=i.getDerivedStateFromProps;at=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=e.pendingProps!==T,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||j!==v)&&Mg(e,c,r,v),Ia=!1;var Y=e.memoizedState;c.state=Y,No(e,r,c,l),Uo(),j=e.memoizedState,T||Y!==j||Ia?(typeof mt=="function"&&(Lf(e,i,mt,r),j=e.memoizedState),(I=Ia||yg(e,i,I,r,Y,j,v))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=j),c.props=r,c.state=j,c.context=v,r=I):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,cf(t,e),v=e.memoizedProps,at=Ur(i,v),c.props=at,mt=e.pendingProps,Y=c.context,j=i.contextType,I=ss,typeof j=="object"&&j!==null&&(I=wn(j)),T=i.getDerivedStateFromProps,(j=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v!==mt||Y!==I)&&Mg(e,c,r,I),Ia=!1,Y=e.memoizedState,c.state=Y,No(e,r,c,l),Uo();var tt=e.memoizedState;v!==mt||Y!==tt||Ia||t!==null&&t.dependencies!==null&&Gl(t.dependencies)?(typeof T=="function"&&(Lf(e,i,T,r),tt=e.memoizedState),(at=Ia||yg(e,i,at,r,Y,tt,I)||t!==null&&t.dependencies!==null&&Gl(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,I)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=tt),c.props=r,c.state=tt,c.context=I,r=at):(typeof c.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,gs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=wr(e,t.child,null,l),e.child=wr(e,null,i,l)):vn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=da(t,e,l),t}function Ig(t,e,i,r){return yr(),e.flags|=256,vn(t,e,i,r),e.child}var Bf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ff(t){return{baseLanes:t,cachePool:Am()}}function Hf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=oi),t}function Bg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,v;if((v=c)||(v=t!==null&&t.memoizedState===null?!1:(Un.current&2)!==0),v&&(l=!0,e.flags&=-129),v=(e.flags&32)!==0,e.flags&=-33,t===null){if(ge){if(l?Ga(e):Va(),(t=Ze)?(t=s_(t,Si),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},i=_m(t),i.return=e,e.child=i,En=e,Ze=null)):t=null,t===null)throw Oa(e);return Fd(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Va(),l=e.mode,c=ou({mode:"hidden",children:c},l),r=xr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Ff(i),r.childLanes=Hf(t,v,i),e.memoizedState=Bf,Io(null,r)):(Ga(e),Gf(e,c))}var T=t.memoizedState;if(T!==null){var I=T.dehydrated;if(I!==null)return Px(t,e,c,v,r,I,T,i)}return l?(Va(),l=r.fallback,c=e.mode,T=t.child,I=T.sibling,r=sa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,I!==null?l=sa(I,l):(l=xr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Io(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Ff(i):(c=l.cachePool,c!==null?(T=cn._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=Am(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Hf(t,v,i),e.memoizedState=Bf,Io(t.child,r)):(Ga(e),i=t.child,t=i.sibling,i=sa(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(v=e.deletions,v===null?(e.deletions=[t],e.flags|=16):v.push(t)),e.child=i,e.memoizedState=null,i)}function Gf(t,e){return e=ou({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ou(t,e){return t=qn(22,t,null,e),t.lanes=0,t}function lu(t,e,i){return wr(e,t.child,null,i),t=Gf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Px(t,e,i,r,l,c,v,T){if(i)return e.flags&256?(Ga(e),e.flags&=-257,lu(t,e,T)):e.memoizedState!==null?(Va(),e.child=t.child,e.flags|=128,null):(Va(),c=l.fallback,v=e.mode,l=ou({mode:"visible",children:l.children},v),c=xr(c,v,T,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,wr(e,t.child,null,T),l=e.child,l.memoizedState=Ff(T),l.childLanes=Hf(t,r,T),e.memoizedState=Bf,Io(null,l));if(Ga(e),Fd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,bo({value:l,source:null,stack:null})),lu(t,e,T)}if(dn||Er(t,e,T,!1),r=(T&t.childLanes)!==0,dn||r){if(Ha.current!==null)return lu(t,e,T);if(r=Ye,r!==null&&(l=Q(r,T),l!==0&&l!==v.retryLane))throw v.retryLane=l,Sr(t,l),Qn(r,t,l),Pf;return Bd(c)||Au(),lu(t,e,T)}return Bd(c)?(e.flags|=192,e.child=t.child,null):(t=v.treeContext,Ze=yi(c.nextSibling),En=e,ge=!0,La=null,Si=!1,t!==null&&xm(e,t),e=Gf(e,l.children),e.flags|=134221824,e)}function Fg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Hl(t.return,e,i)}function Hg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&jl(i)===null&&(e=t),t=t.sibling}return e}function uu(t,e,i,r,l,c){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(v.isBackwards=e,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=i,v.tailMode=l,v.treeForkCount=c)}function Vf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Xf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var v=Un.current;if(e.flags&128)return Lo(e,v),null;var T=(v&2)!==0;if(T?(v=v&1|2,e.flags|=128):v&=1,Lo(e,v),l==="backwards"&&t!==null?(Vf(t),vn(t,e,r,i),Vf(t)):vn(t,e,r,i),r=ge?To:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fg(t,i,e);else if(t.tag===19)Fg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Vf(e)),uu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&jl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}uu(e,!0,i,null,c,r);break;case"together":uu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Hg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),uu(e,!1,l,i,c,r)}return e.child}function Gg(t,e,i){var r=e.pendingProps;return za(e,e.type,r.value),vn(t,e,r.children,i),e.child}function da(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),qa|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(Er(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=sa(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=sa(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function kf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Gl(t)))}function Ix(t,e,i){switch(e.tag){case 3:it(e,e.stateNode.containerInfo),za(e,cn,t.memoizedState.cache),yr();break;case 27:case 5:yt(e);break;case 4:it(e,e.stateNode.containerInfo);break;case 10:za(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,mf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(e),e.flags|=128,null;r=Er(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Bg(t,e,i):(Ga(e),t=da(t,e,i),t!==null?t.sibling:null)}Ga(e);break;case 19:if(e.flags&128)return Xf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(Er(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Xf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Lo(e,Un.current),r)break;return null;case 22:return e.lanes=0,Ng(t,e,i,e.pendingProps);case 24:za(e,cn,t.memoizedState.cache)}return da(t,e,i)}function Vg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)dn=!0;else{if(!kf(t,i)&&(e.flags&128)===0)return dn=!1,Ix(t,e,i);dn=(t.flags&131072)!==0}else dn=!1,ge&&(e.flags&1048576)!==0&&Sm(e,To,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Rr(e.elementType),e.type=t,typeof t=="function")Qc(t)?(r=Ur(t,r),e.tag=1,e=Pg(null,e,t,r,i)):(e.tag=0,e=If(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===H){e.tag=11,e=wg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Dg(null,e,t,r,i);break t}else if(l===nt){e.tag=10,e.type=t,e=Gg(null,e,i);break t}}throw e=It(t)||t,Error(s(306,e,""))}}return e;case 0:return If(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ur(r,e.pendingProps),Pg(t,e,r,l,i);case 3:t:{if(it(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,cf(t,e),No(e,r,null,i);var v=e.memoizedState;if(r=v.cache,za(e,cn,r),r!==c.cache&&af(e,[cn],i,!0),Uo(),r=v.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:v.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Ig(t,e,r,i);break t}else if(r!==l){l=gi(Error(s(424)),e),bo(l),e=Ig(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=yi(t.firstChild),En=e,ge=!0,La=null,Si=!0,i=Nm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(yr(),r===l){e=da(t,e,i);break t}vn(t,e,r,i)}e=e.child}return e;case 26:return gs(t,e),t===null?(i=h_(e.type,null,e.pendingProps,null))?e.memoizedState=i:ge||(e.stateNode=q0(e.type,e.pendingProps,O.current,e)):e.memoizedState=h_(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return yt(e),t===null&&ge&&(r=e.stateNode=u_(e.type,e.pendingProps,O.current),En=e,Si=!0,l=Ze,Qa(e.type)?(Hd=l,Ze=yi(r.firstChild)):Ze=l),vn(t,e,e.pendingProps.children,i),gs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ge&&((l=r=Ze)&&(r=Uy(r,e.type,e.pendingProps,Si),r!==null?(e.stateNode=r,En=e,Ze=yi(r.firstChild),Si=!1,l=!0):l=!1),l||Oa(e)),yt(e),l=e.type,c=e.pendingProps,v=t!==null?t.memoizedProps:null,r=c.children,Ud(l,c)?r=null:v!==null&&Ud(l,v)&&(e.flags|=32),e.memoizedState!==null&&(l=vf(t,e,Ax,null,null,i),Os._currentValue=l),gs(t,e),vn(t,e,r,i),e.child;case 6:return t===null&&ge&&((t=i=Ze)&&(i=Ny(i,e.pendingProps,Si),i!==null?(e.stateNode=i,En=e,Ze=null,t=!0):t=!1),t||Oa(e)),null;case 13:return Bg(t,e,i);case 4:return it(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=wr(e,null,r,i):vn(t,e,r,i),e.child;case 11:return wg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,gs(t,e),vn(t,e,r,i),e.child;case 8:return vn(t,e,e.pendingProps.children,i),e.child;case 12:return vn(t,e,e.pendingProps.children,i),e.child;case 10:return Gg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Tr(e),l=wn(l),r=r(l),e.flags|=1,vn(t,e,r,i),e.child;case 14:return Dg(t,e,e.type,e.pendingProps,i);case 15:return Ug(t,e,e.type,e.pendingProps,i);case 19:return Xf(t,e,i);case 31:return zx(t,e,i);case 22:return Ng(t,e,i,e.pendingProps);case 24:return Tr(e),r=wn(cn),t===null?(l=of(),l===null&&(l=Ye,c=rf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},uf(e),za(e,cn,l)):((t.lanes&i)!==0&&(cf(t,e),No(e,null,null,i),Uo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),za(e,cn,r)):(r=c.cache,za(e,cn,r),r!==l.cache&&af(e,[cn],i,!0))),vn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:ge&&Bl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:gs(t,e),vn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ha(t){t.flags|=4}function Yf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?__(e,r):__(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(E0())t.flags|=8192;else throw Cr=Yl,lf}else t.flags&=-16777217}function Xg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!v_(e))if(E0())t.flags|=8192;else throw Cr=Yl,lf}function cu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?yl():536870912,t.lanes|=e,ys|=e)}function Bo(t,e){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function je(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Bx(t,e,i){var r=e.pendingProps;switch($c(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(e),null;case 1:return je(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ua(cn),vt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(us(e)?ha(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ef())),je(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ha(e),c!==null?(je(e),Xg(e,c)):(je(e),Yf(e,l,null,r,i))):c?c!==t.memoizedState?(ha(e),je(e),Xg(e,c)):(je(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ha(e),je(e),Yf(e,l,t,r,i)),null;case 27:if(_t(e),i=O.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}t=_e.current,us(e)?ym(e):(t=u_(l,r,i),e.stateNode=t,ha(e))}return je(e),e.subtreeFlags&=-33554433,null;case 5:if(_t(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return je(e),e.subtreeFlags&=-33554433,null}if(c=_e.current,us(e))ym(e);else{var v=jo(O.current);switch(c){case 1:c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=v.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=v.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=v.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?v.createElement(l,{is:r.is}):v.createElement(l)}}c[Lt]=e,c[Ft]=r;t:for(v=e.child;v!==null;){if(v.tag===5||v.tag===6)c.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break t;for(;v.sibling===null;){if(v.return===null||v.return===e)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}e.stateNode=c;t:switch(Ln(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ha(e)}}return je(e),e.subtreeFlags&=-33554433,Yf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ha(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=O.current,us(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=En,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Lt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||V0(t.nodeValue,i)),t||Oa(e,!0)}else t=jo(t).createTextNode(r),t[Lt]=e,e.stateNode=t}return je(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=us(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),t=!1}else i=ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(ai(e),e):(ai(e),null);if((e.flags&128)!==0)throw Error(s(558))}return je(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Lt]=e}else yr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;je(e),l=!1}else l=ef(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ai(e),e):(ai(e),null)}return ai(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),cu(e,e.updateQueue),je(e),null);case 4:return vt(),t===null&&Ad(e.stateNode.containerInfo),e.flags|=67108864,je(e),null;case 10:return ua(e.type),je(e),null;case 19:if(gf(e),r=e.memoizedState,r===null)return je(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Bo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=jl(t),c!==null){for(e.flags|=128,Bo(r,!1),t=c.updateQueue,e.updateQueue=t,cu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)gm(i,t),i=i.sibling;return Lo(e,Un.current&1|2),ge&&oa(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&G()>Mu&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304)}else{if(!l)if(t=jl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,cu(e,t),Bo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!ge)return je(e),null}else 2*G()-r.renderingStartTime>Mu&&i!==536870912&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=Un.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||ge?Lo(e,c):(i=c,Tt(Dn,e),Tt(Un,i),Pn===null&&(Pn=e)),ge&&oa(e,r.treeForkCount),t}return je(e),null;case 22:case 23:return ai(e),pf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(je(e),e.subtreeFlags&6&&(e.flags|=8192)):je(e),i=e.updateQueue,i!==null&&cu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Jt(Ar),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ua(cn),je(e),null;case 25:return null;case 30:return e.flags|=33554432,je(e),null}throw Error(s(156,e.tag))}function Fx(t,e){switch($c(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ua(cn),vt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return _t(e),null;case 31:if(e.memoizedState!==null){if(ai(e),e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ai(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));yr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return vt(),null;case 10:return ua(e.type),null;case 22:case 23:return ai(e),pf(),t!==null&&Jt(Ar),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ua(cn),null;case 25:return null;default:return null}}function kg(t,e){switch($c(e),e.tag){case 3:ua(cn),vt();break;case 26:case 27:case 5:_t(e);break;case 4:vt();break;case 31:e.memoizedState!==null&&ai(e);break;case 13:ai(e);break;case 19:gf(e);break;case 10:ua(e.type);break;case 22:case 23:ai(e),pf(),t!==null&&Jt(Ar);break;case 24:ua(cn)}}function Fo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,v=i.inst;r=c(),v.destroy=r}i=i.next}while(i!==l)}}catch(T){Pe(e,e.return,T)}}function Xa(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var v=r.inst,T=v.destroy;if(T!==void 0){v.destroy=void 0,l=e;var I=i,j=T;try{j()}catch(at){Pe(l,I,at)}}}r=r.next}while(r!==c)}}catch(at){Pe(e,e.return,at)}}function Yg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Om(e,i)}catch(r){Pe(t,t.return,r)}}}function qg(t,e,i){i.props=Ur(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Pe(t,e,r)}}function Xi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=aa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=$0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var v=new ui(t);p(t.child,!1,wy,v,void 0,void 0),t.stateNode=v}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(T){Pe(t,e,T)}}function Nn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Pe(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Pe(t,e,l)}else i.current=null}function fu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)r_(t.stateNode,e[i])}function Wg(t){for(var e=t.return;e!==null&&(Wf(e)&&r_(t.stateNode,e.stateNode),!qf(e));)e=e.return}function Ho(t){for(var e=t.return;e!==null&&(Wf(e)&&Dy(t.stateNode,e.stateNode),!qf(e));)e=e.return}function qf(t){return t.tag===5||t.tag===3||t.tag===27}function Wf(t){return t&&t.tag===7&&t.stateNode!==null}function Zf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Pe(t,t.return,l)}}function jf(t,e,i){try{var r=t.stateNode;fy(r,t.type,i,e),r[Ft]=e}catch(l){Pe(t,t.return,l)}}function Zg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function Qf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Zg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Kf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Hi)),fu(t,r),De=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Qa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Kf(t,e,i,r),t=t.sibling;t!==null;)Kf(t,e,i,r),t=t.sibling}function du(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),fu(t,r),De=!0;else if(l!==4&&(l===27&&(fu(t,r),r=null,Qa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(du(t,e,i,r),t=t.sibling;t!==null;)du(t,e,i,r),t=t.sibling}function jg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Ln(e,r,i),e[Lt]=t,e[Ft]=i}catch(c){Pe(t,t.return,c)}}var hu=!1,ri=null;function Qg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(hu=!0)}var ki=null;function Kg(){var t=ki;return ki=null,t}var Wn=0;function _s(t,e,i,r,l){return Wn=0,Jg(t.child,e,i,r,l)}function Jg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(r!==null){var T=Od(v);r.push(T),T.view&&(c=!0)}else c||Od(v).view&&(c=!0);hu=!0,K0(v,Wn===0?e:e+"_"+Wn,i),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Jg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Yi(t,e){for(;t!==null;)t.tag===5?J0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Yi(t.child,e)),t=t.sibling}function pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ra(e.default,e.share),e!=="none"&&(_s(t,i,e,null,!1)||Yi(t.child,!1))}t=t.sibling}}function Jf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=aa(r,i),c=ra(r.default,i.paired?r.share:r.enter);c!=="none"?_s(t,l,c,null,!1)?(pu(t),i.paired||e||bs(t,r.onEnter)):Yi(t.child,!1):pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jf(t,e),t=t.sibling;else pu(t)}function $f(t){if(ri!==null&&ri.size!==0){var e=ri;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ra(i.default,i.share);if(c!=="none"&&(_s(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,bs(t,i.onShare)):Yi(t.child,!1)),e.delete(r),e.size===0)break}}}$f(t)}t=t.sibling}}}function td(t){if(t.tag===30){var e=t.memoizedProps,i=aa(e,t.stateNode),r=ri!==null?ri.get(i):void 0,l=ra(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(_s(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ri.delete(i),bs(t,e.onShare)):bs(t,e.onExit):Yi(t.child,!1)),ri!==null&&$f(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)td(t),t=t.sibling;else ri!==null&&$f(t)}function $g(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=aa(e,t.stateNode);e=ra(e.default,e.update),t.flags&=-5,e!=="none"&&_s(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$g(t);t=t.sibling}}function ed(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Yi(t.child,!1))}ed(t)}t=t.sibling}}function mu(t){if(t.tag===30)t.stateNode.paired=null,Yi(t.child,!1),ed(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mu(t),t=t.sibling;else ed(t)}function t0(t){for(t=t.child;t!==null;)t.tag===30?Yi(t.child,!1):(t.subtreeFlags&33554432)!==0&&t0(t),t=t.sibling}function nd(t,e,i,r,l,c,v){for(var T=!1;e!==null;){if(e.tag===5){var I=e.stateNode;if(c!==null&&Wn<c.length){var j=c[Wn],at=Od(I);(j.view||at.view)&&(T=!0);var mt;if(mt=(t.flags&4)===0)if(at.clip)mt=!0;else{mt=j.rect;var Y=at.rect;mt=mt.y!==Y.y||mt.x!==Y.x||mt.height!==Y.height||mt.width!==Y.width}mt&&(t.flags|=4),at.abs?at=!j.abs:(j=j.rect,at=at.rect,at=j.height!==at.height||j.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&K0(I,Wn===0?i:i+"_"+Wn,l),T&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(I,Wn===0?r:r+"_"+Wn,e.memoizedProps)),Wn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&v?t.flags|=e.flags&32:nd(t,e.child,i,r,l,c,v)&&(T=!0));e=e.sibling}return T}function e0(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=aa(i,r),c=ra(i.default,i.update),v;v=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Wn=0,l=nd(r,T,l,l,c,v,!1),(t.flags&4)!==0&&l&&bs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&e0(t);t=t.sibling}}var Tn=!1,Le=!1,qi=!1,id=!1,n0=typeof WeakSet=="function"?WeakSet:Set,bn=null,Wi=!1,Go=!1,gu=!1,ad=!1;function Hx(t,e,i){if(t=t.containerInfo,wd=zs,t=sm(t),Xc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var T=0,I=-1,j=-1,at=0,mt=0,Y=t,tt=null;e:for(;;){for(var Bt;Y!==r||c!==0&&Y.nodeType!==3||(I=T+c),Y!==v||l!==0&&Y.nodeType!==3||(j=T+l),Y.nodeType===3&&(T+=Y.nodeValue.length),(Bt=Y.firstChild)!==null;)tt=Y,Y=Bt;for(;;){if(Y===t)break e;if(tt===r&&++at===c&&(I=T),tt===v&&++mt===l&&(j=T),(Bt=Y.nextSibling)!==null)break;Y=tt,tt=Y.parentNode}Y=Bt}r=I===-1||j===-1?null:{start:I,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Dd={focusedElem:t,selectionRange:r},zs=!1,i=(i&335544064)===i,bn=e,e=i?9270:1024;bn!==null;){if(t=bn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&td(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Qg(t),_u(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&td(r),_u(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Qg(t),_u(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,bn=r):(i&&$g(t),_u(i))}}ri=null}function _u(t){for(;bn!==null;){var e=bn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var v=Ur(e.type,l);i=c.getSnapshotBeforeUpdate(v,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(T){Pe(e,e.return,T)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Id(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Id(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=aa(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ra(l.default,l.update),l!=="none"&&_s(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,bn=r;break}bn=e.return}}function i0(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Zi(t,i),r&4&&Fo(5,i);break;case 1:if(Zi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(v){Pe(i,i.return,v)}else{var l=Ur(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Pe(i,i.return,v)}}r&64&&Yg(i),r&512&&Xi(i,i.return);break;case 3:if(Zi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Om(t,e)}catch(v){Pe(i,i.return,v)}}break;case 27:e===null&&r&4&&jg(i);case 26:case 5:Zi(t,i),e===null&&r&4&&Zf(i),r&512&&Xi(i,i.return);break;case 12:Zi(t,i);break;case 31:Zi(t,i),r&4&&o0(t,i);break;case 13:Zi(t,i),r&4&&l0(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Jx.bind(null,i),Ly(t,i))));break;case 22:if(r=i.memoizedState!==null||Tn,!r){var c=e!==null&&e.memoizedState!==null||Le;e=Tn,l=Le,Tn=r,(Le=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ci(t,i,r)):Zi(t,i),Tn=e,Le=l}break;case 30:Zi(t,i),r&512&&Xi(i,i.return);break;case 7:r&512&&Xi(i,i.return);default:Zi(t,i)}}function rd(t,e){for(t=t.child;t!==null;)a0(t,e),t=t.sibling}function a0(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,v=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(I){Pe(t,t.return,I)}sd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,De=!0}catch(I){Pe(t,t.return,I)}break;case 18:try{var T=t.stateNode;e?Q0(T,!0):Q0(t.stateNode,!1)}catch(I){Pe(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&rd(t,e);break;default:rd(t,e)}}function sd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:a0(i,r);break t;case 22:i.memoizedState===null&&sd(i,r);break t;default:sd(i,r)}}t=t.sibling}}function r0(t){var e=t.alternate;e!==null&&(t.alternate=null,r0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Se(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function Ai(t,e,i){for(i=i.child;i!==null;)s0(t,e,i),i=i.sibling}function s0(t,e,i){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(ve,i)}catch{}switch(i.tag){case 26:Le||Nn(i,e),Ai(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Le&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Le||Nn(i,e),Ho(i);var r=$e,l=Zn;Qa(i.type)&&($e=i.stateNode,Zn=!1),Ai(t,e,i),c_(i.stateNode,i.type,i.memoizedProps),$e=r,Zn=l;break;case 5:Le||Nn(i,e),Ho(i);case 6:if(i.tag===6&&Ho(i),r=$e,l=Zn,$e=null,Ai(t,e,i),$e=r,Zn=l,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),De=!0}catch(c){Pe(i,e,c)}else try{$e.removeChild(i.stateNode),De=!0}catch(c){Pe(i,e,c)}break;case 18:$e!==null&&(Zn?(t=$e,j0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ps(t)):j0($e,i.stateNode));break;case 4:r=$e,l=Zn,$e=i.stateNode.containerInfo,Zn=!0,Ai(t,e,i),$e=r,Zn=l;break;case 0:case 11:case 14:case 15:Xa(2,i,e),Le||Xa(4,i,e),Ai(t,e,i);break;case 1:Le||(Nn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&qg(i,e,r)),Ai(t,e,i);break;case 21:Ai(t,e,i);break;case 22:Le=(r=Le)||i.memoizedState!==null,Ai(t,e,i),Le=r;break;case 30:Nn(i,e),Ai(t,e,i);break;case 7:Le||Nn(i,e),Ai(t,e,i);break;default:Ai(t,e,i)}}function o0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ps(t)}catch(i){Pe(e,e.return,i)}}}function l0(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ps(t)}catch(i){Pe(e,e.return,i)}}function Gx(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new n0),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new n0),e;default:throw Error(s(435,t.tag))}}function vu(t,e){var i=Gx(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=$x.bind(null,t,r);r.then(l,l)}})}function Gn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],v=t,T=e,I=T;t:for(;I!==null;){switch(I.tag){case 27:if(Qa(I.type)){$e=I.stateNode,Zn=!1;break t}break;case 5:$e=I.stateNode,Zn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if($e===null)throw Error(s(160));s0(v,T,c),$e=null,Zn=!1,v=c.alternate,v!==null&&(v.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)u0(e,t,i),e=e.sibling}var Ri=null;function u0(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var v=r[c];v.ref.impl=v.nextImpl}Gn(e,t,i),Vn(t),l&4&&(Xa(3,t,t.return),Fo(3,t),Xa(5,t,t.return));break;case 1:Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),l&64&&Tn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Ri,Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Tn)t.stateNode=q0(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[We]||r[Lt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Ln(r,e,i),r[Lt]=t,Qe(r),e=r;break t;case"link":if(c=g_("link","href",l).get(e+(i.href||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(v,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;case"meta":if(c=g_("meta","content",l).get(e+(i.content||""))){for(v=0;v<c.length;v++)if(r=c[v],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(v,1);break e}}r=l.createElement(e),Ln(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Lt]=t,Qe(r),e=r}t.stateNode=e}else Tn||kd(c,t.type,t.stateNode);else t.stateNode=m_(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Le||e.parentNode.removeChild(e)):l.count--,i===null?Tn||kd(c,t.type,t.stateNode):m_(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&jf(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(e,t,i),Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),r!==null&&l&4&&jf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=qi,qi=!1,Gn(e,t,i),qi=c,Vn(t),l&512&&(Le||r===null||Nn(r,r.return)),t.flags&32){e=t.stateNode;try{$r(e,""),De=!0}catch(at){Pe(t,t.return,at)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,jf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(id=!0);break;case 6:if(Gn(e,t,i),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,De=!0}catch(at){Pe(t,t.return,at)}}break;case 3:if(De=!1,Lu=null,c=Ri,Ri=Qo(e.containerInfo),Gn(e,t,i),Ri=c,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ps(e.containerInfo)}catch(at){Pe(t,t.return,at)}id&&(id=!1,c0(t)),De=!1;break;case 4:l=qi,qi=Tn,r=Dp(),c=Ri,Ri=Qo(t.stateNode.containerInfo),Gn(e,t,i),Vn(t),Ri=c,De&&Go&&(gu=!0),De=r,qi=l;break;case 12:Gn(e,t,i),Vn(t);break;case 31:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 13:Gn(e,t,i),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(yu=G()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 22:c=t.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var T=Tn,I=Le,j=qi;Tn=T||c,qi=j||c,Le=I||v,Gn(e,t,i),Le=I,qi=j,Tn=T,Vn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||v||Tn||Le||(e=v||Le,i=Tn,r=Le,Tn=c||Tn,Le=e,ka(t,2),Tn=i,Le=r),!c&&qi||rd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,vu(t,i))));break;case 19:Gn(e,t,i),Vn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,vu(t,e)));break;case 30:l&512&&(Le||r===null||Nn(r,r.return)),l=Dp(),c=Go,v=(i&335544064)===i,T=t.memoizedProps,Go=v&&ra(T.default,T.update)!=="none",Gn(e,t,i),Vn(t),v&&r!==null&&De&&(t.flags|=4),Go=c,De=l;break;case 21:break;case 7:l&512&&(Le||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(e,t,i),Vn(t)}}function Vn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(Zg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Wf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(qf(l))break;l=l.return}var v=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var T=i.stateNode,I=Qf(t);du(t,I,T,v);break;case 5:var j=i.stateNode;i.flags&32&&($r(j,""),i.flags&=-33);var at=Qf(t);du(t,at,j,v);break;case 3:case 4:var mt=i.stateNode.containerInfo,Y=Qf(t);Kf(t,Y,mt,v);break;default:throw Error(s(161))}}catch(tt){Pe(t,t.return,tt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function c0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;c0(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,zs=!0,e.reset(),zs=!1),t=t.sibling}}function vs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)f0(e,t),e=e.sibling;else e0(e)}function f0(t,e){var i=t.alternate;if(i===null)Jf(t,!1);else switch(t.tag){case 3:if(ad=Wi=!1,Kg(),vs(e,t),!Wi&&!gu){if(t=ki,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];J0(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ad=!0}ki=null;break;case 5:vs(e,t);break;case 4:r=Wi,Wi=!1,vs(e,t),Wi&&(gu=!0),Wi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Jf(t,!1):vs(e,t));break;case 30:r=Wi,l=Kg(),Wi=!1,vs(e,t),Wi&&(t.flags|=4);var c=t.memoizedProps,v=t.stateNode;e=aa(c,v),v=aa(i.memoizedProps,v);var T=ra(c.default,c.update);T==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Wn=0,e=nd(t,i,e,v,T,c,!0),Wn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(bs(t,t.memoizedProps.onUpdate),ki=l):l!==null&&(l.push.apply(l,ki),ki=l),Wi=(t.flags&32)!==0?!0:r;break;default:vs(e,t)}}function Zi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)i0(t,e.alternate,e),e=e.sibling}function ka(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Xa(4,i,i.return),ka(i,r);break;case 1:Nn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&qg(i,i.return,l),ka(i,r);break;case 27:(r&2)!==0&&c_(i.stateNode,i.type,i.memoizedProps);case 5:Nn(i,i.return),i.tag!==5&&i.tag!==27||Ho(i),ka(i,r);break;case 6:Ho(i);break;case 26:Nn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Le||l.parentNode.removeChild(l),ka(i,r);break;case 22:i.memoizedState===null&&ka(i,r);break;case 30:Nn(i,i.return),ka(i,r);break;case 7:Nn(i,i.return);default:ka(i,r)}t=t.sibling}}function Ci(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,v=c.flags,T=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ci(l,c,i),Fo(4,c);break;case 1:if(Ci(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){Pe(r,r.return,at)}if(r=c,l=r.updateQueue,l!==null){var I=r.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Lm(j[l],I)}catch(at){Pe(r,r.return,at)}}T&&v&64&&Yg(c),Xi(c,c.return);break;case 27:(i&2)!==0&&jg(c);case 5:c.tag!==5&&c.tag!==27||Wg(c),Ci(l,c,i),T&&r===null&&v&4&&Zf(c),Xi(c,c.return);break;case 6:Wg(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||Tn||kd(Qo(I.ownerDocument),c.type,I),Ci(l,c,i),T&&r===null&&v&4&&Zf(c),Xi(c,c.return);break;case 12:Ci(l,c,i);break;case 31:Ci(l,c,i),T&&v&4&&o0(l,c);break;case 13:Ci(l,c,i),T&&v&4&&l0(l,c);break;case 22:c.memoizedState===null&&Ci(l,c,i),Xi(c,c.return);break;case 30:Ci(l,c,i),Xi(c,c.return);break;case 7:Xi(c,c.return);default:Ci(l,c,i)}e=e.sibling}}function od(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ao(i))}function ld(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ao(t))}function xi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)d0(t,e,i,r),e=e.sibling;else l&&t0(e)}function d0(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&mu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:xi(t,e,i,r),c&2048&&Fo(9,e);break;case 1:xi(t,e,i,r);break;case 3:xi(t,e,i,r),l&&ad&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Ao(c)));break;case 12:if(c&2048){xi(t,e,i,r),c=e.stateNode;try{var v=e.memoizedProps,T=v.id,I=v.onPostCommit;typeof I=="function"&&I(T,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Pe(e,e.return,j)}}else xi(t,e,i,r);break;case 31:xi(t,e,i,r);break;case 13:xi(t,e,i,r);break;case 23:break;case 22:v=e.stateNode,T=e.alternate,e.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&mu(T),v._visibility&2?xi(t,e,i,r):Vo(t,e)):(l&&T!==null&&T.memoizedState!==null&&mu(e),v._visibility&2?xi(t,e,i,r):(v._visibility|=2,Ss(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&od(T,e);break;case 24:xi(t,e,i,r),c&2048&&ld(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Yi(c.child,!0),Yi(e.child,!0))),xi(t,e,i,r);break;default:xi(t,e,i,r)}}function Ss(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,v=e,T=i,I=r,j=v.flags;switch(v.tag){case 0:case 11:case 15:Ss(c,v,T,I,l),Fo(8,v);break;case 23:break;case 22:var at=v.stateNode;v.memoizedState!==null?at._visibility&2?Ss(c,v,T,I,l):Vo(c,v):(at._visibility|=2,Ss(c,v,T,I,l)),l&&j&2048&&od(v.alternate,v);break;case 24:Ss(c,v,T,I,l),l&&j&2048&&ld(v.alternate,v);break;default:Ss(c,v,T,I,l)}e=e.sibling}}function Vo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Vo(i,r),l&2048&&od(r.alternate,r);break;case 24:Vo(i,r),l&2048&&ld(r.alternate,r);break;default:Vo(i,r)}e=e.sibling}}var Nr=8192;function Lr(t,e,i){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)h0(t,e,i),t=t.sibling}function h0(t,e,i){switch(t.tag){case 26:Lr(t,e,i),t.flags&Nr&&(t.memoizedState!==null?Wy(i,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&x_(i,t)));break;case 5:Lr(t,e,i),t.flags&Nr&&(t=t.stateNode,(e&335544128)===e&&x_(i,t));break;case 3:case 4:var r=Ri;Ri=Qo(t.stateNode.containerInfo),Lr(t,e,i),Ri=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Lr(t,e,i),Nr=r):Lr(t,e,i));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ri===null&&(ri=new Map),ri.set(r,l)}Lr(t,e,i);break;default:Lr(t,e,i)}}function p0(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,g0(r,t)}p0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)m0(t),t=t.sibling}function m0(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Su(t)):Xo(t);break;default:Xo(t)}}function Su(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];bn=r,g0(r,t)}p0(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Xa(8,e,e.return),Su(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,Su(e));break;default:Su(e)}t=t.sibling}}function g0(t,e){for(;bn!==null;){var i=bn;switch(i.tag){case 0:case 11:case 15:Xa(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ao(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,bn=r;else t:for(i=t;bn!==null;){r=bn;var l=r.sibling,c=r.return;if(r0(r),r===i){bn=null;break t}if(l!==null){l.return=c,bn=l;break t}bn=c}}}var Vx={getCacheForType:function(t){var e=wn(cn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return wn(cn).controller.signal}},Xx=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ye=null,xe=null,Ee=0,ze=0,si=null,Ya=!1,xs=!1,ud=!1,pa=0,nn=0,qa=0,Or=0,xu=0,oi=0,ys=0,ko=null,jn=null,cd=!1,yu=0,_0=0,Mu=1/0,Eu=null,Wa=null,tn=0,wi=null,zr=null,ji=0,fd=0,dd=null,v0=null,Ms=null,Es=null,Ts=null,Yo=0,Tu=null;function li(){return(Ne&2)!==0&&Ee!==0?Ee&-Ee:Ct.T!==null?Md():K()}function S0(){if(oi===0)if((Ee&536870912)===0||ge){var t=Ve;Ve<<=1,(Ve&3932160)===0&&(Ve=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function bs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=$0(aa(t.memoizedProps,i))),Es===null&&(Es=[]),Es.push(e.bind(null,r))}}function Qn(t,e,i){(t===Ye&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(As(t,0),Za(t,Ee,oi,!1)),gr(t,i),((Ne&2)===0||t!==Ye)&&(t===Ye&&((Ne&2)===0&&(Or|=i),nn===4&&Za(t,Ee,oi,!1)),Qi(t))}function x0(t,e,i){if((Ne&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Fi(t,e),l=r?qx(t,e):pd(t,e,!0),c=r;do{if(l===0){xs&&!r&&Za(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!kx(i)){l=pd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){e=v;t:{var T=t;l=ko;var I=T.current.memoizedState.isDehydrated;if(I&&(As(T,v).flags|=256),v=pd(T,v,!1),v!==2&&v!==6){if(ud&&!I){T.errorRecoveryDisabledLanes|=c,Or|=c,l=4;break t}c=jn,jn=l,c!==null&&(jn===null?jn=c:jn.push.apply(jn,c))}l=v}if(c=!1,l!==2)continue}}if(l===1){As(t,0),Za(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Za(r,e,oi,!Ya);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=yu+300-G(),10<l)){if(Za(r,e,oi,!Ya),hi(r,0,!0)!==0)break t;ji=e,r.timeoutHandle=Ld(y0.bind(null,r,i,jn,Eu,cd,e,oi,Or,ys,Ya,c,"Throttled",-0,0),l);break t}y0(r,i,jn,Eu,cd,e,oi,Or,ys,Ya,c,null,-0,0)}}break}while(!0);Qi(t)}function y0(t,e,i,r,l,c,v,T,I,j,at,mt,Y,tt){t.timeoutHandle=-1;var Bt=e.subtreeFlags,jt=(c&335544064)===c;if(mt=null,(jt||Bt&8192||(Bt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},ri=null,h0(e,c,mt),jt&&(Bt=mt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=$o.bind(Bt),jt.finished.then(Bt,Bt))),Bt=(c&62914560)===c?yu-G():(c&4194048)===c?_0-G():0,Bt=Zy(mt,Bt),Bt!==null)){ji=c,t.cancelPendingCommit=Bt(w0.bind(null,t,e,c,i,r,l,v,T,I,j,at,mt,null,Y,tt)),Za(t,c,v,!j);return}w0(t,e,c,i,r,l,v,T,I,j,at,mt)}function kx(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Za(t,e,i,r){e=mr(t,e),e&=~xu,e&=~Or,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-yn(l),v=1<<c;r[c]=-1,l&=~v}i!==0&&Ml(t,i,e)}function bu(){return(Ne&6)===0?(qo(0),!1):!0}function hd(){if(xe!==null){if(ze===0)var t=xe.return;else t=xe,la=Mr=null,yf(t),ds=null,wo=0,t=xe;for(;t!==null;)kg(t.alternate,t),t=t.return;xe=null}}function As(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,py(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ji=0,hd(),Ye=t,xe=i=sa(t.current,null),Ee=e,ze=0,si=null,Ya=!1,xs=Fi(t,e),ud=!1,ys=oi=xu=Or=qa=nn=0,jn=ko=null,cd=!1,pa=mr(t,e),Ll(),i}function M0(t,e){fe=null,Ct.H=au,e===fs||e===kl?(e=wm(),ze=3):e===lf?(e=wm(),ze=4):ze=e===Pf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,si=e,xe===null&&(nn=1,ru(t,gi(e,t.current)))}function E0(){var t=Dn.current;return t===null?!0:(Ee&4194048)===Ee?Pn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Pn:!1}function T0(){var t=Ct.H;return Ct.H=au,t===null?au:t}function b0(){var t=Ct.A;return Ct.A=Vx,t}function Au(){nn=4,Ya||(Ee&4194048)!==Ee&&Dn.current!==null||(xs=!0),(qa&134217727)===0&&(Or&134217727)===0||Ye===null||Za(Ye,Ee,oi,!1)}function pd(t,e,i){var r=Ne;Ne|=2;var l=T0(),c=b0();(Ye!==t||Ee!==e)&&(Eu=null,As(t,e)),e=!1;var v=nn;t:do try{if(ze!==0&&xe!==null){var T=xe,I=si;switch(ze){case 8:hd(),v=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(e=!0);var j=ze;if(ze=0,si=null,Rs(t,T,I,j),i&&xs){v=0;break t}break;default:j=ze,ze=0,si=null,Rs(t,T,I,j)}}Yx(),v=nn;break}catch(at){M0(t,at)}while(!0);return e&&t.shellSuspendCounter++,la=Mr=null,Ne=r,Ct.H=l,Ct.A=c,xe===null&&(Ye=null,Ee=0,Ll()),v}function Yx(){for(;xe!==null;)A0(xe)}function qx(t,e){var i=Ne;Ne|=2;var r=T0(),l=b0();Ye!==t||Ee!==e?(Eu=null,Mu=G()+500,As(t,e)):xs=Fi(t,e);t:do try{if(ze!==0&&xe!==null){e=xe;var c=si;e:switch(ze){case 1:ze=0,si=null,Rs(t,e,c,1);break;case 2:case 9:if(Rm(c)){ze=0,si=null,R0(e);break}e=function(){ze!==2&&ze!==9||Ye!==t||(ze=7),Qi(t)},c.then(e,e);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Rm(c)?(ze=0,si=null,R0(e)):(ze=0,si=null,Rs(t,e,c,7));break;case 5:var v=null;switch(xe.tag){case 26:v=xe.memoizedState;case 5:case 27:var T=xe;if(v?v_(v):T.stateNode.complete){ze=0,si=null;var I=T.sibling;if(I!==null)xe=I;else{var j=T.return;j!==null?(xe=j,Ru(j)):xe=null}break e}}ze=0,si=null,Rs(t,e,c,5);break;case 6:ze=0,si=null,Rs(t,e,c,6);break;case 8:hd(),nn=6;break t;default:throw Error(s(462))}}Wx();break}catch(at){M0(t,at)}while(!0);return la=Mr=null,Ct.H=r,Ct.A=l,Ne=i,xe!==null?0:(Ye=null,Ee=0,Ll(),nn)}function Wx(){for(;xe!==null&&!Ot();)A0(xe)}function A0(t){var e=Vg(t.alternate,t,pa);t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function R0(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=zg(i,e,e.pendingProps,e.type,void 0,Ee);break;case 11:e=zg(i,e,e.pendingProps,e.type.render,e.ref,Ee);break;case 5:yf(e);var r=e;r===En&&(ge?(Fl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Fl(r),ge=!0));default:kg(i,e),e=xe=gm(e,pa),e=Vg(i,e,pa)}t.memoizedProps=t.pendingProps,e===null?Ru(t):xe=e}function Rs(t,e,i,r){la=Mr=null,yf(e),ds=null,wo=0;var l=e.return;try{if(Ox(t,l,e,i,Ee)){nn=1,ru(t,gi(i,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;nn=1,ru(t,gi(i,t.current)),xe=null;return}e.flags&32768?(ge||r===1?t=!0:xs||(Ee&536870912)!==0?t=!1:(Ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),C0(e,t)):Ru(e)}function Ru(t){var e=t;do{if((e.flags&32768)!==0){C0(e,Ya);return}t=e.return;var i=Bx(e.alternate,e,pa);if(i!==null){xe=i;return}if(e=e.sibling,e!==null){xe=e;return}xe=e=t}while(e!==null);nn===0&&(nn=5)}function C0(t,e){do{var i=Fx(t.alternate,t);if(i!==null){i.flags&=32767,xe=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){xe=t;return}xe=t=i}while(t!==null);nn=6,xe=null}function w0(t,e,i,r,l,c,v,T,I,j,at,mt){t.cancelPendingCommit=null;do Cu();while(tn!==0);if((Ne&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ye&&(xe=Ye=null,Ee=0),zr=e,wi=t,ji=i,dd=l,v0=r,Zx(t,e,i,v,T,I,mt)}}function Zx(t,e,i,r,l,c,v){var T=e.lanes|e.childLanes;if(fd=T,T|=Zc,bc(t,i,T,r,l,c),Es=null,(i&335544064)===i?(Ts=Mx(t),r=10262):(Ts=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,ty(Ut,function(){return vd(),null})):(t.callbackNode=null,t.callbackPriority=0),hu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,l=Nt.p,Nt.p=2,c=Ne,Ne|=4;try{Hx(t,e,i)}finally{Ne=c,Nt.p=l,Ct.T=r}}tn=1,hu?Ms=xy(v,t.containerInfo,Ts,md,gd,Qx,_d,vd,jx):(md(),gd(),_d())}function jx(t){if(tn!==0){var e=wi.onRecoverableError;e(t,{componentStack:null})}}function Qx(){tn===3&&(tn=0,f0(zr,wi),tn=4)}function md(){if(tn===1){tn=0;var t=wi,e=zr,i=ji,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var l=Nt.p;Nt.p=2;var c=Ne;Ne|=4;try{Go=gu=!1,u0(e,t,i),i=Dd;var v=sm(t.containerInfo),T=i.focusedElem,I=i.selectionRange;if(v!==T&&T&&T.ownerDocument&&rm(T.ownerDocument.documentElement,T)){if(I!==null&&Xc(T)){var j=I.start,at=I.end;if(at===void 0&&(at=j),"selectionStart"in T)T.selectionStart=j,T.selectionEnd=Math.min(at,T.value.length);else{var mt=T.ownerDocument||document,Y=mt&&mt.defaultView||window;if(Y.getSelection){var tt=Y.getSelection(),Bt=T.textContent.length,jt=Math.min(I.start,Bt),de=I.end===void 0?jt:Math.min(I.end,Bt);!tt.extend&&jt>de&&(v=de,de=jt,jt=v);var Z=am(T,jt),X=am(T,de);if(Z&&X&&(tt.rangeCount!==1||tt.anchorNode!==Z.node||tt.anchorOffset!==Z.offset||tt.focusNode!==X.node||tt.focusOffset!==X.offset)){var $=mt.createRange();$.setStart(Z.node,Z.offset),tt.removeAllRanges(),jt>de?(tt.addRange($),tt.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),tt.addRange($))}}}}for(mt=[],tt=T;tt=tt.parentNode;)tt.nodeType===1&&mt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<mt.length;T++){var pt=mt[T];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}zs=!!wd,Dd=wd=null}finally{Ne=c,Nt.p=l,Ct.T=r}}t.current=e,tn=2}}function gd(){if(tn===2){tn=0;var t=wi,e=zr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Ct.T,Ct.T=null;var r=Nt.p;Nt.p=2;var l=Ne;Ne|=4;try{i0(t,e.alternate,e)}finally{Ne=l,Nt.p=r,Ct.T=i}}tn=3}}function _d(){if(tn===4||tn===3){tn=0;var t=Ms;Ms=null,se();var e=wi,i=zr,r=ji,l=v0,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?tn=5:(tn=0,zr=wi=null,D0(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Wa=null),ot(r),i=i.stateNode,Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(ve,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Ct.T,c=Nt.p,Nt.p=2,Ct.T=null;try{for(var v=e.onRecoverableError,T=0;T<l.length;T++){var I=l[T];v(I.value,{componentStack:I.stack})}}finally{Ct.T=i,Nt.p=c}}if(l=Es,v=Ts,Ts=null,l!==null&&(Es=null,v===null&&(v=[]),t!==null))for(I=0;I<l.length;I++)i=(0,l[I])(v),i!==void 0&&t.finished.finally(i);(ji&3)!==0&&Cu(),Qi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Tu?Yo++:(Yo=0,Tu=e):(Yo=0,Tu=null),qo(0)}}function D0(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ao(e)))}function Cu(){return Ms!==null&&(Ms.skipTransition(),Ms=null),md(),gd(),_d(),vd()}function vd(){if(tn!==5)return!1;var t=wi,e=fd;fd=0;var i=ot(ji),r=Ct.T,l=Nt.p;try{Nt.p=32>i?32:i,Ct.T=null,i=dd,dd=null;var c=wi,v=ji;if(tn=0,zr=wi=null,ji=0,(Ne&6)!==0)throw Error(s(331));var T=Ne;if(Ne|=4,m0(c.current),d0(c,c.current,v,i),Ne=T,qo(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(ve,c)}catch{}return!0}finally{Nt.p=l,Ct.T=r,D0(t,e)}}function U0(t,e,i){e=gi(i,e),e=zf(t.stateNode,e,2),t=Fa(t,e,2),t!==null&&(gr(t,2),Qi(t))}function Pe(t,e,i){if(t.tag===3)U0(t,t,i);else for(;e!==null;){if(e.tag===3){U0(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wa===null||!Wa.has(r))){t=gi(i,t),i=Rg(2),r=Fa(e,i,2),r!==null&&(Cg(i,r,e,t),gr(r,2),Qi(r));break}}e=e.return}}function Sd(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Xx;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(ud=!0,l.add(i),t=Kx.bind(null,t,e,i),e.then(t,t))}function Kx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ye===t&&(Ee&i)===i&&((nn===4||nn===3&&(Ee&62914560)===Ee&&300>G()-yu)&&(Ne&2)===0?As(t,0):xu|=i,ys===Ee&&(ys=0)),Qi(t)}function N0(t,e){e===0&&(e=yl()),t=Sr(t,e),t!==null&&(gr(t,e),Qi(t))}function Jx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),N0(t,i)}function $x(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),N0(t,i)}function ty(t,e){return Et(t,e)}var Cs=null,ws=null,xd=!1,wu=!1,yd=!1,ja=0;function Qi(t){t!==ws&&t.next===null&&(ws===null?Cs=ws=t:ws=ws.next=t),wu=!0,xd||(xd=!0,ny())}function qo(t,e){if(!yd&&wu){yd=!0;do for(var i=!1,r=Cs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var v=r.suspendedLanes,T=r.pingedLanes;c=(1<<31-yn(42|t)+1)-1,c&=l&~(v&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,P0(r,c))}else c=Ee,c=hi(r,r===Ye?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Fi(r,c)||(i=!0,P0(r,c));r=r.next}while(i);yd=!1}}function ey(){L0()}function L0(){wu=xd=!1;var t=0;ja!==0&&hy()&&(t=ja);for(var e=G(),i=null,r=Cs;r!==null;){var l=r.next,c=O0(r,e);c===0?(r.next=null,i===null?Cs=l:i.next=l,l===null&&(ws=i)):(i=r,(t!==0||(c&3)!==0)&&(wu=!0)),r=l}tn!==0&&tn!==5||qo(t),ja!==0&&(ja=0)}function O0(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var v=31-yn(c),T=1<<v,I=l[v];I===-1?((T&i)===0||(T&r)!==0)&&(l[v]=Ca(T,e)):I<=e&&(t.expiredLanes|=T),c&=~T}if(e=Ye,i=Ee,i=hi(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Fi(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&$t(r),ot(i)){case 2:case 8:i=ht;break;case 32:i=Ut;break;case 268435456:i=oe;break;default:i=Ut}return r=z0.bind(null,t),i=Et(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&$t(r),t.callbackPriority=2,t.callbackNode=null,2}function z0(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Cu()&&t.callbackNode!==i)return null;var r=Ee;return r=hi(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(x0(t,r,e),O0(t,G()),t.callbackNode!=null&&t.callbackNode===i?z0.bind(null,t):null)}function P0(t,e){if(Cu())return null;x0(t,e,!0)}function ny(){my(function(){(Ne&6)!==0?Et(ut,ey):L0()})}function Md(){if(ja===0){var t=br;t===0&&(t=Ke,Ke<<=1,(Ke&261888)===0&&(Ke=256)),ja=t}return ja}function I0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function iy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=I0((l[Ft]||null).action),v=r.submitter;v&&(e=(e=v[Ft]||null)?I0(e.formAction):v.getAttribute("formAction"),e!==null&&(c=e,v=null));var T=new wl("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var I=new FormData(l,v);Df(i,{pending:!0,data:I,method:l.method,action:c},null,I)}}else typeof c=="function"&&(T.preventDefault(),I=new FormData(l,v),Df(i,{pending:!0,data:I,method:l.method,action:c},c,I))},currentTarget:l}]})}}for(var Ed=0;Ed<Wc.length;Ed++){var Td=Wc[Ed],ay=Td.toLowerCase(),ry=Td[0].toUpperCase()+Td.slice(1);bi(ay,"on"+ry)}bi(um,"onAnimationEnd"),bi(cm,"onAnimationIteration"),bi(fm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(px,"onTransitionRun"),bi(mx,"onTransitionStart"),bi(gx,"onTransitionCancel"),bi(dm,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function B0(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var v=r.length-1;0<=v;v--){var T=r[v],I=T.instance,j=T.currentTarget;if(T=T.listener,I!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=j;try{c(l)}catch(at){Nl(at)}l.currentTarget=null,c=I}else for(v=0;v<r.length;v++){if(T=r[v],I=T.instance,j=T.currentTarget,T=T.listener,I!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=j;try{c(l)}catch(at){Nl(at)}l.currentTarget=null,c=I}}}}function ye(t,e){var i=e[le];i===void 0&&(i=e[le]=new Set);var r=t+"__bubble";i.has(r)||(F0(e,t,2,!1),i.add(r))}function bd(t,e,i){var r=0;e&&(r|=4),F0(i,t,r,e)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Ad(t){if(!t[Du]){t[Du]=!0,wa.forEach(function(i){i!=="selectionchange"&&(sy.has(i)||bd(i,!1,t),bd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Du]||(e[Du]=!0,bd("selectionchange",!1,e))}}function F0(t,e,i,r){switch(C_(e)){case 2:var l=Jy;break;case 8:l=$y;break;default:l=qd}i=l.bind(null,e,i,t),l=void 0,!Lc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Rd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var T=r.stateNode.containerInfo;if(T===l)break;if(v===4)for(v=r.return;v!==null;){var I=v.tag;if((I===3||I===4)&&v.stateNode.containerInfo===l)return;v=v.return}for(;T!==null;){if(v=Kt(T),v===null)return;if(I=v.tag,I===5||I===6||I===26||I===27){r=c=v;continue t}T=T.parentNode}}r=r.return}Fp(function(){var j=c,at=Uc(i),mt=[];t:{var Y=hm.get(t);if(Y!==void 0){var tt=wl,Bt=t;switch(t){case"keypress":if(Rl(i)===0)break t;case"keydown":case"keyup":tt=kS;break;case"focusin":Bt="focus",tt=Ic;break;case"focusout":Bt="blur",tt=Ic;break;case"beforeblur":case"afterblur":tt=Ic;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Vp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=NS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=jS;break;case um:case cm:case fm:tt=zS;break;case dm:tt=KS;break;case"scroll":case"scrollend":tt=DS;break;case"wheel":tt=$S;break;case"copy":case"cut":case"paste":tt=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=kp;break;case"submit":tt=WS;break;case"toggle":case"beforetoggle":tt=ex}var jt=(e&4)!==0,de=!jt&&(t==="scroll"||t==="scrollend"),Z=jt?Y!==null?Y+"Capture":null:Y;jt=[];for(var X=j,$;X!==null;){var pt=X;if($=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||$===null||Z===null||(pt=mo(X,Z),pt!=null&&jt.push(Zo(X,pt,$))),de)break;X=X.return}0<jt.length&&(Y=new tt(Y,Bt,null,i,at),mt.push({event:Y,listeners:jt}))}}if((e&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",tt&&i!==Dc&&(Bt=i.relatedTarget||i.fromElement)&&(Kt(Bt)||Bt[ie]))break t;(Y||tt)&&(Bt=at.window===at?at:(tt=at.ownerDocument)?tt.defaultView||tt.parentWindow:window,Y?(tt=i.relatedTarget||i.toElement,Y=j,tt=tt?Kt(tt):null,tt!==null&&(de=f(tt),jt=tt.tag,tt!==de||jt!==5&&jt!==27&&jt!==6)&&(tt=null)):(Y=null,tt=j),Y!==tt&&(jt=Vp,pt="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(jt=kp,pt="onPointerLeave",Z="onPointerEnter",X="pointer"),de=Y==null?Bt:Me(Y),$=tt==null?Bt:Me(tt),Bt=new jt(pt,X+"leave",Y,i,at),Bt.target=de,Bt.relatedTarget=$,pt=null,Kt(at)===j&&(jt=new jt(Z,X+"enter",tt,i,at),jt.target=$,jt.relatedTarget=de,pt=jt),de=pt,jt=Y&&tt?B(Y,tt,oy):null,Y!==null&&H0(mt,Bt,Y,jt,!1),tt!==null&&de!==null&&H0(mt,de,tt,jt,!0)))}t:{if(Y=j?Me(j):window,tt=Y.nodeName&&Y.nodeName.toLowerCase(),tt==="select"||tt==="input"&&Y.type==="file")var qt=Jp;else if(Qp(Y))if($p)qt=fx;else{qt=ux;var Te=lx}else tt=Y.nodeName,!tt||tt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&wc(j.elementType)&&(qt=Jp):qt=cx;if(qt&&(qt=qt(t,j))){Kp(mt,qt,i,at);break t}Te&&Te(t,Y,j)}switch(Te=j?Me(j):window,t){case"focusin":(Qp(Te)||Te.contentEditable==="true")&&(is=Te,kc=j,Eo=null);break;case"focusout":Eo=kc=is=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,om(mt,i,at);break;case"selectionchange":if(hx)break;case"keydown":case"keyup":om(mt,i,at)}var te;if(Fc)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else ns?Zp(t,i)&&(ae="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ae="onCompositionStart");ae&&(Yp&&i.locale!=="ko"&&(ns||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&ns&&(te=Hp()):(Da=at,Oc="value"in Da?Da.value:Da.textContent,ns=!0)),Te=Uu(j,ae),0<Te.length&&(ae=new Xp(ae,t,null,i,at),mt.push({event:ae,listeners:Te}),te?ae.data=te:(te=jp(i),te!==null&&(ae.data=te)))),(te=ix?ax(t,i):rx(t,i))&&(ae=Uu(j,"onBeforeInput"),0<ae.length&&(Te=new Xp("onBeforeInput","beforeinput",null,i,at),mt.push({event:Te,listeners:ae}),Te.data=te)),iy(mt,t,j,i,at)}B0(mt,e)})}function Zo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Uu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=mo(t,i),l!=null&&r.unshift(Zo(t,l,c)),l=mo(t,e),l!=null&&r.push(Zo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function oy(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function H0(t,e,i,r,l){for(var c=e._reactName,v=[];i!==null&&i!==r;){var T=i,I=T.alternate,j=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||j===null||(I=j,l?(j=mo(i,c),j!=null&&v.unshift(Zo(i,j,I))):l||(j=mo(i,c),j!=null&&v.push(Zo(i,j,I)))),i=i.return}v.length!==0&&t.push({event:e,listeners:v})}var ly=/\r\n?/g,uy=/\u0000|\uFFFD/g;function G0(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(uy,"")}function V0(t,e){return e=G0(e),G0(t)===e}function Ie(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||$r(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&$r(t,""+r);else return;break;case"className":Tl(t,"class",r);break;case"tabIndex":Tl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tl(t,i,r);break;case"style":Ip(t,r,c);return;case"data":if(e!=="object"){Tl(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ie(t,e,"name",l.name,l,null),Ie(t,e,"formEncType",l.formEncType,l,null),Ie(t,e,"formMethod",l.formMethod,l,null),Ie(t,e,"formTarget",l.formTarget,l,null)):(Ie(t,e,"encType",l.encType,l,null),Ie(t,e,"method",l.method,l,null),Ie(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Hi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),El(t,"popover",r);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":El(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=CS.get(i)||i,El(t,i,r);else return}De=!0}function Cd(t,e,i,r,l,c){switch(i){case"style":Ip(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")$r(t,r);else if(typeof r=="number"||typeof r=="bigint")$r(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Ft]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}De=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):El(t,i,r)}return}De=!0}function Ln(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var v=i[c];if(v!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,c,v,i,null)}}l&&Ie(t,e,"srcSet",i.srcSet,i,null),r&&Ie(t,e,"src",i.src,i,null);return;case"input":ye("invalid",t);var T=c=v=l=null,I=null,j=null;for(r in i)if(i.hasOwnProperty(r)){var at=i[r];if(at!=null)switch(r){case"name":l=at;break;case"type":v=at;break;case"checked":I=at;break;case"defaultChecked":j=at;break;case"value":c=at;break;case"defaultValue":T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,e));break;default:Ie(t,e,r,at,i,null)}}Lp(t,c,T,I,j,v,l,!1);return;case"select":ye("invalid",t),r=v=c=null;for(l in i)if(i.hasOwnProperty(l)&&(T=i[l],T!=null))switch(l){case"value":c=T;break;case"defaultValue":v=T;break;case"multiple":r=T;default:Ie(t,e,l,T,i,null)}e=c,i=v,t.multiple=!!r,e!=null?Jr(t,!!r,e,!1):i!=null&&Jr(t,!!r,i,!0);return;case"textarea":ye("invalid",t),c=l=r=null;for(v in i)if(i.hasOwnProperty(v)&&(T=i[v],T!=null))switch(v){case"value":r=T;break;case"defaultValue":l=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ie(t,e,v,T,i,null)}zp(t,r,l,c);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(r=i[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,e,I,r,i,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)ye(Wo[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in i)if(i.hasOwnProperty(j)&&(r=i[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ie(t,e,j,r,i,null)}return;default:if(wc(e)){for(at in i)i.hasOwnProperty(at)&&(r=i[at],r!==void 0&&Cd(t,e,at,r,i,void 0));return}}for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!=null&&Ie(t,e,T,r,i,null))}var cy={};function fy(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,v=null,T=null,I=null,j=null,at=null;for(tt in i){var mt=i[tt];if(i.hasOwnProperty(tt)&&mt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":I=mt;default:r.hasOwnProperty(tt)||Ie(t,e,tt,null,r,mt)}}for(var Y in r){var tt=r[Y];if(mt=i[Y],r.hasOwnProperty(Y)&&(tt!=null||mt!=null))switch(Y){case"type":tt!==mt&&(De=!0),c=tt;break;case"name":tt!==mt&&(De=!0),l=tt;break;case"checked":tt!==mt&&(De=!0),j=tt;break;case"defaultChecked":tt!==mt&&(De=!0),at=tt;break;case"value":tt!==mt&&(De=!0),v=tt;break;case"defaultValue":tt!==mt&&(De=!0),T=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,e));break;default:tt!==mt&&Ie(t,e,Y,tt,r,mt)}}Rc(t,v,T,I,j,at,c,l);return;case"select":tt=v=T=Y=null;for(c in i)if(I=i[c],i.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":tt=I;default:r.hasOwnProperty(c)||Ie(t,e,c,null,r,I)}for(l in r)if(c=r[l],I=i[l],r.hasOwnProperty(l)&&(c!=null||I!=null))switch(l){case"value":c!==I&&(De=!0),Y=c;break;case"defaultValue":c!==I&&(De=!0),T=c;break;case"multiple":c!==I&&(De=!0),v=c;default:c!==I&&Ie(t,e,l,c,r,I)}e=T,i=v,r=tt,Y!=null?Jr(t,!!i,Y,!1):!!r!=!!i&&(e!=null?Jr(t,!!i,e,!0):Jr(t,!!i,i?[]:"",!1));return;case"textarea":tt=Y=null;for(T in i)if(l=i[T],i.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ie(t,e,T,null,r,l)}for(v in r)if(l=r[v],c=i[v],r.hasOwnProperty(v)&&(l!=null||c!=null))switch(v){case"value":l!==c&&(De=!0),Y=l;break;case"defaultValue":l!==c&&(De=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ie(t,e,v,l,r,c)}Op(t,Y,tt);return;case"option":for(var Bt in i)if(Y=i[Bt],i.hasOwnProperty(Bt)&&Y!=null&&!r.hasOwnProperty(Bt))switch(Bt){case"selected":t.selected=!1;break;default:Ie(t,e,Bt,null,r,Y)}for(I in r)if(Y=r[I],tt=i[I],r.hasOwnProperty(I)&&Y!==tt&&(Y!=null||tt!=null))switch(I){case"selected":Y!==tt&&(De=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ie(t,e,I,Y,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in i)Y=i[jt],i.hasOwnProperty(jt)&&Y!=null&&!r.hasOwnProperty(jt)&&Ie(t,e,jt,null,r,Y);for(j in r)if(Y=r[j],tt=i[j],r.hasOwnProperty(j)&&Y!==tt&&(Y!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,e));break;default:Ie(t,e,j,Y,r,tt)}return;default:if(wc(e)){for(var de in i)Y=i[de],i.hasOwnProperty(de)&&Y!==void 0&&!r.hasOwnProperty(de)&&Cd(t,e,de,void 0,r,Y);for(at in r)Y=r[at],tt=i[at],!r.hasOwnProperty(at)||Y===tt||Y===void 0&&tt===void 0||Cd(t,e,at,Y,r,tt);return}}for(var Z in i)Y=i[Z],i.hasOwnProperty(Z)&&Y!=null&&!r.hasOwnProperty(Z)&&Ie(t,e,Z,null,r,Y);for(mt in r)Y=r[mt],tt=i[mt],!r.hasOwnProperty(mt)||Y===tt||Y==null&&tt==null||Ie(t,e,mt,Y,r,tt)}function X0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,v=l.initiatorType,T=l.duration;if(c&&T&&X0(v)){for(v=0,T=l.responseEnd,r+=1;r<i.length;r++){var I=i[r],j=I.startTime;if(j>T)break;var at=I.transferSize,mt=I.initiatorType;at&&X0(mt)&&(I=I.responseEnd,v+=at*(I<T?1:(T-j)/(I-j)))}if(--r,e+=8*(c+v)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var wd=null,Dd=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function k0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y0(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function q0(t,e,i,r){return i=jo(i).createElement(t),i[Lt]=r,i[Ft]=e,Ln(i,t,e),Qe(i),i}function Ud(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nd=null;function hy(){var t=window.event;return t&&t.type==="popstate"?t===Nd?!1:(Nd=t,!0):(Nd=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,W0=typeof Promise=="function"?Promise:void 0,Z0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,my=typeof queueMicrotask=="function"?queueMicrotask:typeof W0<"u"?function(t){return W0.resolve(null).then(t).catch(gy)}:Ld;function gy(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function j0(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ps(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Gd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Gd(i);for(var c=i.firstChild;c;){var v=c.nextSibling,T=c.nodeName;c[We]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=v}}else i==="body"&&Gd(t.ownerDocument.body);i=l}while(i);Ps(e)}function Q0(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function K0(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function J0(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function _y(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Od(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return _y(e,i,t)}function vy(t){return t.documentElement.clientHeight}function Sy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xy(t,e,i,r,l,c,v,T,I){var j=e.nodeType===9?e:e.ownerDocument;try{var at=j.startViewTransition({update:function(){var Y=j.defaultView,tt=Y.navigation&&Y.navigation.transition,Bt=j.fonts.status;r();var jt=[];if(Bt==="loaded"&&(vy(j),j.fonts.status==="loading"&&jt.push(j.fonts.ready)),Bt=jt.length,t!==null)for(var de=t.suspenseyImages,Z=0,X=0;X<de.length;X++){var $=de[X];if(!$.complete){var pt=$.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<Y.innerHeight&&pt.left<Y.innerWidth){if(Z+=S_($),Z>Ou){jt.length=Bt;break}$=new Promise(Sy.bind($)),jt.push($)}}}if(0<jt.length)return Y=Promise.race([Promise.all(jt),new Promise(function(qt){return setTimeout(qt,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,Y]):Y).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:i});j.__reactViewTransition=at;var mt=[];return at.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<Y.length;tt++){var Bt=Y[tt],jt=Bt.effect,de=jt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){mt.push(Bt),Bt=jt.getKeyframes();for(var Z=de=void 0,X=!0,$=0;$<Bt.length;$++){var pt=Bt[$],qt=pt.width;if(de===void 0)de=qt;else if(de!==qt){X=!1;break}if(qt=pt.height,Z===void 0)Z=qt;else if(Z!==qt){X=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}X&&de!==void 0&&Z!==void 0&&(jt.setKeyframes(Bt),X=getComputedStyle(jt.target,jt.pseudoElement),X.width!==de||X.height!==Z)&&(X=Bt[0],X.width=de,X.height=Z,X=Bt[Bt.length-1],X.width=de,X.height=Z,jt.setKeyframes(Bt))}}v()},function(Y){j.__reactViewTransition===at&&(j.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&I(Y)}finally{r(),l(),v()}}),at.finished.finally(function(){for(var Y=0;Y<mt.length;Y++)mt[Y].cancel();j.__reactViewTransition===at&&(j.__reactViewTransition=null),T()}),at}catch{return r(),l(),v(),null}}function Pr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Pr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:z({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Pr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $0(t){return{name:t,group:new Pr("group",t),imagePair:new Pr("image-pair",t),old:new Pr("old",t),new:new Pr("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(e_(c,t,e,i)===-1){var v=this,T=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(T=function(I){v.removeEventListener(t,e,i),typeof e=="function"?e.call(this,I):e.handleEvent(I)}),r!==null&&(l=v.removeEventListener.bind(v,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:T,cleanup:l}),p(this._fragmentFiber.child,!1,yy,t,T,r)}this._eventListeners=c}};function yy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ui.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=e_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Ds(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,My,t,i,l),r.splice(e,1),c!==null&&c()}};function My(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function t_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function e_(t,e,i,r){if(t.length===0)return-1;r=t_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&t_(c.optionsOrUseCapture)===r)return l}return-1}ui.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Ds(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ui.prototype.focus=function(t){p(this._fragmentFiber.child,!0,n_,t,void 0,void 0)};function n_(t,e){return t.tag===6?!1:(t=y(t),Oy(t,e))}ui.prototype.focusLast=function(t){var e=[];p(this._fragmentFiber.child,!0,zd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!n_(e[i],t);i--);};function zd(t,e){return e.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=jo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Ey,t,void 0,void 0))};function Ey(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ty,t,void 0,void 0)};function Ty(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),p(this._fragmentFiber.child,!1,by,t,void 0,void 0);for(var i=e=0;i<Di.length;i++){var r=Di[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[e++]=r}Di.length=e}};function by(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Di=[],Pd=!1;function Ay(t,e,i){Di.push({fragmentInstance:t,observer:e,instance:i}),Pd||(Pd=!0,zy(function(){Pd=!1;var r=Di;Di=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ry,t,void 0,void 0),t};function Ry(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,zd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=E(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=e.compareDocumentPosition(t),T=l.compareDocumentPosition(t),I=v&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&c&&v&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||I||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cy(t,e,i,r,l){var c=Kt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=B(i,c,V),e===null?e=!1:(p(e,!0,N,c,i),c=g,g=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=B(r,c,V),e===null?e=!1:(p(e,!0,D,c,r),c=g,L=g=null,e=c!==null)),e):!1}function i_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];p(this._fragmentFiber.child,!1,zd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=E(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),i_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),i_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function wy(t,e){return t=y(t),a_(t,e),!1}function a_(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function r_(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var v=0,T=0;T<Di.length;T++){var I=Di[T];(I.fragmentInstance!==e||I.observer!==c||I.instance!==t)&&(Di[v++]=I)}Di.length=v,c.observe(t)}),a_(t,e))}function Dy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Ay(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Id(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Id(i),Se(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Uy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[We])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function Ny(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=yi(t.nextSibling),t===null))return null;return t}function s_(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=yi(t.nextSibling),t===null))return null;return t}function Bd(t){return t.data==="$?"||t.data==="$~"}function Fd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ly(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Hd=null;function o_(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return yi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function l_(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Oy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function zy(t){Z0(function(){Z0(function(e){return t(e)})})}function u_(t,e,i){switch(e=jo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function c_(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ie(t,e,r,null,cy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Hi&&(t.onclick=null),Se(t)}function Gd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Se(t)}var Mi=new Map,f_=new Set;function Qo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ma=Nt.d;Nt.d={f:Py,r:Iy,D:By,C:Fy,L:Hy,m:Gy,X:Xy,S:Vy,M:ky};function Py(){var t=ma.f(),e=bu();return t||e}function Iy(t){var e=Je(t);e!==null&&e.tag===5&&e.type==="form"?hg(e):ma.r(t)}var Us=typeof document>"u"?null:document;function d_(t,e,i){var r=Us;if(r&&typeof e=="string"&&e){var l=pi(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),f_.has(l)||(f_.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Ln(e,"link",t),Qe(e),r.head.appendChild(e)))}}function By(t){ma.D(t),d_("dns-prefetch",t,null)}function Fy(t,e){ma.C(t,e),d_("preconnect",t,e)}function Hy(t,e,i){ma.L(t,e,i);var r=Us;if(r&&t&&e){var l='link[rel="preload"][as="'+pi(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+pi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+pi(i.imageSizes)+'"]')):l+='[href="'+pi(t)+'"]';var c=l;switch(e){case"style":c=Ns(t);break;case"script":c=Ls(t)}if(!(Mi.has(c)||(t=z({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),Mi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Ko(c))||e==="script"&&r.querySelector(Jo(c))))){var v=r.createElement("link");Ln(v,"link",t),e==="style"&&(v[Xe]=!0,v.onload=v.onerror=function(){zn(v)}),Qe(v),r.head.appendChild(v)}}}function Gy(t,e){ma.m(t,e);var i=Us;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+pi(r)+'"][href="'+pi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ls(t)}if(!Mi.has(c)&&(t=z({rel:"modulepreload",href:t},e),Mi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Jo(c)))return}r=i.createElement("link"),Ln(r,"link",t),Qe(r),i.head.appendChild(r)}}}function Vy(t,e,i){ma.S(t,e,i);var r=Us;if(r&&t){var l=Mn(r).hoistableStyles,c=Ns(t);e=e||"default";var v=l.get(c);if(!v){var T={loading:0,preload:null};if(v=r.querySelector(Ko(c)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":e},i),(i=Mi.get(c))&&Vd(t,i);var I=v=r.createElement("link");Qe(I),Ln(I,"link",t),I._p=new Promise(function(j,at){I.onload=j,I.onerror=at}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Nu(v,e,r)}v={type:"stylesheet",instance:v,count:1,state:T},l.set(c,v)}}}function Xy(t,e){ma.X(t,e);var i=Us;if(i&&t){var r=Mn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0},e),(e=Mi.get(l))&&Xd(t,e),c=i.createElement("script"),Qe(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function ky(t,e){ma.M(t,e);var i=Us;if(i&&t){var r=Mn(i).hoistableScripts,l=Ls(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=z({src:t,async:!0,type:"module"},e),(e=Mi.get(l))&&Xd(t,e),c=i.createElement("script"),Qe(c),Ln(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function h_(t,e,i,r){var l=(l=O.current)?Qo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ns(i.href),e=Mn(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ns(i.href);var c=Mn(l).hoistableStyles,v=c.get(t);if(v||(l=l.ownerDocument||l,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,v),(c=l.querySelector(Ko(t)))?c._p||(v.instance=c,v.state.loading=5):(c=Mi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Mi.set(t,c)),Yy(l,t,c,v.state))),e&&r===null)throw Error(s(528,""));return v}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ls(i),e=Mn(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+pi(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function p_(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function Yy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Xe]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Xe]=!0,e.onload=e.onerror=zn.bind(null,e),Ln(e,"link",i),Qe(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ls(t){return'[src="'+pi(t)+'"]'}function Jo(t){return"script[async]"+t}function m_(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+pi(i.href)+'"]');if(r)return e.instance=r,Qe(r),r;var l=z({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Qe(r),Ln(r,"style",l),Nu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Ns(i.href);var c=t.querySelector(Ko(l));if(c)return e.state.loading|=4,e.instance=c,Qe(c),c;r=p_(i),(l=Mi.get(l))&&Vd(r,l),c=(t.ownerDocument||t).createElement("link"),Qe(c);var v=c;return v._p=new Promise(function(T,I){v.onload=T,v.onerror=I}),Ln(c,"link",r),e.state.loading|=4,Nu(c,i.precedence,t),e.instance=c;case"script":return c=Ls(i.src),(l=t.querySelector(Jo(c)))?(e.instance=l,Qe(l),l):(r=i,(l=Mi.get(c))&&(r=z({},i),Xd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Qe(l),Ln(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Nu(r,i.precedence,t));return e.instance}function Nu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,v=0;v<r.length;v++){var T=r[v];if(T.dataset.precedence===e)c=T;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Vd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Xd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Lu=null;function g_(t,e,i){if(Lu===null){var r=new Map,l=Lu=new Map;l.set(i,r)}else l=Lu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[We]||c[Lt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var v=c.getAttribute(e)||"";v=t+v;var T=r.get(v);T?T.push(c):r.set(v,[c])}}return r}function kd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function qy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function __(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function v_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function S_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function x_(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=S_(e),t.suspenseyImages.push(e)),t=jy.bind(t),e.decode().then(t,t))}function Wy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ns(r.href),c=e.querySelector(Ko(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$o.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Qe(c);return}c=e.ownerDocument||e,r=p_(r),(l=Mi.get(l))&&Vd(r,l),c=c.createElement("link"),Qe(c);var v=c;v._p=new Promise(function(T,I){v.onload=T,v.onerror=I}),Ln(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=$o.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ou=0;function Zy(t,e){return t.stylesheets&&t.count===0&&Pu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ou===0&&(Ou=62500*dy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Pu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ou?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function y_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Pu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $o(){this.count--,y_(this)}function jy(){this.imgCount--,y_(this)}var zu=null;function Pu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,zu=new Map,e.forEach(Qy,t),zu=null,$o.call(t))}function Qy(t,e){if(!(e.state.loading&4)){var i=zu.get(t);if(i)var r=i.get(null);else{i=new Map,zu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var v=l[c];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(i.set(v.dataset.precedence,v),r=v)}r&&i.set(null,r)}l=e.instance,v=l.getAttribute("data-precedence"),c=i.get(v)||r,c===r&&i.set(null,l),i.set(v,l),this.count++,r=$o.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Os={$$typeof:nt,Provider:null,Consumer:null,_currentValue:Re,_currentValue2:Re,_threadCount:0};function Ky(t,e,i,r,l,c,v,T,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function M_(t,e,i,r,l,c,v,T,I,j,at,mt){return t=new Ky(t,e,i,v,I,j,at,mt,T),e=1,c===!0&&(e|=24),c=qn(3,null,null,e),t.current=c,c.stateNode=t,e=rf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},uf(c),t}function E_(t){return t?(t=ss,t):ss}function T_(t,e,i,r,l,c){l=E_(l),r.context===null?r.context=l:r.pendingContext=l,r=Ba(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Fa(t,r,e),i!==null&&(Qn(i,t,e),Do(i,t,e))}function b_(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Yd(t,e){b_(t,e),(t=t.alternate)&&b_(t,e)}function A_(t){if(t.tag===13||t.tag===31){var e=Sr(t,67108864);e!==null&&Qn(e,t,67108864),Yd(t,67108864)}}function R_(t){if(t.tag===13||t.tag===31){var e=li();e=st(e);var i=Sr(t,e);i!==null&&Qn(i,t,e),Yd(t,e)}}var zs=!0;function Jy(t,e,i,r){var l=Ct.T;Ct.T=null;var c=Nt.p;try{Nt.p=2,qd(t,e,i,r)}finally{Nt.p=c,Ct.T=l}}function $y(t,e,i,r){var l=Ct.T;Ct.T=null;var c=Nt.p;try{Nt.p=8,qd(t,e,i,r)}finally{Nt.p=c,Ct.T=l}}function qd(t,e,i,r){if(zs){var l=Wd(r);if(l===null)Rd(t,e,r,Iu,i),w_(t,r);else if(eM(l,t,e,i,r))r.stopPropagation();else if(w_(t,r),e&4&&-1<tM.indexOf(t)){for(;l!==null;){var c=Je(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var v=ei(c.pendingLanes);if(v!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;v;){var I=1<<31-yn(v);T.entanglements[1]|=I,v&=~I}Qi(c),(Ne&6)===0&&(Mu=G()+500,qo(0))}}break;case 31:case 13:T=Sr(c,2),T!==null&&Qn(T,c,2),bu(),Yd(c,2)}if(c=Wd(r),c===null&&Rd(t,e,r,Iu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Rd(t,e,r,null,i)}}function Wd(t){return t=Uc(t),Zd(t)}var Iu=null;function Zd(t){if(Iu=null,t=Kt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Iu=t,null}function C_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case ut:return 2;case ht:return 8;case Ut:case zt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var jd=!1,Ka=null,Ja=null,$a=null,tl=new Map,el=new Map,tr=[],tM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w_(t,e){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":tl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function nl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Je(e),e!==null&&A_(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function eM(t,e,i,r,l){switch(e){case"focusin":return Ka=nl(Ka,t,e,i,r,l),!0;case"dragenter":return Ja=nl(Ja,t,e,i,r,l),!0;case"mouseover":return $a=nl($a,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return tl.set(c,nl(tl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,el.set(c,nl(el.get(c)||null,t,e,i,r,l)),!0}return!1}function D_(t){var e=Kt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,Rt(t.priority,function(){R_(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,Rt(t.priority,function(){R_(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Bu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Wd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Dc=r,i.target.dispatchEvent(r),Dc=null}else return e=Je(i),e!==null&&A_(e),t.blockedOn=i,!1;e.shift()}return!0}function U_(t,e,i){Bu(t)&&i.delete(e)}function nM(){jd=!1,Ka!==null&&Bu(Ka)&&(Ka=null),Ja!==null&&Bu(Ja)&&(Ja=null),$a!==null&&Bu($a)&&($a=null),tl.forEach(U_),el.forEach(U_)}function Fu(t,e){t.blockedOn===e&&(t.blockedOn=null,jd||(jd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,nM)))}var Hu=null;function N_(t){Hu!==t&&(Hu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Hu===t&&(Hu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Zd(r||i)===null)continue;break}var c=Je(i);c!==null&&(t.splice(e,3),e-=3,Df(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ps(t){function e(I){return Fu(I,t)}Ka!==null&&Fu(Ka,t),Ja!==null&&Fu(Ja,t),$a!==null&&Fu($a,t),tl.forEach(e),el.forEach(e);for(var i=0;i<tr.length;i++){var r=tr[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<tr.length&&(i=tr[0],i.blockedOn===null);)D_(i),i.blockedOn===null&&tr.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],v=l[Ft]||null;if(typeof c=="function")v||N_(i);else if(v){var T=null;if(c&&c.hasAttribute("formAction")){if(l=c,v=c[Ft]||null)T=v.formAction;else if(Zd(l)!==null)continue}else T=v.action;typeof T=="function"?i[r+1]=T:(i.splice(r,3),r-=3),N_(i)}}}function L_(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(v){return l=v})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Qd(t){this._internalRoot=t}Gu.prototype.render=Qd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=li();T_(i,r,t,e,null,null)},Gu.prototype.unmount=Qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;T_(t.current,2,null,t,null,null),bu(),e[ie]=null}};function Gu(t){this._internalRoot=t}Gu.prototype.unstable_scheduleHydration=function(t){if(t){var e=K();t={blockedOn:null,target:t,priority:e};for(var i=0;i<tr.length&&e!==0&&e<tr[i].priority;i++);tr.splice(i,0,t),i===0&&D_(t)}};var O_=n.version;if(O_!=="19.3.1")throw Error(s(527,O_,"19.3.1"));Nt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(e),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var iM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vu.isDisabled&&Vu.supportsFiber)try{ve=Vu.inject(iM),Ge=Vu}catch{}}return al.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Eg,c=Tg,v=bg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(v=e.onRecoverableError)),e=M_(t,1,!1,null,null,i,r,null,l,c,v,L_),t[ie]=e.current,Ad(t),new Qd(e)},al.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Eg,v=Tg,T=bg,I=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(v=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),e=M_(t,1,!0,e,i??null,r,l,I,c,v,T,L_),e.context=E_(null),i=e.current,r=li(),r=st(r),l=Ba(r),l.callback=null,Fa(i,l,r),i=r,e.current.lanes=i,gr(e,i),Qi(e),t[ie]=e.current,Ad(t),new Gu(e)},al.version="19.3.1",al}var k_;function hM(){if(k_)return $d.exports;k_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),$d.exports=dM(),$d.exports}var pM=hM();function Y_(o){const n=window.innerWidth,a=window.innerHeight,s=n<760,u=s?n-24:n*.86,f=a*(s?.82:.84),h=Math.max(.25,o||1);let d=u,m=d/h;return m>f&&(m=f,d=m*h),{left:(n-d)/2,top:(a-m)/2,width:d,height:m}}function mM({selection:o,onCloseComplete:n}){const{photo:a,sourceRect:s}=o,u=Mt.useRef(null),f=Mt.useRef(null),h=Mt.useRef(null),d=Mt.useRef(null),m=Mt.useRef(document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:null),_=Mt.useRef(!1),[S,p]=Mt.useState(!1),[x,M]=Mt.useState(()=>Y_(a.aspectRatio));Mt.useEffect(()=>{const A=()=>{_.current||M(Y_(a.aspectRatio))};return window.addEventListener("resize",A),()=>window.removeEventListener("resize",A)},[a.aspectRatio]),Mt.useEffect(()=>{let A=!0;p(!1);const y=new Image;return y.src=a.urls.full,y.onload=()=>{A&&p(!0)},()=>{A=!1}},[a.urls.full]),Mt.useEffect(()=>{const A=u.current,y=f.current;if(!A||!y)return;const g=s.left-x.left,L=s.top-x.top,N=s.width/Math.max(1,x.width),D=s.height/Math.max(1,x.height);A.style.transition="none",A.style.transformOrigin="top left",A.style.transform=`translate3d(${g}px, ${L}px, 0) scale(${N}, ${D})`,A.style.boxShadow="0 6px 18px -8px rgba(20, 18, 15, 0.08)",y.style.opacity="0";let V=0;const B=requestAnimationFrame(()=>{V=requestAnimationFrame(()=>{A.style.transition="transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 420ms cubic-bezier(0.22, 1, 0.36, 1)",A.style.transform="translate3d(0px, 0px, 0) scale(1, 1)",A.style.boxShadow="0 36px 96px -18px rgba(0, 0, 0, 0.55)",y.style.transition="opacity 360ms ease",y.style.opacity="1"})});return()=>{cancelAnimationFrame(B),cancelAnimationFrame(V)}},[a.id]);const E=Mt.useCallback(()=>{if(_.current)return;_.current=!0;const A=u.current,y=f.current;if(!A||!y){n();return}const g=document.querySelector(`[data-photo-id="${a.id}"]`),L=g?g.getBoundingClientRect():s,N=L.left-x.left,D=L.top-x.top,V=L.width/Math.max(1,x.width),B=L.height/Math.max(1,x.height);A.style.transition="transform 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease",A.style.transformOrigin="top left",A.style.transform=`translate3d(${N}px, ${D}px, 0) scale(${V}, ${B})`,A.style.boxShadow="0 4px 12px -6px rgba(20, 18, 15, 0.06)",y.style.transition="opacity 320ms ease",y.style.opacity="0",d.current=window.setTimeout(()=>{d.current=null,n()},365)},[n,a.id,s,x]);return Mt.useEffect(()=>{const A=g=>{var L;g.key==="Escape"?(g.preventDefault(),E()):g.key==="Tab"&&(g.preventDefault(),(L=h.current)==null||L.focus({preventScroll:!0}))},y=g=>{g.preventDefault()};return window.addEventListener("keydown",A),window.addEventListener("wheel",y,{passive:!1}),window.addEventListener("touchmove",y,{passive:!1}),()=>{window.removeEventListener("keydown",A),window.removeEventListener("wheel",y),window.removeEventListener("touchmove",y)}},[E]),Mt.useEffect(()=>{var A;return(A=h.current)==null||A.focus({preventScroll:!0}),()=>{d.current!==null&&window.clearTimeout(d.current);const y=m.current,g=y!=null&&y.isConnected?y:document.querySelector(`[data-photo-id="${a.id}"]`);g==null||g.focus({preventScroll:!0})}},[a.id]),me.jsxs("div",{onClick:E,style:{position:"fixed",inset:0,zIndex:50,cursor:"zoom-out"},"aria-modal":"true","aria-label":`${a.month} 月照片预览`,role:"dialog",children:[me.jsx("div",{ref:f,style:{position:"absolute",inset:0,backgroundColor:"rgba(18, 17, 15, 0.76)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)"}}),me.jsxs("div",{ref:u,style:{position:"absolute",left:x.left,top:x.top,width:x.width,height:x.height,backgroundColor:"var(--surface)",overflow:"hidden",willChange:"transform"},children:[me.jsx("img",{src:a.urls.wall,alt:"",draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",userSelect:"none"}}),me.jsx("img",{src:a.urls.full,alt:`${a.month} 月照片`,draggable:!1,style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"contain",display:"block",opacity:S?1:0,transition:"opacity 220ms ease",userSelect:"none"}})]}),me.jsx("button",{ref:h,type:"button",autoFocus:!0,"aria-label":"关闭照片预览",title:"关闭照片预览",onClick:A=>{A.stopPropagation(),E()},style:{position:"absolute",top:"calc(env(safe-area-inset-top, 0px) + 14px)",right:14,zIndex:2,width:44,height:44,display:"grid",placeItems:"center",borderRadius:"50%",border:"1px solid rgba(245, 244, 240, 0.24)",backgroundColor:"rgba(26, 25, 24, 0.42)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",color:"#F5F4F0"},children:me.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:me.jsx("path",{d:"M4 4L14 14M14 4L4 14",stroke:"currentColor",strokeWidth:"1.2"})})})]})}const gM=3;function vc(o,n,a){return Math.min(a,Math.max(n,o))}function _M(o,n){if(n.length<=1||o<=n[0].y)return 0;for(let a=0;a<n.length-1;a+=1){const s=n[a],u=n[a+1];if(u.y<=s.y||o>u.y)continue;const f=(o-s.y)/(u.y-s.y);return vc((a+f)/(n.length-1),0,1)}return 1}function vM(o,n){if(n.length===0)return 0;if(n.length===1)return n[0].y;const a=vc(o,0,1)*(n.length-1),s=Math.min(n.length-2,Math.floor(a)),u=a-s,f=n[s],h=n[s+1];return f.y+(h.y-f.y)*u}function SM(o,n,a){const[s,u]=Mt.useState(!1),[f,h]=Mt.useState(null),d=Mt.useRef(null),m=Mt.useRef(!1),_=Mt.useCallback(y=>{if(!o||y.button!==0)return;const g=y.currentTarget,L=g.closest("nav"),N=n();if(!L||N.length<2)return;window.scrollTo({top:window.scrollY,behavior:"auto"});const D=L.getBoundingClientRect(),V=g.getBoundingClientRect(),B=V.top+V.height/2,z=Math.min(0,D.top+V.height/2-B),P=Math.max(0,D.bottom-V.height/2-B),U=_M(window.scrollY,N),R=V.left+V.width/2,F=Math.max(V.width,V.height);d.current={pointerId:y.pointerId,startY:y.clientY,startProgress:U,stops:N,minOffset:z,maxOffset:P,upRatio:z<0?U/-z:0,downRatio:P>0?(1-U)/P:0,centerX:R,startCenterY:B,size:F,moved:!1},g.setPointerCapture(y.pointerId),h({centerX:R,centerY:B,size:F,month:null}),u(!0)},[o,n]),S=Mt.useCallback(y=>{const g=d.current;if(!g||g.pointerId!==y.pointerId)return;const L=y.clientY-g.startY;if(!g.moved&&Math.abs(L)<gM)return;y.preventDefault(),g.moved=!0;const N=vc(L,g.minOffset,g.maxOffset),D=N>=0?g.downRatio:g.upRatio,V=vc(g.startProgress+N*D,0,1),B=D>0?(V-g.startProgress)/D:0,z=vM(V,g.stops),P=window.scrollY;window.scrollTo({top:z,behavior:"auto"});const U=window.scrollY,R=U>=P?1:-1;h({centerX:g.centerX,centerY:g.startCenterY+B,size:g.size,month:a(U,R)})},[a]),p=Mt.useCallback(y=>{const g=d.current;!g||y&&g.pointerId!==y.pointerId||(d.current=null,u(!1),h(null),g.moved&&(m.current=!0,window.setTimeout(()=>{m.current=!1},140)))},[]),x=Mt.useCallback(y=>p(y),[p]),M=Mt.useCallback(y=>p(y),[p]),E=Mt.useCallback(()=>p(null),[p]),A=Mt.useCallback(()=>m.current?(m.current=!1,!0):!1,[]);return Mt.useEffect(()=>{const y=()=>M(null);return window.addEventListener("pointermove",S,{passive:!1}),window.addEventListener("pointerup",x),window.addEventListener("pointercancel",M),window.addEventListener("blur",y),()=>{window.removeEventListener("pointermove",S),window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",M),window.removeEventListener("blur",y)}},[M,S,x]),Mt.useEffect(()=>{o||E()},[E,o]),Mt.useEffect(()=>{if(!o)return;const y=()=>{var g;(g=d.current)!=null&&g.moved&&E()};return window.addEventListener("wheel",y,{passive:!0}),()=>window.removeEventListener("wheel",y)},[E,o]),Mt.useEffect(()=>()=>{d.current=null},[]),{dragging:s,position:f,cancel:E,onPointerDown:_,onPointerMove:S,onPointerUp:x,onPointerCancel:M,consumeClickSuppression:A}}const xM="./music/blood-orange-essex-honey.mp3",yM=15e3;function MM(){const o=Mt.useRef(null),n=Mt.useRef(null),a=Mt.useRef(null),s=Mt.useRef(!1),u=Mt.useRef(async()=>{}),[f,h]=Mt.useState(!1),[d,m]=Mt.useState(!1),[_,S]=Mt.useState(null),p=Mt.useCallback(()=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),S(null)},[]),x=Mt.useCallback((g,L=!1)=>{n.current!==null&&(window.clearTimeout(n.current),n.current=null),S(g),L||(n.current=window.setTimeout(()=>{S(null),n.current=null},3200))},[]),M=Mt.useCallback(()=>{var g;(g=a.current)==null||g.call(a)},[]),E=Mt.useCallback(()=>{M();const g=()=>{M(),u.current(!1)},L=()=>{document.removeEventListener("pointerdown",g,!0),document.removeEventListener("keydown",g,!0),a.current===L&&(a.current=null)};document.addEventListener("pointerdown",g,!0),document.addEventListener("keydown",g,!0),a.current=L},[M]);Mt.useEffect(()=>{let g=!0;const L=new Audio(xM);L.loop=!0,L.preload="auto",o.current=L;const N=()=>{g&&(h(!0),p(),M())},D=()=>{g&&h(!1)},V=()=>{g&&(s.current=!1,m(!1),h(!1),x("音乐加载失败，请点击播放按钮重试"))};return L.addEventListener("play",N),L.addEventListener("pause",D),L.addEventListener("error",V),()=>{g=!1,L.pause(),L.removeEventListener("play",N),L.removeEventListener("pause",D),L.removeEventListener("error",V),o.current=null}},[M,p,x]),Mt.useEffect(()=>()=>{n.current!==null&&window.clearTimeout(n.current),M()},[M]);const A=Mt.useCallback(async(g=!1)=>{const L=o.current;if(!L||!L.paused||s.current)return;s.current=!0,m(!0),p(),M();let N=null;try{L.error&&L.load(),await Promise.race([L.play(),new Promise((D,V)=>{N=window.setTimeout(()=>{V(new DOMException("Audio playback timed out","TimeoutError"))},yM)})])}catch(D){const V=D instanceof DOMException?D.name:"",B=V==="NotAllowedError";B&&g?(E(),x("点击页面任意位置开启音乐",!0)):V==="TimeoutError"?(L.pause(),L.load(),x("音乐加载超时，请再点一次播放")):x(B?"浏览器暂未允许播放，请再点一次":"音乐暂时无法播放，请点击播放按钮重试")}finally{N!==null&&window.clearTimeout(N),s.current=!1,m(!1)}},[E,M,p,x]);u.current=A;const y=Mt.useCallback(async()=>{const g=o.current;if(g&&!g.paused){g.pause();return}await A()},[A]);return{isPlaying:f,isLoading:d,notice:_,play:A,toggle:y}}function EM({mode:o,months:n,activeMonth:a,onSelectMonth:s,getMonthStops:u,getMonthAtScroll:f,onFold:h,hasZoomedPhoto:d,registerMusicAutoPlay:m}){const _=o==="wall",S=o==="sphere",[p,x]=Mt.useState(()=>window.matchMedia("(max-width: 759px)").matches),M=SM(_&&!d,u,f),E=MM(),A=M.position?M.position.month??a:null;return Mt.useEffect(()=>(m(()=>E.play(!0)),()=>m(null)),[E.play,m]),Mt.useEffect(()=>{const y=window.matchMedia("(max-width: 759px)"),g=()=>x(y.matches);return y.addEventListener("change",g),()=>y.removeEventListener("change",g)},[]),me.jsxs(me.Fragment,{children:[me.jsx("div",{inert:!_||d,"aria-hidden":!_||d,style:{position:"fixed",display:p?"none":"block",top:p?"calc(env(safe-area-inset-top, 0px) + 12px)":28,left:p?12:"clamp(22px, 4vw, 56px)",zIndex:30,pointerEvents:_&&!d?"auto":"none",opacity:_&&!d?1:0,transform:_?"translateY(0)":"translateY(-6px)",transition:"opacity 360ms ease, transform 360ms ease"},children:me.jsx("button",{type:"button",onClick:h,title:"收拢回球体","aria-label":"收拢回球体",style:{minWidth:44,minHeight:44,fontFamily:"var(--font-serif)",fontSize:p?20:"clamp(22px, 2.2vw, 28px)",fontWeight:300,letterSpacing:p?"0.16em":"0.2em",color:"var(--ink)",lineHeight:1,textAlign:"left",padding:0},children:"2026"})}),me.jsxs("div",{inert:d||!S&&!_,"aria-hidden":d||!S&&!_,style:{position:"fixed",top:p?"calc(env(safe-area-inset-top, 0px) + 12px)":26,right:p?12:"clamp(22px, 4vw, 56px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:p?8:10,opacity:d?0:1,pointerEvents:d?"none":"auto",transition:"opacity 260ms ease"},children:[_&&me.jsx("button",{type:"button",onClick:h,title:"收拢回球体","aria-label":"收拢回球体",style:{width:p?44:34,height:p?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:"1px solid var(--hairline)",backgroundColor:"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",transition:"border-color 220ms ease, transform 220ms ease"},children:me.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[me.jsx("circle",{cx:"8",cy:"8",r:"5.5",stroke:"currentColor",strokeWidth:"1"}),me.jsx("ellipse",{cx:"8",cy:"8",rx:"7",ry:"2.4",transform:"rotate(-18 8 8)",stroke:"currentColor",strokeWidth:"0.85",strokeOpacity:"0.6"})]})}),(S||_)&&me.jsx("button",{type:"button","data-music-control":!0,"data-playing":E.isPlaying?"true":"false",onClick:()=>void E.toggle(),disabled:E.isLoading,title:E.isPlaying?"暂停音乐":"播放音乐","aria-label":E.isPlaying?"暂停音乐":"播放音乐","aria-pressed":E.isPlaying,style:{width:p?44:34,height:p?44:34,borderRadius:"999px",display:"grid",placeItems:"center",border:E.isPlaying?"1px solid rgba(26, 25, 24, 0.2)":"1px solid var(--hairline)",backgroundColor:E.isPlaying?"rgba(234, 232, 225, 0.94)":"rgba(245, 244, 240, 0.72)",backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",color:"var(--ink)",opacity:E.isLoading?.55:1,cursor:E.isLoading?"wait":"pointer",transition:"border-color 220ms ease, background-color 220ms ease, opacity 220ms ease"},children:me.jsx("svg",{width:"15",height:"15",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:E.isPlaying?me.jsx("path",{d:"M5.25 3.5V12.5M10.75 3.5V12.5",stroke:"currentColor",strokeWidth:"1.4"}):me.jsx("path",{d:"M5.25 3.4L12 8L5.25 12.6V3.4Z",fill:"currentColor"})})}),E.notice&&(S||_)&&me.jsx("span",{role:"status",style:{position:"absolute",top:"calc(100% + 10px)",right:0,width:"max-content",maxWidth:"min(270px, calc(100vw - 32px))",padding:"8px 12px",border:"1px solid var(--hairline)",borderRadius:6,backgroundColor:"rgba(245, 244, 240, 0.96)",color:"var(--ink)",fontSize:12,lineHeight:1.5,textAlign:"right",pointerEvents:"none"},children:E.notice})]}),me.jsx("div",{style:{position:"fixed",bottom:p?"calc(env(safe-area-inset-bottom, 0px) + 22px)":26,left:"50%",transform:"translateX(-50%)",zIndex:20,pointerEvents:"none",opacity:S?1:0,transition:"opacity 300ms ease"},children:me.jsx("span",{className:"whisper-cue",style:{display:"block",fontSize:12,letterSpacing:p?"0.12em":"0.24em",textTransform:"uppercase",color:p?"var(--ink)":"var(--muted)",fontWeight:p?400:300,whiteSpace:"nowrap"},children:p?"轻触或上滑展开":"click or scroll"})}),me.jsx("nav",{inert:!_||d,"aria-hidden":!_||d,"aria-label":"月份导航",style:{position:"fixed",top:p?"50svh":"50%",left:p?6:"clamp(18px, 4vw, 52px)",zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",gap:p?0:4,padding:p?"2px":"10px 6px",borderRadius:999,border:"1px solid rgba(26, 25, 24, 0.18)",backgroundColor:"rgba(234, 232, 225, 0.98)",boxShadow:"0 4px 18px rgba(45, 40, 32, 0.10)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",opacity:_&&!d?1:0,transform:_?"translateY(-50%)":"translateY(calc(-50% + 8px))",pointerEvents:_&&!d?"auto":"none",transition:"opacity 360ms ease, transform 360ms ease",maxHeight:p?"calc(100svh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))":"calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px))",overflowX:"hidden",overflowY:"hidden"},children:n.map(y=>{const g=a===y,L=g&&!M.dragging;return me.jsx("button",{type:"button","data-month":y,"aria-current":g?"location":void 0,title:g?"按住拖动以滚动页面":`跳转到 ${y} 月`,onPointerDown:N=>{g&&M.onPointerDown(N)},onClick:()=>{M.consumeClickSuppression()||(M.cancel(),s(y))},style:{flexShrink:0,cursor:M.dragging&&g?"grabbing":g?"grab":"pointer",touchAction:g?"none":"auto",userSelect:"none",display:"grid",placeItems:"center",width:p?44:32,height:p?44:32,padding:0,border:0,borderRadius:"50%",background:L?"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)":"transparent",boxShadow:L?"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)":"none",backdropFilter:L?"blur(5px) saturate(108%) contrast(104%)":"none",WebkitBackdropFilter:L?"blur(5px) saturate(108%) contrast(104%)":"none",transform:L?`scale(${p?1.04:1.16})`:"scale(1)",fontSize:p?12:11,letterSpacing:"0.1em",color:g?"var(--ink)":"#625E58",opacity:M.dragging&&g?0:1,fontWeight:400,transition:M.dragging?"none":"color 200ms ease, background 200ms ease, box-shadow 200ms ease, transform 220ms ease"},children:y},y)})}),_&&!d&&M.position&&A&&me.jsx("div",{"aria-hidden":"true","data-lens-drag":!0,style:{position:"fixed",left:M.position.centerX,top:M.position.centerY,zIndex:31,width:M.position.size,height:M.position.size,transform:"translate(-50%, -50%)",display:"grid",placeItems:"center",borderRadius:"50%",background:"radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.98) 0%, rgba(245, 244, 240, 0.92) 44%, rgba(218, 214, 204, 0.68) 100%)",boxShadow:"inset 0 1px 2px rgba(255, 255, 255, 0.88), inset 0 -2px 4px rgba(104, 96, 82, 0.07), 0 2px 8px rgba(85, 77, 64, 0.06)",backdropFilter:"blur(5px) saturate(108%) contrast(104%)",WebkitBackdropFilter:"blur(5px) saturate(108%) contrast(104%)",color:"var(--ink)",fontSize:p?12:11,letterSpacing:"0.1em",lineHeight:1,userSelect:"none",pointerEvents:"none"},children:A})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="172",TM=0,q_=1,bM=2,qv=1,AM=2,ya=3,dr=0,Jn=1,$i=2,cr=0,to=1,W_=2,Z_=3,j_=4,RM=5,Yr=100,CM=101,wM=102,DM=103,UM=104,NM=200,LM=201,OM=202,zM=203,Lh=204,Oh=205,PM=206,IM=207,BM=208,FM=209,HM=210,GM=211,VM=212,XM=213,kM=214,zh=0,Ph=1,Ih=2,io=3,Bh=4,Fh=5,Hh=6,Gh=7,Wv=0,YM=1,qM=2,fr=0,WM=1,ZM=2,jM=3,QM=4,KM=5,JM=6,$M=7,Zv=300,ao=301,ro=302,Vh=303,Xh=304,Mc=306,kh=1e3,Wr=1001,Yh=1002,Ii=1003,tE=1004,Xu=1005,zi=1006,ih=1007,ur=1008,ba=1009,jv=1010,Qv=1011,pl=1012,yp=1013,jr=1014,Ma=1015,gl=1016,Mp=1017,Ep=1018,so=1020,Kv=35902,Jv=1021,$v=1022,Pi=1023,tS=1024,eS=1025,eo=1026,oo=1027,nS=1028,Tp=1029,iS=1030,bp=1031,Ap=1033,fc=33776,dc=33777,hc=33778,pc=33779,qh=35840,Wh=35841,Zh=35842,jh=35843,Qh=36196,Kh=37492,Jh=37496,$h=37808,tp=37809,ep=37810,np=37811,ip=37812,ap=37813,rp=37814,sp=37815,op=37816,lp=37817,up=37818,cp=37819,fp=37820,dp=37821,mc=36492,hp=36494,pp=36495,aS=36283,mp=36284,gp=36285,_p=36286,eE=3200,nE=3201,iE=0,aE=1,lr="",Kn="srgb",lo="srgb-linear",Sc="linear",Fe="srgb",Is=7680,Q_=519,rE=512,sE=513,oE=514,rS=515,lE=516,uE=517,cE=518,fE=519,K_=35044,J_="300 es",Ea=2e3,xc=2001;class co{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){if(this._listeners===void 0)return!1;const s=this._listeners;return s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){if(this._listeners===void 0)return;const u=this._listeners[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const s=this._listeners[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $_=1234567;const fl=Math.PI/180,ml=180/Math.PI;function fo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[n&255]+In[n>>8&255]+"-"+In[n>>16&15|64]+In[n>>24&255]+"-"+In[a&63|128]+In[a>>8&255]+"-"+In[a>>16&255]+In[a>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function be(o,n,a){return Math.max(n,Math.min(a,o))}function Rp(o,n){return(o%n+n)%n}function dE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function hE(o,n,a){return o!==n?(a-o)/(n-o):0}function dl(o,n,a){return(1-a)*o+a*n}function pE(o,n,a,s){return dl(o,n,1-Math.exp(-a*s))}function mE(o,n=1){return n-Math.abs(Rp(o,n*2)-n)}function gE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function _E(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function vE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function SE(o,n){return o+Math.random()*(n-o)}function xE(o){return o*(.5-Math.random())}function yE(o){o!==void 0&&($_=o);let n=$_+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function ME(o){return o*fl}function EE(o){return o*ml}function TE(o){return(o&o-1)===0&&o!==0}function bE(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function AE(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function RE(o,n,a,s,u){const f=Math.cos,h=Math.sin,d=f(a/2),m=h(a/2),_=f((n+s)/2),S=h((n+s)/2),p=f((n-s)/2),x=h((n-s)/2),M=f((s-n)/2),E=h((s-n)/2);switch(u){case"XYX":o.set(d*S,m*p,m*x,d*_);break;case"YZY":o.set(m*x,d*S,m*p,d*_);break;case"ZXZ":o.set(m*p,m*x,d*S,d*_);break;case"XZX":o.set(d*S,m*E,m*M,d*_);break;case"YXY":o.set(m*M,d*S,m*E,d*_);break;case"ZYZ":o.set(m*E,m*M,d*S,d*_);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function Ks(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const hl={DEG2RAD:fl,RAD2DEG:ml,generateUUID:fo,clamp:be,euclideanModulo:Rp,mapLinear:dE,inverseLerp:hE,lerp:dl,damp:pE,pingpong:mE,smoothstep:gE,smootherstep:_E,randInt:vE,randFloat:SE,randFloatSpread:xE,seededRandom:yE,degToRad:ME,radToDeg:EE,isPowerOfTwo:TE,ceilPowerOfTwo:bE,floorPowerOfTwo:AE,setQuaternionFromProperEuler:RE,normalize:Xn,denormalize:Ks};class qe{constructor(n=0,a=0){qe.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(n,a,s,u,f,h,d,m,_){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,_)}set(n,a,s,u,f,h,d,m,_){const S=this.elements;return S[0]=n,S[1]=u,S[2]=d,S[3]=a,S[4]=f,S[5]=m,S[6]=s,S[7]=h,S[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],m=s[6],_=s[1],S=s[4],p=s[7],x=s[2],M=s[5],E=s[8],A=u[0],y=u[3],g=u[6],L=u[1],N=u[4],D=u[7],V=u[2],B=u[5],z=u[8];return f[0]=h*A+d*L+m*V,f[3]=h*y+d*N+m*B,f[6]=h*g+d*D+m*z,f[1]=_*A+S*L+p*V,f[4]=_*y+S*N+p*B,f[7]=_*g+S*D+p*z,f[2]=x*A+M*L+E*V,f[5]=x*y+M*N+E*B,f[8]=x*g+M*D+E*z,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],_=n[7],S=n[8];return a*h*S-a*d*_-s*f*S+s*d*m+u*f*_-u*h*m}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],_=n[7],S=n[8],p=S*h-d*_,x=d*m-S*f,M=_*f-h*m,E=a*p+s*x+u*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return n[0]=p*A,n[1]=(u*_-S*s)*A,n[2]=(d*s-u*h)*A,n[3]=x*A,n[4]=(S*a-u*m)*A,n[5]=(u*f-d*a)*A,n[6]=M*A,n[7]=(s*m-_*a)*A,n[8]=(h*a-s*f)*A,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const m=Math.cos(f),_=Math.sin(f);return this.set(s*m,s*_,-s*(m*h+_*d)+h+n,-u*_,u*m,-u*(-_*h+m*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(ah.makeScale(n,a)),this}rotate(n){return this.premultiply(ah.makeRotation(-n)),this}translate(n,a){return this.premultiply(ah.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const ah=new he;function sS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function yc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function CE(){const o=yc("canvas");return o.style.display="block",o}const tv={};function Js(o){o in tv||(tv[o]=!0,console.warn(o))}function wE(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function DE(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function UE(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const ev=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NE(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(u.r=Ta(u.r),u.g=Ta(u.g),u.b=Ta(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(u.r=no(u.r),u.g=no(u.g),u.b=no(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===lr?Sc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[lo]:{primaries:n,whitePoint:s,transfer:Sc,toXYZ:ev,fromXYZ:nv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:n,whitePoint:s,transfer:Fe,toXYZ:ev,fromXYZ:nv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),o}const Ue=NE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Bs;class LE{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{Bs===void 0&&(Bs=yc("canvas")),Bs.width=n.width,Bs.height=n.height;const s=Bs.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=Bs}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",n),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=yc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ta(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ta(a[s]/255)*255):a[s]=Ta(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let OE=0;class oS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=fo(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(rh(u[h].image)):f.push(rh(u[h]))}else f=rh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function rh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?LE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zE=0;class Yn extends co{constructor(n=Yn.DEFAULT_IMAGE,a=Yn.DEFAULT_MAPPING,s=Wr,u=Wr,f=zi,h=ur,d=Pi,m=ba,_=Yn.DEFAULT_ANISOTROPY,S=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zE++}),this.uuid=fo(),this.name="",this.source=new oS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=m,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Zv)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case kh:n.x=n.x-Math.floor(n.x);break;case Wr:n.x=n.x<0?0:1;break;case Yh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case kh:n.y=n.y-Math.floor(n.y);break;case Wr:n.y=n.y<0?0:1;break;case Yh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Zv;Yn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,u=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const m=n.elements,_=m[0],S=m[4],p=m[8],x=m[1],M=m[5],E=m[9],A=m[2],y=m[6],g=m[10];if(Math.abs(S-x)<.01&&Math.abs(p-A)<.01&&Math.abs(E-y)<.01){if(Math.abs(S+x)<.1&&Math.abs(p+A)<.1&&Math.abs(E+y)<.1&&Math.abs(_+M+g-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const N=(_+1)/2,D=(M+1)/2,V=(g+1)/2,B=(S+x)/4,z=(p+A)/4,P=(E+y)/4;return N>D&&N>V?N<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(N),u=B/s,f=z/s):D>V?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=B/u,f=P/u):V<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(V),s=z/f,u=P/f),this.set(s,u,f,a),this}let L=Math.sqrt((y-E)*(y-E)+(p-A)*(p-A)+(x-S)*(x-S));return Math.abs(L)<.001&&(L=1),this.x=(y-E)/L,this.y=(p-A)/L,this.z=(x-S)/L,this.w=Math.acos((_+M+g-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this.w=be(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this.w=be(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PE extends co{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const u={width:n,height:a,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Yn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let s=0,u=n.textures.length;s<u;s++)this.textures[s]=n.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const a=Object.assign({},n.texture.image);return this.texture.source=new oS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends PE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class lS extends Yn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class IE extends Yn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let m=s[u+0],_=s[u+1],S=s[u+2],p=s[u+3];const x=f[h+0],M=f[h+1],E=f[h+2],A=f[h+3];if(d===0){n[a+0]=m,n[a+1]=_,n[a+2]=S,n[a+3]=p;return}if(d===1){n[a+0]=x,n[a+1]=M,n[a+2]=E,n[a+3]=A;return}if(p!==A||m!==x||_!==M||S!==E){let y=1-d;const g=m*x+_*M+S*E+p*A,L=g>=0?1:-1,N=1-g*g;if(N>Number.EPSILON){const V=Math.sqrt(N),B=Math.atan2(V,g*L);y=Math.sin(y*B)/V,d=Math.sin(d*B)/V}const D=d*L;if(m=m*y+x*D,_=_*y+M*D,S=S*y+E*D,p=p*y+A*D,y===1-d){const V=1/Math.sqrt(m*m+_*_+S*S+p*p);m*=V,_*=V,S*=V,p*=V}}n[a]=m,n[a+1]=_,n[a+2]=S,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],m=s[u+1],_=s[u+2],S=s[u+3],p=f[h],x=f[h+1],M=f[h+2],E=f[h+3];return n[a]=d*E+S*p+m*M-_*x,n[a+1]=m*E+S*x+_*p-d*M,n[a+2]=_*E+S*M+d*x-m*p,n[a+3]=S*E-d*p-m*x-_*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,m=Math.sin,_=d(s/2),S=d(u/2),p=d(f/2),x=m(s/2),M=m(u/2),E=m(f/2);switch(h){case"XYZ":this._x=x*S*p+_*M*E,this._y=_*M*p-x*S*E,this._z=_*S*E+x*M*p,this._w=_*S*p-x*M*E;break;case"YXZ":this._x=x*S*p+_*M*E,this._y=_*M*p-x*S*E,this._z=_*S*E-x*M*p,this._w=_*S*p+x*M*E;break;case"ZXY":this._x=x*S*p-_*M*E,this._y=_*M*p+x*S*E,this._z=_*S*E+x*M*p,this._w=_*S*p-x*M*E;break;case"ZYX":this._x=x*S*p-_*M*E,this._y=_*M*p+x*S*E,this._z=_*S*E-x*M*p,this._w=_*S*p+x*M*E;break;case"YZX":this._x=x*S*p+_*M*E,this._y=_*M*p+x*S*E,this._z=_*S*E-x*M*p,this._w=_*S*p-x*M*E;break;case"XZY":this._x=x*S*p-_*M*E,this._y=_*M*p-x*S*E,this._z=_*S*E+x*M*p,this._w=_*S*p+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],m=a[9],_=a[2],S=a[6],p=a[10],x=s+d+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(S-m)*M,this._y=(f-_)*M,this._z=(h-u)*M}else if(s>d&&s>p){const M=2*Math.sqrt(1+s-d-p);this._w=(S-m)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+_)/M}else if(d>p){const M=2*Math.sqrt(1+d-s-p);this._w=(f-_)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(m+S)/M}else{const M=2*Math.sqrt(1+p-s-d);this._w=(h-u)/M,this._x=(f+_)/M,this._y=(m+S)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(be(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,m=a._y,_=a._z,S=a._w;return this._x=s*S+h*d+u*_-f*m,this._y=u*S+h*m+f*d-s*_,this._z=f*S+h*_+s*m-u*d,this._w=h*S-s*d-u*m-f*_,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(m),S=Math.atan2(_,d),p=Math.sin((1-a)*S)/_,x=Math.sin(a*S)/_;return this._w=h*p+this._w*x,this._x=s*p+this._x*x,this._y=u*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class lt{constructor(n=0,a=0,s=0){lt.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(iv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(iv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,m=n.w,_=2*(h*u-d*s),S=2*(d*a-f*u),p=2*(f*s-h*a);return this.x=a+m*_+h*p-d*S,this.y=s+m*S+d*_-f*p,this.z=u+m*p+f*S-h*_,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=be(this.x,n.x,a.x),this.y=be(this.y,n.y,a.y),this.z=be(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=be(this.x,n,a),this.y=be(this.y,n,a),this.z=be(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(be(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,m=a.z;return this.x=u*m-f*d,this.y=f*h-s*m,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return sh.copy(this).projectOnVector(n),this.sub(sh)}reflect(n){return this.sub(sh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(be(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sh=new lt,iv=new _l;class vl{constructor(n=new lt(1/0,1/0,1/0),a=new lt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ui.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ui.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ui.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(n.matrixWorld),this.expandByPoint(Ui);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),ku.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ku.copy(s.boundingBox)),ku.applyMatrix4(n.matrixWorld),this.union(ku)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ui),Ui.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(rl),Yu.subVectors(this.max,rl),Fs.subVectors(n.a,rl),Hs.subVectors(n.b,rl),Gs.subVectors(n.c,rl),nr.subVectors(Hs,Fs),ir.subVectors(Gs,Hs),Ir.subVectors(Fs,Gs);let a=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ir.z,Ir.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ir.z,0,-Ir.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ir.y,Ir.x,0];return!oh(a,Fs,Hs,Gs,Yu)||(a=[1,0,0,0,1,0,0,0,1],!oh(a,Fs,Hs,Gs,Yu))?!1:(qu.crossVectors(nr,ir),a=[qu.x,qu.y,qu.z],oh(a,Fs,Hs,Gs,Yu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ui).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ui).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ga),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const ga=[new lt,new lt,new lt,new lt,new lt,new lt,new lt,new lt],Ui=new lt,ku=new vl,Fs=new lt,Hs=new lt,Gs=new lt,nr=new lt,ir=new lt,Ir=new lt,rl=new lt,Yu=new lt,qu=new lt,Br=new lt;function oh(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Br.fromArray(o,f);const d=u.x*Math.abs(Br.x)+u.y*Math.abs(Br.y)+u.z*Math.abs(Br.z),m=n.dot(Br),_=a.dot(Br),S=s.dot(Br);if(Math.max(-Math.max(m,_,S),Math.min(m,_,S))>d)return!1}return!0}const BE=new vl,sl=new lt,lh=new lt;class Cp{constructor(n=new lt,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):BE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;sl.subVectors(n,this.center);const a=sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(sl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(lh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(sl.copy(n.center).add(lh)),this.expandByPoint(sl.copy(n.center).sub(lh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new lt,uh=new lt,Wu=new lt,ar=new lt,ch=new lt,Zu=new lt,fh=new lt;class FE{constructor(n=new lt,a=new lt(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,_a)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=_a.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(_a.copy(this.origin).addScaledVector(this.direction,a),_a.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){uh.copy(n).add(a).multiplyScalar(.5),Wu.copy(a).sub(n).normalize(),ar.copy(this.origin).sub(uh);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Wu),d=ar.dot(this.direction),m=-ar.dot(Wu),_=ar.lengthSq(),S=Math.abs(1-h*h);let p,x,M,E;if(S>0)if(p=h*m-d,x=h*d-m,E=f*S,p>=0)if(x>=-E)if(x<=E){const A=1/S;p*=A,x*=A,M=p*(p+h*x+2*d)+x*(h*p+x+2*m)+_}else x=f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;else x=-f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;else x<=-E?(p=Math.max(0,-(-h*f+d)),x=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+_):x<=E?(p=0,x=Math.min(Math.max(-f,-m),f),M=x*(x+2*m)+_):(p=Math.max(0,-(h*f+d)),x=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+_);else x=h>0?-f:f,p=Math.max(0,-(h*x+d)),M=-p*p+x*(x+2*m)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(uh).addScaledVector(Wu,x),M}intersectSphere(n,a){_a.subVectors(n.center,this.origin);const s=_a.dot(this.direction),u=_a.dot(_a)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,m;const _=1/this.direction.x,S=1/this.direction.y,p=1/this.direction.z,x=this.origin;return _>=0?(s=(n.min.x-x.x)*_,u=(n.max.x-x.x)*_):(s=(n.max.x-x.x)*_,u=(n.min.x-x.x)*_),S>=0?(f=(n.min.y-x.y)*S,h=(n.max.y-x.y)*S):(f=(n.max.y-x.y)*S,h=(n.min.y-x.y)*S),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(n.min.z-x.z)*p,m=(n.max.z-x.z)*p):(d=(n.max.z-x.z)*p,m=(n.min.z-x.z)*p),s>m||d>u)||((d>s||s!==s)&&(s=d),(m<u||u!==u)&&(u=m),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,_a)!==null}intersectTriangle(n,a,s,u,f){ch.subVectors(a,n),Zu.subVectors(s,n),fh.crossVectors(ch,Zu);let h=this.direction.dot(fh),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ar.subVectors(this.origin,n);const m=d*this.direction.dot(Zu.crossVectors(ar,Zu));if(m<0)return null;const _=d*this.direction.dot(ch.cross(ar));if(_<0||m+_>h)return null;const S=-d*ar.dot(fh);return S<0?null:this.at(S/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mn{constructor(n,a,s,u,f,h,d,m,_,S,p,x,M,E,A,y){mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,m,_,S,p,x,M,E,A,y)}set(n,a,s,u,f,h,d,m,_,S,p,x,M,E,A,y){const g=this.elements;return g[0]=n,g[4]=a,g[8]=s,g[12]=u,g[1]=f,g[5]=h,g[9]=d,g[13]=m,g[2]=_,g[6]=S,g[10]=p,g[14]=x,g[3]=M,g[7]=E,g[11]=A,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Vs.setFromMatrixColumn(n,0).length(),f=1/Vs.setFromMatrixColumn(n,1).length(),h=1/Vs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(u),_=Math.sin(u),S=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const x=h*S,M=h*p,E=d*S,A=d*p;a[0]=m*S,a[4]=-m*p,a[8]=_,a[1]=M+E*_,a[5]=x-A*_,a[9]=-d*m,a[2]=A-x*_,a[6]=E+M*_,a[10]=h*m}else if(n.order==="YXZ"){const x=m*S,M=m*p,E=_*S,A=_*p;a[0]=x+A*d,a[4]=E*d-M,a[8]=h*_,a[1]=h*p,a[5]=h*S,a[9]=-d,a[2]=M*d-E,a[6]=A+x*d,a[10]=h*m}else if(n.order==="ZXY"){const x=m*S,M=m*p,E=_*S,A=_*p;a[0]=x-A*d,a[4]=-h*p,a[8]=E+M*d,a[1]=M+E*d,a[5]=h*S,a[9]=A-x*d,a[2]=-h*_,a[6]=d,a[10]=h*m}else if(n.order==="ZYX"){const x=h*S,M=h*p,E=d*S,A=d*p;a[0]=m*S,a[4]=E*_-M,a[8]=x*_+A,a[1]=m*p,a[5]=A*_+x,a[9]=M*_-E,a[2]=-_,a[6]=d*m,a[10]=h*m}else if(n.order==="YZX"){const x=h*m,M=h*_,E=d*m,A=d*_;a[0]=m*S,a[4]=A-x*p,a[8]=E*p+M,a[1]=p,a[5]=h*S,a[9]=-d*S,a[2]=-_*S,a[6]=M*p+E,a[10]=x-A*p}else if(n.order==="XZY"){const x=h*m,M=h*_,E=d*m,A=d*_;a[0]=m*S,a[4]=-p,a[8]=_*S,a[1]=x*p+A,a[5]=h*S,a[9]=M*p-E,a[2]=E*p-M,a[6]=d*S,a[10]=A*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(HE,n,GE)}lookAt(n,a,s){const u=this.elements;return ci.subVectors(n,a),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),rr.crossVectors(s,ci),rr.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),rr.crossVectors(s,ci)),rr.normalize(),ju.crossVectors(ci,rr),u[0]=rr.x,u[4]=ju.x,u[8]=ci.x,u[1]=rr.y,u[5]=ju.y,u[9]=ci.y,u[2]=rr.z,u[6]=ju.z,u[10]=ci.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],m=s[8],_=s[12],S=s[1],p=s[5],x=s[9],M=s[13],E=s[2],A=s[6],y=s[10],g=s[14],L=s[3],N=s[7],D=s[11],V=s[15],B=u[0],z=u[4],P=u[8],U=u[12],R=u[1],F=u[5],ct=u[9],rt=u[13],et=u[2],nt=u[6],H=u[10],J=u[14],q=u[3],St=u[7],xt=u[11],kt=u[15];return f[0]=h*B+d*R+m*et+_*q,f[4]=h*z+d*F+m*nt+_*St,f[8]=h*P+d*ct+m*H+_*xt,f[12]=h*U+d*rt+m*J+_*kt,f[1]=S*B+p*R+x*et+M*q,f[5]=S*z+p*F+x*nt+M*St,f[9]=S*P+p*ct+x*H+M*xt,f[13]=S*U+p*rt+x*J+M*kt,f[2]=E*B+A*R+y*et+g*q,f[6]=E*z+A*F+y*nt+g*St,f[10]=E*P+A*ct+y*H+g*xt,f[14]=E*U+A*rt+y*J+g*kt,f[3]=L*B+N*R+D*et+V*q,f[7]=L*z+N*F+D*nt+V*St,f[11]=L*P+N*ct+D*H+V*xt,f[15]=L*U+N*rt+D*J+V*kt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],m=n[9],_=n[13],S=n[2],p=n[6],x=n[10],M=n[14],E=n[3],A=n[7],y=n[11],g=n[15];return E*(+f*m*p-u*_*p-f*d*x+s*_*x+u*d*M-s*m*M)+A*(+a*m*M-a*_*x+f*h*x-u*h*M+u*_*S-f*m*S)+y*(+a*_*p-a*d*M-f*h*p+s*h*M+f*d*S-s*_*S)+g*(-u*d*S-a*m*p+a*d*x+u*h*p-s*h*x+s*m*S)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],m=n[6],_=n[7],S=n[8],p=n[9],x=n[10],M=n[11],E=n[12],A=n[13],y=n[14],g=n[15],L=p*y*_-A*x*_+A*m*M-d*y*M-p*m*g+d*x*g,N=E*x*_-S*y*_-E*m*M+h*y*M+S*m*g-h*x*g,D=S*A*_-E*p*_+E*d*M-h*A*M-S*d*g+h*p*g,V=E*p*m-S*A*m-E*d*x+h*A*x+S*d*y-h*p*y,B=a*L+s*N+u*D+f*V;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return n[0]=L*z,n[1]=(A*x*f-p*y*f-A*u*M+s*y*M+p*u*g-s*x*g)*z,n[2]=(d*y*f-A*m*f+A*u*_-s*y*_-d*u*g+s*m*g)*z,n[3]=(p*m*f-d*x*f-p*u*_+s*x*_+d*u*M-s*m*M)*z,n[4]=N*z,n[5]=(S*y*f-E*x*f+E*u*M-a*y*M-S*u*g+a*x*g)*z,n[6]=(E*m*f-h*y*f-E*u*_+a*y*_+h*u*g-a*m*g)*z,n[7]=(h*x*f-S*m*f+S*u*_-a*x*_-h*u*M+a*m*M)*z,n[8]=D*z,n[9]=(E*p*f-S*A*f-E*s*M+a*A*M+S*s*g-a*p*g)*z,n[10]=(h*A*f-E*d*f+E*s*_-a*A*_-h*s*g+a*d*g)*z,n[11]=(S*d*f-h*p*f-S*s*_+a*p*_+h*s*M-a*d*M)*z,n[12]=V*z,n[13]=(S*A*u-E*p*u+E*s*x-a*A*x-S*s*y+a*p*y)*z,n[14]=(E*d*u-h*A*u-E*s*m+a*A*m+h*s*y-a*d*y)*z,n[15]=(h*p*u-S*d*u+S*s*m-a*p*m-h*s*x+a*d*x)*z,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,m=n.z,_=f*h,S=f*d;return this.set(_*h+s,_*d-u*m,_*m+u*d,0,_*d+u*m,S*d+s,S*m-u*h,0,_*m-u*d,S*m+u*h,f*m*m+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,m=a._w,_=f+f,S=h+h,p=d+d,x=f*_,M=f*S,E=f*p,A=h*S,y=h*p,g=d*p,L=m*_,N=m*S,D=m*p,V=s.x,B=s.y,z=s.z;return u[0]=(1-(A+g))*V,u[1]=(M+D)*V,u[2]=(E-N)*V,u[3]=0,u[4]=(M-D)*B,u[5]=(1-(x+g))*B,u[6]=(y+L)*B,u[7]=0,u[8]=(E+N)*z,u[9]=(y-L)*z,u[10]=(1-(x+A))*z,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Vs.set(u[0],u[1],u[2]).length();const h=Vs.set(u[4],u[5],u[6]).length(),d=Vs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ni.copy(this);const _=1/f,S=1/h,p=1/d;return Ni.elements[0]*=_,Ni.elements[1]*=_,Ni.elements[2]*=_,Ni.elements[4]*=S,Ni.elements[5]*=S,Ni.elements[6]*=S,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,a.setFromRotationMatrix(Ni),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Ea){const m=this.elements,_=2*f/(a-n),S=2*f/(s-u),p=(a+n)/(a-n),x=(s+u)/(s-u);let M,E;if(d===Ea)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===xc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=S,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Ea){const m=this.elements,_=1/(a-n),S=1/(s-u),p=1/(h-f),x=(a+n)*_,M=(s+u)*S;let E,A;if(d===Ea)E=(h+f)*p,A=-2*p;else if(d===xc)E=f*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*_,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*S,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Vs=new lt,Ni=new mn,HE=new lt(0,0,0),GE=new lt(1,1,1),rr=new lt,ju=new lt,ci=new lt,av=new mn,rv=new _l;class Aa{constructor(n=0,a=0,s=0,u=Aa.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],m=u[1],_=u[5],S=u[9],p=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-be(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,_)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(be(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,_),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-S,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return av.makeRotationFromQuaternion(n),this.setFromRotationMatrix(av,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return rv.setFromEuler(this),this.setFromQuaternion(rv,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Aa.DEFAULT_ORDER="XYZ";class uS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let VE=0;const sv=new lt,Xs=new _l,va=new mn,Qu=new lt,ol=new lt,XE=new lt,kE=new _l,ov=new lt(1,0,0),lv=new lt(0,1,0),uv=new lt(0,0,1),cv={type:"added"},YE={type:"removed"},ks={type:"childadded",child:null},dh={type:"childremoved",child:null};class $n extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const n=new lt,a=new Aa,s=new _l,u=new lt(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new mn},normalMatrix:{value:new he}}),this.matrix=new mn,this.matrixWorld=new mn,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(n,a){return Xs.setFromAxisAngle(n,a),this.quaternion.premultiply(Xs),this}rotateX(n){return this.rotateOnAxis(ov,n)}rotateY(n){return this.rotateOnAxis(lv,n)}rotateZ(n){return this.rotateOnAxis(uv,n)}translateOnAxis(n,a){return sv.copy(n).applyQuaternion(this.quaternion),this.position.add(sv.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(ov,n)}translateY(n){return this.translateOnAxis(lv,n)}translateZ(n){return this.translateOnAxis(uv,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Qu.copy(n):Qu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(ol,Qu,this.up):va.lookAt(Qu,ol,this.up),this.quaternion.setFromRotationMatrix(va),u&&(va.extractRotation(u.matrixWorld),Xs.setFromRotationMatrix(va),this.quaternion.premultiply(Xs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(cv),ks.child=n,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(YE),dh.child=n,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),va.multiply(n.parent.matrixWorld)),n.applyMatrix4(va),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(cv),ks.child=n,this.dispatchEvent(ks),ks.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,n,XE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,kE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(n)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let _=0,S=m.length;_<S;_++){const p=m[_];f(n.shapes,p)}else f(n.shapes,m)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,_=this.material.length;m<_;m++)d.push(f(n.materials,this.material[m]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];u.animations.push(f(n.animations,m))}}if(a){const d=h(n.geometries),m=h(n.materials),_=h(n.textures),S=h(n.images),p=h(n.shapes),x=h(n.skeletons),M=h(n.animations),E=h(n.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),_.length>0&&(s.textures=_),S.length>0&&(s.images=S),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=u,s;function h(d){const m=[];for(const _ in d){const S=d[_];delete S.metadata,m.push(S)}return m}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}$n.DEFAULT_UP=new lt(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new lt,Sa=new lt,hh=new lt,xa=new lt,Ys=new lt,qs=new lt,fv=new lt,ph=new lt,mh=new lt,gh=new lt,_h=new on,vh=new on,Sh=new on;class Oi{constructor(n=new lt,a=new lt,s=new lt){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Li.subVectors(n,a),u.cross(Li);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Li.subVectors(u,a),Sa.subVectors(s,a),hh.subVectors(n,a);const h=Li.dot(Li),d=Li.dot(Sa),m=Li.dot(hh),_=Sa.dot(Sa),S=Sa.dot(hh),p=h*_-d*d;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(_*m-d*S)*x,E=(h*S-d*m)*x;return f.set(1-M-E,E,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(n,a,s,u,f,h,d,m){return this.getBarycoord(n,a,s,u,xa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,xa.x),m.addScaledVector(h,xa.y),m.addScaledVector(d,xa.z),m)}static getInterpolatedAttribute(n,a,s,u,f,h){return _h.setScalar(0),vh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(n,a),vh.fromBufferAttribute(n,s),Sh.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(_h,f.x),h.addScaledVector(vh,f.y),h.addScaledVector(Sh,f.z),h}static isFrontFacing(n,a,s,u){return Li.subVectors(s,a),Sa.subVectors(n,a),Li.cross(Sa).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Oi.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Oi.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Oi.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Oi.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Oi.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Ys.subVectors(u,s),qs.subVectors(f,s),ph.subVectors(n,s);const m=Ys.dot(ph),_=qs.dot(ph);if(m<=0&&_<=0)return a.copy(s);mh.subVectors(n,u);const S=Ys.dot(mh),p=qs.dot(mh);if(S>=0&&p<=S)return a.copy(u);const x=m*p-S*_;if(x<=0&&m>=0&&S<=0)return h=m/(m-S),a.copy(s).addScaledVector(Ys,h);gh.subVectors(n,f);const M=Ys.dot(gh),E=qs.dot(gh);if(E>=0&&M<=E)return a.copy(f);const A=M*_-m*E;if(A<=0&&_>=0&&E<=0)return d=_/(_-E),a.copy(s).addScaledVector(qs,d);const y=S*E-M*p;if(y<=0&&p-S>=0&&M-E>=0)return fv.subVectors(f,u),d=(p-S)/(p-S+(M-E)),a.copy(u).addScaledVector(fv,d);const g=1/(y+A+x);return h=A*g,d=x*g,a.copy(s).addScaledVector(Ys,h).addScaledVector(qs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const cS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Ku={h:0,s:0,l:0};function xh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Oe{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Kn){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ue.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=Ue.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ue.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=Ue.workingColorSpace){if(n=Rp(n,1),a=be(a,0,1),s=be(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=xh(h,f,n+1/3),this.g=xh(h,f,n),this.b=xh(h,f,n-1/3)}return Ue.toWorkingColorSpace(this,u),this}setStyle(n,a=Kn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Kn){const s=cS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ta(n.r),this.g=Ta(n.g),this.b=Ta(n.b),this}copyLinearToSRGB(n){return this.r=no(n.r),this.g=no(n.g),this.b=no(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Kn){return Ue.fromWorkingColorSpace(Bn.copy(this),n),Math.round(be(Bn.r*255,0,255))*65536+Math.round(be(Bn.g*255,0,255))*256+Math.round(be(Bn.b*255,0,255))}getHexString(n=Kn){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Bn.copy(this),a);const s=Bn.r,u=Bn.g,f=Bn.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let m,_;const S=(d+h)/2;if(d===h)m=0,_=0;else{const p=h-d;switch(_=S<=.5?p/(h+d):p/(2-h-d),h){case s:m=(u-f)/p+(u<f?6:0);break;case u:m=(f-s)/p+2;break;case f:m=(s-u)/p+4;break}m/=6}return n.h=m,n.s=_,n.l=S,n}getRGB(n,a=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Bn.copy(this),a),n.r=Bn.r,n.g=Bn.g,n.b=Bn.b,n}getStyle(n=Kn){Ue.fromWorkingColorSpace(Bn.copy(this),n);const a=Bn.r,s=Bn.g,u=Bn.b;return n!==Kn?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(sr),this.setHSL(sr.h+n,sr.s+a,sr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(sr),n.getHSL(Ku);const s=dl(sr.h,Ku.h,a),u=dl(sr.s,Ku.s,a),f=dl(sr.l,Ku.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Oe;Oe.NAMES=cS;let qE=0;class Ec extends co{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=to,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Oh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(s.blending=this.blending),this.side!==dr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Lh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==Yr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Q_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const m=f[d];delete m.metadata,h.push(m)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fS extends Ec{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Aa,this.combine=Wv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const pn=new lt,Ju=new qe;class Bi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=K_,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ju.fromBufferAttribute(this,a),Ju.applyMatrix3(n),this.setXY(a,Ju.x,Ju.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix3(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix4(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyNormalMatrix(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.transformDirection(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Ks(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Xn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Ks(a,this.array)),a}setX(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Ks(a,this.array)),a}setY(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Ks(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Ks(a,this.array)),a}setW(n,a){return this.normalized&&(a=Xn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array),u=Xn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Xn(a,this.array),s=Xn(s,this.array),u=Xn(u,this.array),f=Xn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==K_&&(n.usage=this.usage),n}}class dS extends Bi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class hS extends Bi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Zr extends Bi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let WE=0;const Ei=new mn,yh=new $n,Ws=new lt,fi=new vl,ll=new vl,An=new lt;class hr extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(sS(n)?hS:dS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return Ei.makeRotationFromQuaternion(n),this.applyMatrix4(Ei),this}rotateX(n){return Ei.makeRotationX(n),this.applyMatrix4(Ei),this}rotateY(n){return Ei.makeRotationY(n),this.applyMatrix4(Ei),this}rotateZ(n){return Ei.makeRotationZ(n),this.applyMatrix4(Ei),this}translate(n,a,s){return Ei.makeTranslation(n,a,s),this.applyMatrix4(Ei),this}scale(n,a,s){return Ei.makeScale(n,a,s),this.applyMatrix4(Ei),this}lookAt(n){return yh.lookAt(n),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Zr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new lt(-1/0,-1/0,-1/0),new lt(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new lt,1/0);return}if(n){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];ll.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,ll.min),fi.expandByPoint(An),An.addVectors(fi.max,ll.max),fi.expandByPoint(An)):(fi.expandByPoint(ll.min),fi.expandByPoint(ll.max))}fi.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)An.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(An));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],m=this.morphTargetsRelative;for(let _=0,S=d.count;_<S;_++)An.fromBufferAttribute(d,_),m&&(Ws.fromBufferAttribute(n,_),An.add(Ws)),u=Math.max(u,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let P=0;P<s.count;P++)d[P]=new lt,m[P]=new lt;const _=new lt,S=new lt,p=new lt,x=new qe,M=new qe,E=new qe,A=new lt,y=new lt;function g(P,U,R){_.fromBufferAttribute(s,P),S.fromBufferAttribute(s,U),p.fromBufferAttribute(s,R),x.fromBufferAttribute(f,P),M.fromBufferAttribute(f,U),E.fromBufferAttribute(f,R),S.sub(_),p.sub(_),M.sub(x),E.sub(x);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(A.copy(S).multiplyScalar(E.y).addScaledVector(p,-M.y).multiplyScalar(F),y.copy(p).multiplyScalar(M.x).addScaledVector(S,-E.x).multiplyScalar(F),d[P].add(A),d[U].add(A),d[R].add(A),m[P].add(y),m[U].add(y),m[R].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:n.count}]);for(let P=0,U=L.length;P<U;++P){const R=L[P],F=R.start,ct=R.count;for(let rt=F,et=F+ct;rt<et;rt+=3)g(n.getX(rt+0),n.getX(rt+1),n.getX(rt+2))}const N=new lt,D=new lt,V=new lt,B=new lt;function z(P){V.fromBufferAttribute(u,P),B.copy(V);const U=d[P];N.copy(U),N.sub(V.multiplyScalar(V.dot(U))).normalize(),D.crossVectors(B,U);const F=D.dot(m[P])<0?-1:1;h.setXYZW(P,N.x,N.y,N.z,F)}for(let P=0,U=L.length;P<U;++P){const R=L[P],F=R.start,ct=R.count;for(let rt=F,et=F+ct;rt<et;rt+=3)z(n.getX(rt+0)),z(n.getX(rt+1)),z(n.getX(rt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Bi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new lt,f=new lt,h=new lt,d=new lt,m=new lt,_=new lt,S=new lt,p=new lt;if(n)for(let x=0,M=n.count;x<M;x+=3){const E=n.getX(x+0),A=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,E),f.fromBufferAttribute(a,A),h.fromBufferAttribute(a,y),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,y),d.add(S),m.add(S),_.add(S),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(y,_.x,_.y,_.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),s.setXYZ(x+0,S.x,S.y,S.z),s.setXYZ(x+1,S.x,S.y,S.z),s.setXYZ(x+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)An.fromBufferAttribute(n,a),An.normalize(),n.setXYZ(a,An.x,An.y,An.z)}toNonIndexed(){function n(d,m){const _=d.array,S=d.itemSize,p=d.normalized,x=new _.constructor(m.length*S);let M=0,E=0;for(let A=0,y=m.length;A<y;A++){d.isInterleavedBufferAttribute?M=m[A]*d.data.stride+d.offset:M=m[A]*S;for(let g=0;g<S;g++)x[E++]=_[M++]}return new Bi(x,S,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new hr,s=this.index.array,u=this.attributes;for(const d in u){const m=u[d],_=n(m,s);a.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const m=[],_=f[d];for(let S=0,p=_.length;S<p;S++){const x=_[S],M=n(x,s);m.push(M)}a.morphAttributes[d]=m}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const _=h[d];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const _ in m)m[_]!==void 0&&(n[_]=m[_]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const m in s){const _=s[m];n.data.attributes[m]=_.toJSON(n.data)}const u={};let f=!1;for(const m in this.morphAttributes){const _=this.morphAttributes[m],S=[];for(let p=0,x=_.length;p<x;p++){const M=_[p];S.push(M.toJSON(n.data))}S.length>0&&(u[m]=S,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const _ in u){const S=u[_];this.setAttribute(_,S.clone(a))}const f=n.morphAttributes;for(const _ in f){const S=[],p=f[_];for(let x=0,M=p.length;x<M;x++)S.push(p[x].clone(a));this.morphAttributes[_]=S}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let _=0,S=h.length;_<S;_++){const p=h[_];this.addGroup(p.start,p.count,p.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=n.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dv=new mn,Fr=new FE,$u=new Cp,hv=new lt,tc=new lt,ec=new lt,nc=new lt,Mh=new lt,ic=new lt,pv=new lt,ac=new lt;class ta extends $n{constructor(n=new hr,a=new fS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){ic.set(0,0,0);for(let m=0,_=f.length;m<_;m++){const S=d[m],p=f[m];S!==0&&(Mh.fromBufferAttribute(p,n),h?ic.addScaledVector(Mh,S):ic.addScaledVector(Mh.sub(a),S))}a.add(ic)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),$u.copy(s.boundingSphere),$u.applyMatrix4(f),Fr.copy(n.ray).recast(n.near),!($u.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere($u,hv)===null||Fr.origin.distanceToSquared(hv)>(n.far-n.near)**2))&&(dv.copy(f).invert(),Fr.copy(n.ray).applyMatrix4(dv),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Fr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,m=f.attributes.position,_=f.attributes.uv,S=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const y=x[E],g=h[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=N;D<V;D+=3){const B=d.getX(D),z=d.getX(D+1),P=d.getX(D+2);u=rc(this,g,n,s,_,S,p,B,z,P),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=E,g=A;y<g;y+=3){const L=d.getX(y),N=d.getX(y+1),D=d.getX(y+2);u=rc(this,h,n,s,_,S,p,L,N,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const y=x[E],g=h[y.materialIndex],L=Math.max(y.start,M.start),N=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let D=L,V=N;D<V;D+=3){const B=D,z=D+1,P=D+2;u=rc(this,g,n,s,_,S,p,B,z,P),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const E=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let y=E,g=A;y<g;y+=3){const L=y,N=y+1,D=y+2;u=rc(this,h,n,s,_,S,p,L,N,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function ZE(o,n,a,s,u,f,h,d){let m;if(n.side===Jn?m=s.intersectTriangle(h,f,u,!0,d):m=s.intersectTriangle(u,f,h,n.side===dr,d),m===null)return null;ac.copy(d),ac.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(ac);return _<a.near||_>a.far?null:{distance:_,point:ac.clone(),object:o}}function rc(o,n,a,s,u,f,h,d,m,_){o.getVertexPosition(d,tc),o.getVertexPosition(m,ec),o.getVertexPosition(_,nc);const S=ZE(o,n,a,s,tc,ec,nc,pv);if(S){const p=new lt;Oi.getBarycoord(pv,tc,ec,nc,p),u&&(S.uv=Oi.getInterpolatedAttribute(u,d,m,_,p,new qe)),f&&(S.uv1=Oi.getInterpolatedAttribute(f,d,m,_,p,new qe)),h&&(S.normal=Oi.getInterpolatedAttribute(h,d,m,_,p,new lt),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const x={a:d,b:m,c:_,normal:new lt,materialIndex:0};Oi.getNormal(tc,ec,nc,x.normal),S.face=x,S.barycoord=p}return S}class Sl extends hr{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const m=[],_=[],S=[],p=[];let x=0,M=0;E("z","y","x",-1,-1,s,a,n,h,f,0),E("z","y","x",1,-1,s,a,-n,h,f,1),E("x","z","y",1,1,n,s,a,u,h,2),E("x","z","y",1,-1,n,s,-a,u,h,3),E("x","y","z",1,-1,n,a,s,u,f,4),E("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(m),this.setAttribute("position",new Zr(_,3)),this.setAttribute("normal",new Zr(S,3)),this.setAttribute("uv",new Zr(p,2));function E(A,y,g,L,N,D,V,B,z,P,U){const R=D/z,F=V/P,ct=D/2,rt=V/2,et=B/2,nt=z+1,H=P+1;let J=0,q=0;const St=new lt;for(let xt=0;xt<H;xt++){const kt=xt*F-rt;for(let ne=0;ne<nt;ne++){const ce=ne*R-ct;St[A]=ce*L,St[y]=kt*N,St[g]=et,_.push(St.x,St.y,St.z),St[A]=0,St[y]=0,St[g]=B>0?1:-1,S.push(St.x,St.y,St.z),p.push(ne/z),p.push(1-xt/P),J+=1}}for(let xt=0;xt<P;xt++)for(let kt=0;kt<z;kt++){const ne=x+kt+nt*xt,ce=x+kt+nt*(xt+1),w=x+(kt+1)+nt*(xt+1),W=x+(kt+1)+nt*xt;m.push(ne,ce,W),m.push(ce,w,W),q+=6}d.addGroup(M,q,U),M+=q,x+=J}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Sl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function uo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function kn(o){const n={};for(let a=0;a<o.length;a++){const s=uo(o[a]);for(const u in s)n[u]=s[u]}return n}function jE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function pS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ue.workingColorSpace}const QE={clone:uo,merge:kn};var KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ra extends Ec{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=uo(n.uniforms),this.uniformsGroups=jE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class mS extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mn,this.projectionMatrix=new mn,this.projectionMatrixInverse=new mn,this.coordinateSystem=Ea}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new lt,mv=new qe,gv=new qe;class Ti extends mS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=ml*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(or.x,or.y).multiplyScalar(-n/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(or.x,or.y).multiplyScalar(-n/or.z)}getViewSize(n,a){return this.getViewBounds(n,mv,gv),a.subVectors(gv,mv)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(fl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,_=h.fullHeight;f+=h.offsetX*u/m,a-=h.offsetY*s/_,u*=h.width/m,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Zs=-90,js=1;class $E extends $n{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ti(Zs,js,n,a);u.layers=this.layers,this.add(u);const f=new Ti(Zs,js,n,a);f.layers=this.layers,this.add(f);const h=new Ti(Zs,js,n,a);h.layers=this.layers,this.add(h);const d=new Ti(Zs,js,n,a);d.layers=this.layers,this.add(d);const m=new Ti(Zs,js,n,a);m.layers=this.layers,this.add(m);const _=new Ti(Zs,js,n,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,m]=a;for(const _ of a)this.remove(_);if(n===Ea)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(n===xc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,m,_,S]=this.children,p=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),E=n.xr.enabled;n.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,m),n.setRenderTarget(s,4,u),n.render(a,_),s.texture.generateMipmaps=A,n.setRenderTarget(s,5,u),n.render(a,S),n.setRenderTarget(p,x,M),n.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class gS extends Yn{constructor(n,a,s,u,f,h,d,m,_,S){n=n!==void 0?n:[],a=a!==void 0?a:ao,super(n,a,s,u,f,h,d,m,_,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class tT extends Qr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new gS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:zi}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Sl(5,5,5),f=new Ra({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:cr});f.uniforms.tEquirect.value=a;const h=new ta(u,f),d=a.minFilter;return a.minFilter===ur&&(a.minFilter=zi),new $E(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class eT extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Aa,this.environmentIntensity=1,this.environmentRotation=new Aa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class nT extends Bi{constructor(n,a,s,u=1){super(n,a,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=u}copy(n){return super.copy(n),this.meshPerAttribute=n.meshPerAttribute,this}toJSON(){const n=super.toJSON();return n.meshPerAttribute=this.meshPerAttribute,n.isInstancedBufferAttribute=!0,n}}const Eh=new lt,iT=new lt,aT=new he;class Xr{constructor(n=new lt(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Eh.subVectors(s,a).cross(iT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Eh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||aT.getNormalMatrix(n),u=this.coplanarPoint(Eh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Cp,sc=new lt;class _S{constructor(n=new Xr,a=new Xr,s=new Xr,u=new Xr,f=new Xr,h=new Xr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Ea){const s=this.planes,u=n.elements,f=u[0],h=u[1],d=u[2],m=u[3],_=u[4],S=u[5],p=u[6],x=u[7],M=u[8],E=u[9],A=u[10],y=u[11],g=u[12],L=u[13],N=u[14],D=u[15];if(s[0].setComponents(m-f,x-_,y-M,D-g).normalize(),s[1].setComponents(m+f,x+_,y+M,D+g).normalize(),s[2].setComponents(m+h,x+S,y+E,D+L).normalize(),s[3].setComponents(m-h,x-S,y-E,D-L).normalize(),s[4].setComponents(m-d,x-p,y-A,D-N).normalize(),a===Ea)s[5].setComponents(m+d,x+p,y+A,D+N).normalize();else if(a===xc)s[5].setComponents(d,p,A,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Hr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(n){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(sc.x=u.normal.x>0?n.max.x:n.min.x,sc.y=u.normal.y>0?n.max.y:n.min.y,sc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(sc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ul extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}class rT extends Yn{constructor(n,a,s,u,f,h,d,m,_){super(n,a,s,u,f,h,d,m,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vS extends Yn{constructor(n,a,s,u,f,h,d,m,_,S=eo){if(S!==eo&&S!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&S===eo&&(s=jr),s===void 0&&S===oo&&(s=so),super(null,u,f,h,d,m,S,s,_),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=d!==void 0?d:Ii,this.minFilter=m!==void 0?m:Ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class xl extends hr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),m=Math.floor(u),_=d+1,S=m+1,p=n/d,x=a/m,M=[],E=[],A=[],y=[];for(let g=0;g<S;g++){const L=g*x-h;for(let N=0;N<_;N++){const D=N*p-f;E.push(D,-L,0),A.push(0,0,1),y.push(N/d),y.push(1-g/m)}}for(let g=0;g<m;g++)for(let L=0;L<d;L++){const N=L+_*g,D=L+_*(g+1),V=L+1+_*(g+1),B=L+1+_*g;M.push(N,D,B),M.push(D,V,B)}this.setIndex(M),this.setAttribute("position",new Zr(E,3)),this.setAttribute("normal",new Zr(A,3)),this.setAttribute("uv",new Zr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new xl(n.width,n.height,n.widthSegments,n.heightSegments)}}class sT extends Ec{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class oT extends Ec{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class lT extends mS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,m=u-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=S*this.view.offsetY,m=d-S*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class uT extends hr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(n){return super.copy(n),this.instanceCount=n.instanceCount,this}toJSON(){const n=super.toJSON();return n.instanceCount=this.instanceCount,n.isInstancedBufferGeometry=!0,n}}class cT extends Ti{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n}}function _v(o,n,a,s){const u=fT(s);switch(a){case Jv:return o*n;case tS:return o*n;case eS:return o*n*2;case nS:return o*n/u.components*u.byteLength;case Tp:return o*n/u.components*u.byteLength;case iS:return o*n*2/u.components*u.byteLength;case bp:return o*n*2/u.components*u.byteLength;case $v:return o*n*3/u.components*u.byteLength;case Pi:return o*n*4/u.components*u.byteLength;case Ap:return o*n*4/u.components*u.byteLength;case fc:case dc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case hc:case pc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Wh:case jh:return Math.max(o,16)*Math.max(n,8)/4;case qh:case Zh:return Math.max(o,8)*Math.max(n,8)/2;case Qh:case Kh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case tp:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case ep:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case np:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case rp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case sp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case lp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case up:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case cp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case fp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case dp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case mc:case hp:case pp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case aS:case mp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case gp:case _p:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function fT(o){switch(o){case ba:case jv:return{byteLength:1,components:1};case pl:case Qv:case gl:return{byteLength:2,components:1};case Mp:case Ep:return{byteLength:2,components:4};case jr:case yp:case Ma:return{byteLength:4,components:1};case Kv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function SS(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function dT(o){const n=new WeakMap;function a(d,m){const _=d.array,S=d.usage,p=_.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,_,S),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,m,_){const S=m.array,p=m.updateRanges;if(o.bindBuffer(_,d),p.length===0)o.bufferSubData(_,0,S);else{p.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<p.length;M++){const E=p[x],A=p[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,p[x]=A)}p.length=x+1;for(let M=0,E=p.length;M<E;M++){const A=p[M];o.bufferSubData(_,A.start*S.BYTES_PER_ELEMENT,S,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=n.get(d);m&&(o.deleteBuffer(m.buffer),n.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=n.get(d);(!S||S.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=n.get(d);if(_===void 0)n.set(d,a(d,m));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,m),_.version=d.version}}return{get:u,remove:f,update:h}}var hT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pT=`#ifdef USE_ALPHAHASH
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
#endif`,mT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_T=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ST=`#ifdef USE_AOMAP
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
#endif`,xT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,MT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ET=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AT=`#ifdef USE_IRIDESCENCE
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
#endif`,RT=`#ifdef USE_BUMPMAP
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
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,NT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,PT=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,IT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,BT=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,FT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,VT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XT="gl_FragColor = linearToOutputTexel( gl_FragColor );",kT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,WT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,r1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,f1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,K1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ab=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hb=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,Sb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xb=`#define DISTANCE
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
}`,yb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,bb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Db=`#define MATCAP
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
}`,Ub=`#define MATCAP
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
}`,Nb=`#define NORMAL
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
}`,Lb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ob=`#define PHONG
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
}`,zb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Bb=`#define TOON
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
}`,Fb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Xb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:hT,alphahash_pars_fragment:pT,alphamap_fragment:mT,alphamap_pars_fragment:gT,alphatest_fragment:_T,alphatest_pars_fragment:vT,aomap_fragment:ST,aomap_pars_fragment:xT,batching_pars_vertex:yT,batching_vertex:MT,begin_vertex:ET,beginnormal_vertex:TT,bsdfs:bT,iridescence_fragment:AT,bumpmap_pars_fragment:RT,clipping_planes_fragment:CT,clipping_planes_pars_fragment:wT,clipping_planes_pars_vertex:DT,clipping_planes_vertex:UT,color_fragment:NT,color_pars_fragment:LT,color_pars_vertex:OT,color_vertex:zT,common:PT,cube_uv_reflection_fragment:IT,defaultnormal_vertex:BT,displacementmap_pars_vertex:FT,displacementmap_vertex:HT,emissivemap_fragment:GT,emissivemap_pars_fragment:VT,colorspace_fragment:XT,colorspace_pars_fragment:kT,envmap_fragment:YT,envmap_common_pars_fragment:qT,envmap_pars_fragment:WT,envmap_pars_vertex:ZT,envmap_physical_pars_fragment:r1,envmap_vertex:jT,fog_vertex:QT,fog_pars_vertex:KT,fog_fragment:JT,fog_pars_fragment:$T,gradientmap_pars_fragment:t1,lightmap_pars_fragment:e1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:a1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:l1,lights_phong_pars_fragment:u1,lights_physical_fragment:c1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:h1,lights_fragment_end:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:v1,map_fragment:S1,map_pars_fragment:x1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:T1,morphinstance_vertex:b1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:C1,morphtarget_vertex:w1,normal_fragment_begin:D1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:L1,normal_vertex:O1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:F1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:X1,dithering_fragment:k1,dithering_pars_fragment:Y1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:K1,skinbase_vertex:J1,skinning_pars_vertex:$1,skinning_vertex:tb,skinnormal_vertex:eb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:ab,tonemapping_pars_fragment:rb,transmission_fragment:sb,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:ub,uv_vertex:cb,worldpos_vertex:fb,background_vert:db,background_frag:hb,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:_b,depth_vert:vb,depth_frag:Sb,distanceRGBA_vert:xb,distanceRGBA_frag:yb,equirect_vert:Mb,equirect_frag:Eb,linedashed_vert:Tb,linedashed_frag:bb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:wb,meshmatcap_vert:Db,meshmatcap_frag:Ub,meshnormal_vert:Nb,meshnormal_frag:Lb,meshphong_vert:Ob,meshphong_frag:zb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Bb,meshtoon_frag:Fb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:Xb,sprite_vert:kb,sprite_frag:Yb},Vt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ji={basic:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:kn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:kn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:kn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:kn([Vt.points,Vt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:kn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:kn([Vt.common,Vt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:kn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:kn([Vt.sprite,Vt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:kn([Vt.common,Vt.displacementmap,{referencePosition:{value:new lt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:kn([Vt.lights,Vt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ji.physical={uniforms:kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const oc={r:0,b:0,g:0},Gr=new Aa,qb=new mn;function Wb(o,n,a,s,u,f,h){const d=new Oe(0);let m=f===!0?0:1,_,S,p=null,x=0,M=null;function E(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?a:n).get(D)),D}function A(N){let D=!1;const V=E(N);V===null?g(d,m):V&&V.isColor&&(g(V,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(N,D){const V=E(D);V&&(V.isCubeTexture||V.mapping===Mc)?(S===void 0&&(S=new ta(new Sl(1,1,1),new Ra({name:"BackgroundCubeMaterial",uniforms:uo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(B,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(S)),Gr.copy(D.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),S.material.uniforms.envMap.value=V,S.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(Gr)),S.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Fe,(p!==V||x!==V.version||M!==o.toneMapping)&&(S.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),S.layers.enableAll(),N.unshift(S,S.geometry,S.material,0,0,null)):V&&V.isTexture&&(_===void 0&&(_=new ta(new xl(2,2),new Ra({name:"BackgroundMaterial",uniforms:uo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=V,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.toneMapped=Ue.getTransfer(V.colorSpace)!==Fe,V.matrixAutoUpdate===!0&&V.updateMatrix(),_.material.uniforms.uvTransform.value.copy(V.matrix),(p!==V||x!==V.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,p=V,x=V.version,M=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null))}function g(N,D){N.getRGB(oc,pS(o)),s.buffers.color.setClear(oc.r,oc.g,oc.b,D,h)}function L(){S!==void 0&&(S.geometry.dispose(),S.material.dispose()),_!==void 0&&(_.geometry.dispose(),_.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(N,D=1){d.set(N),m=D,g(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(N){m=N,g(d,m)},render:A,addToRenderList:y,dispose:L}}function Zb(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(R,F,ct,rt,et){let nt=!1;const H=p(rt,ct,F);f!==H&&(f=H,_(f.object)),nt=M(R,rt,ct,et),nt&&E(R,rt,ct,et),et!==null&&n.update(et,o.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,D(R,F,ct,rt),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(et).buffer))}function m(){return o.createVertexArray()}function _(R){return o.bindVertexArray(R)}function S(R){return o.deleteVertexArray(R)}function p(R,F,ct){const rt=ct.wireframe===!0;let et=s[R.id];et===void 0&&(et={},s[R.id]=et);let nt=et[F.id];nt===void 0&&(nt={},et[F.id]=nt);let H=nt[rt];return H===void 0&&(H=x(m()),nt[rt]=H),H}function x(R){const F=[],ct=[],rt=[];for(let et=0;et<a;et++)F[et]=0,ct[et]=0,rt[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ct,attributeDivisors:rt,object:R,attributes:{},index:null}}function M(R,F,ct,rt){const et=f.attributes,nt=F.attributes;let H=0;const J=ct.getAttributes();for(const q in J)if(J[q].location>=0){const xt=et[q];let kt=nt[q];if(kt===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(kt=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(kt=R.instanceColor)),xt===void 0||xt.attribute!==kt||kt&&xt.data!==kt.data)return!0;H++}return f.attributesNum!==H||f.index!==rt}function E(R,F,ct,rt){const et={},nt=F.attributes;let H=0;const J=ct.getAttributes();for(const q in J)if(J[q].location>=0){let xt=nt[q];xt===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(xt=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(xt=R.instanceColor));const kt={};kt.attribute=xt,xt&&xt.data&&(kt.data=xt.data),et[q]=kt,H++}f.attributes=et,f.attributesNum=H,f.index=rt}function A(){const R=f.newAttributes;for(let F=0,ct=R.length;F<ct;F++)R[F]=0}function y(R){g(R,0)}function g(R,F){const ct=f.newAttributes,rt=f.enabledAttributes,et=f.attributeDivisors;ct[R]=1,rt[R]===0&&(o.enableVertexAttribArray(R),rt[R]=1),et[R]!==F&&(o.vertexAttribDivisor(R,F),et[R]=F)}function L(){const R=f.newAttributes,F=f.enabledAttributes;for(let ct=0,rt=F.length;ct<rt;ct++)F[ct]!==R[ct]&&(o.disableVertexAttribArray(ct),F[ct]=0)}function N(R,F,ct,rt,et,nt,H){H===!0?o.vertexAttribIPointer(R,F,ct,et,nt):o.vertexAttribPointer(R,F,ct,rt,et,nt)}function D(R,F,ct,rt){A();const et=rt.attributes,nt=ct.getAttributes(),H=F.defaultAttributeValues;for(const J in nt){const q=nt[J];if(q.location>=0){let St=et[J];if(St===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),St!==void 0){const xt=St.normalized,kt=St.itemSize,ne=n.get(St);if(ne===void 0)continue;const ce=ne.buffer,w=ne.type,W=ne.bytesPerElement,gt=w===o.INT||w===o.UNSIGNED_INT||St.gpuType===yp;if(St.isInterleavedBufferAttribute){const ft=St.data,Dt=ft.stride,It=St.offset;if(ft.isInstancedInterleavedBuffer){for(let Xt=0;Xt<q.locationSize;Xt++)g(q.location+Xt,ft.meshPerAttribute);R.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Xt=0;Xt<q.locationSize;Xt++)y(q.location+Xt);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let Xt=0;Xt<q.locationSize;Xt++)N(q.location+Xt,kt/q.locationSize,w,xt,Dt*W,(It+kt/q.locationSize*Xt)*W,gt)}else{if(St.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)g(q.location+ft,St.meshPerAttribute);R.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,ce);for(let ft=0;ft<q.locationSize;ft++)N(q.location+ft,kt/q.locationSize,w,xt,kt*W,kt/q.locationSize*ft*W,gt)}}else if(H!==void 0){const xt=H[J];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(q.location,xt);break;case 3:o.vertexAttrib3fv(q.location,xt);break;case 4:o.vertexAttrib4fv(q.location,xt);break;default:o.vertexAttrib1fv(q.location,xt)}}}}L()}function V(){P();for(const R in s){const F=s[R];for(const ct in F){const rt=F[ct];for(const et in rt)S(rt[et].object),delete rt[et];delete F[ct]}delete s[R]}}function B(R){if(s[R.id]===void 0)return;const F=s[R.id];for(const ct in F){const rt=F[ct];for(const et in rt)S(rt[et].object),delete rt[et];delete F[ct]}delete s[R.id]}function z(R){for(const F in s){const ct=s[F];if(ct[R.id]===void 0)continue;const rt=ct[R.id];for(const et in rt)S(rt[et].object),delete rt[et];delete ct[R.id]}}function P(){U(),h=!0,f!==u&&(f=u,_(f.object))}function U(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:P,resetDefaultState:U,dispose:V,releaseStatesOfGeometry:B,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:y,disableUnusedAttributes:L}}function jb(o,n,a){let s;function u(_){s=_}function f(_,S){o.drawArrays(s,_,S),a.update(S,s,1)}function h(_,S,p){p!==0&&(o.drawArraysInstanced(s,_,S,p),a.update(S,s,p))}function d(_,S,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,S,0,p);let M=0;for(let E=0;E<p;E++)M+=S[E];a.update(M,s,1)}function m(_,S,p,x){if(p===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<_.length;E++)h(_[E],S[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,S,0,x,0,p);let E=0;for(let A=0;A<p;A++)E+=S[A]*x[A];a.update(E,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Qb(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const z=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Pi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const P=z===gl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(z!==ba&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ma&&!P)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const S=m(_);S!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",S,"instead."),_=S);const p=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:p,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:D,vertexTextures:V,maxSamples:B}}function Kb(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Xr,d=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||u;return u=x,s=p.length,M},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=S(p,x,0)},this.setState=function(p,x,M){const E=p.clippingPlanes,A=p.clipIntersection,y=p.clipShadows,g=o.get(p);if(!u||E===null||E.length===0||f&&!y)f?S(null):_();else{const L=f?0:s,N=L*4;let D=g.clippingState||null;m.value=D,D=S(E,x,N,M);for(let V=0;V!==N;++V)D[V]=a[V];g.clippingState=D,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=L}};function _(){m.value!==a&&(m.value=a,m.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function S(p,x,M,E){const A=p!==null?p.length:0;let y=null;if(A!==0){if(y=m.value,E!==!0||y===null){const g=M+A*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(y===null||y.length<g)&&(y=new Float32Array(g));for(let N=0,D=M;N!==A;++N,D+=4)h.copy(p[N]).applyMatrix4(L,d),h.normal.toArray(y,D),y[D+3]=h.constant}m.value=y,m.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,y}}function Jb(o){let n=new WeakMap;function a(h,d){return d===Vh?h.mapping=ao:d===Xh&&(h.mapping=ro),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vh||d===Xh)if(n.has(h)){const m=n.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const _=new tT(m.height);return _.fromEquirectangularTexture(o,h),n.set(h,_),h.addEventListener("dispose",u),a(_.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=n.get(d);m!==void 0&&(n.delete(d),m.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const $s=4,vv=[.125,.215,.35,.446,.526,.582],qr=20,Th=new lT,Sv=new Oe;let bh=null,Ah=0,Rh=0,Ch=!1;const kr=(1+Math.sqrt(5))/2,Qs=1/kr,xv=[new lt(-kr,Qs,0),new lt(kr,Qs,0),new lt(-Qs,0,kr),new lt(Qs,0,kr),new lt(0,kr,-Qs),new lt(0,kr,Qs),new lt(-1,1,-1),new lt(1,1,-1),new lt(-1,1,1),new lt(1,1,1)];class yv{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ev(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(bh,Ah,Rh),this._renderer.xr.enabled=Ch,n.scissorTest=!1,lc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===ao||n.mapping===ro?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),bh=this._renderer.getRenderTarget(),Ah=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:gl,format:Pi,colorSpace:lo,depthBuffer:!1},u=Mv(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mv(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$b(f)),this._blurMaterial=tA(f,n,a)}return u}_compileMaterial(n){const a=new ta(this._lodPlanes[0],n);this._renderer.compile(a,Th)}_sceneToCubeUV(n,a,s,u){const d=new Ti(90,1,a,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],S=this._renderer,p=S.autoClear,x=S.toneMapping;S.getClearColor(Sv),S.toneMapping=fr,S.autoClear=!1;const M=new fS({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),E=new ta(new Sl,M);let A=!1;const y=n.background;y?y.isColor&&(M.color.copy(y),n.background=null,A=!0):(M.color.copy(Sv),A=!0);for(let g=0;g<6;g++){const L=g%3;L===0?(d.up.set(0,m[g],0),d.lookAt(_[g],0,0)):L===1?(d.up.set(0,0,m[g]),d.lookAt(0,_[g],0)):(d.up.set(0,m[g],0),d.lookAt(0,0,_[g]));const N=this._cubeSize;lc(u,L*N,g>2?N:0,N,N),S.setRenderTarget(u),A&&S.render(E,d),S.render(n,d)}E.geometry.dispose(),E.material.dispose(),S.toneMapping=x,S.autoClear=p,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===ao||n.mapping===ro;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tv()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ev());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new ta(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const m=this._cubeSize;lc(a,0,0,3*m,2*m),s.setRenderTarget(a),s.render(h,Th)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=xv[(u-f-1)%xv.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const m=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const S=3,p=new ta(this._lodPlanes[u],_),x=_.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),A=f/E,y=isFinite(f)?1+Math.floor(S*A):qr;y>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${qr}`);const g=[];let L=0;for(let z=0;z<qr;++z){const P=z/A,U=Math.exp(-P*P/2);g.push(U),z===0?L+=U:z<y&&(L+=2*U)}for(let z=0;z<g.length;z++)g[z]=g[z]/L;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:N}=this;x.dTheta.value=E,x.mipInt.value=N-s;const D=this._sizeLods[u],V=3*D*(u>N-$s?u-N+$s:0),B=4*(this._cubeSize-D);lc(a,V,B,3*D,2*D),m.setRenderTarget(a),m.render(p,Th)}}function $b(o){const n=[],a=[],s=[];let u=o;const f=o-$s+1+vv.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let m=1/d;h>o-$s?m=vv[h-o+$s-1]:h===0&&(m=0),s.push(m);const _=1/(d-2),S=-_,p=1+_,x=[S,S,p,S,p,p,S,S,p,p,S,p],M=6,E=6,A=3,y=2,g=1,L=new Float32Array(A*E*M),N=new Float32Array(y*E*M),D=new Float32Array(g*E*M);for(let B=0;B<M;B++){const z=B%3*2/3-1,P=B>2?0:-1,U=[z,P,0,z+2/3,P,0,z+2/3,P+1,0,z,P,0,z+2/3,P+1,0,z,P+1,0];L.set(U,A*E*B),N.set(x,y*E*B);const R=[B,B,B,B,B,B];D.set(R,g*E*B)}const V=new hr;V.setAttribute("position",new Bi(L,A)),V.setAttribute("uv",new Bi(N,y)),V.setAttribute("faceIndex",new Bi(D,g)),n.push(V),u>$s&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function Mv(o,n,a){const s=new Qr(o,n,a);return s.texture.mapping=Mc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function lc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function tA(o,n,a){const s=new Float32Array(qr),u=new lt(0,1,0);return new Ra({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Ev(){return new Ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function Tv(){return new Ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function wp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eA(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const m=d.mapping,_=m===Vh||m===Xh,S=m===ao||m===ro;if(_||S){let p=n.get(d);const x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new yv(o)),p=_?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return _&&M&&M.height>0||S&&M&&u(M)?(a===null&&(a=new yv(o)),p=_?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let m=0;const _=6;for(let S=0;S<_;S++)d[S]!==void 0&&m++;return m===_}function f(d){const m=d.target;m.removeEventListener("dispose",f);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function nA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Js("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function iA(o,n,a,s){const u={},f=new WeakMap;function h(p){const x=p.target;x.index!==null&&n.remove(x.index);for(const E in x.attributes)n.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(p,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,a.memory.geometries++),x}function m(p){const x=p.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function _(p){const x=[],M=p.index,E=p.attributes.position;let A=0;if(M!==null){const L=M.array;A=M.version;for(let N=0,D=L.length;N<D;N+=3){const V=L[N+0],B=L[N+1],z=L[N+2];x.push(V,B,B,z,z,V)}}else if(E!==void 0){const L=E.array;A=E.version;for(let N=0,D=L.length/3-1;N<D;N+=3){const V=N+0,B=N+1,z=N+2;x.push(V,B,B,z,z,V)}}else return;const y=new(sS(x)?hS:dS)(x,1);y.version=A;const g=f.get(p);g&&n.remove(g),f.set(p,y)}function S(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&_(p)}else _(p);return f.get(p)}return{get:d,update:m,getWireframeAttribute:S}}function aA(o,n,a){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function m(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function _(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,x*h,E),a.update(M,s,E))}function S(x,M,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,E);let y=0;for(let g=0;g<E;g++)y+=M[g];a.update(y,s,1)}function p(x,M,E,A){if(E===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)_(x[g]/h,M[g],A[g]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,A,0,E);let g=0;for(let L=0;L<E;L++)g+=M[L]*A[L];a.update(g,s,1)}}this.setMode=u,this.setIndex=d,this.render=m,this.renderInstances=_,this.renderMultiDraw=S,this.renderMultiDrawInstances=p}function rA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function sA(o,n,a){const s=new WeakMap,u=new on;function f(h,d,m){const _=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=S!==void 0?S.length:0;let x=s.get(d);if(x===void 0||x.count!==p){let R=function(){P.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let V=d.attributes.position.count*D,B=1;V>n.maxTextureSize&&(B=Math.ceil(V/n.maxTextureSize),V=n.maxTextureSize);const z=new Float32Array(V*B*4*p),P=new lS(z,V,B,p);P.type=Ma,P.needsUpdate=!0;const U=D*4;for(let F=0;F<p;F++){const ct=g[F],rt=L[F],et=N[F],nt=V*B*4*F;for(let H=0;H<ct.count;H++){const J=H*U;E===!0&&(u.fromBufferAttribute(ct,H),z[nt+J+0]=u.x,z[nt+J+1]=u.y,z[nt+J+2]=u.z,z[nt+J+3]=0),A===!0&&(u.fromBufferAttribute(rt,H),z[nt+J+4]=u.x,z[nt+J+5]=u.y,z[nt+J+6]=u.z,z[nt+J+7]=0),y===!0&&(u.fromBufferAttribute(et,H),z[nt+J+8]=u.x,z[nt+J+9]=u.y,z[nt+J+10]=u.z,z[nt+J+11]=et.itemSize===4?u.w:1)}}x={count:p,texture:P,size:new qe(V,B)},s.set(d,x),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let E=0;for(let y=0;y<_.length;y++)E+=_[y];const A=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",_)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function oA(o,n,a,s){let u=new WeakMap;function f(m){const _=s.render.frame,S=m.geometry,p=n.get(m,S);if(u.get(p)!==_&&(n.update(p),u.set(p,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),u.get(m)!==_&&(a.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&a.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const x=m.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return p}function h(){u=new WeakMap}function d(m){const _=m.target;_.removeEventListener("dispose",d),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:h}}const xS=new Yn,bv=new vS(1,1),yS=new lS,MS=new IE,ES=new gS,Av=[],Rv=[],Cv=new Float32Array(16),wv=new Float32Array(9),Dv=new Float32Array(4);function ho(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=Av[u];if(f===void 0&&(f=new Float32Array(u),Av[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function Sn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function xn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Tc(o,n){let a=Rv[n];a===void 0&&(a=new Int32Array(n),Rv[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function lA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function uA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2fv(this.addr,n),xn(a,n)}}function cA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(Sn(a,n))return;o.uniform3fv(this.addr,n),xn(a,n)}}function fA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4fv(this.addr,n),xn(a,n)}}function dA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;Dv.set(s),o.uniformMatrix2fv(this.addr,!1,Dv),xn(a,s)}}function hA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;wv.set(s),o.uniformMatrix3fv(this.addr,!1,wv),xn(a,s)}}function pA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(Sn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),xn(a,n)}else{if(Sn(a,s))return;Cv.set(s),o.uniformMatrix4fv(this.addr,!1,Cv),xn(a,s)}}function mA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function gA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2iv(this.addr,n),xn(a,n)}}function _A(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Sn(a,n))return;o.uniform3iv(this.addr,n),xn(a,n)}}function vA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4iv(this.addr,n),xn(a,n)}}function SA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function xA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(Sn(a,n))return;o.uniform2uiv(this.addr,n),xn(a,n)}}function yA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(Sn(a,n))return;o.uniform3uiv(this.addr,n),xn(a,n)}}function MA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(Sn(a,n))return;o.uniform4uiv(this.addr,n),xn(a,n)}}function EA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(bv.compareFunction=rS,f=bv):f=xS,a.setTexture2D(n||f,u)}function TA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||MS,u)}function bA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||ES,u)}function AA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||yS,u)}function RA(o){switch(o){case 5126:return lA;case 35664:return uA;case 35665:return cA;case 35666:return fA;case 35674:return dA;case 35675:return hA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return _A;case 35669:case 35673:return vA;case 5125:return SA;case 36294:return xA;case 36295:return yA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return EA;case 35679:case 36299:case 36307:return TA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return AA}}function CA(o,n){o.uniform1fv(this.addr,n)}function wA(o,n){const a=ho(n,this.size,2);o.uniform2fv(this.addr,a)}function DA(o,n){const a=ho(n,this.size,3);o.uniform3fv(this.addr,a)}function UA(o,n){const a=ho(n,this.size,4);o.uniform4fv(this.addr,a)}function NA(o,n){const a=ho(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function LA(o,n){const a=ho(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function OA(o,n){const a=ho(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function zA(o,n){o.uniform1iv(this.addr,n)}function PA(o,n){o.uniform2iv(this.addr,n)}function IA(o,n){o.uniform3iv(this.addr,n)}function BA(o,n){o.uniform4iv(this.addr,n)}function FA(o,n){o.uniform1uiv(this.addr,n)}function HA(o,n){o.uniform2uiv(this.addr,n)}function GA(o,n){o.uniform3uiv(this.addr,n)}function VA(o,n){o.uniform4uiv(this.addr,n)}function XA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||xS,f[h])}function kA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||MS,f[h])}function YA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||ES,f[h])}function qA(o,n,a){const s=this.cache,u=n.length,f=Tc(a,u);Sn(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||yS,f[h])}function WA(o){switch(o){case 5126:return CA;case 35664:return wA;case 35665:return DA;case 35666:return UA;case 35674:return NA;case 35675:return LA;case 35676:return OA;case 5124:case 35670:return zA;case 35667:case 35671:return PA;case 35668:case 35672:return IA;case 35669:case 35673:return BA;case 5125:return FA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return XA;case 35679:case 36299:case 36307:return kA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return qA}}class ZA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=RA(a.type)}}class jA{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=WA(a.type)}}class QA{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function Uv(o,n){o.seq.push(n),o.map[n.id]=n}function KA(o,n,a){const s=o.name,u=s.length;for(wh.lastIndex=0;;){const f=wh.exec(s),h=wh.lastIndex;let d=f[1];const m=f[2]==="]",_=f[3];if(m&&(d=d|0),_===void 0||_==="["&&h+2===u){Uv(a,_===void 0?new ZA(d,o,n):new jA(d,o,n));break}else{let p=a.map[d];p===void 0&&(p=new QA(d),Uv(a,p)),a=p}}}class gc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);KA(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],m=s[d.id];m.needsUpdate!==!1&&d.setValue(n,m.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function Nv(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const JA=37297;let $A=0;function tR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Lv=new he;function eR(o){Ue._getMatrix(Lv,Ue.workingColorSpace,o);const n=`mat3( ${Lv.elements.map(a=>a.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Sc:return[n,"LinearTransferOETF"];case Fe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Ov(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+tR(o.getShaderSource(n),h)}else return u}function nR(o,n){const a=eR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function iR(o,n){let a;switch(n){case WM:a="Linear";break;case ZM:a="Reinhard";break;case jM:a="Cineon";break;case QM:a="ACESFilmic";break;case JM:a="AgX";break;case $M:a="Neutral";break;case KM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const uc=new lt;function aR(){Ue.getLuminanceCoefficients(uc);const o=uc.x.toFixed(4),n=uc.y.toFixed(4),a=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function sR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function oR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function cl(o){return o!==""}function zv(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Pv(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const lR=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(o){return o.replace(lR,cR)}const uR=new Map;function cR(o,n){let a=pe[n];if(a===void 0){const s=uR.get(n);if(s!==void 0)a=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return vp(a)}const fR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iv(o){return o.replace(fR,dR)}function dR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Bv(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function hR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===qv?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===AM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ya&&(n="SHADOWMAP_TYPE_VSM"),n}function pR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case ro:n="ENVMAP_TYPE_CUBE";break;case Mc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function mR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ro:n="ENVMAP_MODE_REFRACTION";break}return n}function gR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Wv:n="ENVMAP_BLENDING_MULTIPLY";break;case YM:n="ENVMAP_BLENDING_MIX";break;case qM:n="ENVMAP_BLENDING_ADD";break}return n}function _R(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function vR(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const m=hR(a),_=pR(a),S=mR(a),p=gR(a),x=_R(a),M=rR(a),E=sR(f),A=u.createProgram();let y,g,L=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(cl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(cl).join(`
`),g.length>0&&(g+=`
`)):(y=[Bv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+S:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),g=[Bv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+S:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==fr?"#define TONE_MAPPING":"",a.toneMapping!==fr?pe.tonemapping_pars_fragment:"",a.toneMapping!==fr?iR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,nR("linearToOutputTexel",a.outputColorSpace),aR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(cl).join(`
`)),h=vp(h),h=zv(h,a),h=Pv(h,a),d=vp(d),d=zv(d,a),d=Pv(d,a),h=Iv(h),d=Iv(d),a.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",a.glslVersion===J_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===J_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const N=L+y+h,D=L+g+d,V=Nv(u,u.VERTEX_SHADER,N),B=Nv(u,u.FRAGMENT_SHADER,D);u.attachShader(A,V),u.attachShader(A,B),a.index0AttributeName!==void 0?u.bindAttribLocation(A,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(A,0,"position"),u.linkProgram(A);function z(F){if(o.debug.checkShaderErrors){const ct=u.getProgramInfoLog(A).trim(),rt=u.getShaderInfoLog(V).trim(),et=u.getShaderInfoLog(B).trim();let nt=!0,H=!0;if(u.getProgramParameter(A,u.LINK_STATUS)===!1)if(nt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,A,V,B);else{const J=Ov(u,V,"vertex"),q=Ov(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(A,u.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ct+`
`+J+`
`+q)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(rt===""||et==="")&&(H=!1);H&&(F.diagnostics={runnable:nt,programLog:ct,vertexShader:{log:rt,prefix:y},fragmentShader:{log:et,prefix:g}})}u.deleteShader(V),u.deleteShader(B),P=new gc(u,A),U=oR(u,A)}let P;this.getUniforms=function(){return P===void 0&&z(this),P};let U;this.getAttributes=function(){return U===void 0&&z(this),U};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(A,JA)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(A),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=$A++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=V,this.fragmentShader=B,this}let SR=0;class xR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new yR(n),a.set(n,s)),s}}class yR{constructor(n){this.id=SR++,this.code=n,this.usedTimes=0}}function MR(o,n,a,s,u,f,h){const d=new uS,m=new xR,_=new Set,S=[],p=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(U){return _.add(U),U===0?"uv":`uv${U}`}function y(U,R,F,ct,rt){const et=ct.fog,nt=rt.geometry,H=U.isMeshStandardMaterial?ct.environment:null,J=(U.isMeshStandardMaterial?a:n).get(U.envMap||H),q=J&&J.mapping===Mc?J.image.height:null,St=E[U.type];U.precision!==null&&(M=u.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const xt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,kt=xt!==void 0?xt.length:0;let ne=0;nt.morphAttributes.position!==void 0&&(ne=1),nt.morphAttributes.normal!==void 0&&(ne=2),nt.morphAttributes.color!==void 0&&(ne=3);let ce,w,W,gt;if(St){const ve=Ji[St];ce=ve.vertexShader,w=ve.fragmentShader}else ce=U.vertexShader,w=U.fragmentShader,m.update(U),W=m.getVertexShaderID(U),gt=m.getFragmentShaderID(U);const ft=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),It=rt.isInstancedMesh===!0,Xt=rt.isBatchedMesh===!0,Ct=!!U.map,Nt=!!U.matcap,Re=!!J,k=!!U.aoMap,an=!!U.lightMap,re=!!U.bumpMap,Jt=!!U.normalMap,Tt=!!U.displacementMap,_e=!!U.emissiveMap,Wt=!!U.metalnessMap,O=!!U.roughnessMap,b=U.anisotropy>0,it=U.clearcoat>0,vt=U.dispersion>0,yt=U.iridescence>0,_t=U.sheen>0,Qt=U.transmission>0,Ht=b&&!!U.anisotropyMap,Gt=it&&!!U.clearcoatMap,bt=it&&!!U.clearcoatNormalMap,dt=it&&!!U.clearcoatRoughnessMap,wt=yt&&!!U.iridescenceMap,Yt=yt&&!!U.iridescenceThicknessMap,Zt=_t&&!!U.sheenColorMap,Et=_t&&!!U.sheenRoughnessMap,$t=!!U.specularMap,Ot=!!U.specularColorMap,se=!!U.specularIntensityMap,G=Qt&&!!U.transmissionMap,At=Qt&&!!U.thicknessMap,ut=!!U.gradientMap,ht=!!U.alphaMap,Ut=U.alphaTest>0,zt=!!U.alphaHash,oe=!!U.extensions;let He=fr;U.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(He=o.toneMapping);const ln={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:ce,fragmentShader:w,defines:U.defines,customVertexShaderID:W,customFragmentShaderID:gt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Xt,batchingColor:Xt&&rt._colorsTexture!==null,instancing:It,instancingColor:It&&rt.instanceColor!==null,instancingMorph:It&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:lo,alphaToCoverage:!!U.alphaToCoverage,map:Ct,matcap:Nt,envMap:Re,envMapMode:Re&&J.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:an,bumpMap:re,normalMap:Jt,displacementMap:x&&Tt,emissiveMap:_e,normalMapObjectSpace:Jt&&U.normalMapType===aE,normalMapTangentSpace:Jt&&U.normalMapType===iE,metalnessMap:Wt,roughnessMap:O,anisotropy:b,anisotropyMap:Ht,clearcoat:it,clearcoatMap:Gt,clearcoatNormalMap:bt,clearcoatRoughnessMap:dt,dispersion:vt,iridescence:yt,iridescenceMap:wt,iridescenceThicknessMap:Yt,sheen:_t,sheenColorMap:Zt,sheenRoughnessMap:Et,specularMap:$t,specularColorMap:Ot,specularIntensityMap:se,transmission:Qt,transmissionMap:G,thicknessMap:At,gradientMap:ut,opaque:U.transparent===!1&&U.blending===to&&U.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ut,alphaHash:zt,combine:U.combine,mapUv:Ct&&A(U.map.channel),aoMapUv:k&&A(U.aoMap.channel),lightMapUv:an&&A(U.lightMap.channel),bumpMapUv:re&&A(U.bumpMap.channel),normalMapUv:Jt&&A(U.normalMap.channel),displacementMapUv:Tt&&A(U.displacementMap.channel),emissiveMapUv:_e&&A(U.emissiveMap.channel),metalnessMapUv:Wt&&A(U.metalnessMap.channel),roughnessMapUv:O&&A(U.roughnessMap.channel),anisotropyMapUv:Ht&&A(U.anisotropyMap.channel),clearcoatMapUv:Gt&&A(U.clearcoatMap.channel),clearcoatNormalMapUv:bt&&A(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&A(U.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&A(U.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&A(U.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&A(U.sheenColorMap.channel),sheenRoughnessMapUv:Et&&A(U.sheenRoughnessMap.channel),specularMapUv:$t&&A(U.specularMap.channel),specularColorMapUv:Ot&&A(U.specularColorMap.channel),specularIntensityMapUv:se&&A(U.specularIntensityMap.channel),transmissionMapUv:G&&A(U.transmissionMap.channel),thicknessMapUv:At&&A(U.thicknessMap.channel),alphaMapUv:ht&&A(U.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Jt||b),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!nt.attributes.uv&&(Ct||ht),fog:!!et,useFog:U.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Dt,skinning:rt.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:ne,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:He,decodeVideoTexture:Ct&&U.map.isVideoTexture===!0&&Ue.getTransfer(U.map.colorSpace)===Fe,decodeVideoTextureEmissive:_e&&U.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(U.emissiveMap.colorSpace)===Fe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===$i,flipSided:U.side===Jn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:oe&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&U.extensions.multiDraw===!0||Xt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return ln.vertexUv1s=_.has(1),ln.vertexUv2s=_.has(2),ln.vertexUv3s=_.has(3),_.clear(),ln}function g(U){const R=[];if(U.shaderID?R.push(U.shaderID):(R.push(U.customVertexShaderID),R.push(U.customFragmentShaderID)),U.defines!==void 0)for(const F in U.defines)R.push(F),R.push(U.defines[F]);return U.isRawShaderMaterial===!1&&(L(R,U),N(R,U),R.push(o.outputColorSpace)),R.push(U.customProgramCacheKey),R.join()}function L(U,R){U.push(R.precision),U.push(R.outputColorSpace),U.push(R.envMapMode),U.push(R.envMapCubeUVHeight),U.push(R.mapUv),U.push(R.alphaMapUv),U.push(R.lightMapUv),U.push(R.aoMapUv),U.push(R.bumpMapUv),U.push(R.normalMapUv),U.push(R.displacementMapUv),U.push(R.emissiveMapUv),U.push(R.metalnessMapUv),U.push(R.roughnessMapUv),U.push(R.anisotropyMapUv),U.push(R.clearcoatMapUv),U.push(R.clearcoatNormalMapUv),U.push(R.clearcoatRoughnessMapUv),U.push(R.iridescenceMapUv),U.push(R.iridescenceThicknessMapUv),U.push(R.sheenColorMapUv),U.push(R.sheenRoughnessMapUv),U.push(R.specularMapUv),U.push(R.specularColorMapUv),U.push(R.specularIntensityMapUv),U.push(R.transmissionMapUv),U.push(R.thicknessMapUv),U.push(R.combine),U.push(R.fogExp2),U.push(R.sizeAttenuation),U.push(R.morphTargetsCount),U.push(R.morphAttributeCount),U.push(R.numDirLights),U.push(R.numPointLights),U.push(R.numSpotLights),U.push(R.numSpotLightMaps),U.push(R.numHemiLights),U.push(R.numRectAreaLights),U.push(R.numDirLightShadows),U.push(R.numPointLightShadows),U.push(R.numSpotLightShadows),U.push(R.numSpotLightShadowsWithMaps),U.push(R.numLightProbes),U.push(R.shadowMapType),U.push(R.toneMapping),U.push(R.numClippingPlanes),U.push(R.numClipIntersection),U.push(R.depthPacking)}function N(U,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const R=E[U.type];let F;if(R){const ct=Ji[R];F=QE.clone(ct.uniforms)}else F=U.uniforms;return F}function V(U,R){let F;for(let ct=0,rt=S.length;ct<rt;ct++){const et=S[ct];if(et.cacheKey===R){F=et,++F.usedTimes;break}}return F===void 0&&(F=new vR(o,R,U,f),S.push(F)),F}function B(U){if(--U.usedTimes===0){const R=S.indexOf(U);S[R]=S[S.length-1],S.pop(),U.destroy()}}function z(U){m.remove(U)}function P(){m.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:D,acquireProgram:V,releaseProgram:B,releaseShaderCache:z,programs:S,dispose:P}}function ER(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,m){o.get(h)[d]=m}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function TR(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function Fv(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function Hv(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(p,x,M,E,A,y){let g=o[n];return g===void 0?(g={id:p.id,object:p,geometry:x,material:M,groupOrder:E,renderOrder:p.renderOrder,z:A,group:y},o[n]=g):(g.id=p.id,g.object=p,g.geometry=x,g.material=M,g.groupOrder=E,g.renderOrder=p.renderOrder,g.z=A,g.group=y),n++,g}function d(p,x,M,E,A,y){const g=h(p,x,M,E,A,y);M.transmission>0?s.push(g):M.transparent===!0?u.push(g):a.push(g)}function m(p,x,M,E,A,y){const g=h(p,x,M,E,A,y);M.transmission>0?s.unshift(g):M.transparent===!0?u.unshift(g):a.unshift(g)}function _(p,x){a.length>1&&a.sort(p||TR),s.length>1&&s.sort(x||Fv),u.length>1&&u.sort(x||Fv)}function S(){for(let p=n,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:m,finish:S,sort:_}}function bR(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new Hv,o.set(s,[h])):u>=f.length?(h=new Hv,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function AR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new lt,color:new Oe};break;case"SpotLight":a={position:new lt,direction:new lt,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new lt,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new lt,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":a={color:new Oe,position:new lt,halfWidth:new lt,halfHeight:new lt};break}return o[n.id]=a,a}}}function RR(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let CR=0;function wR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function DR(o){const n=new AR,a=RR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new lt);const u=new lt,f=new mn,h=new mn;function d(_){let S=0,p=0,x=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,E=0,A=0,y=0,g=0,L=0,N=0,D=0,V=0,B=0,z=0;_.sort(wR);for(let U=0,R=_.length;U<R;U++){const F=_[U],ct=F.color,rt=F.intensity,et=F.distance,nt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)S+=ct.r*rt,p+=ct.g*rt,x+=ct.b*rt;else if(F.isLightProbe){for(let H=0;H<9;H++)s.probe[H].addScaledVector(F.sh.coefficients[H],rt);z++}else if(F.isDirectionalLight){const H=n.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const J=F.shadow,q=a.get(F);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.directionalShadow[M]=q,s.directionalShadowMap[M]=nt,s.directionalShadowMatrix[M]=F.shadow.matrix,L++}s.directional[M]=H,M++}else if(F.isSpotLight){const H=n.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(ct).multiplyScalar(rt),H.distance=et,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,s.spot[A]=H;const J=F.shadow;if(F.map&&(s.spotLightMap[V]=F.map,V++,J.updateMatrices(F),F.castShadow&&B++),s.spotLightMatrix[A]=J.matrix,F.castShadow){const q=a.get(F);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,s.spotShadow[A]=q,s.spotShadowMap[A]=nt,D++}A++}else if(F.isRectAreaLight){const H=n.get(F);H.color.copy(ct).multiplyScalar(rt),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=H,y++}else if(F.isPointLight){const H=n.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){const J=F.shadow,q=a.get(F);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,s.pointShadow[E]=q,s.pointShadowMap[E]=nt,s.pointShadowMatrix[E]=F.shadow.matrix,N++}s.point[E]=H,E++}else if(F.isHemisphereLight){const H=n.get(F);H.skyColor.copy(F.color).multiplyScalar(rt),H.groundColor.copy(F.groundColor).multiplyScalar(rt),s.hemi[g]=H,g++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=p,s.ambient[2]=x;const P=s.hash;(P.directionalLength!==M||P.pointLength!==E||P.spotLength!==A||P.rectAreaLength!==y||P.hemiLength!==g||P.numDirectionalShadows!==L||P.numPointShadows!==N||P.numSpotShadows!==D||P.numSpotMaps!==V||P.numLightProbes!==z)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=y,s.point.length=E,s.hemi.length=g,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=D+V-B,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=z,P.directionalLength=M,P.pointLength=E,P.spotLength=A,P.rectAreaLength=y,P.hemiLength=g,P.numDirectionalShadows=L,P.numPointShadows=N,P.numSpotShadows=D,P.numSpotMaps=V,P.numLightProbes=z,s.version=CR++)}function m(_,S){let p=0,x=0,M=0,E=0,A=0;const y=S.matrixWorldInverse;for(let g=0,L=_.length;g<L;g++){const N=_[g];if(N.isDirectionalLight){const D=s.directional[p];D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),p++}else if(N.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(N.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(N.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(y),x++}else if(N.isHemisphereLight){const D=s.hemi[A];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(y),A++}}}return{setup:d,setupView:m,state:s}}function Gv(o){const n=new DR(o),a=[],s=[];function u(S){_.camera=S,a.length=0,s.length=0}function f(S){a.push(S)}function h(S){s.push(S)}function d(){n.setup(a)}function m(S){n.setupView(a,S)}const _={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:d,setupLightsView:m,pushLight:f,pushShadow:h}}function UR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new Gv(o),n.set(u,[d])):f>=h.length?(d=new Gv(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const NR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function OR(o,n,a){let s=new _S;const u=new qe,f=new qe,h=new on,d=new sT({depthPacking:nE}),m=new oT,_={},S=a.maxTextureSize,p={[dr]:Jn,[Jn]:dr,[$i]:$i},x=new Ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:NR,fragmentShader:LR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new hr;E.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new ta(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qv;let g=this.type;this.render=function(B,z,P){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const U=o.getRenderTarget(),R=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ct=o.state;ct.setBlending(cr),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);const rt=g!==ya&&this.type===ya,et=g===ya&&this.type!==ya;for(let nt=0,H=B.length;nt<H;nt++){const J=B[nt],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;u.copy(q.mapSize);const St=q.getFrameExtents();if(u.multiply(St),f.copy(q.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/St.x),u.x=f.x*St.x,q.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/St.y),u.y=f.y*St.y,q.mapSize.y=f.y)),q.map===null||rt===!0||et===!0){const kt=this.type!==ya?{minFilter:Ii,magFilter:Ii}:{};q.map!==null&&q.map.dispose(),q.map=new Qr(u.x,u.y,kt),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const xt=q.getViewportCount();for(let kt=0;kt<xt;kt++){const ne=q.getViewport(kt);h.set(f.x*ne.x,f.y*ne.y,f.x*ne.z,f.y*ne.w),ct.viewport(h),q.updateMatrices(J,kt),s=q.getFrustum(),D(z,P,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===ya&&L(q,P),q.needsUpdate=!1}g=this.type,y.needsUpdate=!1,o.setRenderTarget(U,R,F)};function L(B,z){const P=n.update(A);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Qr(u.x,u.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(z,null,P,x,A,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(z,null,P,M,A,null)}function N(B,z,P,U){let R=null;const F=P.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(F!==void 0)R=F;else if(R=P.isPointLight===!0?m:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const ct=R.uuid,rt=z.uuid;let et=_[ct];et===void 0&&(et={},_[ct]=et);let nt=et[rt];nt===void 0&&(nt=R.clone(),et[rt]=nt,z.addEventListener("dispose",V)),R=nt}if(R.visible=z.visible,R.wireframe=z.wireframe,U===ya?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:p[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,P.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ct=o.properties.get(R);ct.light=P}return R}function D(B,z,P,U,R){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===ya)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,B.matrixWorld);const rt=n.update(B),et=B.material;if(Array.isArray(et)){const nt=rt.groups;for(let H=0,J=nt.length;H<J;H++){const q=nt[H],St=et[q.materialIndex];if(St&&St.visible){const xt=N(B,St,U,R);B.onBeforeShadow(o,B,z,P,rt,xt,q),o.renderBufferDirect(P,null,rt,xt,B,q),B.onAfterShadow(o,B,z,P,rt,xt,q)}}}else if(et.visible){const nt=N(B,et,U,R);B.onBeforeShadow(o,B,z,P,rt,nt,null),o.renderBufferDirect(P,null,rt,nt,B,null),B.onAfterShadow(o,B,z,P,rt,nt,null)}}const ct=B.children;for(let rt=0,et=ct.length;rt<et;rt++)D(ct[rt],z,P,U,R)}function V(B){B.target.removeEventListener("dispose",V);for(const P in _){const U=_[P],R=B.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}const zR={[zh]:Ph,[Ih]:Hh,[Bh]:Gh,[io]:Fh,[Ph]:zh,[Hh]:Ih,[Gh]:Bh,[Fh]:io};function PR(o,n){function a(){let G=!1;const At=new on;let ut=null;const ht=new on(0,0,0,0);return{setMask:function(Ut){ut!==Ut&&!G&&(o.colorMask(Ut,Ut,Ut,Ut),ut=Ut)},setLocked:function(Ut){G=Ut},setClear:function(Ut,zt,oe,He,ln){ln===!0&&(Ut*=He,zt*=He,oe*=He),At.set(Ut,zt,oe,He),ht.equals(At)===!1&&(o.clearColor(Ut,zt,oe,He),ht.copy(At))},reset:function(){G=!1,ut=null,ht.set(-1,0,0,0)}}}function s(){let G=!1,At=!1,ut=null,ht=null,Ut=null;return{setReversed:function(zt){if(At!==zt){const oe=n.get("EXT_clip_control");At?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const He=Ut;Ut=null,this.setClear(He)}At=zt},getReversed:function(){return At},setTest:function(zt){zt?ft(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(zt){ut!==zt&&!G&&(o.depthMask(zt),ut=zt)},setFunc:function(zt){if(At&&(zt=zR[zt]),ht!==zt){switch(zt){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Ih:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case Bh:o.depthFunc(o.EQUAL);break;case Fh:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ht=zt}},setLocked:function(zt){G=zt},setClear:function(zt){Ut!==zt&&(At&&(zt=1-zt),o.clearDepth(zt),Ut=zt)},reset:function(){G=!1,ut=null,ht=null,Ut=null,At=!1}}}function u(){let G=!1,At=null,ut=null,ht=null,Ut=null,zt=null,oe=null,He=null,ln=null;return{setTest:function(ve){G||(ve?ft(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(ve){At!==ve&&!G&&(o.stencilMask(ve),At=ve)},setFunc:function(ve,Ge,rn){(ut!==ve||ht!==Ge||Ut!==rn)&&(o.stencilFunc(ve,Ge,rn),ut=ve,ht=Ge,Ut=rn)},setOp:function(ve,Ge,rn){(zt!==ve||oe!==Ge||He!==rn)&&(o.stencilOp(ve,Ge,rn),zt=ve,oe=Ge,He=rn)},setLocked:function(ve){G=ve},setClear:function(ve){ln!==ve&&(o.clearStencil(ve),ln=ve)},reset:function(){G=!1,At=null,ut=null,ht=null,Ut=null,zt=null,oe=null,He=null,ln=null}}}const f=new a,h=new s,d=new u,m=new WeakMap,_=new WeakMap;let S={},p={},x=new WeakMap,M=[],E=null,A=!1,y=null,g=null,L=null,N=null,D=null,V=null,B=null,z=new Oe(0,0,0),P=0,U=!1,R=null,F=null,ct=null,rt=null,et=null;const nt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=J>=2);let St=null,xt={};const kt=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),ce=new on().fromArray(kt),w=new on().fromArray(ne);function W(G,At,ut,ht){const Ut=new Uint8Array(4),zt=o.createTexture();o.bindTexture(G,zt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ut;oe++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,ht,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(At+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return zt}const gt={};gt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(io),re(!1),Jt(q_),ft(o.CULL_FACE),k(cr);function ft(G){S[G]!==!0&&(o.enable(G),S[G]=!0)}function Dt(G){S[G]!==!1&&(o.disable(G),S[G]=!1)}function It(G,At){return p[G]!==At?(o.bindFramebuffer(G,At),p[G]=At,G===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=At),G===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Xt(G,At){let ut=M,ht=!1;if(G){ut=x.get(At),ut===void 0&&(ut=[],x.set(At,ut));const Ut=G.textures;if(ut.length!==Ut.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let zt=0,oe=Ut.length;zt<oe;zt++)ut[zt]=o.COLOR_ATTACHMENT0+zt;ut.length=Ut.length,ht=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,ht=!0);ht&&o.drawBuffers(ut)}function Ct(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const Nt={[Yr]:o.FUNC_ADD,[CM]:o.FUNC_SUBTRACT,[wM]:o.FUNC_REVERSE_SUBTRACT};Nt[DM]=o.MIN,Nt[UM]=o.MAX;const Re={[NM]:o.ZERO,[LM]:o.ONE,[OM]:o.SRC_COLOR,[Lh]:o.SRC_ALPHA,[HM]:o.SRC_ALPHA_SATURATE,[BM]:o.DST_COLOR,[PM]:o.DST_ALPHA,[zM]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[FM]:o.ONE_MINUS_DST_COLOR,[IM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[VM]:o.ONE_MINUS_CONSTANT_COLOR,[XM]:o.CONSTANT_ALPHA,[kM]:o.ONE_MINUS_CONSTANT_ALPHA};function k(G,At,ut,ht,Ut,zt,oe,He,ln,ve){if(G===cr){A===!0&&(Dt(o.BLEND),A=!1);return}if(A===!1&&(ft(o.BLEND),A=!0),G!==RM){if(G!==y||ve!==U){if((g!==Yr||D!==Yr)&&(o.blendEquation(o.FUNC_ADD),g=Yr,D=Yr),ve)switch(G){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case W_:o.blendFunc(o.ONE,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case j_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case W_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case j_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,N=null,V=null,B=null,z.set(0,0,0),P=0,y=G,U=ve}return}Ut=Ut||At,zt=zt||ut,oe=oe||ht,(At!==g||Ut!==D)&&(o.blendEquationSeparate(Nt[At],Nt[Ut]),g=At,D=Ut),(ut!==L||ht!==N||zt!==V||oe!==B)&&(o.blendFuncSeparate(Re[ut],Re[ht],Re[zt],Re[oe]),L=ut,N=ht,V=zt,B=oe),(He.equals(z)===!1||ln!==P)&&(o.blendColor(He.r,He.g,He.b,ln),z.copy(He),P=ln),y=G,U=!1}function an(G,At){G.side===$i?Dt(o.CULL_FACE):ft(o.CULL_FACE);let ut=G.side===Jn;At&&(ut=!ut),re(ut),G.blending===to&&G.transparent===!1?k(cr):k(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const ht=G.stencilWrite;d.setTest(ht),ht&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),_e(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(G){R!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),R=G)}function Jt(G){G!==TM?(ft(o.CULL_FACE),G!==F&&(G===q_?o.cullFace(o.BACK):G===bM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),F=G}function Tt(G){G!==ct&&(H&&o.lineWidth(G),ct=G)}function _e(G,At,ut){G?(ft(o.POLYGON_OFFSET_FILL),(rt!==At||et!==ut)&&(o.polygonOffset(At,ut),rt=At,et=ut)):Dt(o.POLYGON_OFFSET_FILL)}function Wt(G){G?ft(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function O(G){G===void 0&&(G=o.TEXTURE0+nt-1),St!==G&&(o.activeTexture(G),St=G)}function b(G,At,ut){ut===void 0&&(St===null?ut=o.TEXTURE0+nt-1:ut=St);let ht=xt[ut];ht===void 0&&(ht={type:void 0,texture:void 0},xt[ut]=ht),(ht.type!==G||ht.texture!==At)&&(St!==ut&&(o.activeTexture(ut),St=ut),o.bindTexture(G,At||gt[G]),ht.type=G,ht.texture=At)}function it(){const G=xt[St];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function vt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Qt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Gt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(G){ce.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ce.copy(G))}function Et(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function $t(G,At){let ut=_.get(At);ut===void 0&&(ut=new WeakMap,_.set(At,ut));let ht=ut.get(G);ht===void 0&&(ht=o.getUniformBlockIndex(At,G.name),ut.set(G,ht))}function Ot(G,At){const ht=_.get(At).get(G);m.get(At)!==ht&&(o.uniformBlockBinding(At,ht,G.__bindingPointIndex),m.set(At,ht))}function se(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},St=null,xt={},p={},x=new WeakMap,M=[],E=null,A=!1,y=null,g=null,L=null,N=null,D=null,V=null,B=null,z=new Oe(0,0,0),P=0,U=!1,R=null,F=null,ct=null,rt=null,et=null,ce.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Dt,bindFramebuffer:It,drawBuffers:Xt,useProgram:Ct,setBlending:k,setMaterial:an,setFlipSided:re,setCullFace:Jt,setLineWidth:Tt,setPolygonOffset:_e,setScissorTest:Wt,activeTexture:O,bindTexture:b,unbindTexture:it,compressedTexImage2D:vt,compressedTexImage3D:yt,texImage2D:wt,texImage3D:Yt,updateUBOMapping:$t,uniformBlockBinding:Ot,texStorage2D:bt,texStorage3D:dt,texSubImage2D:_t,texSubImage3D:Qt,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Gt,scissor:Zt,viewport:Et,reset:se}}function IR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new qe,S=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,b){return M?new OffscreenCanvas(O,b):yc("canvas")}function A(O,b,it){let vt=1;const yt=Wt(O);if((yt.width>it||yt.height>it)&&(vt=it/Math.max(yt.width,yt.height)),vt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const _t=Math.floor(vt*yt.width),Qt=Math.floor(vt*yt.height);p===void 0&&(p=E(_t,Qt));const Ht=b?E(_t,Qt):p;return Ht.width=_t,Ht.height=Qt,Ht.getContext("2d").drawImage(O,0,0,_t,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+_t+"x"+Qt+")."),Ht}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function y(O){return O.generateMipmaps}function g(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,b,it,vt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _t=b;if(b===o.RED&&(it===o.FLOAT&&(_t=o.R32F),it===o.HALF_FLOAT&&(_t=o.R16F),it===o.UNSIGNED_BYTE&&(_t=o.R8)),b===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(_t=o.R8UI),it===o.UNSIGNED_SHORT&&(_t=o.R16UI),it===o.UNSIGNED_INT&&(_t=o.R32UI),it===o.BYTE&&(_t=o.R8I),it===o.SHORT&&(_t=o.R16I),it===o.INT&&(_t=o.R32I)),b===o.RG&&(it===o.FLOAT&&(_t=o.RG32F),it===o.HALF_FLOAT&&(_t=o.RG16F),it===o.UNSIGNED_BYTE&&(_t=o.RG8)),b===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(_t=o.RG8UI),it===o.UNSIGNED_SHORT&&(_t=o.RG16UI),it===o.UNSIGNED_INT&&(_t=o.RG32UI),it===o.BYTE&&(_t=o.RG8I),it===o.SHORT&&(_t=o.RG16I),it===o.INT&&(_t=o.RG32I)),b===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),it===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),it===o.UNSIGNED_INT&&(_t=o.RGB32UI),it===o.BYTE&&(_t=o.RGB8I),it===o.SHORT&&(_t=o.RGB16I),it===o.INT&&(_t=o.RGB32I)),b===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),it===o.UNSIGNED_INT&&(_t=o.RGBA32UI),it===o.BYTE&&(_t=o.RGBA8I),it===o.SHORT&&(_t=o.RGBA16I),it===o.INT&&(_t=o.RGBA32I)),b===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),b===o.RGBA){const Qt=yt?Sc:Ue.getTransfer(vt);it===o.FLOAT&&(_t=o.RGBA32F),it===o.HALF_FLOAT&&(_t=o.RGBA16F),it===o.UNSIGNED_BYTE&&(_t=Qt===Fe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&n.get("EXT_color_buffer_float"),_t}function D(O,b){let it;return O?b===null||b===jr||b===so?it=o.DEPTH24_STENCIL8:b===Ma?it=o.DEPTH32F_STENCIL8:b===pl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jr||b===so?it=o.DEPTH_COMPONENT24:b===Ma?it=o.DEPTH_COMPONENT32F:b===pl&&(it=o.DEPTH_COMPONENT16),it}function V(O,b){return y(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ii&&O.minFilter!==zi?Math.log2(Math.max(b.width,b.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?b.mipmaps.length:1}function B(O){const b=O.target;b.removeEventListener("dispose",B),P(b),b.isVideoTexture&&S.delete(b)}function z(O){const b=O.target;b.removeEventListener("dispose",z),R(b)}function P(O){const b=s.get(O);if(b.__webglInit===void 0)return;const it=O.source,vt=x.get(it);if(vt){const yt=vt[b.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&U(O),Object.keys(vt).length===0&&x.delete(it)}s.remove(O)}function U(O){const b=s.get(O);o.deleteTexture(b.__webglTexture);const it=O.source,vt=x.get(it);delete vt[b.__cacheKey],h.memory.textures--}function R(O){const b=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(b.__webglFramebuffer[vt]))for(let yt=0;yt<b.__webglFramebuffer[vt].length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[vt][yt]);else o.deleteFramebuffer(b.__webglFramebuffer[vt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[vt])}else{if(Array.isArray(b.__webglFramebuffer))for(let vt=0;vt<b.__webglFramebuffer.length;vt++)o.deleteFramebuffer(b.__webglFramebuffer[vt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let vt=0;vt<b.__webglColorRenderbuffer.length;vt++)b.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[vt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const it=O.textures;for(let vt=0,yt=it.length;vt<yt;vt++){const _t=s.get(it[vt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),s.remove(it[vt])}s.remove(O)}let F=0;function ct(){F=0}function rt(){const O=F;return O>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),F+=1,O}function et(O){const b=[];return b.push(O.wrapS),b.push(O.wrapT),b.push(O.wrapR||0),b.push(O.magFilter),b.push(O.minFilter),b.push(O.anisotropy),b.push(O.internalFormat),b.push(O.format),b.push(O.type),b.push(O.generateMipmaps),b.push(O.premultiplyAlpha),b.push(O.flipY),b.push(O.unpackAlignment),b.push(O.colorSpace),b.join()}function nt(O,b){const it=s.get(O);if(O.isVideoTexture&&Tt(O),O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){const vt=O.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(it,O,b);return}}a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+b)}function H(O,b){const it=s.get(O);if(O.version>0&&it.__version!==O.version){w(it,O,b);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+b)}function J(O,b){const it=s.get(O);if(O.version>0&&it.__version!==O.version){w(it,O,b);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+b)}function q(O,b){const it=s.get(O);if(O.version>0&&it.__version!==O.version){W(it,O,b);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+b)}const St={[kh]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[Yh]:o.MIRRORED_REPEAT},xt={[Ii]:o.NEAREST,[tE]:o.NEAREST_MIPMAP_NEAREST,[Xu]:o.NEAREST_MIPMAP_LINEAR,[zi]:o.LINEAR,[ih]:o.LINEAR_MIPMAP_NEAREST,[ur]:o.LINEAR_MIPMAP_LINEAR},kt={[rE]:o.NEVER,[fE]:o.ALWAYS,[sE]:o.LESS,[rS]:o.LEQUAL,[oE]:o.EQUAL,[cE]:o.GEQUAL,[lE]:o.GREATER,[uE]:o.NOTEQUAL};function ne(O,b){if(b.type===Ma&&n.has("OES_texture_float_linear")===!1&&(b.magFilter===zi||b.magFilter===ih||b.magFilter===Xu||b.magFilter===ur||b.minFilter===zi||b.minFilter===ih||b.minFilter===Xu||b.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,St[b.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,St[b.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,St[b.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[b.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[b.minFilter]),b.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,kt[b.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ii||b.minFilter!==Xu&&b.minFilter!==ur||b.type===Ma&&n.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const it=n.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,u.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function ce(O,b){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,b.addEventListener("dispose",B));const vt=b.source;let yt=x.get(vt);yt===void 0&&(yt={},x.set(vt,yt));const _t=et(b);if(_t!==O.__cacheKey){yt[_t]===void 0&&(yt[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),yt[_t].usedTimes++;const Qt=yt[O.__cacheKey];Qt!==void 0&&(yt[O.__cacheKey].usedTimes--,Qt.usedTimes===0&&U(b)),O.__cacheKey=_t,O.__webglTexture=yt[_t].texture}return it}function w(O,b,it){let vt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=o.TEXTURE_3D);const yt=ce(O,b),_t=b.source;a.bindTexture(vt,O.__webglTexture,o.TEXTURE0+it);const Qt=s.get(_t);if(_t.version!==Qt.__version||yt===!0){a.activeTexture(o.TEXTURE0+it);const Ht=Ue.getPrimaries(Ue.workingColorSpace),Gt=b.colorSpace===lr?null:Ue.getPrimaries(b.colorSpace),bt=b.colorSpace===lr||Ht===Gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let dt=A(b.image,!1,u.maxTextureSize);dt=_e(b,dt);const wt=f.convert(b.format,b.colorSpace),Yt=f.convert(b.type);let Zt=N(b.internalFormat,wt,Yt,b.colorSpace,b.isVideoTexture);ne(vt,b);let Et;const $t=b.mipmaps,Ot=b.isVideoTexture!==!0,se=Qt.__version===void 0||yt===!0,G=_t.dataReady,At=V(b,dt);if(b.isDepthTexture)Zt=D(b.format===oo,b.type),se&&(Ot?a.texStorage2D(o.TEXTURE_2D,1,Zt,dt.width,dt.height):a.texImage2D(o.TEXTURE_2D,0,Zt,dt.width,dt.height,0,wt,Yt,null));else if(b.isDataTexture)if($t.length>0){Ot&&se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,$t[0].width,$t[0].height);for(let ut=0,ht=$t.length;ut<ht;ut++)Et=$t[ut],Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,Et.width,Et.height,wt,Yt,Et.data):a.texImage2D(o.TEXTURE_2D,ut,Zt,Et.width,Et.height,0,wt,Yt,Et.data);b.generateMipmaps=!1}else Ot?(se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,dt.width,dt.height),G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,dt.width,dt.height,wt,Yt,dt.data)):a.texImage2D(o.TEXTURE_2D,0,Zt,dt.width,dt.height,0,wt,Yt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,At,Zt,$t[0].width,$t[0].height,dt.depth);for(let ut=0,ht=$t.length;ut<ht;ut++)if(Et=$t[ut],b.format!==Pi)if(wt!==null)if(Ot){if(G)if(b.layerUpdates.size>0){const Ut=_v(Et.width,Et.height,b.format,b.type);for(const zt of b.layerUpdates){const oe=Et.data.subarray(zt*Ut/Et.data.BYTES_PER_ELEMENT,(zt+1)*Ut/Et.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,zt,Et.width,Et.height,1,wt,oe)}b.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Et.width,Et.height,dt.depth,wt,Et.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,Zt,Et.width,Et.height,dt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?G&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Et.width,Et.height,dt.depth,wt,Yt,Et.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ut,Zt,Et.width,Et.height,dt.depth,0,wt,Yt,Et.data)}else{Ot&&se&&a.texStorage2D(o.TEXTURE_2D,At,Zt,$t[0].width,$t[0].height);for(let ut=0,ht=$t.length;ut<ht;ut++)Et=$t[ut],b.format!==Pi?wt!==null?Ot?G&&a.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Et.width,Et.height,wt,Et.data):a.compressedTexImage2D(o.TEXTURE_2D,ut,Zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,Et.width,Et.height,wt,Yt,Et.data):a.texImage2D(o.TEXTURE_2D,ut,Zt,Et.width,Et.height,0,wt,Yt,Et.data)}else if(b.isDataArrayTexture)if(Ot){if(se&&a.texStorage3D(o.TEXTURE_2D_ARRAY,At,Zt,dt.width,dt.height,dt.depth),G)if(b.layerUpdates.size>0){const ut=_v(dt.width,dt.height,b.format,b.type);for(const ht of b.layerUpdates){const Ut=dt.data.subarray(ht*ut/dt.data.BYTES_PER_ELEMENT,(ht+1)*ut/dt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,wt,Yt,Ut)}b.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,wt,Yt,dt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,dt.width,dt.height,dt.depth,0,wt,Yt,dt.data);else if(b.isData3DTexture)Ot?(se&&a.texStorage3D(o.TEXTURE_3D,At,Zt,dt.width,dt.height,dt.depth),G&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,wt,Yt,dt.data)):a.texImage3D(o.TEXTURE_3D,0,Zt,dt.width,dt.height,dt.depth,0,wt,Yt,dt.data);else if(b.isFramebufferTexture){if(se)if(Ot)a.texStorage2D(o.TEXTURE_2D,At,Zt,dt.width,dt.height);else{let ut=dt.width,ht=dt.height;for(let Ut=0;Ut<At;Ut++)a.texImage2D(o.TEXTURE_2D,Ut,Zt,ut,ht,0,wt,Yt,null),ut>>=1,ht>>=1}}else if($t.length>0){if(Ot&&se){const ut=Wt($t[0]);a.texStorage2D(o.TEXTURE_2D,At,Zt,ut.width,ut.height)}for(let ut=0,ht=$t.length;ut<ht;ut++)Et=$t[ut],Ot?G&&a.texSubImage2D(o.TEXTURE_2D,ut,0,0,wt,Yt,Et):a.texImage2D(o.TEXTURE_2D,ut,Zt,wt,Yt,Et);b.generateMipmaps=!1}else if(Ot){if(se){const ut=Wt(dt);a.texStorage2D(o.TEXTURE_2D,At,Zt,ut.width,ut.height)}G&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,wt,Yt,dt)}else a.texImage2D(o.TEXTURE_2D,0,Zt,wt,Yt,dt);y(b)&&g(vt),Qt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version}function W(O,b,it){if(b.image.length!==6)return;const vt=ce(O,b),yt=b.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const _t=s.get(yt);if(yt.version!==_t.__version||vt===!0){a.activeTexture(o.TEXTURE0+it);const Qt=Ue.getPrimaries(Ue.workingColorSpace),Ht=b.colorSpace===lr?null:Ue.getPrimaries(b.colorSpace),Gt=b.colorSpace===lr||Qt===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,wt=[];for(let ht=0;ht<6;ht++)!bt&&!dt?wt[ht]=A(b.image[ht],!0,u.maxCubemapSize):wt[ht]=dt?b.image[ht].image:b.image[ht],wt[ht]=_e(b,wt[ht]);const Yt=wt[0],Zt=f.convert(b.format,b.colorSpace),Et=f.convert(b.type),$t=N(b.internalFormat,Zt,Et,b.colorSpace),Ot=b.isVideoTexture!==!0,se=_t.__version===void 0||vt===!0,G=yt.dataReady;let At=V(b,Yt);ne(o.TEXTURE_CUBE_MAP,b);let ut;if(bt){Ot&&se&&a.texStorage2D(o.TEXTURE_CUBE_MAP,At,$t,Yt.width,Yt.height);for(let ht=0;ht<6;ht++){ut=wt[ht].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const zt=ut[Ut];b.format!==Pi?Zt!==null?Ot?G&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,zt.width,zt.height,Zt,zt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,$t,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,0,0,zt.width,zt.height,Zt,Et,zt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut,$t,zt.width,zt.height,0,Zt,Et,zt.data)}}}else{if(ut=b.mipmaps,Ot&&se){ut.length>0&&At++;const ht=Wt(wt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,At,$t,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt[ht].width,wt[ht].height,Zt,Et,wt[ht].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,wt[ht].width,wt[ht].height,0,Zt,Et,wt[ht].data);for(let Ut=0;Ut<ut.length;Ut++){const oe=ut[Ut].image[ht].image;Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,oe.width,oe.height,Zt,Et,oe.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,$t,oe.width,oe.height,0,Zt,Et,oe.data)}}else{Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Zt,Et,wt[ht]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,$t,Zt,Et,wt[ht]);for(let Ut=0;Ut<ut.length;Ut++){const zt=ut[Ut];Ot?G&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,0,0,Zt,Et,zt.image[ht]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ut+1,$t,Zt,Et,zt.image[ht])}}}y(b)&&g(o.TEXTURE_CUBE_MAP),_t.__version=yt.version,b.onUpdate&&b.onUpdate(b)}O.__version=b.version}function gt(O,b,it,vt,yt,_t){const Qt=f.convert(it.format,it.colorSpace),Ht=f.convert(it.type),Gt=N(it.internalFormat,Qt,Ht,it.colorSpace),bt=s.get(b),dt=s.get(it);if(dt.__renderTarget=b,!bt.__hasExternalTextures){const wt=Math.max(1,b.width>>_t),Yt=Math.max(1,b.height>>_t);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,_t,Gt,wt,Yt,b.depth,0,Qt,Ht,null):a.texImage2D(yt,_t,Gt,wt,Yt,0,Qt,Ht,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),Jt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,yt,dt.__webglTexture,0,re(b)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,yt,dt.__webglTexture,_t),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(O,b,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),b.depthBuffer){const vt=b.depthTexture,yt=vt&&vt.isDepthTexture?vt.type:null,_t=D(b.stencilBuffer,yt),Qt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ht=re(b);Jt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ht,_t,b.width,b.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ht,_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Qt,o.RENDERBUFFER,O)}else{const vt=b.textures;for(let yt=0;yt<vt.length;yt++){const _t=vt[yt],Qt=f.convert(_t.format,_t.colorSpace),Ht=f.convert(_t.type),Gt=N(_t.internalFormat,Qt,Ht,_t.colorSpace),bt=re(b);it&&Jt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,bt,Gt,b.width,b.height):Jt(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,bt,Gt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Gt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(O,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(b.depthTexture);vt.__renderTarget=b,(!vt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),nt(b.depthTexture,0);const yt=vt.__webglTexture,_t=re(b);if(b.depthTexture.format===eo)Jt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(b.depthTexture.format===oo)Jt(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function It(O){const b=s.get(O),it=O.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==O.depthTexture){const vt=O.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),vt){const yt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,vt.removeEventListener("dispose",yt)};vt.addEventListener("dispose",yt),b.__depthDisposeCallback=yt}b.__boundDepthTexture=vt}if(O.depthTexture&&!b.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,O)}else if(it){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]===void 0)b.__webglDepthbuffer[vt]=o.createRenderbuffer(),ft(b.__webglDepthbuffer[vt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,_t)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ft(b.__webglDepthbuffer,O,!1);else{const vt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,yt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(O,b,it){const vt=s.get(O);b!==void 0&&gt(vt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&It(O)}function Ct(O){const b=O.texture,it=s.get(O),vt=s.get(b);O.addEventListener("dispose",z);const yt=O.textures,_t=O.isWebGLCubeRenderTarget===!0,Qt=yt.length>1;if(Qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=b.version,h.memory.textures++),_t){it.__webglFramebuffer=[];for(let Ht=0;Ht<6;Ht++)if(b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer[Ht]=[];for(let Gt=0;Gt<b.mipmaps.length;Gt++)it.__webglFramebuffer[Ht][Gt]=o.createFramebuffer()}else it.__webglFramebuffer[Ht]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ht=0;Ht<b.mipmaps.length;Ht++)it.__webglFramebuffer[Ht]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Qt)for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const bt=s.get(yt[Ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Jt(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ht=0;Ht<yt.length;Ht++){const Gt=yt[Ht];it.__webglColorRenderbuffer[Ht]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ht]);const bt=f.convert(Gt.format,Gt.colorSpace),dt=f.convert(Gt.type),wt=N(Gt.internalFormat,bt,dt,Gt.colorSpace,O.isXRRenderTarget===!0),Yt=re(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Yt,wt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ht])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(it.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){a.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ne(o.TEXTURE_CUBE_MAP,b);for(let Ht=0;Ht<6;Ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)gt(it.__webglFramebuffer[Ht][Gt],O,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,Gt);else gt(it.__webglFramebuffer[Ht],O,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ht,0);y(b)&&g(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Qt){for(let Ht=0,Gt=yt.length;Ht<Gt;Ht++){const bt=yt[Ht],dt=s.get(bt);a.bindTexture(o.TEXTURE_2D,dt.__webglTexture),ne(o.TEXTURE_2D,bt),gt(it.__webglFramebuffer,O,bt,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,0),y(bt)&&g(o.TEXTURE_2D)}a.unbindTexture()}else{let Ht=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ht,vt.__webglTexture),ne(Ht,b),b.mipmaps&&b.mipmaps.length>0)for(let Gt=0;Gt<b.mipmaps.length;Gt++)gt(it.__webglFramebuffer[Gt],O,b,o.COLOR_ATTACHMENT0,Ht,Gt);else gt(it.__webglFramebuffer,O,b,o.COLOR_ATTACHMENT0,Ht,0);y(b)&&g(Ht),a.unbindTexture()}O.depthBuffer&&It(O)}function Nt(O){const b=O.textures;for(let it=0,vt=b.length;it<vt;it++){const yt=b[it];if(y(yt)){const _t=L(O),Qt=s.get(yt).__webglTexture;a.bindTexture(_t,Qt),g(_t),a.unbindTexture()}}}const Re=[],k=[];function an(O){if(O.samples>0){if(Jt(O)===!1){const b=O.textures,it=O.width,vt=O.height;let yt=o.COLOR_BUFFER_BIT;const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Qt=s.get(O),Ht=b.length>1;if(Ht)for(let Gt=0;Gt<b.length;Gt++)a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Gt=0;Gt<b.length;Gt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ht){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Gt]);const bt=s.get(b[Gt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,it,vt,0,0,it,vt,yt,o.NEAREST),m===!0&&(Re.length=0,k.length=0,Re.push(o.COLOR_ATTACHMENT0+Gt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Re.push(_t),k.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Re))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ht)for(let Gt=0;Gt<b.length;Gt++){a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.RENDERBUFFER,Qt.__webglColorRenderbuffer[Gt]);const bt=s.get(b[Gt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Gt,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const b=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function re(O){return Math.min(u.maxSamples,O.samples)}function Jt(O){const b=s.get(O);return O.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tt(O){const b=h.render.frame;S.get(O)!==b&&(S.set(O,b),O.update())}function _e(O,b){const it=O.colorSpace,vt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==lo&&it!==lr&&(Ue.getTransfer(it)===Fe?(vt!==Pi||yt!==ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),b}function Wt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(_.width=O.naturalWidth||O.width,_.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(_.width=O.displayWidth,_.height=O.displayHeight):(_.width=O.width,_.height=O.height),_}this.allocateTextureUnit=rt,this.resetTextureUnits=ct,this.setTexture2D=nt,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=Xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function BR(o,n){function a(s,u=lr){let f;const h=Ue.getTransfer(u);if(s===ba)return o.UNSIGNED_BYTE;if(s===Mp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Ep)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Kv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===jv)return o.BYTE;if(s===Qv)return o.SHORT;if(s===pl)return o.UNSIGNED_SHORT;if(s===yp)return o.INT;if(s===jr)return o.UNSIGNED_INT;if(s===Ma)return o.FLOAT;if(s===gl)return o.HALF_FLOAT;if(s===Jv)return o.ALPHA;if(s===$v)return o.RGB;if(s===Pi)return o.RGBA;if(s===tS)return o.LUMINANCE;if(s===eS)return o.LUMINANCE_ALPHA;if(s===eo)return o.DEPTH_COMPONENT;if(s===oo)return o.DEPTH_STENCIL;if(s===nS)return o.RED;if(s===Tp)return o.RED_INTEGER;if(s===iS)return o.RG;if(s===bp)return o.RG_INTEGER;if(s===Ap)return o.RGBA_INTEGER;if(s===fc||s===dc||s===hc||s===pc)if(h===Fe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===fc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===fc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===dc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qh||s===Wh||s===Zh||s===jh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===qh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Wh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Zh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Qh||s===Kh||s===Jh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Qh||s===Kh)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Jh)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===dp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===$h)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ep)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===np)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ip)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ap)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===op)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===up)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===cp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===dp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===mc||s===hp||s===pp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===mc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===aS||s===mp||s===gp||s===_p)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===mc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_p)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===so?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const FR={type:"move"};class Dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ul,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ul,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new lt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new lt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ul,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new lt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new lt),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,m=this._grip,_=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(_&&n.hand){h=!0;for(const A of n.hand.values()){const y=a.getJointPose(A,s),g=this._getHandJoint(_,A);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const S=_.joints["index-finger-tip"],p=_.joints["thumb-tip"],x=S.position.distanceTo(p.position),M=.02,E=.005;_.inputState.pinching&&x>M+E?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!_.inputState.pinching&&x<=M-E&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else m!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(FR)))}return d!==null&&(d.visible=u!==null),m!==null&&(m.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ul;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}const HR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GR=`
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

}`;class VR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const u=new Yn,f=n.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Ra({vertexShader:HR,fragmentShader:GR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ta(new xl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class XR extends co{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",m=1,_=null,S=null,p=null,x=null,M=null,E=null;const A=new VR,y=a.getContextAttributes();let g=null,L=null;const N=[],D=[],V=new qe;let B=null;const z=new Ti;z.viewport=new on;const P=new Ti;P.viewport=new on;const U=[z,P],R=new cT;let F=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=N[w];return W===void 0&&(W=new Dh,N[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=N[w];return W===void 0&&(W=new Dh,N[w]=W),W.getGripSpace()},this.getHand=function(w){let W=N[w];return W===void 0&&(W=new Dh,N[w]=W),W.getHandSpace()};function rt(w){const W=D.indexOf(w.inputSource);if(W===-1)return;const gt=N[W];gt!==void 0&&(gt.update(w.inputSource,w.frame,_||h),gt.dispatchEvent({type:w.type,data:w.inputSource}))}function et(){u.removeEventListener("select",rt),u.removeEventListener("selectstart",rt),u.removeEventListener("selectend",rt),u.removeEventListener("squeeze",rt),u.removeEventListener("squeezestart",rt),u.removeEventListener("squeezeend",rt),u.removeEventListener("end",et),u.removeEventListener("inputsourceschange",nt);for(let w=0;w<N.length;w++){const W=D[w];W!==null&&(D[w]=null,N[w].disconnect(W))}F=null,ct=null,A.reset(),n.setRenderTarget(g),M=null,x=null,p=null,u=null,L=null,ce.stop(),s.isPresenting=!1,n.setPixelRatio(B),n.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(w){_=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(g=n.getRenderTarget(),u.addEventListener("select",rt),u.addEventListener("selectstart",rt),u.addEventListener("selectend",rt),u.addEventListener("squeeze",rt),u.addEventListener("squeezestart",rt),u.addEventListener("squeezeend",rt),u.addEventListener("end",et),u.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await a.makeXRCompatible(),B=n.getPixelRatio(),n.getSize(V),u.enabledFeatures!==void 0&&u.enabledFeatures.includes("layers")){let gt=null,ft=null,Dt=null;y.depth&&(Dt=y.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,gt=y.stencil?oo:eo,ft=y.stencil?so:jr);const It={colorFormat:a.RGBA8,depthFormat:Dt,scaleFactor:f};p=new XRWebGLBinding(u,a),x=p.createProjectionLayer(It),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),L=new Qr(x.textureWidth,x.textureHeight,{format:Pi,type:ba,depthTexture:new vS(x.textureWidth,x.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:y.stencil,colorSpace:n.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const gt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,gt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Qr(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:ba,colorSpace:n.outputColorSpace,stencilBuffer:y.stencil})}L.isXRRenderTarget=!0,this.setFoveation(m),_=null,h=await u.requestReferenceSpace(d),ce.setContext(u),ce.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function nt(w){for(let W=0;W<w.removed.length;W++){const gt=w.removed[W],ft=D.indexOf(gt);ft>=0&&(D[ft]=null,N[ft].disconnect(gt))}for(let W=0;W<w.added.length;W++){const gt=w.added[W];let ft=D.indexOf(gt);if(ft===-1){for(let It=0;It<N.length;It++)if(It>=D.length){D.push(gt),ft=It;break}else if(D[It]===null){D[It]=gt,ft=It;break}if(ft===-1)break}const Dt=N[ft];Dt&&Dt.connect(gt)}}const H=new lt,J=new lt;function q(w,W,gt){H.setFromMatrixPosition(W.matrixWorld),J.setFromMatrixPosition(gt.matrixWorld);const ft=H.distanceTo(J),Dt=W.projectionMatrix.elements,It=gt.projectionMatrix.elements,Xt=Dt[14]/(Dt[10]-1),Ct=Dt[14]/(Dt[10]+1),Nt=(Dt[9]+1)/Dt[5],Re=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],an=(It[8]+1)/It[0],re=Xt*k,Jt=Xt*an,Tt=ft/(-k+an),_e=Tt*-k;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(_e),w.translateZ(Tt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Dt[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Wt=Xt+Tt,O=Ct+Tt,b=re-_e,it=Jt+(ft-_e),vt=Nt*Ct/O*Wt,yt=Re*Ct/O*Wt;w.projectionMatrix.makePerspective(b,it,vt,yt,Wt,O),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function St(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let W=w.near,gt=w.far;A.texture!==null&&(A.depthNear>0&&(W=A.depthNear),A.depthFar>0&&(gt=A.depthFar)),R.near=P.near=z.near=W,R.far=P.far=z.far=gt,(F!==R.near||ct!==R.far)&&(u.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,ct=R.far),z.layers.mask=w.layers.mask|2,P.layers.mask=w.layers.mask|4,R.layers.mask=z.layers.mask|P.layers.mask;const ft=w.parent,Dt=R.cameras;St(R,ft);for(let It=0;It<Dt.length;It++)St(Dt[It],ft);Dt.length===2?q(R,z,P):R.projectionMatrix.copy(z.projectionMatrix),xt(w,R,ft)};function xt(w,W,gt){gt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(gt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=ml*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(w){m=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)};let kt=null;function ne(w,W){if(S=W.getViewerPose(_||h),E=W,S!==null){const gt=S.views;M!==null&&(n.setRenderTargetFramebuffer(L,M.framebuffer),n.setRenderTarget(L));let ft=!1;gt.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let It=0;It<gt.length;It++){const Xt=gt[It];let Ct=null;if(M!==null)Ct=M.getViewport(Xt);else{const Re=p.getViewSubImage(x,Xt);Ct=Re.viewport,It===0&&(n.setRenderTargetTextures(L,Re.colorTexture,x.ignoreDepthValues?void 0:Re.depthStencilTexture),n.setRenderTarget(L))}let Nt=U[It];Nt===void 0&&(Nt=new Ti,Nt.layers.enable(It),Nt.viewport=new on,U[It]=Nt),Nt.matrix.fromArray(Xt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Xt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),It===0&&(R.matrix.copy(Nt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(Nt)}const Dt=u.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const It=p.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&A.init(n,It,u.renderState)}}for(let gt=0;gt<N.length;gt++){const ft=D[gt],Dt=N[gt];ft!==null&&Dt!==void 0&&Dt.update(ft,W,_||h)}kt&&kt(w,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),E=null}const ce=new SS;ce.setAnimationLoop(ne),this.setAnimationLoop=function(w){kt=w},this.dispose=function(){}}}const Vr=new Aa,kR=new mn;function YR(o,n){function a(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function s(y,g){g.color.getRGB(y.fogColor.value,pS(o)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function u(y,g,L,N,D){g.isMeshBasicMaterial||g.isMeshLambertMaterial?f(y,g):g.isMeshToonMaterial?(f(y,g),p(y,g)):g.isMeshPhongMaterial?(f(y,g),S(y,g)):g.isMeshStandardMaterial?(f(y,g),x(y,g),g.isMeshPhysicalMaterial&&M(y,g,D)):g.isMeshMatcapMaterial?(f(y,g),E(y,g)):g.isMeshDepthMaterial?f(y,g):g.isMeshDistanceMaterial?(f(y,g),A(y,g)):g.isMeshNormalMaterial?f(y,g):g.isLineBasicMaterial?(h(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?m(y,g,L,N):g.isSpriteMaterial?_(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function f(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,a(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,a(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,a(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Jn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,a(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Jn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,a(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,a(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,a(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const L=n.get(g),N=L.envMap,D=L.envMapRotation;N&&(y.envMap.value=N,Vr.copy(D),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),y.envMapRotation.value.setFromMatrix4(kR.makeRotationFromEuler(Vr)),y.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,a(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,a(g.aoMap,y.aoMapTransform))}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,a(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function m(y,g,L,N){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*L,y.scale.value=N*.5,g.map&&(y.map.value=g.map,a(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,a(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function _(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,a(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,a(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function S(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function p(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,a(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,a(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function M(y,g,L){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,a(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,a(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,a(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,a(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,a(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,a(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,a(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=L.texture,y.transmissionSamplerSize.value.set(L.width,L.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,a(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,a(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,a(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,a(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,a(g.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,g){g.matcap&&(y.matcap.value=g.matcap)}function A(y,g){const L=n.get(g).light;y.referencePosition.value.setFromMatrixPosition(L.matrixWorld),y.nearDistance.value=L.shadow.camera.near,y.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function qR(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,N){const D=N.program;s.uniformBlockBinding(L,D)}function _(L,N){let D=u[L.id];D===void 0&&(E(L),D=S(L),u[L.id]=D,L.addEventListener("dispose",y));const V=N.program;s.updateUBOMapping(L,V);const B=n.render.frame;f[L.id]!==B&&(x(L),f[L.id]=B)}function S(L){const N=p();L.__bindingPointIndex=N;const D=o.createBuffer(),V=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,V,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function p(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const N=u[L.id],D=L.uniforms,V=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let B=0,z=D.length;B<z;B++){const P=Array.isArray(D[B])?D[B]:[D[B]];for(let U=0,R=P.length;U<R;U++){const F=P[U];if(M(F,B,U,V)===!0){const ct=F.__offset,rt=Array.isArray(F.value)?F.value:[F.value];let et=0;for(let nt=0;nt<rt.length;nt++){const H=rt[nt],J=A(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,o.bufferSubData(o.UNIFORM_BUFFER,ct+et,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,et),et+=J.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ct,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,N,D,V){const B=L.value,z=N+"_"+D;if(V[z]===void 0)return typeof B=="number"||typeof B=="boolean"?V[z]=B:V[z]=B.clone(),!0;{const P=V[z];if(typeof B=="number"||typeof B=="boolean"){if(P!==B)return V[z]=B,!0}else if(P.equals(B)===!1)return P.copy(B),!0}return!1}function E(L){const N=L.uniforms;let D=0;const V=16;for(let z=0,P=N.length;z<P;z++){const U=Array.isArray(N[z])?N[z]:[N[z]];for(let R=0,F=U.length;R<F;R++){const ct=U[R],rt=Array.isArray(ct.value)?ct.value:[ct.value];for(let et=0,nt=rt.length;et<nt;et++){const H=rt[et],J=A(H),q=D%V,St=q%J.boundary,xt=q+St;D+=St,xt!==0&&V-xt<J.storage&&(D+=V-xt),ct.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=D,D+=J.storage}}}const B=D%V;return B>0&&(D+=V-B),L.__size=D,L.__cache={},this}function A(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function y(L){const N=L.target;N.removeEventListener("dispose",y);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[N.id]),delete u[N.id],delete f[N.id]}function g(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:m,update:_,dispose:g}}class WR{constructor(n={}){const{canvas:a=CE(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:_=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let y=null,g=null;const L=[],N=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=fr,this.toneMappingExposure=1;const D=this;let V=!1,B=0,z=0,P=null,U=-1,R=null;const F=new on,ct=new on;let rt=null;const et=new Oe(0);let nt=0,H=a.width,J=a.height,q=1,St=null,xt=null;const kt=new on(0,0,H,J),ne=new on(0,0,H,J);let ce=!1;const w=new _S;let W=!1,gt=!1;this.transmissionResolutionScale=1;const ft=new mn,Dt=new mn,It=new lt,Xt=new on,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Re(){return P===null?q:1}let k=s;function an(C,Q){return a.getContext(C,Q)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:_,powerPreference:S,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${xp}`),a.addEventListener("webglcontextlost",ht,!1),a.addEventListener("webglcontextrestored",Ut,!1),a.addEventListener("webglcontextcreationerror",zt,!1),k===null){const Q="webgl2";if(k=an(Q,C),k===null)throw an(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,Jt,Tt,_e,Wt,O,b,it,vt,yt,_t,Qt,Ht,Gt,bt,dt,wt,Yt,Zt,Et,$t,Ot,se,G;function At(){re=new nA(k),re.init(),Ot=new BR(k,re),Jt=new Qb(k,re,n,Ot),Tt=new PR(k,re),Jt.reverseDepthBuffer&&x&&Tt.buffers.depth.setReversed(!0),_e=new rA(k),Wt=new ER,O=new IR(k,re,Tt,Wt,Jt,Ot,_e),b=new Jb(D),it=new eA(D),vt=new dT(k),se=new Zb(k,vt),yt=new iA(k,vt,_e,se),_t=new oA(k,yt,vt,_e),Zt=new sA(k,Jt,O),dt=new Kb(Wt),Qt=new MR(D,b,it,re,Jt,se,dt),Ht=new YR(D,Wt),Gt=new bR,bt=new UR(re),Yt=new Wb(D,b,it,Tt,_t,M,m),wt=new OR(D,_t,Jt),G=new qR(k,_e,Jt,Tt),Et=new jb(k,re,_e),$t=new aA(k,re,_e),_e.programs=Qt.programs,D.capabilities=Jt,D.extensions=re,D.properties=Wt,D.renderLists=Gt,D.shadowMap=wt,D.state=Tt,D.info=_e}At();const ut=new XR(D,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(H,J,!1))},this.getSize=function(C){return C.set(H,J)},this.setSize=function(C,Q,st=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,J=Q,a.width=Math.floor(C*q),a.height=Math.floor(Q*q),st===!0&&(a.style.width=C+"px",a.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(H*q,J*q).floor()},this.setDrawingBufferSize=function(C,Q,st){H=C,J=Q,q=st,a.width=Math.floor(C*st),a.height=Math.floor(Q*st),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(kt)},this.setViewport=function(C,Q,st,ot){C.isVector4?kt.set(C.x,C.y,C.z,C.w):kt.set(C,Q,st,ot),Tt.viewport(F.copy(kt).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,Q,st,ot){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,Q,st,ot),Tt.scissor(ct.copy(ne).multiplyScalar(q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){Tt.setScissorTest(ce=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){xt=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(C=!0,Q=!0,st=!0){let ot=0;if(C){let K=!1;if(P!==null){const Rt=P.texture.format;K=Rt===Ap||Rt===bp||Rt===Tp}if(K){const Rt=P.texture.type,Pt=Rt===ba||Rt===jr||Rt===pl||Rt===so||Rt===Mp||Rt===Ep,Lt=Yt.getClearColor(),Ft=Yt.getClearAlpha(),ie=Lt.r,le=Lt.g,ee=Lt.b;Pt?(E[0]=ie,E[1]=le,E[2]=ee,E[3]=Ft,k.clearBufferuiv(k.COLOR,0,E)):(A[0]=ie,A[1]=le,A[2]=ee,A[3]=Ft,k.clearBufferiv(k.COLOR,0,A))}else ot|=k.COLOR_BUFFER_BIT}Q&&(ot|=k.DEPTH_BUFFER_BIT),st&&(ot|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",ht,!1),a.removeEventListener("webglcontextrestored",Ut,!1),a.removeEventListener("webglcontextcreationerror",zt,!1),Yt.dispose(),Gt.dispose(),bt.dispose(),Wt.dispose(),b.dispose(),it.dispose(),_t.dispose(),se.dispose(),G.dispose(),Qt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",yn),ut.removeEventListener("sessionend",pr),ti.stop()};function ht(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const C=_e.autoReset,Q=wt.enabled,st=wt.autoUpdate,ot=wt.needsUpdate,K=wt.type;At(),_e.autoReset=C,wt.enabled=Q,wt.autoUpdate=st,wt.needsUpdate=ot,wt.type=K}function zt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){const Q=C.target;Q.removeEventListener("dispose",oe),He(Q)}function He(C){ln(C),Wt.remove(C)}function ln(C){const Q=Wt.get(C).programs;Q!==void 0&&(Q.forEach(function(st){Qt.releaseProgram(st)}),C.isShaderMaterial&&Qt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,st,ot,K,Rt){Q===null&&(Q=Ct);const Pt=K.isMesh&&K.matrixWorld.determinant()<0,Lt=Ca(C,Q,st,ot,K);Tt.setMaterial(ot,Pt);let Ft=st.index,ie=1;if(ot.wireframe===!0){if(Ft=yt.getWireframeAttribute(st),Ft===void 0)return;ie=2}const le=st.drawRange,ee=st.attributes.position;let Ae=le.start*ie,we=(le.start+le.count)*ie;Rt!==null&&(Ae=Math.max(Ae,Rt.start*ie),we=Math.min(we,(Rt.start+Rt.count)*ie)),Ft!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Ft.count)):ee!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,ee.count));const We=we-Ae;if(We<0||We===1/0)return;se.setup(K,ot,Lt,st,Ft);let Xe,Se=Et;if(Ft!==null&&(Xe=vt.get(Ft),Se=$t,Se.setIndex(Xe)),K.isMesh)ot.wireframe===!0?(Tt.setLineWidth(ot.wireframeLinewidth*Re()),Se.setMode(k.LINES)):Se.setMode(k.TRIANGLES);else if(K.isLine){let Kt=ot.linewidth;Kt===void 0&&(Kt=1),Tt.setLineWidth(Kt*Re()),K.isLineSegments?Se.setMode(k.LINES):K.isLineLoop?Se.setMode(k.LINE_LOOP):Se.setMode(k.LINE_STRIP)}else K.isPoints?Se.setMode(k.POINTS):K.isSprite&&Se.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Se.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Kt=K._multiDrawStarts,Je=K._multiDrawCounts,Me=K._multiDrawCount,Mn=Ft?vt.get(Ft).bytesPerElement:1,Qe=Wt.get(ot).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Qe.setValue(k,"_gl_DrawID",zn),Se.render(Kt[zn]/Mn,Je[zn])}else if(K.isInstancedMesh)Se.renderInstances(Ae,We,K.count);else if(st.isInstancedBufferGeometry){const Kt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Je=Math.min(st.instanceCount,Kt);Se.renderInstances(Ae,We,Je)}else Se.render(Ae,We)};function ve(C,Q,st){C.transparent===!0&&C.side===$i&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,hi(C,Q,st),C.side=dr,C.needsUpdate=!0,hi(C,Q,st),C.side=$i):hi(C,Q,st)}this.compile=function(C,Q,st=null){st===null&&(st=C),g=bt.get(st),g.init(Q),N.push(g),st.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),C!==st&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();const ot=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Pt=0;Pt<Rt.length;Pt++){const Lt=Rt[Pt];ve(Lt,st,K),ot.add(Lt)}else ve(Rt,st,K),ot.add(Rt)}),N.pop(),g=null,ot},this.compileAsync=function(C,Q,st=null){const ot=this.compile(C,Q,st);return new Promise(K=>{function Rt(){if(ot.forEach(function(Pt){Wt.get(Pt).currentProgram.isReady()&&ot.delete(Pt)}),ot.size===0){K(C);return}setTimeout(Rt,10)}re.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ge=null;function rn(C){Ge&&Ge(C)}function yn(){ti.stop()}function pr(){ti.start()}const ti=new SS;ti.setAnimationLoop(rn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(C){Ge=C,ut.setAnimationLoop(C),C===null?ti.stop():ti.start()},ut.addEventListener("sessionstart",yn),ut.addEventListener("sessionend",pr),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Q),Q=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,Q,P),g=bt.get(C,N.length),g.init(Q),N.push(g),Dt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),w.setFromProjectionMatrix(Dt),gt=this.localClippingEnabled,W=dt.init(this.clippingPlanes,gt),y=Gt.get(C,L.length),y.init(),L.push(y),ut.enabled===!0&&ut.isPresenting===!0){const Rt=D.xr.getDepthSensingMesh();Rt!==null&&di(Rt,Q,-1/0,D.sortObjects)}di(C,Q,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(St,xt),Nt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Nt&&Yt.addToRenderList(y,C),this.info.render.frame++,W===!0&&dt.beginShadows();const st=g.state.shadowsArray;wt.render(st,C,Q),W===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=y.opaque,K=y.transmissive;if(g.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if(K.length>0)for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++){const Ft=Rt[Pt];Ve(ot,K,C,Ft)}Nt&&Yt.render(C);for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++){const Ft=Rt[Pt];Ke(y,C,Ft,Ft.viewport)}}else K.length>0&&Ve(ot,K,C,Q),Nt&&Yt.render(C),Ke(y,C,Q);P!==null&&z===0&&(O.updateMultisampleRenderTarget(P),O.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(D,C,Q),se.resetDefaultState(),U=-1,R=null,N.pop(),N.length>0?(g=N[N.length-1],W===!0&&dt.setGlobalState(D.clippingPlanes,g.state.camera)):g=null,L.pop(),L.length>0?y=L[L.length-1]:y=null};function di(C,Q,st,ot){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){ot&&Xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const Pt=_t.update(C),Lt=C.material;Lt.visible&&y.push(C,Pt,Lt,st,Xt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){const Pt=_t.update(C),Lt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xt.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Xt.copy(Pt.boundingSphere.center)),Xt.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Lt)){const Ft=Pt.groups;for(let ie=0,le=Ft.length;ie<le;ie++){const ee=Ft[ie],Ae=Lt[ee.materialIndex];Ae&&Ae.visible&&y.push(C,Pt,Ae,st,Xt.z,ee)}}else Lt.visible&&y.push(C,Pt,Lt,st,Xt.z,null)}}const Rt=C.children;for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++)di(Rt[Pt],Q,st,ot)}function Ke(C,Q,st,ot){const K=C.opaque,Rt=C.transmissive,Pt=C.transparent;g.setupLightsView(st),W===!0&&dt.setGlobalState(D.clippingPlanes,st),ot&&Tt.viewport(F.copy(ot)),K.length>0&&gn(K,Q,st),Rt.length>0&&gn(Rt,Q,st),Pt.length>0&&gn(Pt,Q,st),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ve(C,Q,st,ot){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ot.id]===void 0&&(g.state.transmissionRenderTarget[ot.id]=new Qr(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?gl:ba,minFilter:ur,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Rt=g.state.transmissionRenderTarget[ot.id],Pt=ot.viewport||F;Rt.setSize(Pt.z*D.transmissionResolutionScale,Pt.w*D.transmissionResolutionScale);const Lt=D.getRenderTarget();D.setRenderTarget(Rt),D.getClearColor(et),nt=D.getClearAlpha(),nt<1&&D.setClearColor(16777215,.5),D.clear(),Nt&&Yt.render(st);const Ft=D.toneMapping;D.toneMapping=fr;const ie=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),g.setupLightsView(ot),W===!0&&dt.setGlobalState(D.clippingPlanes,ot),gn(C,st,ot),O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ee=0,Ae=Q.length;ee<Ae;ee++){const we=Q[ee],We=we.object,Xe=we.geometry,Se=we.material,Kt=we.group;if(Se.side===$i&&We.layers.test(ot.layers)){const Je=Se.side;Se.side=Jn,Se.needsUpdate=!0,ei(We,st,ot,Xe,Se,Kt),Se.side=Je,Se.needsUpdate=!0,le=!0}}le===!0&&(O.updateMultisampleRenderTarget(Rt),O.updateRenderTargetMipmap(Rt))}D.setRenderTarget(Lt),D.setClearColor(et,nt),ie!==void 0&&(ot.viewport=ie),D.toneMapping=Ft}function gn(C,Q,st){const ot=Q.isScene===!0?Q.overrideMaterial:null;for(let K=0,Rt=C.length;K<Rt;K++){const Pt=C[K],Lt=Pt.object,Ft=Pt.geometry,ie=ot===null?Pt.material:ot,le=Pt.group;Lt.layers.test(st.layers)&&ei(Lt,Q,st,Ft,ie,le)}}function ei(C,Q,st,ot,K,Rt){C.onBeforeRender(D,Q,st,ot,K,Rt),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(D,Q,st,ot,C,Rt),K.transparent===!0&&K.side===$i&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,D.renderBufferDirect(st,Q,ot,K,C,Rt),K.side=dr,K.needsUpdate=!0,D.renderBufferDirect(st,Q,ot,K,C,Rt),K.side=$i):D.renderBufferDirect(st,Q,ot,K,C,Rt),C.onAfterRender(D,Q,st,ot,K,Rt)}function hi(C,Q,st){Q.isScene!==!0&&(Q=Ct);const ot=Wt.get(C),K=g.state.lights,Rt=g.state.shadowsArray,Pt=K.state.version,Lt=Qt.getParameters(C,K.state,Rt,Q,st),Ft=Qt.getProgramCacheKey(Lt);let ie=ot.programs;ot.environment=C.isMeshStandardMaterial?Q.environment:null,ot.fog=Q.fog,ot.envMap=(C.isMeshStandardMaterial?it:b).get(C.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",oe),ie=new Map,ot.programs=ie);let le=ie.get(Ft);if(le!==void 0){if(ot.currentProgram===le&&ot.lightsStateVersion===Pt)return mr(C,Lt),le}else Lt.uniforms=Qt.getUniforms(C),C.onBeforeCompile(Lt,D),le=Qt.acquireProgram(Lt,Ft),ie.set(Ft,le),ot.uniforms=Lt.uniforms;const ee=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ee.clippingPlanes=dt.uniform),mr(C,Lt),ot.needsLights=po(C),ot.lightsStateVersion=Pt,ot.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ot.currentProgram=le,ot.uniformsList=null,le}function Fi(C){if(C.uniformsList===null){const Q=C.currentProgram.getUniforms();C.uniformsList=gc.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function mr(C,Q){const st=Wt.get(C);st.outputColorSpace=Q.outputColorSpace,st.batching=Q.batching,st.batchingColor=Q.batchingColor,st.instancing=Q.instancing,st.instancingColor=Q.instancingColor,st.instancingMorph=Q.instancingMorph,st.skinning=Q.skinning,st.morphTargets=Q.morphTargets,st.morphNormals=Q.morphNormals,st.morphColors=Q.morphColors,st.morphTargetsCount=Q.morphTargetsCount,st.numClippingPlanes=Q.numClippingPlanes,st.numIntersection=Q.numClipIntersection,st.vertexAlphas=Q.vertexAlphas,st.vertexTangents=Q.vertexTangents,st.toneMapping=Q.toneMapping}function Ca(C,Q,st,ot,K){Q.isScene!==!0&&(Q=Ct),O.resetTextureUnits();const Rt=Q.fog,Pt=ot.isMeshStandardMaterial?Q.environment:null,Lt=P===null?D.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:lo,Ft=(ot.isMeshStandardMaterial?it:b).get(ot.envMap||Pt),ie=ot.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,le=!!st.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ee=!!st.morphAttributes.position,Ae=!!st.morphAttributes.normal,we=!!st.morphAttributes.color;let We=fr;ot.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(We=D.toneMapping);const Xe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Se=Xe!==void 0?Xe.length:0,Kt=Wt.get(ot),Je=g.state.lights;if(W===!0&&(gt===!0||C!==R)){const Rn=C===R&&ot.id===U;dt.setState(ot,C,Rn)}let Me=!1;ot.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Je.state.version||Kt.outputColorSpace!==Lt||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==Ft||ot.fog===!0&&Kt.fog!==Rt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==dt.numPlanes||Kt.numIntersection!==dt.numIntersection)||Kt.vertexAlphas!==ie||Kt.vertexTangents!==le||Kt.morphTargets!==ee||Kt.morphNormals!==Ae||Kt.morphColors!==we||Kt.toneMapping!==We||Kt.morphTargetsCount!==Se)&&(Me=!0):(Me=!0,Kt.__version=ot.version);let Mn=Kt.currentProgram;Me===!0&&(Mn=hi(ot,Q,K));let Qe=!1,zn=!1,wa=!1;const ke=Mn.getUniforms(),un=Kt.uniforms;if(Tt.useProgram(Mn.program)&&(Qe=!0,zn=!0,wa=!0),ot.id!==U&&(U=ot.id,zn=!0),Qe||R!==C){Tt.buffers.depth.getReversed()?(ft.copy(C.projectionMatrix),DE(ft),UE(ft),ke.setValue(k,"projectionMatrix",ft)):ke.setValue(k,"projectionMatrix",C.projectionMatrix),ke.setValue(k,"viewMatrix",C.matrixWorldInverse);const Cn=ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(k,It.setFromMatrixPosition(C.matrixWorld)),Jt.logarithmicDepthBuffer&&ke.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ke.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,zn=!0,wa=!0)}if(K.isSkinnedMesh){ke.setOptional(k,K,"bindMatrix"),ke.setOptional(k,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),ke.setValue(k,"boneTexture",Rn.boneTexture,O))}K.isBatchedMesh&&(ke.setOptional(k,K,"batchingTexture"),ke.setValue(k,"batchingTexture",K._matricesTexture,O),ke.setOptional(k,K,"batchingIdTexture"),ke.setValue(k,"batchingIdTexture",K._indirectTexture,O),ke.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&ke.setValue(k,"batchingColorTexture",K._colorsTexture,O));const _n=st.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Zt.update(K,st,Mn),(zn||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,ke.setValue(k,"receiveShadow",K.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(un.envMap.value=Ft,un.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&Q.environment!==null&&(un.envMapIntensity.value=Q.environmentIntensity),zn&&(ke.setValue(k,"toneMappingExposure",D.toneMappingExposure),Kt.needsLights&&yl(un,wa),Rt&&ot.fog===!0&&Ht.refreshFogUniforms(un,Rt),Ht.refreshMaterialUniforms(un,ot,q,J,g.state.transmissionRenderTarget[C.id]),gc.upload(k,Fi(Kt),un,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(gc.upload(k,Fi(Kt),un,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ke.setValue(k,"center",K.center),ke.setValue(k,"modelViewMatrix",K.modelViewMatrix),ke.setValue(k,"normalMatrix",K.normalMatrix),ke.setValue(k,"modelMatrix",K.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Rn=ot.uniformsGroups;for(let Cn=0,Kr=Rn.length;Cn<Kr;Cn++){const ea=Rn[Cn];G.update(ea,Mn),G.bind(ea,Mn)}}return Mn}function yl(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function po(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,Q,st){Wt.get(C.texture).__webglTexture=Q,Wt.get(C.depthTexture).__webglTexture=st;const ot=Wt.get(C);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=st===void 0,ot.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Q){const st=Wt.get(C);st.__webglFramebuffer=Q,st.__useDefaultFramebuffer=Q===void 0};const gr=k.createFramebuffer();this.setRenderTarget=function(C,Q=0,st=0){P=C,B=Q,z=st;let ot=!0,K=null,Rt=!1,Pt=!1;if(C){const Ft=Wt.get(C);if(Ft.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(k.FRAMEBUFFER,null),ot=!1;else if(Ft.__webglFramebuffer===void 0)O.setupRenderTarget(C);else if(Ft.__hasExternalTextures)O.rebindTextures(C,Wt.get(C.texture).__webglTexture,Wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ee=C.depthTexture;if(Ft.__boundDepthTexture!==ee){if(ee!==null&&Wt.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(C)}}const ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Pt=!0);const le=Wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[Q])?K=le[Q][st]:K=le[Q],Rt=!0):C.samples>0&&O.useMultisampledRTT(C)===!1?K=Wt.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?K=le[st]:K=le,F.copy(C.viewport),ct.copy(C.scissor),rt=C.scissorTest}else F.copy(kt).multiplyScalar(q).floor(),ct.copy(ne).multiplyScalar(q).floor(),rt=ce;if(st!==0&&(K=gr),Tt.bindFramebuffer(k.FRAMEBUFFER,K)&&ot&&Tt.drawBuffers(C,K),Tt.viewport(F),Tt.scissor(ct),Tt.setScissorTest(rt),Rt){const Ft=Wt.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft.__webglTexture,st)}else if(Pt){const Ft=Wt.get(C.texture),ie=Q;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,st,ie)}else if(C!==null&&st!==0){const Ft=Wt.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,st)}U=-1},this.readRenderTargetPixels=function(C,Q,st,ot,K,Rt,Pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt){Tt.bindFramebuffer(k.FRAMEBUFFER,Lt);try{const Ft=C.texture,ie=Ft.format,le=Ft.type;if(!Jt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-ot&&st>=0&&st<=C.height-K&&k.readPixels(Q,st,ot,K,Ot.convert(ie),Ot.convert(le),Rt)}finally{const Ft=P!==null?Wt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(C,Q,st,ot,K,Rt,Pt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Lt=Lt[Pt]),Lt){const Ft=C.texture,ie=Ft.format,le=Ft.type;if(!Jt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=C.width-ot&&st>=0&&st<=C.height-K){Tt.bindFramebuffer(k.FRAMEBUFFER,Lt);const ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,Rt.byteLength,k.STREAM_READ),k.readPixels(Q,st,ot,K,Ot.convert(ie),Ot.convert(le),0);const Ae=P!==null?Wt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,Ae);const we=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wE(k,we,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Rt),k.deleteBuffer(ee),k.deleteSync(we),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Q=null,st=0){C.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1]);const ot=Math.pow(2,-st),K=Math.floor(C.image.width*ot),Rt=Math.floor(C.image.height*ot),Pt=Q!==null?Q.x:0,Lt=Q!==null?Q.y:0;O.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,st,0,0,Pt,Lt,K,Rt),Tt.unbindTexture()};const bc=k.createFramebuffer(),Ml=k.createFramebuffer();this.copyTextureToTexture=function(C,Q,st=null,ot=null,K=0,Rt=null){C.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,C=arguments[1],Q=arguments[2],Rt=arguments[3]||0,st=null),Rt===null&&(K!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=K,K=0):Rt=0);let Pt,Lt,Ft,ie,le,ee,Ae,we,We;const Xe=C.isCompressedTexture?C.mipmaps[Rt]:C.image;if(st!==null)Pt=st.max.x-st.min.x,Lt=st.max.y-st.min.y,Ft=st.isBox3?st.max.z-st.min.z:1,ie=st.min.x,le=st.min.y,ee=st.isBox3?st.min.z:0;else{const _n=Math.pow(2,-K);Pt=Math.floor(Xe.width*_n),Lt=Math.floor(Xe.height*_n),C.isDataArrayTexture?Ft=Xe.depth:C.isData3DTexture?Ft=Math.floor(Xe.depth*_n):Ft=1,ie=0,le=0,ee=0}ot!==null?(Ae=ot.x,we=ot.y,We=ot.z):(Ae=0,we=0,We=0);const Se=Ot.convert(Q.format),Kt=Ot.convert(Q.type);let Je;Q.isData3DTexture?(O.setTexture3D(Q,0),Je=k.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(O.setTexture2DArray(Q,0),Je=k.TEXTURE_2D_ARRAY):(O.setTexture2D(Q,0),Je=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);const Me=k.getParameter(k.UNPACK_ROW_LENGTH),Mn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Qe=k.getParameter(k.UNPACK_SKIP_PIXELS),zn=k.getParameter(k.UNPACK_SKIP_ROWS),wa=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Xe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ie),k.pixelStorei(k.UNPACK_SKIP_ROWS,le),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ee);const ke=C.isDataArrayTexture||C.isData3DTexture,un=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){const _n=Wt.get(C),Rn=Wt.get(Q),Cn=Wt.get(_n.__renderTarget),Kr=Wt.get(Rn.__renderTarget);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let ea=0;ea<Ft;ea++)ke&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(C).__webglTexture,K,ee+ea),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(Q).__webglTexture,Rt,We+ea)),k.blitFramebuffer(ie,le,Pt,Lt,Ae,we,Pt,Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Wt.has(C)){const _n=Wt.get(C),Rn=Wt.get(Q);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,bc),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ml);for(let Cn=0;Cn<Ft;Cn++)ke?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_n.__webglTexture,K,ee+Cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_n.__webglTexture,K),un?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,Rt,We+Cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,Rt),K!==0?k.blitFramebuffer(ie,le,Pt,Lt,Ae,we,Pt,Lt,k.COLOR_BUFFER_BIT,k.NEAREST):un?k.copyTexSubImage3D(Je,Rt,Ae,we,We+Cn,ie,le,Pt,Lt):k.copyTexSubImage2D(Je,Rt,Ae,we,ie,le,Pt,Lt);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else un?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Kt,Xe.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Xe.data):k.texSubImage3D(Je,Rt,Ae,we,We,Pt,Lt,Ft,Se,Kt,Xe):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Pt,Lt,Se,Kt,Xe.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Xe.width,Xe.height,Se,Xe.data):k.texSubImage2D(k.TEXTURE_2D,Rt,Ae,we,Pt,Lt,Se,Kt,Xe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Me),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),k.pixelStorei(k.UNPACK_SKIP_ROWS,zn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,wa),Rt===0&&Q.generateMipmaps&&k.generateMipmap(Je),Tt.unbindTexture()},this.copyTextureToTexture3D=function(C,Q,st=null,ot=null,K=0){return C.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,ot=arguments[1]||null,C=arguments[2],Q=arguments[3],K=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Q,st,ot,K)},this.initRenderTarget=function(C){Wt.get(C).__webglFramebuffer===void 0&&O.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?O.setTextureCube(C,0):C.isData3DTexture?O.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?O.setTexture2DArray(C,0):O.setTexture2D(C,0),Tt.unbindTexture()},this.resetState=function(){B=0,z=0,P=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ue._getUnpackColorSpace()}}function ZR(o,n){const a=o.length;if(a===0)return[];const s=Math.PI*(3-Math.sqrt(5)),h=4*Math.PI*n*n*1.22/Math.max(a,24),d=Math.min(2.65,Math.max(.95,Math.sqrt(h))),m=new Array(a);for(let _=0;_<a;_+=1){const p=1-2*((_+.5)/a),x=Math.sqrt(Math.max(0,1-p*p)),M=s*_,E=Math.cos(M)*x,A=Math.sin(M)*x,y=Math.sin((_+1)*12.9898)*43758.5453,g=y-Math.floor(y),L=n*(1.0015+g*.004),N=Math.min(2.1,Math.max(.48,o[_]||1)),D=d*Math.sqrt(N),V=d/Math.sqrt(N);m[_]={x:E*L,y:p*L,z:A*L,planeWidth:D,planeHeight:V,surfaceRadius:L}}return m}const Vv=new Set(["11"]);function TS(o){return Number.isFinite(o.aspectRatio)&&o.aspectRatio>0?o.aspectRatio:1}function jR(o,n,a,s,u){var g,L;const f=o.length,h=u?[1.52,.72,1.02,.64,1.2]:[1.58,.72,1.04,.64,1.24],d=h.length,m=Array.from({length:f+1},()=>Array(d).fill(1/0)),_=Array.from({length:f+1},()=>Array(d).fill(-1)),S=Array.from({length:f+1},()=>Array(d).fill(-1)),p=Array.from({length:f+1},()=>Array(d).fill(s)),x=u?8:10,M=s*.38;m[0][0]=0;for(let N=0;N<f;N+=1)for(let D=0;D<d;D+=1){if(!Number.isFinite(m[N][D]))continue;const V=s*h[D],B=(D+1)%d;let z=0;for(let P=N;P<Math.min(f,N+x);P+=1){const U=Vv.has(o[P].month)&&((g=o[P-1])==null?void 0:g.month)!==o[P].month;if(P>N&&U)break;z+=TS(o[P]);const R=P-N+1,F=(n-a*(R-1))/z;if(F<M)break;if(Vv.has(o[N].month)&&((L=o[P+1])==null?void 0:L.month)===o[N].month)continue;const rt=Math.log(F/V);let et=rt*rt;(F<s*.45||F>s*1.9)&&(et+=.5);const nt=m[N][D]+et;nt<m[P+1][B]&&(m[P+1][B]=nt,_[P+1][B]=N,S[P+1][B]=D,p[P+1][B]=F)}}let E=0;for(let N=1;N<d;N+=1)m[f][N]<m[f][E]&&(E=N);const A=[];let y=f;for(;y>0;){const N=_[y][E],D=S[y][E];if(N<0||D<0){A.unshift({start:y-1,end:y,height:s}),y-=1,E=0;continue}A.unshift({start:N,end:y,height:p[y][E]}),y=N,E=D}return A}function _c(o,n){if(o.length===0)return{items:[],totalHeight:0};const a=Math.max(320,n),s=a<760,u=a>=1180?Math.min(112,Math.max(72,a*.065)):s?10:40,f=s?64:Math.max(144,u+60),h=s?72:f,d=Math.max(160,a-f-h),m=s?4:8,_=s?88:92,S=s?Math.min(190,Math.max(160,a*.47)):a>=1180?Math.min(340,Math.max(270,a*.22)):240,p=jR(o,d,m,S,s),x=[];let M=_;for(const E of p){let A=f;for(let y=E.start;y<E.end;y+=1){const g=o[y],L=E.height*TS(g),N=L/d;x.push({photo:g,x:A,y:M,width:L,height:E.height,tier:N>.55?"L":N<.24?"S":"M"}),A+=L+m}M+=E.height+m}return{items:x,totalHeight:M-m+(s?48:72)}}const Uh=5.2,Nh=1e3,QR=900,Ki=256,cc=16,KR=`
  attribute vec3 aStartPosition;
  attribute vec3 aEndPosition;
  attribute vec4 aStartQuaternion;
  attribute vec4 aEndQuaternion;
  attribute vec2 aStartScale;
  attribute vec2 aEndScale;
  attribute vec2 aSphereSize;
  attribute float aSurfaceRadius;
  attribute vec4 aAtlasUv;
  attribute float aDelay;

  uniform float uElapsed;
  uniform float uDuration;
  uniform float uMaxDelay;
  uniform float uMorphFrom;
  uniform float uMorphTo;

  varying vec2 vAtlasUv;
  varying float vViewDepth;

  vec3 rotateByQuaternion(vec3 value, vec4 quaternion) {
    return value + 2.0 * cross(quaternion.xyz, cross(quaternion.xyz, value) + quaternion.w * value);
  }

  void main() {
    float rawProgress = clamp(
      (uElapsed - aDelay) / max(1.0, uDuration - uMaxDelay),
      0.0,
      1.0
    );
    float progress = rawProgress < 0.5
      ? 4.0 * rawProgress * rawProgress * rawProgress
      : 1.0 - pow(-2.0 * rawProgress + 2.0, 3.0) / 2.0;

    float direction = dot(aStartQuaternion, aEndQuaternion) < 0.0 ? -1.0 : 1.0;
    vec4 rotation = normalize(mix(aStartQuaternion, aEndQuaternion * direction, progress));
    vec2 scale = mix(aStartScale, aEndScale, progress);
    float morph = mix(uMorphFrom, uMorphTo, progress);

    vec2 tangent = vec2(position.x, position.y) * aSphereSize / aSurfaceRadius;
    float angle = length(tangent);
    float sinOverAngle = angle > 0.000001 ? sin(angle) / angle : 1.0;
    vec3 curvedPosition = vec3(
      aSurfaceRadius * tangent.x * sinOverAngle,
      aSurfaceRadius * tangent.y * sinOverAngle,
      aSurfaceRadius * (cos(angle) - 1.0)
    );
    vec3 flatPosition = vec3(position.xy * aSphereSize, 0.0);
    vec3 localPosition = mix(curvedPosition, flatPosition, morph) * vec3(scale, 1.0);
    vec3 transformed = mix(aStartPosition, aEndPosition, progress)
      + rotateByQuaternion(localPosition, rotation);

    vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
    vec4 viewPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * viewPosition;
    vViewDepth = -viewPosition.z;
    vAtlasUv = aAtlasUv.xy + uv * aAtlasUv.zw;
  }
`,JR=`
  uniform sampler2D uAtlas;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec2 vAtlasUv;
  varying float vViewDepth;

  void main() {
    vec4 photo = texture2D(uAtlas, vAtlasUv);
    float fogAmount = smoothstep(uFogNear, uFogFar, vViewDepth);
    gl_FragColor = vec4(mix(photo.rgb, uFogColor, fogAmount), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Xv(o,n){const a=hl.degToRad(n)/2,s=Math.tan(a),u=6.9,f=7,h=u/s,d=f/(s*Math.max(.45,o));return Math.max(h,d)}function kv(o,n,a,s){const f=2*s.position.z*Math.tan(hl.degToRad(s.fov)/2)/Math.max(1,a),h=o.left+o.width/2,d=o.top+o.height/2;return{x:(h-n/2)*f,y:-(d-a/2)*f,w:Math.max(.05,o.width*f),h:Math.max(.05,o.height*f)}}function $R({photos:o,filteredPhotos:n,mode:a,onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d}){const m=Mt.useRef(null),_=Mt.useRef(a);_.current=a;const S=Mt.useRef({onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d});S.current={onUnfold:s,onUnfoldComplete:u,onFoldComplete:f,onWallFadeChange:h,getVisibleWallRects:d};const p=Mt.useRef(n);p.current=n;const x=Mt.useRef(null);return Mt.useEffect(()=>{const M=m.current;if(!M)return;M.style.opacity="1",M.style.transform="scale(1)";const E=new eT;E.background=new Oe("#F5F4F0");const A=window.innerWidth,y=window.innerHeight,g=42,L=new Ti(g,A/Math.max(1,y),.1,100);L.position.set(0,0,Xv(A/Math.max(1,y),g));const N=new WR({antialias:!0,alpha:!1,powerPreference:"high-performance"});N.setPixelRatio(Math.min(window.devicePixelRatio||1,A<760?1.5:2)),N.setSize(A,y),N.outputColorSpace=Kn,M.appendChild(N.domElement);const D=new ul;E.add(D);let V=[],B=null,z=null,P=null,U=!1,R=0,F=0,ct=Nh,rt=0;const et=new Set,nt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=()=>{if(!B)return;const bt=L.position.z;B.material.uniforms.uFogNear.value=bt-.5,B.material.uniforms.uFogFar.value=bt+Uh*1.9},J=(bt,dt)=>{const wt=()=>{if(dt!==R)return;const Zt=_c(bt,window.innerWidth).items.filter(Et=>Et.y<window.innerHeight+240).slice(0,20);for(const Et of Zt){const $t=Et.photo.urls.wall;if(et.has($t))continue;et.add($t);const Ot=new Image;Ot.decoding="async",Ot.src=$t,Ot.decode().catch(()=>{})}};"requestIdleCallback"in window?window.requestIdleCallback(wt,{timeout:1200}):globalThis.setTimeout(wt,400)},q=()=>{B&&(D.remove(B),B.geometry.dispose(),B.material.dispose(),P==null||P.dispose(),B=null,P=null,z=null,V=[])},St=bt=>{R+=1;const dt=R;q();const wt=ZR(bt.map(di=>di.aspectRatio),Uh),Yt=bt.length,Zt=Math.max(1,Math.ceil(Yt/cc)),Et=document.createElement("canvas");Et.width=cc*Ki,Et.height=Zt*Ki;const $t=Et.getContext("2d");if(!$t)return;$t.fillStyle="#EAE8E1",$t.fillRect(0,0,Et.width,Et.height);const Ot=new rT(Et);Ot.colorSpace=Kn,Ot.minFilter=ur,Ot.magFilter=zi,P=Ot;const se=new xl(1,1,10,10),G=new uT;G.setIndex(se.getIndex()),G.setAttribute("position",se.getAttribute("position")),G.setAttribute("uv",se.getAttribute("uv")),G.instanceCount=Yt;const At=(di,Ke)=>{const Ve=new nT(new Float32Array(Yt*Ke),Ke);return G.setAttribute(di,Ve),Ve},ut=At("aStartPosition",3),ht=At("aEndPosition",3),Ut=At("aStartQuaternion",4),zt=At("aEndQuaternion",4),oe=At("aStartScale",2),He=At("aEndScale",2),ln=At("aSphereSize",2),ve=At("aSurfaceRadius",1),Ge=At("aAtlasUv",4),rn=At("aDelay",1);z={startPosition:ut,endPosition:ht,startQuaternion:Ut,endQuaternion:zt,startScale:oe,endScale:He,delay:rn};const yn=new Ra({vertexShader:KR,fragmentShader:JR,uniforms:{uElapsed:{value:0},uDuration:{value:Nh},uMaxDelay:{value:120},uMorphFrom:{value:0},uMorphTo:{value:0},uAtlas:{value:Ot},uFogColor:{value:new Oe("#F5F4F0")},uFogNear:{value:L.position.z-.5},uFogFar:{value:L.position.z+Uh*1.9}},side:$i,transparent:!1,depthWrite:!0,depthTest:!0}),pr=new lt,ti=new $n;V=bt.map((di,Ke)=>{const Ve=wt[Ke];ti.position.set(Ve.x,Ve.y,Ve.z),pr.set(Ve.x*2,Ve.y*2,Ve.z*2),ti.lookAt(pr);const gn=ti.quaternion.clone();ut.setXYZ(Ke,Ve.x,Ve.y,Ve.z),ht.setXYZ(Ke,Ve.x,Ve.y,Ve.z),Ut.setXYZW(Ke,gn.x,gn.y,gn.z,gn.w),zt.setXYZW(Ke,gn.x,gn.y,gn.z,gn.w),oe.setXY(Ke,1,1),He.setXY(Ke,1,1),ln.setXY(Ke,Ve.planeWidth,Ve.planeHeight),ve.setX(Ke,Ve.surfaceRadius),rn.setX(Ke,0);const ei=Ke%cc,hi=Math.floor(Ke/cc),Fi=(Ki-2)/Et.width,mr=(Ki-2)/Et.height;Ge.setXYZW(Ke,(ei*Ki+1)/Et.width,1-((hi+1)*Ki-1)/Et.height,Fi,mr);const Ca=new Image;return Ca.decoding="async",Ca.onload=()=>{dt===R&&($t.drawImage(Ca,ei*Ki,hi*Ki,Ki,Ki),U=!0)},Ca.src=di.urls.sphere,{photo:di,spherePoint:Ve,sphereQuat:gn}}),B=new ta(G,yn),B.frustumCulled=!1,D.add(B),H(),J(p.current,dt)};let xt=.08,kt=0,ne=0,ce=.0012,w=!1,W=null,gt=0,ft=0,Dt=0,It=0,Xt=0,Ct=performance.now(),Nt=0;const Re=()=>{if(z)for(const bt of Object.values(z))bt.needsUpdate=!0},k=()=>{if(_.current!=="sphere"||!B||!z)return;const bt=window.innerWidth,dt=window.innerHeight,wt=_c(p.current,bt),Yt=new Map;for(const Ot of wt.items)Yt.set(Ot.photo.id,Ot);const Zt=S.current.getVisibleWallRects(),Et=D.quaternion.clone().invert(),$t=new lt;for(let Ot=0;Ot<V.length;Ot+=1){const se=V[Ot],G=se.spherePoint,At=Yt.get(se.photo.id);z.startPosition.setXYZ(Ot,G.x,G.y,G.z),z.startQuaternion.setXYZW(Ot,se.sphereQuat.x,se.sphereQuat.y,se.sphereQuat.z,se.sphereQuat.w),z.startScale.setXY(Ot,1,1),z.endQuaternion.setXYZW(Ot,Et.x,Et.y,Et.z,Et.w);const ht=Zt.get(se.photo.id)??(At?{left:At.x,top:At.y,width:At.width,height:At.height}:{left:bt*.5-60,top:dt+600,width:120,height:120}),Ut=ht.top<dt+180&&ht.top+ht.height>-180,zt=kv(ht,bt,dt,L);$t.set(zt.x,zt.y,0).applyQuaternion(Et),z.endPosition.setXYZ(Ot,$t.x,$t.y,$t.z),z.endScale.setXY(Ot,zt.w/G.planeWidth,zt.h/G.planeHeight),z.delay.setX(Ot,Ut&&At?Math.min(120,Math.max(0,ht.top)/Math.max(1,dt)*110):40+Ot%7*12)}Re(),ct=nt?1:Nh,B.material.uniforms.uDuration.value=ct,B.material.uniforms.uMaxDelay.value=120,B.material.uniforms.uMorphFrom.value=0,B.material.uniforms.uMorphTo.value=1,B.material.uniforms.uElapsed.value=0,F=performance.now(),_.current="unfolding",M.style.opacity="1",S.current.onWallFadeChange(0),S.current.onUnfold(),Jt()},an=()=>{if(_.current!=="folding"||!B||!z)return;const bt=window.innerWidth,dt=window.innerHeight,wt=S.current.getVisibleWallRects(),Yt=_c(p.current,bt),Zt=new Map;for(const Ot of Yt.items)Zt.set(Ot.photo.id,Ot);xt=.08,kt=0,ne=0,ce=.0012,D.rotation.set(xt,kt,0),D.updateMatrixWorld(!0);const Et=D.quaternion.clone().invert(),$t=new lt;for(let Ot=0;Ot<V.length;Ot+=1){const se=V[Ot],G=se.spherePoint,At=wt.get(se.photo.id),ut=Zt.get(se.photo.id),ht=At??(ut?{left:ut.x,top:ut.y-window.scrollY,width:ut.width,height:ut.height}:{left:bt*.5-60,top:dt+600,width:120,height:120}),Ut=kv(ht,bt,dt,L);$t.set(Ut.x,Ut.y,0).applyQuaternion(Et),z.startPosition.setXYZ(Ot,$t.x,$t.y,$t.z),z.startScale.setXY(Ot,Ut.w/G.planeWidth,Ut.h/G.planeHeight);const zt=ht.top<dt+180&&ht.top+ht.height>-180;z.delay.setX(Ot,zt?Math.min(110,Math.max(0,ht.top)/Math.max(1,dt)*90):40+Ot%7*10),z.startQuaternion.setXYZW(Ot,Et.x,Et.y,Et.z,Et.w),z.endPosition.setXYZ(Ot,G.x,G.y,G.z),z.endQuaternion.setXYZW(Ot,se.sphereQuat.x,se.sphereQuat.y,se.sphereQuat.z,se.sphereQuat.w),z.endScale.setXY(Ot,1,1)}Re(),ct=nt?1:QR,B.material.uniforms.uDuration.value=ct,B.material.uniforms.uMaxDelay.value=110,B.material.uniforms.uMorphFrom.value=1,B.material.uniforms.uMorphTo.value=0,B.material.uniforms.uElapsed.value=0,F=performance.now(),M.style.opacity="1",Jt()},re=bt=>{const dt=_.current;if(dt==="wall"||!B){rt=0;return}const wt=hl.clamp((bt-Ct)/(1e3/60),.25,3);if(Ct=bt,dt==="sphere"){if(!w){const Yt=Math.pow(.93,wt);xt+=ne*wt,kt+=ce*wt,ne*=Yt,ce=ce*Yt+.0011*(1-Yt),xt=hl.clamp(xt,-.75,.75)}D.rotation.set(xt,kt,0),U&&P&&(P.needsUpdate=!0,U=!1)}else{const Yt=bt-F,Zt=Math.min(1,Yt/ct);if(B.material.uniforms.uElapsed.value=Yt,dt==="unfolding"){const Et=Zt>.88?(Zt-.88)/.12:0;S.current.onWallFadeChange(Math.min(1,Et))}else if(dt==="folding"){const Et=Zt<.14?1-Zt/.14:0;S.current.onWallFadeChange(Math.max(0,Et))}if(Zt>=1){dt==="unfolding"?(S.current.onWallFadeChange(1),M.style.opacity="0",S.current.onUnfoldComplete()):dt==="folding"&&(S.current.onWallFadeChange(0),M.style.opacity="1",S.current.onFoldComplete()),rt=0;return}}N.render(E,L),rt=requestAnimationFrame(re)};function Jt(){Ct=performance.now(),rt||(rt=requestAnimationFrame(re))}x.current={startUnfold:k,startFold:an,resumeLoop:Jt,rebuildPhotos:St};const Tt=N.domElement,_e=()=>{var bt;W!==null&&((bt=Tt.hasPointerCapture)!=null&&bt.call(Tt,W))&&Tt.releasePointerCapture(W)},Wt=()=>{_e(),w=!1,W=null,gt=0},O=bt=>{var dt;_.current!=="sphere"||w||bt.button!==0||(w=!0,W=bt.pointerId,gt=0,ft=performance.now(),Dt=bt.clientX,It=bt.clientY,ne=0,ce=0,(dt=Tt.setPointerCapture)==null||dt.call(Tt,bt.pointerId))},b=bt=>{if(!w||bt.pointerId!==W||_.current!=="sphere")return;const dt=bt.clientX-Dt,wt=bt.clientY-It;gt+=Math.hypot(dt,wt),Dt=bt.clientX,It=bt.clientY,kt+=dt*.0055,xt=hl.clamp(xt+wt*.0045,-.75,.75),ce=dt*.0038,ne=wt*.003},it=bt=>{if(!w||bt.pointerId!==W)return;const dt=performance.now()-ft,wt=gt<=7&&dt<380;Wt(),_.current==="sphere"&&wt&&k()},vt=bt=>{!w||bt&&bt.pointerId!==W||Wt()},yt=()=>vt(null),_t=bt=>{if(_.current!=="sphere"||(bt.preventDefault(),bt.deltaY<=6))return;const dt=performance.now();dt-Nt>400&&(Nt=dt,k())},Qt=bt=>{_.current==="sphere"&&bt.touches.length===1&&(Xt=bt.touches[0].clientY)},Ht=bt=>{_.current==="sphere"&&bt.touches.length===1&&(bt.preventDefault(),Xt-bt.touches[0].clientY>46&&k())},Gt=()=>{const bt=window.innerWidth,dt=window.innerHeight,wt=bt/Math.max(1,dt);L.aspect=wt,L.position.z=Xv(wt,g),L.updateProjectionMatrix(),N.setPixelRatio(Math.min(window.devicePixelRatio||1,bt<760?1.5:2)),N.setSize(bt,dt),H(),_.current!=="wall"&&N.render(E,L)};return Tt.addEventListener("pointerdown",O),window.addEventListener("pointermove",b),window.addEventListener("pointerup",it),window.addEventListener("pointercancel",vt),Tt.addEventListener("lostpointercapture",vt),window.addEventListener("blur",yt),window.addEventListener("wheel",_t,{passive:!1}),Tt.addEventListener("touchstart",Qt,{passive:!0}),Tt.addEventListener("touchmove",Ht,{passive:!1}),window.addEventListener("resize",Gt),Jt(),()=>{R+=1,rt&&cancelAnimationFrame(rt),Wt(),Tt.removeEventListener("pointerdown",O),window.removeEventListener("pointermove",b),window.removeEventListener("pointerup",it),window.removeEventListener("pointercancel",vt),Tt.removeEventListener("lostpointercapture",vt),window.removeEventListener("blur",yt),window.removeEventListener("wheel",_t),Tt.removeEventListener("touchstart",Qt),Tt.removeEventListener("touchmove",Ht),window.removeEventListener("resize",Gt),q(),et.clear(),N.dispose(),Tt.remove(),x.current=null}},[]),Mt.useEffect(()=>{var M;(M=x.current)==null||M.rebuildPhotos(o)},[o]),Mt.useEffect(()=>{var M,E;a==="folding"&&((M=x.current)==null||M.startFold()),a==="sphere"&&((E=x.current)==null||E.resumeLoop())},[a]),me.jsx("div",{ref:m,className:"sphere-interaction",role:"button",tabIndex:a==="sphere"?0:-1,inert:a!=="sphere","aria-hidden":a!=="sphere","aria-label":"展开照片墙",onKeyDown:M=>{var E;a!=="sphere"||M.repeat||M.key!=="Enter"&&M.key!==" "||(M.preventDefault(),(E=x.current)==null||E.startUnfold())},style:{position:"fixed",inset:0,zIndex:a==="sphere"?10:5,pointerEvents:a==="sphere"?"auto":"none",transition:"none",cursor:a==="sphere"?"grab":"default"}})}function Yv(o,n,a,s,u){const f=[...n],h=Math.max(0,document.documentElement.scrollHeight-s);if(a<=0&&f.length>0)return f[0];if(h>0&&a>=h-1&&f.length>0)return f.at(-1);const d=a+s*.4;let m=1/0,_=[];for(const p of o){if(!n.has(p.photo.month))continue;const x=d<p.y?p.y-d:d>p.y+p.height?d-p.y-p.height:0;x<m-.5?(m=x,_=[p]):x<=m+.5&&_.push(p)}return _.length===0?null:(u===1?_.at(-1):_[0]).photo.month}const t2=Mt.forwardRef(function({photos:n,months:a,visible:s,interactive:u,zoomedPhotoId:f,onSelectPhoto:h,onRequestFold:d,onActiveMonthChange:m},_){const S=Mt.useRef(null),p=Mt.useRef(0),x=Mt.useRef(null),[M,E]=Mt.useState(()=>({width:typeof window<"u"?window.innerWidth:1440,height:typeof window<"u"?window.innerHeight:900})),[A,y]=Mt.useState(0),g=Mt.useRef(0),L=Mt.useRef(null),N=Mt.useRef(null),D=Mt.useRef(1),V=Mt.useRef(0);Mt.useEffect(()=>{const et=()=>{E({width:window.innerWidth,height:window.innerHeight})};return window.addEventListener("resize",et),()=>window.removeEventListener("resize",et)},[]),Mt.useEffect(()=>{if(!s)return;let et=0;const nt=()=>{et=0;const J=window.scrollY;J!==V.current&&(D.current=J>V.current?1:-1,V.current=J),y(J)},H=()=>{et||(et=requestAnimationFrame(nt))};return y(window.scrollY),window.addEventListener("scroll",H,{passive:!0}),()=>{window.removeEventListener("scroll",H),et&&cancelAnimationFrame(et)}},[s]),Mt.useEffect(()=>{const et=()=>{N.current=null},nt=H=>{if(H.defaultPrevented||H.altKey||H.ctrlKey||H.metaKey)return;const J=H.target;J instanceof HTMLElement&&(J.isContentEditable||J.closest("input, textarea, select")||H.key===" "&&J.closest('button, [role="button"]'))||["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(H.key)&&et()};return window.addEventListener("wheel",et,{passive:!0}),window.addEventListener("pointerdown",et,{passive:!0}),window.addEventListener("keydown",nt),()=>{window.removeEventListener("wheel",et),window.removeEventListener("pointerdown",et),window.removeEventListener("keydown",nt)}},[]),Mt.useEffect(()=>{if(!s)return;const et=nt=>{f||p.current<.95||(window.scrollY<=1&&nt.deltaY<0?(g.current+=Math.abs(nt.deltaY),L.current&&window.clearTimeout(L.current),L.current=window.setTimeout(()=>{g.current=0},260),g.current>240&&(g.current=0,d())):g.current=0)};return window.addEventListener("wheel",et,{passive:!0}),()=>{window.removeEventListener("wheel",et),L.current&&window.clearTimeout(L.current)}},[s,f,d]);const B=Mt.useMemo(()=>_c(n,M.width),[n,M.width]),z=1200,P=A-z,U=A+M.height+z,R=Mt.useMemo(()=>B.items.filter(et=>et.y+et.height>=P&&et.y<=U),[B.items,P,U]),F=Mt.useMemo(()=>new Set(a),[a]),ct=Mt.useMemo(()=>{const et=N.current;return et&&F.has(et)?et:Yv(B.items,F,A,M.height,D.current)},[F,B.items,A,M.height]),rt=Mt.useRef(null);return Mt.useLayoutEffect(()=>{!s||!ct||rt.current===ct||(rt.current=ct,m(ct))},[ct,m,s]),Mt.useImperativeHandle(_,()=>{const et=nt=>{p.current=nt;const H=S.current;H&&(H.style.opacity=String(nt),H.style.pointerEvents=nt>.6?"auto":"none")};return{getMonthAtScroll(nt,H){return Yv(B.items,F,nt,window.innerHeight,H)},getMonthStops(){const nt=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),H=a.flatMap(J=>{const q=B.items.find(xt=>xt.photo.month===J);if(!q)return[];const St=Math.min(nt,Math.max(0,q.y+q.height/2-window.innerHeight*.4));return[{month:J,y:St}]});return H.length>1&&(H[H.length-1].y=nt),H},scrollToMonth(nt){const H=B.items.find(St=>St.photo.month===nt);if(!H)return;N.current=nt,rt.current=nt,m(nt);const J=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),q=Math.min(J,Math.max(0,H.y+H.height/2-window.innerHeight*.4));window.scrollTo({top:q,behavior:"smooth"})},getVisibleRects(){const nt=new Map,H=S.current;return H&&H.querySelectorAll("[data-photo-id]").forEach(q=>{const St=q.dataset.photoId;if(!St)return;const xt=q.getBoundingClientRect();xt.bottom>-200&&xt.top<window.innerHeight+200&&nt.set(St,xt)}),nt},setOpacity(nt){var H;(H=x.current)==null||H.cancel(),x.current=null,et(nt)},animateOpacity(nt,H){var xt;const J=S.current;if(!J){p.current=nt;return}(xt=x.current)==null||xt.cancel();const q=p.current;p.current=nt,J.style.pointerEvents="none";const St=J.animate([{opacity:q},{opacity:nt}],{duration:H,easing:"cubic-bezier(0.4, 0, 0.2, 1)",fill:"forwards"});x.current=St,St.onfinish=()=>{x.current===St&&(et(nt),x.current=null,St.cancel())}}}},[F,B,m]),Mt.useEffect(()=>()=>{var et;return(et=x.current)==null?void 0:et.cancel()},[]),s?me.jsx("main",{ref:S,inert:!u,"aria-hidden":!u,style:{position:"relative",zIndex:8,width:"100%",height:B.totalHeight,opacity:p.current,transition:"none",pointerEvents:p.current>.6?"auto":"none"},"aria-label":"2026 Photography Exhibition Wall",children:R.map(et=>{const nt=f===et.photo.id;return me.jsx("button",{type:"button","data-photo-id":et.photo.id,className:"wall-photo-card","aria-label":`查看 ${et.photo.month} 月照片`,onClick:H=>{const J=H.currentTarget.getBoundingClientRect();h({photo:et.photo,sourceRect:{left:J.left,top:J.top,width:J.width,height:J.height}})},style:{left:et.x,top:et.y,width:et.width,height:et.height,opacity:nt?0:1},children:me.jsx("img",{src:et.photo.urls.wall,alt:`${et.photo.month} 月照片`,loading:et.y<M.height+240?"eager":"lazy",decoding:"async",draggable:!1})},et.photo.id)})}):null});function e2(){const[o,n]=Mt.useState(null),[a,s]=Mt.useState(null),[u,f]=Mt.useState("sphere"),[h,d]=Mt.useState(null),[m,_]=Mt.useState(null),S=Mt.useRef(null),p=Mt.useRef(null),x=Mt.useCallback(P=>{p.current=P},[]),M=Mt.useCallback(async()=>{const U=await fetch("./data/photos.json",{cache:"no-store"});if(!U.ok)throw new Error(`HTTP ${U.status}`);const R=await U.json();n(R),s(null)},[]);Mt.useEffect(()=>{M().catch(P=>{s(P instanceof Error?P.message:"无法加载作品列表")})},[M]),Mt.useEffect(()=>{},[M,o==null?void 0:o.mode]),Mt.useEffect(()=>{const P=document.documentElement,U=P.style.overflow;return u!=="wall"?P.style.overflow="hidden":P.style.overflow="",()=>{P.style.overflow=U}},[u]);const E=Mt.useCallback(()=>{var P;(P=p.current)==null||P.call(p),window.scrollTo({top:0,behavior:"instant"}),f("unfolding")},[]),A=Mt.useCallback((P,U)=>{var R,F;U!==void 0?(R=S.current)==null||R.animateOpacity(P,U):(F=S.current)==null||F.setOpacity(P)},[]),y=Mt.useCallback(()=>{var P;(P=S.current)==null||P.setOpacity(1),f("wall")},[]),g=Mt.useCallback(()=>{m||u==="wall"&&f("folding")},[u,m]),L=Mt.useCallback(()=>{var P;(P=S.current)==null||P.setOpacity(0),f("sphere"),window.scrollTo({top:0,behavior:"instant"})},[]),N=Mt.useCallback(()=>{var P;return((P=S.current)==null?void 0:P.getVisibleRects())??new Map},[]),D=Mt.useCallback(P=>{var U;(U=S.current)==null||U.scrollToMonth(P)},[]),V=Mt.useCallback(()=>{var P;return((P=S.current)==null?void 0:P.getMonthStops())??[]},[]),B=Mt.useCallback((P,U)=>{var R;return((R=S.current)==null?void 0:R.getMonthAtScroll(P,U))??null},[]),z=Mt.useCallback(P=>{d(P)},[]);return a?me.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",color:"var(--muted)",fontSize:13,letterSpacing:"0.06em"},children:a}):me.jsxs(me.Fragment,{children:[o&&me.jsx($R,{photos:o.photos,filteredPhotos:o.photos,mode:u,onUnfold:E,onUnfoldComplete:y,onFoldComplete:L,onWallFadeChange:A,getVisibleWallRects:N}),o&&me.jsx(t2,{ref:S,photos:o.photos,months:o.months,visible:!0,interactive:u==="wall"&&!m,zoomedPhotoId:(m==null?void 0:m.photo.id)??null,onSelectPhoto:P=>_(P),onRequestFold:g,onActiveMonthChange:z}),o&&me.jsx(EM,{mode:u,months:o.months,activeMonth:h,onSelectMonth:D,getMonthStops:V,getMonthAtScroll:B,onFold:g,hasZoomedPhoto:!!m,registerMusicAutoPlay:x}),m&&me.jsx(mM,{selection:m,onCloseComplete:()=>_(null)})]})}pM.createRoot(document.getElementById("root")).render(me.jsx(Mt.StrictMode,{children:me.jsx(e2,{})}));
