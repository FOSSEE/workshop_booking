var Nf=Object.defineProperty;var Pf=(e,t,n)=>t in e?Nf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var jt=(e,t,n)=>Pf(e,typeof t!="symbol"?t+"":t,n);function jf(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const l in r)if(l!=="default"&&!(l in e)){const i=Object.getOwnPropertyDescriptor(r,l);i&&Object.defineProperty(e,l,i.get?i:{enumerable:!0,get:()=>r[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function _f(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ws={exports:{}},jl={},Vs={exports:{}},R={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dr=Symbol.for("react.element"),zf=Symbol.for("react.portal"),Tf=Symbol.for("react.fragment"),Lf=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),Of=Symbol.for("react.provider"),Df=Symbol.for("react.context"),If=Symbol.for("react.forward_ref"),Mf=Symbol.for("react.suspense"),Ff=Symbol.for("react.memo"),$f=Symbol.for("react.lazy"),Ea=Symbol.iterator;function Uf(e){return e===null||typeof e!="object"?null:(e=Ea&&e[Ea]||e["@@iterator"],typeof e=="function"?e:null)}var Hs={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Qs=Object.assign,Ks={};function yn(e,t,n){this.props=e,this.context=t,this.refs=Ks,this.updater=n||Hs}yn.prototype.isReactComponent={};yn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ys(){}Ys.prototype=yn.prototype;function Eo(e,t,n){this.props=e,this.context=t,this.refs=Ks,this.updater=n||Hs}var Co=Eo.prototype=new Ys;Co.constructor=Eo;Qs(Co,yn.prototype);Co.isPureReactComponent=!0;var Ca=Array.isArray,Xs=Object.prototype.hasOwnProperty,No={current:null},bs={key:!0,ref:!0,__self:!0,__source:!0};function Gs(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)Xs.call(t,r)&&!bs.hasOwnProperty(r)&&(l[r]=t[r]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var s=Array(a),u=0;u<a;u++)s[u]=arguments[u+2];l.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)l[r]===void 0&&(l[r]=a[r]);return{$$typeof:dr,type:e,key:i,ref:o,props:l,_owner:No.current}}function Af(e,t){return{$$typeof:dr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Po(e){return typeof e=="object"&&e!==null&&e.$$typeof===dr}function Bf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Na=/\/+/g;function bl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Bf(""+e.key):t.toString(36)}function Br(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case dr:case zf:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+bl(o,0):r,Ca(l)?(n="",e!=null&&(n=e.replace(Na,"$&/")+"/"),Br(l,t,n,"",function(u){return u})):l!=null&&(Po(l)&&(l=Af(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(Na,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",Ca(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+bl(i,a);o+=Br(i,t,n,s,l)}else if(s=Uf(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+bl(i,a++),o+=Br(i,t,n,s,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Sr(e,t,n){if(e==null)return e;var r=[],l=0;return Br(e,r,"","",function(i){return t.call(n,i,l++)}),r}function Wf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Wr={transition:null},Vf={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Wr,ReactCurrentOwner:No};function Zs(){throw Error("act(...) is not supported in production builds of React.")}R.Children={map:Sr,forEach:function(e,t,n){Sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Sr(e,function(){t++}),t},toArray:function(e){return Sr(e,function(t){return t})||[]},only:function(e){if(!Po(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};R.Component=yn;R.Fragment=Tf;R.Profiler=Rf;R.PureComponent=Eo;R.StrictMode=Lf;R.Suspense=Mf;R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vf;R.act=Zs;R.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Qs({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=No.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)Xs.call(t,s)&&!bs.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var u=0;u<s;u++)a[u]=arguments[u+2];r.children=a}return{$$typeof:dr,type:e.type,key:l,ref:i,props:r,_owner:o}};R.createContext=function(e){return e={$$typeof:Df,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Of,_context:e},e.Consumer=e};R.createElement=Gs;R.createFactory=function(e){var t=Gs.bind(null,e);return t.type=e,t};R.createRef=function(){return{current:null}};R.forwardRef=function(e){return{$$typeof:If,render:e}};R.isValidElement=Po;R.lazy=function(e){return{$$typeof:$f,_payload:{_status:-1,_result:e},_init:Wf}};R.memo=function(e,t){return{$$typeof:Ff,type:e,compare:t===void 0?null:t}};R.startTransition=function(e){var t=Wr.transition;Wr.transition={};try{e()}finally{Wr.transition=t}};R.unstable_act=Zs;R.useCallback=function(e,t){return ce.current.useCallback(e,t)};R.useContext=function(e){return ce.current.useContext(e)};R.useDebugValue=function(){};R.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};R.useEffect=function(e,t){return ce.current.useEffect(e,t)};R.useId=function(){return ce.current.useId()};R.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};R.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};R.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};R.useMemo=function(e,t){return ce.current.useMemo(e,t)};R.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};R.useRef=function(e){return ce.current.useRef(e)};R.useState=function(e){return ce.current.useState(e)};R.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};R.useTransition=function(){return ce.current.useTransition()};R.version="18.3.1";Vs.exports=R;var w=Vs.exports;const xn=_f(w),Hf=jf({__proto__:null,default:xn},[w]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qf=w,Kf=Symbol.for("react.element"),Yf=Symbol.for("react.fragment"),Xf=Object.prototype.hasOwnProperty,bf=Qf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gf={key:!0,ref:!0,__self:!0,__source:!0};function Js(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Xf.call(t,r)&&!Gf.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:Kf,type:e,key:i,ref:o,props:l,_owner:bf.current}}jl.Fragment=Yf;jl.jsx=Js;jl.jsxs=Js;Ws.exports=jl;var g=Ws.exports,Ci={},qs={exports:{}},ke={},eu={exports:{}},tu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(P,T){var L=P.length;P.push(T);e:for(;0<L;){var Q=L-1>>>1,Z=P[Q];if(0<l(Z,T))P[Q]=T,P[L]=Z,L=Q;else break e}}function n(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var T=P[0],L=P.pop();if(L!==T){P[0]=L;e:for(var Q=0,Z=P.length,wr=Z>>>1;Q<wr;){var Nt=2*(Q+1)-1,Xl=P[Nt],Pt=Nt+1,kr=P[Pt];if(0>l(Xl,L))Pt<Z&&0>l(kr,Xl)?(P[Q]=kr,P[Pt]=L,Q=Pt):(P[Q]=Xl,P[Nt]=L,Q=Nt);else if(Pt<Z&&0>l(kr,L))P[Q]=kr,P[Pt]=L,Q=Pt;else break e}}return T}function l(P,T){var L=P.sortIndex-T.sortIndex;return L!==0?L:P.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();e.unstable_now=function(){return o.now()-a}}var s=[],u=[],d=1,f=null,m=3,y=!1,v=!1,k=!1,E=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(P){for(var T=n(u);T!==null;){if(T.callback===null)r(u);else if(T.startTime<=P)r(u),T.sortIndex=T.expirationTime,t(s,T);else break;T=n(u)}}function x(P){if(k=!1,h(P),!v)if(n(s)!==null)v=!0,Kl(C);else{var T=n(u);T!==null&&Yl(x,T.startTime-P)}}function C(P,T){v=!1,k&&(k=!1,p(z),z=-1),y=!0;var L=m;try{for(h(T),f=n(s);f!==null&&(!(f.expirationTime>T)||P&&!Te());){var Q=f.callback;if(typeof Q=="function"){f.callback=null,m=f.priorityLevel;var Z=Q(f.expirationTime<=T);T=e.unstable_now(),typeof Z=="function"?f.callback=Z:f===n(s)&&r(s),h(T)}else r(s);f=n(s)}if(f!==null)var wr=!0;else{var Nt=n(u);Nt!==null&&Yl(x,Nt.startTime-T),wr=!1}return wr}finally{f=null,m=L,y=!1}}var j=!1,_=null,z=-1,H=5,O=-1;function Te(){return!(e.unstable_now()-O<H)}function En(){if(_!==null){var P=e.unstable_now();O=P;var T=!0;try{T=_(!0,P)}finally{T?Cn():(j=!1,_=null)}}else j=!1}var Cn;if(typeof c=="function")Cn=function(){c(En)};else if(typeof MessageChannel<"u"){var Sa=new MessageChannel,Cf=Sa.port2;Sa.port1.onmessage=En,Cn=function(){Cf.postMessage(null)}}else Cn=function(){E(En,0)};function Kl(P){_=P,j||(j=!0,Cn())}function Yl(P,T){z=E(function(){P(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_continueExecution=function(){v||y||(v=!0,Kl(C))},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(s)},e.unstable_next=function(P){switch(m){case 1:case 2:case 3:var T=3;break;default:T=m}var L=m;m=T;try{return P()}finally{m=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(P,T){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var L=m;m=P;try{return T()}finally{m=L}},e.unstable_scheduleCallback=function(P,T,L){var Q=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?Q+L:Q):L=Q,P){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=L+Z,P={id:d++,callback:T,priorityLevel:P,startTime:L,expirationTime:Z,sortIndex:-1},L>Q?(P.sortIndex=L,t(u,P),n(s)===null&&P===n(u)&&(k?(p(z),z=-1):k=!0,Yl(x,L-Q))):(P.sortIndex=Z,t(s,P),v||y||(v=!0,Kl(C))),P},e.unstable_shouldYield=Te,e.unstable_wrapCallback=function(P){var T=m;return function(){var L=m;m=T;try{return P.apply(this,arguments)}finally{m=L}}}})(tu);eu.exports=tu;var Zf=eu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jf=w,we=Zf;function S(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nu=new Set,Kn={};function Wt(e,t){fn(e,t),fn(e+"Capture",t)}function fn(e,t){for(Kn[e]=t,e=0;e<t.length;e++)nu.add(t[e])}var Ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ni=Object.prototype.hasOwnProperty,qf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pa={},ja={};function ed(e){return Ni.call(ja,e)?!0:Ni.call(Pa,e)?!1:qf.test(e)?ja[e]=!0:(Pa[e]=!0,!1)}function td(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function nd(e,t,n,r){if(t===null||typeof t>"u"||td(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function fe(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var re={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){re[e]=new fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];re[t]=new fe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){re[e]=new fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){re[e]=new fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){re[e]=new fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){re[e]=new fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){re[e]=new fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){re[e]=new fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){re[e]=new fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var jo=/[\-:]([a-z])/g;function _o(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(jo,_o);re[t]=new fe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(jo,_o);re[t]=new fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(jo,_o);re[t]=new fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){re[e]=new fe(e,1,!1,e.toLowerCase(),null,!1,!1)});re.xlinkHref=new fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){re[e]=new fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function zo(e,t,n,r){var l=re.hasOwnProperty(t)?re[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(nd(t,n,l,r)&&(n=null),r||l===null?ed(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var tt=Jf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Er=Symbol.for("react.element"),Kt=Symbol.for("react.portal"),Yt=Symbol.for("react.fragment"),To=Symbol.for("react.strict_mode"),Pi=Symbol.for("react.profiler"),ru=Symbol.for("react.provider"),lu=Symbol.for("react.context"),Lo=Symbol.for("react.forward_ref"),ji=Symbol.for("react.suspense"),_i=Symbol.for("react.suspense_list"),Ro=Symbol.for("react.memo"),rt=Symbol.for("react.lazy"),iu=Symbol.for("react.offscreen"),_a=Symbol.iterator;function Nn(e){return e===null||typeof e!="object"?null:(e=_a&&e[_a]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,Gl;function On(e){if(Gl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Gl=t&&t[1]||""}return`
`+Gl+e}var Zl=!1;function Jl(e,t){if(!e||Zl)return"";Zl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,a=i.length-1;1<=o&&0<=a&&l[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(l[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||l[o]!==i[a]){var s=`
`+l[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=a);break}}}finally{Zl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?On(e):""}function rd(e){switch(e.tag){case 5:return On(e.type);case 16:return On("Lazy");case 13:return On("Suspense");case 19:return On("SuspenseList");case 0:case 2:case 15:return e=Jl(e.type,!1),e;case 11:return e=Jl(e.type.render,!1),e;case 1:return e=Jl(e.type,!0),e;default:return""}}function zi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Yt:return"Fragment";case Kt:return"Portal";case Pi:return"Profiler";case To:return"StrictMode";case ji:return"Suspense";case _i:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case lu:return(e.displayName||"Context")+".Consumer";case ru:return(e._context.displayName||"Context")+".Provider";case Lo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ro:return t=e.displayName||null,t!==null?t:zi(e.type)||"Memo";case rt:t=e._payload,e=e._init;try{return zi(e(t))}catch{}}return null}function ld(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return zi(t);case 8:return t===To?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function xt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ou(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function id(e){var t=ou(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Cr(e){e._valueTracker||(e._valueTracker=id(e))}function au(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ou(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function nl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ti(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function za(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=xt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function su(e,t){t=t.checked,t!=null&&zo(e,"checked",t,!1)}function Li(e,t){su(e,t);var n=xt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ri(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ri(e,t.type,xt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Ta(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ri(e,t,n){(t!=="number"||nl(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Dn=Array.isArray;function ln(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+xt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Oi(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(S(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function La(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(S(92));if(Dn(n)){if(1<n.length)throw Error(S(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:xt(n)}}function uu(e,t){var n=xt(t.value),r=xt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ra(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function cu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Di(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?cu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Nr,fu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Nr=Nr||document.createElement("div"),Nr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Nr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Yn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Fn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},od=["Webkit","ms","Moz","O"];Object.keys(Fn).forEach(function(e){od.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Fn[t]=Fn[e]})});function du(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Fn.hasOwnProperty(e)&&Fn[e]?(""+t).trim():t+"px"}function pu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=du(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var ad=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ii(e,t){if(t){if(ad[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(S(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(S(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(S(61))}if(t.style!=null&&typeof t.style!="object")throw Error(S(62))}}function Mi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Fi=null;function Oo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $i=null,on=null,an=null;function Oa(e){if(e=mr(e)){if(typeof $i!="function")throw Error(S(280));var t=e.stateNode;t&&(t=Rl(t),$i(e.stateNode,e.type,t))}}function hu(e){on?an?an.push(e):an=[e]:on=e}function mu(){if(on){var e=on,t=an;if(an=on=null,Oa(e),t)for(e=0;e<t.length;e++)Oa(t[e])}}function gu(e,t){return e(t)}function vu(){}var ql=!1;function yu(e,t,n){if(ql)return e(t,n);ql=!0;try{return gu(e,t,n)}finally{ql=!1,(on!==null||an!==null)&&(vu(),mu())}}function Xn(e,t){var n=e.stateNode;if(n===null)return null;var r=Rl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var Ui=!1;if(Ge)try{var Pn={};Object.defineProperty(Pn,"passive",{get:function(){Ui=!0}}),window.addEventListener("test",Pn,Pn),window.removeEventListener("test",Pn,Pn)}catch{Ui=!1}function sd(e,t,n,r,l,i,o,a,s){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var $n=!1,rl=null,ll=!1,Ai=null,ud={onError:function(e){$n=!0,rl=e}};function cd(e,t,n,r,l,i,o,a,s){$n=!1,rl=null,sd.apply(ud,arguments)}function fd(e,t,n,r,l,i,o,a,s){if(cd.apply(this,arguments),$n){if($n){var u=rl;$n=!1,rl=null}else throw Error(S(198));ll||(ll=!0,Ai=u)}}function Vt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function xu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Da(e){if(Vt(e)!==e)throw Error(S(188))}function dd(e){var t=e.alternate;if(!t){if(t=Vt(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Da(l),e;if(i===r)return Da(l),t;i=i.sibling}throw Error(S(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,a=l.child;a;){if(a===n){o=!0,n=l,r=i;break}if(a===r){o=!0,r=l,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=l;break}if(a===r){o=!0,r=i,n=l;break}a=a.sibling}if(!o)throw Error(S(189))}}if(n.alternate!==r)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function wu(e){return e=dd(e),e!==null?ku(e):null}function ku(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ku(e);if(t!==null)return t;e=e.sibling}return null}var Su=we.unstable_scheduleCallback,Ia=we.unstable_cancelCallback,pd=we.unstable_shouldYield,hd=we.unstable_requestPaint,K=we.unstable_now,md=we.unstable_getCurrentPriorityLevel,Do=we.unstable_ImmediatePriority,Eu=we.unstable_UserBlockingPriority,il=we.unstable_NormalPriority,gd=we.unstable_LowPriority,Cu=we.unstable_IdlePriority,_l=null,We=null;function vd(e){if(We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(_l,e,void 0,(e.current.flags&128)===128)}catch{}}var Ie=Math.clz32?Math.clz32:wd,yd=Math.log,xd=Math.LN2;function wd(e){return e>>>=0,e===0?32:31-(yd(e)/xd|0)|0}var Pr=64,jr=4194304;function In(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ol(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~l;a!==0?r=In(a):(i&=o,i!==0&&(r=In(i)))}else o=n&~l,o!==0?r=In(o):i!==0&&(r=In(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ie(t),l=1<<n,r|=e[n],t&=~l;return r}function kd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Ie(i),a=1<<o,s=l[o];s===-1?(!(a&n)||a&r)&&(l[o]=kd(a,t)):s<=t&&(e.expiredLanes|=a),i&=~a}}function Bi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Nu(){var e=Pr;return Pr<<=1,!(Pr&4194240)&&(Pr=64),e}function ei(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function pr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ie(t),e[t]=n}function Ed(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Ie(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Io(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ie(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var I=0;function Pu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ju,Mo,_u,zu,Tu,Wi=!1,_r=[],ft=null,dt=null,pt=null,bn=new Map,Gn=new Map,it=[],Cd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ma(e,t){switch(e){case"focusin":case"focusout":ft=null;break;case"dragenter":case"dragleave":dt=null;break;case"mouseover":case"mouseout":pt=null;break;case"pointerover":case"pointerout":bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gn.delete(t.pointerId)}}function jn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=mr(t),t!==null&&Mo(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Nd(e,t,n,r,l){switch(t){case"focusin":return ft=jn(ft,e,t,n,r,l),!0;case"dragenter":return dt=jn(dt,e,t,n,r,l),!0;case"mouseover":return pt=jn(pt,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return bn.set(i,jn(bn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,Gn.set(i,jn(Gn.get(i)||null,e,t,n,r,l)),!0}return!1}function Lu(e){var t=Tt(e.target);if(t!==null){var n=Vt(t);if(n!==null){if(t=n.tag,t===13){if(t=xu(n),t!==null){e.blockedOn=t,Tu(e.priority,function(){_u(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Vr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Vi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Fi=r,n.target.dispatchEvent(r),Fi=null}else return t=mr(n),t!==null&&Mo(t),e.blockedOn=n,!1;t.shift()}return!0}function Fa(e,t,n){Vr(e)&&n.delete(t)}function Pd(){Wi=!1,ft!==null&&Vr(ft)&&(ft=null),dt!==null&&Vr(dt)&&(dt=null),pt!==null&&Vr(pt)&&(pt=null),bn.forEach(Fa),Gn.forEach(Fa)}function _n(e,t){e.blockedOn===t&&(e.blockedOn=null,Wi||(Wi=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,Pd)))}function Zn(e){function t(l){return _n(l,e)}if(0<_r.length){_n(_r[0],e);for(var n=1;n<_r.length;n++){var r=_r[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ft!==null&&_n(ft,e),dt!==null&&_n(dt,e),pt!==null&&_n(pt,e),bn.forEach(t),Gn.forEach(t),n=0;n<it.length;n++)r=it[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<it.length&&(n=it[0],n.blockedOn===null);)Lu(n),n.blockedOn===null&&it.shift()}var sn=tt.ReactCurrentBatchConfig,al=!0;function jd(e,t,n,r){var l=I,i=sn.transition;sn.transition=null;try{I=1,Fo(e,t,n,r)}finally{I=l,sn.transition=i}}function _d(e,t,n,r){var l=I,i=sn.transition;sn.transition=null;try{I=4,Fo(e,t,n,r)}finally{I=l,sn.transition=i}}function Fo(e,t,n,r){if(al){var l=Vi(e,t,n,r);if(l===null)ci(e,t,r,sl,n),Ma(e,r);else if(Nd(l,e,t,n,r))r.stopPropagation();else if(Ma(e,r),t&4&&-1<Cd.indexOf(e)){for(;l!==null;){var i=mr(l);if(i!==null&&ju(i),i=Vi(e,t,n,r),i===null&&ci(e,t,r,sl,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else ci(e,t,r,null,n)}}var sl=null;function Vi(e,t,n,r){if(sl=null,e=Oo(r),e=Tt(e),e!==null)if(t=Vt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=xu(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return sl=e,null}function Ru(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(md()){case Do:return 1;case Eu:return 4;case il:case gd:return 16;case Cu:return 536870912;default:return 16}default:return 16}}var st=null,$o=null,Hr=null;function Ou(){if(Hr)return Hr;var e,t=$o,n=t.length,r,l="value"in st?st.value:st.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return Hr=l.slice(e,1<r?1-r:void 0)}function Qr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zr(){return!0}function $a(){return!1}function Se(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?zr:$a,this.isPropagationStopped=$a,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=zr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=zr)},persist:function(){},isPersistent:zr}),t}var wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uo=Se(wn),hr=W({},wn,{view:0,detail:0}),zd=Se(hr),ti,ni,zn,zl=W({},hr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ao,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==zn&&(zn&&e.type==="mousemove"?(ti=e.screenX-zn.screenX,ni=e.screenY-zn.screenY):ni=ti=0,zn=e),ti)},movementY:function(e){return"movementY"in e?e.movementY:ni}}),Ua=Se(zl),Td=W({},zl,{dataTransfer:0}),Ld=Se(Td),Rd=W({},hr,{relatedTarget:0}),ri=Se(Rd),Od=W({},wn,{animationName:0,elapsedTime:0,pseudoElement:0}),Dd=Se(Od),Id=W({},wn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Md=Se(Id),Fd=W({},wn,{data:0}),Aa=Se(Fd),$d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ud={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ad={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ad[e])?!!t[e]:!1}function Ao(){return Bd}var Wd=W({},hr,{key:function(e){if(e.key){var t=$d[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Qr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ud[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ao,charCode:function(e){return e.type==="keypress"?Qr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Qr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vd=Se(Wd),Hd=W({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ba=Se(Hd),Qd=W({},hr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ao}),Kd=Se(Qd),Yd=W({},wn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=Se(Yd),bd=W({},zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Gd=Se(bd),Zd=[9,13,27,32],Bo=Ge&&"CompositionEvent"in window,Un=null;Ge&&"documentMode"in document&&(Un=document.documentMode);var Jd=Ge&&"TextEvent"in window&&!Un,Du=Ge&&(!Bo||Un&&8<Un&&11>=Un),Wa=" ",Va=!1;function Iu(e,t){switch(e){case"keyup":return Zd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Xt=!1;function qd(e,t){switch(e){case"compositionend":return Mu(t);case"keypress":return t.which!==32?null:(Va=!0,Wa);case"textInput":return e=t.data,e===Wa&&Va?null:e;default:return null}}function ep(e,t){if(Xt)return e==="compositionend"||!Bo&&Iu(e,t)?(e=Ou(),Hr=$o=st=null,Xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Du&&t.locale!=="ko"?null:t.data;default:return null}}var tp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ha(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!tp[e.type]:t==="textarea"}function Fu(e,t,n,r){hu(r),t=ul(t,"onChange"),0<t.length&&(n=new Uo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var An=null,Jn=null;function np(e){Xu(e,0)}function Tl(e){var t=Zt(e);if(au(t))return e}function rp(e,t){if(e==="change")return t}var $u=!1;if(Ge){var li;if(Ge){var ii="oninput"in document;if(!ii){var Qa=document.createElement("div");Qa.setAttribute("oninput","return;"),ii=typeof Qa.oninput=="function"}li=ii}else li=!1;$u=li&&(!document.documentMode||9<document.documentMode)}function Ka(){An&&(An.detachEvent("onpropertychange",Uu),Jn=An=null)}function Uu(e){if(e.propertyName==="value"&&Tl(Jn)){var t=[];Fu(t,Jn,e,Oo(e)),yu(np,t)}}function lp(e,t,n){e==="focusin"?(Ka(),An=t,Jn=n,An.attachEvent("onpropertychange",Uu)):e==="focusout"&&Ka()}function ip(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Tl(Jn)}function op(e,t){if(e==="click")return Tl(t)}function ap(e,t){if(e==="input"||e==="change")return Tl(t)}function sp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Fe=typeof Object.is=="function"?Object.is:sp;function qn(e,t){if(Fe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Ni.call(t,l)||!Fe(e[l],t[l]))return!1}return!0}function Ya(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Xa(e,t){var n=Ya(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ya(n)}}function Au(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Au(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Bu(){for(var e=window,t=nl();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=nl(e.document)}return t}function Wo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function up(e){var t=Bu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Au(n.ownerDocument.documentElement,n)){if(r!==null&&Wo(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Xa(n,i);var o=Xa(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var cp=Ge&&"documentMode"in document&&11>=document.documentMode,bt=null,Hi=null,Bn=null,Qi=!1;function ba(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qi||bt==null||bt!==nl(r)||(r=bt,"selectionStart"in r&&Wo(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bn&&qn(Bn,r)||(Bn=r,r=ul(Hi,"onSelect"),0<r.length&&(t=new Uo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=bt)))}function Tr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Gt={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionend:Tr("Transition","TransitionEnd")},oi={},Wu={};Ge&&(Wu=document.createElement("div").style,"AnimationEvent"in window||(delete Gt.animationend.animation,delete Gt.animationiteration.animation,delete Gt.animationstart.animation),"TransitionEvent"in window||delete Gt.transitionend.transition);function Ll(e){if(oi[e])return oi[e];if(!Gt[e])return e;var t=Gt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wu)return oi[e]=t[n];return e}var Vu=Ll("animationend"),Hu=Ll("animationiteration"),Qu=Ll("animationstart"),Ku=Ll("transitionend"),Yu=new Map,Ga="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kt(e,t){Yu.set(e,t),Wt(t,[e])}for(var ai=0;ai<Ga.length;ai++){var si=Ga[ai],fp=si.toLowerCase(),dp=si[0].toUpperCase()+si.slice(1);kt(fp,"on"+dp)}kt(Vu,"onAnimationEnd");kt(Hu,"onAnimationIteration");kt(Qu,"onAnimationStart");kt("dblclick","onDoubleClick");kt("focusin","onFocus");kt("focusout","onBlur");kt(Ku,"onTransitionEnd");fn("onMouseEnter",["mouseout","mouseover"]);fn("onMouseLeave",["mouseout","mouseover"]);fn("onPointerEnter",["pointerout","pointerover"]);fn("onPointerLeave",["pointerout","pointerover"]);Wt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Wt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Wt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Wt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Wt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mn));function Za(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,fd(r,t,void 0,e),e.currentTarget=null}function Xu(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var a=r[o],s=a.instance,u=a.currentTarget;if(a=a.listener,s!==i&&l.isPropagationStopped())break e;Za(l,a,u),i=s}else for(o=0;o<r.length;o++){if(a=r[o],s=a.instance,u=a.currentTarget,a=a.listener,s!==i&&l.isPropagationStopped())break e;Za(l,a,u),i=s}}}if(ll)throw e=Ai,ll=!1,Ai=null,e}function F(e,t){var n=t[Gi];n===void 0&&(n=t[Gi]=new Set);var r=e+"__bubble";n.has(r)||(bu(t,e,2,!1),n.add(r))}function ui(e,t,n){var r=0;t&&(r|=4),bu(n,e,r,t)}var Lr="_reactListening"+Math.random().toString(36).slice(2);function er(e){if(!e[Lr]){e[Lr]=!0,nu.forEach(function(n){n!=="selectionchange"&&(pp.has(n)||ui(n,!1,e),ui(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Lr]||(t[Lr]=!0,ui("selectionchange",!1,t))}}function bu(e,t,n,r){switch(Ru(t)){case 1:var l=jd;break;case 4:l=_d;break;default:l=Fo}n=l.bind(null,t,n,e),l=void 0,!Ui||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ci(e,t,n,r,l){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;o=o.return}for(;a!==null;){if(o=Tt(a),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}a=a.parentNode}}r=r.return}yu(function(){var u=i,d=Oo(n),f=[];e:{var m=Yu.get(e);if(m!==void 0){var y=Uo,v=e;switch(e){case"keypress":if(Qr(n)===0)break e;case"keydown":case"keyup":y=Vd;break;case"focusin":v="focus",y=ri;break;case"focusout":v="blur",y=ri;break;case"beforeblur":case"afterblur":y=ri;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Ua;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Ld;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Kd;break;case Vu:case Hu:case Qu:y=Dd;break;case Ku:y=Xd;break;case"scroll":y=zd;break;case"wheel":y=Gd;break;case"copy":case"cut":case"paste":y=Md;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ba}var k=(t&4)!==0,E=!k&&e==="scroll",p=k?m!==null?m+"Capture":null:m;k=[];for(var c=u,h;c!==null;){h=c;var x=h.stateNode;if(h.tag===5&&x!==null&&(h=x,p!==null&&(x=Xn(c,p),x!=null&&k.push(tr(c,x,h)))),E)break;c=c.return}0<k.length&&(m=new y(m,v,null,n,d),f.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",m&&n!==Fi&&(v=n.relatedTarget||n.fromElement)&&(Tt(v)||v[Ze]))break e;if((y||m)&&(m=d.window===d?d:(m=d.ownerDocument)?m.defaultView||m.parentWindow:window,y?(v=n.relatedTarget||n.toElement,y=u,v=v?Tt(v):null,v!==null&&(E=Vt(v),v!==E||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=u),y!==v)){if(k=Ua,x="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(k=Ba,x="onPointerLeave",p="onPointerEnter",c="pointer"),E=y==null?m:Zt(y),h=v==null?m:Zt(v),m=new k(x,c+"leave",y,n,d),m.target=E,m.relatedTarget=h,x=null,Tt(d)===u&&(k=new k(p,c+"enter",v,n,d),k.target=h,k.relatedTarget=E,x=k),E=x,y&&v)t:{for(k=y,p=v,c=0,h=k;h;h=Qt(h))c++;for(h=0,x=p;x;x=Qt(x))h++;for(;0<c-h;)k=Qt(k),c--;for(;0<h-c;)p=Qt(p),h--;for(;c--;){if(k===p||p!==null&&k===p.alternate)break t;k=Qt(k),p=Qt(p)}k=null}else k=null;y!==null&&Ja(f,m,y,k,!1),v!==null&&E!==null&&Ja(f,E,v,k,!0)}}e:{if(m=u?Zt(u):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var C=rp;else if(Ha(m))if($u)C=ap;else{C=ip;var j=lp}else(y=m.nodeName)&&y.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(C=op);if(C&&(C=C(e,u))){Fu(f,C,n,d);break e}j&&j(e,m,u),e==="focusout"&&(j=m._wrapperState)&&j.controlled&&m.type==="number"&&Ri(m,"number",m.value)}switch(j=u?Zt(u):window,e){case"focusin":(Ha(j)||j.contentEditable==="true")&&(bt=j,Hi=u,Bn=null);break;case"focusout":Bn=Hi=bt=null;break;case"mousedown":Qi=!0;break;case"contextmenu":case"mouseup":case"dragend":Qi=!1,ba(f,n,d);break;case"selectionchange":if(cp)break;case"keydown":case"keyup":ba(f,n,d)}var _;if(Bo)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else Xt?Iu(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(Du&&n.locale!=="ko"&&(Xt||z!=="onCompositionStart"?z==="onCompositionEnd"&&Xt&&(_=Ou()):(st=d,$o="value"in st?st.value:st.textContent,Xt=!0)),j=ul(u,z),0<j.length&&(z=new Aa(z,e,null,n,d),f.push({event:z,listeners:j}),_?z.data=_:(_=Mu(n),_!==null&&(z.data=_)))),(_=Jd?qd(e,n):ep(e,n))&&(u=ul(u,"onBeforeInput"),0<u.length&&(d=new Aa("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:u}),d.data=_))}Xu(f,t)})}function tr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ul(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Xn(e,n),i!=null&&r.unshift(tr(e,i,l)),i=Xn(e,t),i!=null&&r.push(tr(e,i,l))),e=e.return}return r}function Qt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ja(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var a=n,s=a.alternate,u=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&u!==null&&(a=u,l?(s=Xn(n,i),s!=null&&o.unshift(tr(n,s,a))):l||(s=Xn(n,i),s!=null&&o.push(tr(n,s,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var hp=/\r\n?/g,mp=/\u0000|\uFFFD/g;function qa(e){return(typeof e=="string"?e:""+e).replace(hp,`
`).replace(mp,"")}function Rr(e,t,n){if(t=qa(t),qa(e)!==t&&n)throw Error(S(425))}function cl(){}var Ki=null,Yi=null;function Xi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var bi=typeof setTimeout=="function"?setTimeout:void 0,gp=typeof clearTimeout=="function"?clearTimeout:void 0,es=typeof Promise=="function"?Promise:void 0,vp=typeof queueMicrotask=="function"?queueMicrotask:typeof es<"u"?function(e){return es.resolve(null).then(e).catch(yp)}:bi;function yp(e){setTimeout(function(){throw e})}function fi(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Zn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Zn(t)}function ht(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ts(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var kn=Math.random().toString(36).slice(2),Ae="__reactFiber$"+kn,nr="__reactProps$"+kn,Ze="__reactContainer$"+kn,Gi="__reactEvents$"+kn,xp="__reactListeners$"+kn,wp="__reactHandles$"+kn;function Tt(e){var t=e[Ae];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ze]||n[Ae]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ts(e);e!==null;){if(n=e[Ae])return n;e=ts(e)}return t}e=n,n=e.parentNode}return null}function mr(e){return e=e[Ae]||e[Ze],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Zt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(S(33))}function Rl(e){return e[nr]||null}var Zi=[],Jt=-1;function St(e){return{current:e}}function $(e){0>Jt||(e.current=Zi[Jt],Zi[Jt]=null,Jt--)}function M(e,t){Jt++,Zi[Jt]=e.current,e.current=t}var wt={},ae=St(wt),he=St(!1),Ft=wt;function dn(e,t){var n=e.type.contextTypes;if(!n)return wt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function me(e){return e=e.childContextTypes,e!=null}function fl(){$(he),$(ae)}function ns(e,t,n){if(ae.current!==wt)throw Error(S(168));M(ae,t),M(he,n)}function Gu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(S(108,ld(e)||"Unknown",l));return W({},n,r)}function dl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||wt,Ft=ae.current,M(ae,e),M(he,he.current),!0}function rs(e,t,n){var r=e.stateNode;if(!r)throw Error(S(169));n?(e=Gu(e,t,Ft),r.__reactInternalMemoizedMergedChildContext=e,$(he),$(ae),M(ae,e)):$(he),M(he,n)}var Ke=null,Ol=!1,di=!1;function Zu(e){Ke===null?Ke=[e]:Ke.push(e)}function kp(e){Ol=!0,Zu(e)}function Et(){if(!di&&Ke!==null){di=!0;var e=0,t=I;try{var n=Ke;for(I=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ke=null,Ol=!1}catch(l){throw Ke!==null&&(Ke=Ke.slice(e+1)),Su(Do,Et),l}finally{I=t,di=!1}}return null}var qt=[],en=0,pl=null,hl=0,Ce=[],Ne=0,$t=null,Ye=1,Xe="";function _t(e,t){qt[en++]=hl,qt[en++]=pl,pl=e,hl=t}function Ju(e,t,n){Ce[Ne++]=Ye,Ce[Ne++]=Xe,Ce[Ne++]=$t,$t=e;var r=Ye;e=Xe;var l=32-Ie(r)-1;r&=~(1<<l),n+=1;var i=32-Ie(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Ye=1<<32-Ie(t)+l|n<<l|r,Xe=i+e}else Ye=1<<i|n<<l|r,Xe=e}function Vo(e){e.return!==null&&(_t(e,1),Ju(e,1,0))}function Ho(e){for(;e===pl;)pl=qt[--en],qt[en]=null,hl=qt[--en],qt[en]=null;for(;e===$t;)$t=Ce[--Ne],Ce[Ne]=null,Xe=Ce[--Ne],Ce[Ne]=null,Ye=Ce[--Ne],Ce[Ne]=null}var xe=null,ye=null,U=!1,De=null;function qu(e,t){var n=Pe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ls(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xe=e,ye=ht(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xe=e,ye=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=$t!==null?{id:Ye,overflow:Xe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Pe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,xe=e,ye=null,!0):!1;default:return!1}}function Ji(e){return(e.mode&1)!==0&&(e.flags&128)===0}function qi(e){if(U){var t=ye;if(t){var n=t;if(!ls(e,t)){if(Ji(e))throw Error(S(418));t=ht(n.nextSibling);var r=xe;t&&ls(e,t)?qu(r,n):(e.flags=e.flags&-4097|2,U=!1,xe=e)}}else{if(Ji(e))throw Error(S(418));e.flags=e.flags&-4097|2,U=!1,xe=e}}}function is(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function Or(e){if(e!==xe)return!1;if(!U)return is(e),U=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Xi(e.type,e.memoizedProps)),t&&(t=ye)){if(Ji(e))throw ec(),Error(S(418));for(;t;)qu(e,t),t=ht(t.nextSibling)}if(is(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ye=ht(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ye=null}}else ye=xe?ht(e.stateNode.nextSibling):null;return!0}function ec(){for(var e=ye;e;)e=ht(e.nextSibling)}function pn(){ye=xe=null,U=!1}function Qo(e){De===null?De=[e]:De.push(e)}var Sp=tt.ReactCurrentBatchConfig;function Tn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(S(309));var r=n.stateNode}if(!r)throw Error(S(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var a=l.refs;o===null?delete a[i]:a[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(S(284));if(!n._owner)throw Error(S(290,e))}return e}function Dr(e,t){throw e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function os(e){var t=e._init;return t(e._payload)}function tc(e){function t(p,c){if(e){var h=p.deletions;h===null?(p.deletions=[c],p.flags|=16):h.push(c)}}function n(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function r(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function l(p,c){return p=yt(p,c),p.index=0,p.sibling=null,p}function i(p,c,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<c?(p.flags|=2,c):h):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,c,h,x){return c===null||c.tag!==6?(c=xi(h,p.mode,x),c.return=p,c):(c=l(c,h),c.return=p,c)}function s(p,c,h,x){var C=h.type;return C===Yt?d(p,c,h.props.children,x,h.key):c!==null&&(c.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===rt&&os(C)===c.type)?(x=l(c,h.props),x.ref=Tn(p,c,h),x.return=p,x):(x=Jr(h.type,h.key,h.props,null,p.mode,x),x.ref=Tn(p,c,h),x.return=p,x)}function u(p,c,h,x){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=wi(h,p.mode,x),c.return=p,c):(c=l(c,h.children||[]),c.return=p,c)}function d(p,c,h,x,C){return c===null||c.tag!==7?(c=It(h,p.mode,x,C),c.return=p,c):(c=l(c,h),c.return=p,c)}function f(p,c,h){if(typeof c=="string"&&c!==""||typeof c=="number")return c=xi(""+c,p.mode,h),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Er:return h=Jr(c.type,c.key,c.props,null,p.mode,h),h.ref=Tn(p,null,c),h.return=p,h;case Kt:return c=wi(c,p.mode,h),c.return=p,c;case rt:var x=c._init;return f(p,x(c._payload),h)}if(Dn(c)||Nn(c))return c=It(c,p.mode,h,null),c.return=p,c;Dr(p,c)}return null}function m(p,c,h,x){var C=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return C!==null?null:a(p,c,""+h,x);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Er:return h.key===C?s(p,c,h,x):null;case Kt:return h.key===C?u(p,c,h,x):null;case rt:return C=h._init,m(p,c,C(h._payload),x)}if(Dn(h)||Nn(h))return C!==null?null:d(p,c,h,x,null);Dr(p,h)}return null}function y(p,c,h,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return p=p.get(h)||null,a(c,p,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Er:return p=p.get(x.key===null?h:x.key)||null,s(c,p,x,C);case Kt:return p=p.get(x.key===null?h:x.key)||null,u(c,p,x,C);case rt:var j=x._init;return y(p,c,h,j(x._payload),C)}if(Dn(x)||Nn(x))return p=p.get(h)||null,d(c,p,x,C,null);Dr(c,x)}return null}function v(p,c,h,x){for(var C=null,j=null,_=c,z=c=0,H=null;_!==null&&z<h.length;z++){_.index>z?(H=_,_=null):H=_.sibling;var O=m(p,_,h[z],x);if(O===null){_===null&&(_=H);break}e&&_&&O.alternate===null&&t(p,_),c=i(O,c,z),j===null?C=O:j.sibling=O,j=O,_=H}if(z===h.length)return n(p,_),U&&_t(p,z),C;if(_===null){for(;z<h.length;z++)_=f(p,h[z],x),_!==null&&(c=i(_,c,z),j===null?C=_:j.sibling=_,j=_);return U&&_t(p,z),C}for(_=r(p,_);z<h.length;z++)H=y(_,p,z,h[z],x),H!==null&&(e&&H.alternate!==null&&_.delete(H.key===null?z:H.key),c=i(H,c,z),j===null?C=H:j.sibling=H,j=H);return e&&_.forEach(function(Te){return t(p,Te)}),U&&_t(p,z),C}function k(p,c,h,x){var C=Nn(h);if(typeof C!="function")throw Error(S(150));if(h=C.call(h),h==null)throw Error(S(151));for(var j=C=null,_=c,z=c=0,H=null,O=h.next();_!==null&&!O.done;z++,O=h.next()){_.index>z?(H=_,_=null):H=_.sibling;var Te=m(p,_,O.value,x);if(Te===null){_===null&&(_=H);break}e&&_&&Te.alternate===null&&t(p,_),c=i(Te,c,z),j===null?C=Te:j.sibling=Te,j=Te,_=H}if(O.done)return n(p,_),U&&_t(p,z),C;if(_===null){for(;!O.done;z++,O=h.next())O=f(p,O.value,x),O!==null&&(c=i(O,c,z),j===null?C=O:j.sibling=O,j=O);return U&&_t(p,z),C}for(_=r(p,_);!O.done;z++,O=h.next())O=y(_,p,z,O.value,x),O!==null&&(e&&O.alternate!==null&&_.delete(O.key===null?z:O.key),c=i(O,c,z),j===null?C=O:j.sibling=O,j=O);return e&&_.forEach(function(En){return t(p,En)}),U&&_t(p,z),C}function E(p,c,h,x){if(typeof h=="object"&&h!==null&&h.type===Yt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Er:e:{for(var C=h.key,j=c;j!==null;){if(j.key===C){if(C=h.type,C===Yt){if(j.tag===7){n(p,j.sibling),c=l(j,h.props.children),c.return=p,p=c;break e}}else if(j.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===rt&&os(C)===j.type){n(p,j.sibling),c=l(j,h.props),c.ref=Tn(p,j,h),c.return=p,p=c;break e}n(p,j);break}else t(p,j);j=j.sibling}h.type===Yt?(c=It(h.props.children,p.mode,x,h.key),c.return=p,p=c):(x=Jr(h.type,h.key,h.props,null,p.mode,x),x.ref=Tn(p,c,h),x.return=p,p=x)}return o(p);case Kt:e:{for(j=h.key;c!==null;){if(c.key===j)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(p,c.sibling),c=l(c,h.children||[]),c.return=p,p=c;break e}else{n(p,c);break}else t(p,c);c=c.sibling}c=wi(h,p.mode,x),c.return=p,p=c}return o(p);case rt:return j=h._init,E(p,c,j(h._payload),x)}if(Dn(h))return v(p,c,h,x);if(Nn(h))return k(p,c,h,x);Dr(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,c!==null&&c.tag===6?(n(p,c.sibling),c=l(c,h),c.return=p,p=c):(n(p,c),c=xi(h,p.mode,x),c.return=p,p=c),o(p)):n(p,c)}return E}var hn=tc(!0),nc=tc(!1),ml=St(null),gl=null,tn=null,Ko=null;function Yo(){Ko=tn=gl=null}function Xo(e){var t=ml.current;$(ml),e._currentValue=t}function eo(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function un(e,t){gl=e,Ko=tn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function _e(e){var t=e._currentValue;if(Ko!==e)if(e={context:e,memoizedValue:t,next:null},tn===null){if(gl===null)throw Error(S(308));tn=e,gl.dependencies={lanes:0,firstContext:e}}else tn=tn.next=e;return t}var Lt=null;function bo(e){Lt===null?Lt=[e]:Lt.push(e)}function rc(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,bo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Je(e,r)}function Je(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var lt=!1;function Go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function lc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function be(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function mt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,D&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Je(e,n)}return l=r.interleaved,l===null?(t.next=t,bo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Je(e,n)}function Kr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Io(e,n)}}function as(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function vl(e,t,n,r){var l=e.updateQueue;lt=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var s=a,u=s.next;s.next=null,o===null?i=u:o.next=u,o=s;var d=e.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=s))}if(i!==null){var f=l.baseState;o=0,d=u=s=null,a=i;do{var m=a.lane,y=a.eventTime;if((r&m)===m){d!==null&&(d=d.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=e,k=a;switch(m=t,y=n,k.tag){case 1:if(v=k.payload,typeof v=="function"){f=v.call(y,f,m);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=k.payload,m=typeof v=="function"?v.call(y,f,m):v,m==null)break e;f=W({},f,m);break e;case 2:lt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[a]:m.push(a))}else y={eventTime:y,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=y,s=f):d=d.next=y,o|=m;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;m=a,a=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);if(d===null&&(s=f),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=d,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);At|=o,e.lanes=o,e.memoizedState=f}}function ss(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(S(191,l));l.call(r)}}}var gr={},Ve=St(gr),rr=St(gr),lr=St(gr);function Rt(e){if(e===gr)throw Error(S(174));return e}function Zo(e,t){switch(M(lr,t),M(rr,e),M(Ve,gr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Di(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Di(t,e)}$(Ve),M(Ve,t)}function mn(){$(Ve),$(rr),$(lr)}function ic(e){Rt(lr.current);var t=Rt(Ve.current),n=Di(t,e.type);t!==n&&(M(rr,e),M(Ve,n))}function Jo(e){rr.current===e&&($(Ve),$(rr))}var A=St(0);function yl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var pi=[];function qo(){for(var e=0;e<pi.length;e++)pi[e]._workInProgressVersionPrimary=null;pi.length=0}var Yr=tt.ReactCurrentDispatcher,hi=tt.ReactCurrentBatchConfig,Ut=0,B=null,b=null,J=null,xl=!1,Wn=!1,ir=0,Ep=0;function le(){throw Error(S(321))}function ea(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Fe(e[n],t[n]))return!1;return!0}function ta(e,t,n,r,l,i){if(Ut=i,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Yr.current=e===null||e.memoizedState===null?jp:_p,e=n(r,l),Wn){i=0;do{if(Wn=!1,ir=0,25<=i)throw Error(S(301));i+=1,J=b=null,t.updateQueue=null,Yr.current=zp,e=n(r,l)}while(Wn)}if(Yr.current=wl,t=b!==null&&b.next!==null,Ut=0,J=b=B=null,xl=!1,t)throw Error(S(300));return e}function na(){var e=ir!==0;return ir=0,e}function Ue(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return J===null?B.memoizedState=J=e:J=J.next=e,J}function ze(){if(b===null){var e=B.alternate;e=e!==null?e.memoizedState:null}else e=b.next;var t=J===null?B.memoizedState:J.next;if(t!==null)J=t,b=e;else{if(e===null)throw Error(S(310));b=e,e={memoizedState:b.memoizedState,baseState:b.baseState,baseQueue:b.baseQueue,queue:b.queue,next:null},J===null?B.memoizedState=J=e:J=J.next=e}return J}function or(e,t){return typeof t=="function"?t(e):t}function mi(e){var t=ze(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=b,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var a=o=null,s=null,u=i;do{var d=u.lane;if((Ut&d)===d)s!==null&&(s=s.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};s===null?(a=s=f,o=r):s=s.next=f,B.lanes|=d,At|=d}u=u.next}while(u!==null&&u!==i);s===null?o=r:s.next=a,Fe(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,B.lanes|=i,At|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function gi(e){var t=ze(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);Fe(i,t.memoizedState)||(pe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function oc(){}function ac(e,t){var n=B,r=ze(),l=t(),i=!Fe(r.memoizedState,l);if(i&&(r.memoizedState=l,pe=!0),r=r.queue,ra(cc.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||J!==null&&J.memoizedState.tag&1){if(n.flags|=2048,ar(9,uc.bind(null,n,r,l,t),void 0,null),ee===null)throw Error(S(349));Ut&30||sc(n,t,l)}return l}function sc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function uc(e,t,n,r){t.value=n,t.getSnapshot=r,fc(t)&&dc(e)}function cc(e,t,n){return n(function(){fc(t)&&dc(e)})}function fc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fe(e,n)}catch{return!0}}function dc(e){var t=Je(e,1);t!==null&&Me(t,e,1,-1)}function us(e){var t=Ue();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:or,lastRenderedState:e},t.queue=e,e=e.dispatch=Pp.bind(null,B,e),[t.memoizedState,e]}function ar(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=B.updateQueue,t===null?(t={lastEffect:null,stores:null},B.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function pc(){return ze().memoizedState}function Xr(e,t,n,r){var l=Ue();B.flags|=e,l.memoizedState=ar(1|t,n,void 0,r===void 0?null:r)}function Dl(e,t,n,r){var l=ze();r=r===void 0?null:r;var i=void 0;if(b!==null){var o=b.memoizedState;if(i=o.destroy,r!==null&&ea(r,o.deps)){l.memoizedState=ar(t,n,i,r);return}}B.flags|=e,l.memoizedState=ar(1|t,n,i,r)}function cs(e,t){return Xr(8390656,8,e,t)}function ra(e,t){return Dl(2048,8,e,t)}function hc(e,t){return Dl(4,2,e,t)}function mc(e,t){return Dl(4,4,e,t)}function gc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vc(e,t,n){return n=n!=null?n.concat([e]):null,Dl(4,4,gc.bind(null,t,e),n)}function la(){}function yc(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ea(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function xc(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ea(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function wc(e,t,n){return Ut&21?(Fe(n,t)||(n=Nu(),B.lanes|=n,At|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function Cp(e,t){var n=I;I=n!==0&&4>n?n:4,e(!0);var r=hi.transition;hi.transition={};try{e(!1),t()}finally{I=n,hi.transition=r}}function kc(){return ze().memoizedState}function Np(e,t,n){var r=vt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Sc(e))Ec(t,n);else if(n=rc(e,t,n,r),n!==null){var l=ue();Me(n,e,r,l),Cc(n,t,r)}}function Pp(e,t,n){var r=vt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Sc(e))Ec(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,a=i(o,n);if(l.hasEagerState=!0,l.eagerState=a,Fe(a,o)){var s=t.interleaved;s===null?(l.next=l,bo(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}finally{}n=rc(e,t,l,r),n!==null&&(l=ue(),Me(n,e,r,l),Cc(n,t,r))}}function Sc(e){var t=e.alternate;return e===B||t!==null&&t===B}function Ec(e,t){Wn=xl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Cc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Io(e,n)}}var wl={readContext:_e,useCallback:le,useContext:le,useEffect:le,useImperativeHandle:le,useInsertionEffect:le,useLayoutEffect:le,useMemo:le,useReducer:le,useRef:le,useState:le,useDebugValue:le,useDeferredValue:le,useTransition:le,useMutableSource:le,useSyncExternalStore:le,useId:le,unstable_isNewReconciler:!1},jp={readContext:_e,useCallback:function(e,t){return Ue().memoizedState=[e,t===void 0?null:t],e},useContext:_e,useEffect:cs,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Xr(4194308,4,gc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Xr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Xr(4,2,e,t)},useMemo:function(e,t){var n=Ue();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ue();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Np.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=Ue();return e={current:e},t.memoizedState=e},useState:us,useDebugValue:la,useDeferredValue:function(e){return Ue().memoizedState=e},useTransition:function(){var e=us(!1),t=e[0];return e=Cp.bind(null,e[1]),Ue().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=B,l=Ue();if(U){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),ee===null)throw Error(S(349));Ut&30||sc(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,cs(cc.bind(null,r,i,e),[e]),r.flags|=2048,ar(9,uc.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Ue(),t=ee.identifierPrefix;if(U){var n=Xe,r=Ye;n=(r&~(1<<32-Ie(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ir++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ep++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_p={readContext:_e,useCallback:yc,useContext:_e,useEffect:ra,useImperativeHandle:vc,useInsertionEffect:hc,useLayoutEffect:mc,useMemo:xc,useReducer:mi,useRef:pc,useState:function(){return mi(or)},useDebugValue:la,useDeferredValue:function(e){var t=ze();return wc(t,b.memoizedState,e)},useTransition:function(){var e=mi(or)[0],t=ze().memoizedState;return[e,t]},useMutableSource:oc,useSyncExternalStore:ac,useId:kc,unstable_isNewReconciler:!1},zp={readContext:_e,useCallback:yc,useContext:_e,useEffect:ra,useImperativeHandle:vc,useInsertionEffect:hc,useLayoutEffect:mc,useMemo:xc,useReducer:gi,useRef:pc,useState:function(){return gi(or)},useDebugValue:la,useDeferredValue:function(e){var t=ze();return b===null?t.memoizedState=e:wc(t,b.memoizedState,e)},useTransition:function(){var e=gi(or)[0],t=ze().memoizedState;return[e,t]},useMutableSource:oc,useSyncExternalStore:ac,useId:kc,unstable_isNewReconciler:!1};function Re(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function to(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Il={isMounted:function(e){return(e=e._reactInternals)?Vt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ue(),l=vt(e),i=be(r,l);i.payload=t,n!=null&&(i.callback=n),t=mt(e,i,l),t!==null&&(Me(t,e,l,r),Kr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ue(),l=vt(e),i=be(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=mt(e,i,l),t!==null&&(Me(t,e,l,r),Kr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ue(),r=vt(e),l=be(n,r);l.tag=2,t!=null&&(l.callback=t),t=mt(e,l,r),t!==null&&(Me(t,e,r,n),Kr(t,e,r))}};function fs(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!qn(n,r)||!qn(l,i):!0}function Nc(e,t,n){var r=!1,l=wt,i=t.contextType;return typeof i=="object"&&i!==null?i=_e(i):(l=me(t)?Ft:ae.current,r=t.contextTypes,i=(r=r!=null)?dn(e,l):wt),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Il,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function ds(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Il.enqueueReplaceState(t,t.state,null)}function no(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Go(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=_e(i):(i=me(t)?Ft:ae.current,l.context=dn(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(to(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&Il.enqueueReplaceState(l,l.state,null),vl(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function gn(e,t){try{var n="",r=t;do n+=rd(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function vi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ro(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Tp=typeof WeakMap=="function"?WeakMap:Map;function Pc(e,t,n){n=be(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Sl||(Sl=!0,ho=r),ro(e,t)},n}function jc(e,t,n){n=be(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){ro(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){ro(e,t),typeof r!="function"&&(gt===null?gt=new Set([this]):gt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function ps(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Tp;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Hp.bind(null,e,t,n),t.then(e,e))}function hs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ms(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=be(-1,1),t.tag=2,mt(n,t,1))),n.lanes|=1),e)}var Lp=tt.ReactCurrentOwner,pe=!1;function se(e,t,n,r){t.child=e===null?nc(t,null,n,r):hn(t,e.child,n,r)}function gs(e,t,n,r,l){n=n.render;var i=t.ref;return un(t,l),r=ta(e,t,n,r,i,l),n=na(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,qe(e,t,l)):(U&&n&&Vo(t),t.flags|=1,se(e,t,r,l),t.child)}function vs(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!da(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,_c(e,t,i,r,l)):(e=Jr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(o,r)&&e.ref===t.ref)return qe(e,t,l)}return t.flags|=1,e=yt(i,r),e.ref=t.ref,e.return=t,t.child=e}function _c(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(qn(i,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,qe(e,t,l)}return lo(e,t,n,r,l)}function zc(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},M(rn,ve),ve|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,M(rn,ve),ve|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,M(rn,ve),ve|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,M(rn,ve),ve|=r;return se(e,t,l,n),t.child}function Tc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function lo(e,t,n,r,l){var i=me(n)?Ft:ae.current;return i=dn(t,i),un(t,l),n=ta(e,t,n,r,i,l),r=na(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,qe(e,t,l)):(U&&r&&Vo(t),t.flags|=1,se(e,t,n,l),t.child)}function ys(e,t,n,r,l){if(me(n)){var i=!0;dl(t)}else i=!1;if(un(t,l),t.stateNode===null)br(e,t),Nc(t,n,r),no(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var s=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=_e(u):(u=me(n)?Ft:ae.current,u=dn(t,u));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||s!==u)&&ds(t,o,r,u),lt=!1;var m=t.memoizedState;o.state=m,vl(t,r,o,l),s=t.memoizedState,a!==r||m!==s||he.current||lt?(typeof d=="function"&&(to(t,n,d,r),s=t.memoizedState),(a=lt||fs(t,n,a,r,m,s,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),o.props=r,o.state=s,o.context=u,r=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,lc(e,t),a=t.memoizedProps,u=t.type===t.elementType?a:Re(t.type,a),o.props=u,f=t.pendingProps,m=o.context,s=n.contextType,typeof s=="object"&&s!==null?s=_e(s):(s=me(n)?Ft:ae.current,s=dn(t,s));var y=n.getDerivedStateFromProps;(d=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==s)&&ds(t,o,r,s),lt=!1,m=t.memoizedState,o.state=m,vl(t,r,o,l);var v=t.memoizedState;a!==f||m!==v||he.current||lt?(typeof y=="function"&&(to(t,n,y,r),v=t.memoizedState),(u=lt||fs(t,n,u,r,m,v,s)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,v,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,v,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),o.props=r,o.state=v,o.context=s,r=u):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return io(e,t,n,r,i,l)}function io(e,t,n,r,l,i){Tc(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&rs(t,n,!1),qe(e,t,i);r=t.stateNode,Lp.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=hn(t,e.child,null,i),t.child=hn(t,null,a,i)):se(e,t,a,i),t.memoizedState=r.state,l&&rs(t,n,!0),t.child}function Lc(e){var t=e.stateNode;t.pendingContext?ns(e,t.pendingContext,t.pendingContext!==t.context):t.context&&ns(e,t.context,!1),Zo(e,t.containerInfo)}function xs(e,t,n,r,l){return pn(),Qo(l),t.flags|=256,se(e,t,n,r),t.child}var oo={dehydrated:null,treeContext:null,retryLane:0};function ao(e){return{baseLanes:e,cachePool:null,transitions:null}}function Rc(e,t,n){var r=t.pendingProps,l=A.current,i=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),M(A,l&1),e===null)return qi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=$l(o,r,0,null),e=It(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=ao(n),t.memoizedState=oo,e):ia(t,o));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return Rp(e,t,o,r,a,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,a=l.sibling;var s={mode:"hidden",children:r.children};return!(o&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=yt(l,s),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?i=yt(a,i):(i=It(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?ao(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=oo,r}return i=e.child,e=i.sibling,r=yt(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ia(e,t){return t=$l({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ir(e,t,n,r){return r!==null&&Qo(r),hn(t,e.child,null,n),e=ia(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Rp(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=vi(Error(S(422))),Ir(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=$l({mode:"visible",children:r.children},l,0,null),i=It(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&hn(t,e.child,null,o),t.child.memoizedState=ao(o),t.memoizedState=oo,i);if(!(t.mode&1))return Ir(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(S(419)),r=vi(i,r,void 0),Ir(e,t,o,r)}if(a=(o&e.childLanes)!==0,pe||a){if(r=ee,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Je(e,l),Me(r,e,l,-1))}return fa(),r=vi(Error(S(421))),Ir(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Qp.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,ye=ht(l.nextSibling),xe=t,U=!0,De=null,e!==null&&(Ce[Ne++]=Ye,Ce[Ne++]=Xe,Ce[Ne++]=$t,Ye=e.id,Xe=e.overflow,$t=t),t=ia(t,r.children),t.flags|=4096,t)}function ws(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),eo(e.return,t,n)}function yi(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Oc(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(se(e,t,r.children,n),r=A.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ws(e,n,t);else if(e.tag===19)ws(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(M(A,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&yl(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),yi(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&yl(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}yi(t,!0,n,null,i);break;case"together":yi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function br(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function qe(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),At|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=yt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Op(e,t,n){switch(t.tag){case 3:Lc(t),pn();break;case 5:ic(t);break;case 1:me(t.type)&&dl(t);break;case 4:Zo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;M(ml,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(M(A,A.current&1),t.flags|=128,null):n&t.child.childLanes?Rc(e,t,n):(M(A,A.current&1),e=qe(e,t,n),e!==null?e.sibling:null);M(A,A.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Oc(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),M(A,A.current),r)break;return null;case 22:case 23:return t.lanes=0,zc(e,t,n)}return qe(e,t,n)}var Dc,so,Ic,Mc;Dc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};so=function(){};Ic=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Rt(Ve.current);var i=null;switch(n){case"input":l=Ti(e,l),r=Ti(e,r),i=[];break;case"select":l=W({},l,{value:void 0}),r=W({},r,{value:void 0}),i=[];break;case"textarea":l=Oi(e,l),r=Oi(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=cl)}Ii(n,r);var o;n=null;for(u in l)if(!r.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var a=l[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Kn.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var s=r[u];if(a=l!=null?l[u]:void 0,r.hasOwnProperty(u)&&s!==a&&(s!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in s)s.hasOwnProperty(o)&&a[o]!==s[o]&&(n||(n={}),n[o]=s[o])}else n||(i||(i=[]),i.push(u,n)),n=s;else u==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(u,s)):u==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(u,""+s):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Kn.hasOwnProperty(u)?(s!=null&&u==="onScroll"&&F("scroll",e),i||a===s||(i=[])):(i=i||[]).push(u,s))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};Mc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ln(e,t){if(!U)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Dp(e,t,n){var r=t.pendingProps;switch(Ho(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ie(t),null;case 1:return me(t.type)&&fl(),ie(t),null;case 3:return r=t.stateNode,mn(),$(he),$(ae),qo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Or(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,De!==null&&(vo(De),De=null))),so(e,t),ie(t),null;case 5:Jo(t);var l=Rt(lr.current);if(n=t.type,e!==null&&t.stateNode!=null)Ic(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(S(166));return ie(t),null}if(e=Rt(Ve.current),Or(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Ae]=t,r[nr]=i,e=(t.mode&1)!==0,n){case"dialog":F("cancel",r),F("close",r);break;case"iframe":case"object":case"embed":F("load",r);break;case"video":case"audio":for(l=0;l<Mn.length;l++)F(Mn[l],r);break;case"source":F("error",r);break;case"img":case"image":case"link":F("error",r),F("load",r);break;case"details":F("toggle",r);break;case"input":za(r,i),F("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},F("invalid",r);break;case"textarea":La(r,i),F("invalid",r)}Ii(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Rr(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Rr(r.textContent,a,e),l=["children",""+a]):Kn.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&F("scroll",r)}switch(n){case"input":Cr(r),Ta(r,i,!0);break;case"textarea":Cr(r),Ra(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=cl)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Ae]=t,e[nr]=r,Dc(e,t,!1,!1),t.stateNode=e;e:{switch(o=Mi(n,r),n){case"dialog":F("cancel",e),F("close",e),l=r;break;case"iframe":case"object":case"embed":F("load",e),l=r;break;case"video":case"audio":for(l=0;l<Mn.length;l++)F(Mn[l],e);l=r;break;case"source":F("error",e),l=r;break;case"img":case"image":case"link":F("error",e),F("load",e),l=r;break;case"details":F("toggle",e),l=r;break;case"input":za(e,r),l=Ti(e,r),F("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=W({},r,{value:void 0}),F("invalid",e);break;case"textarea":La(e,r),l=Oi(e,r),F("invalid",e);break;default:l=r}Ii(n,l),a=l;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?pu(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&fu(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Yn(e,s):typeof s=="number"&&Yn(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Kn.hasOwnProperty(i)?s!=null&&i==="onScroll"&&F("scroll",e):s!=null&&zo(e,i,s,o))}switch(n){case"input":Cr(e),Ta(e,r,!1);break;case"textarea":Cr(e),Ra(e);break;case"option":r.value!=null&&e.setAttribute("value",""+xt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?ln(e,!!r.multiple,i,!1):r.defaultValue!=null&&ln(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=cl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ie(t),null;case 6:if(e&&t.stateNode!=null)Mc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(S(166));if(n=Rt(lr.current),Rt(Ve.current),Or(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ae]=t,(i=r.nodeValue!==n)&&(e=xe,e!==null))switch(e.tag){case 3:Rr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Rr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ae]=t,t.stateNode=r}return ie(t),null;case 13:if($(A),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(U&&ye!==null&&t.mode&1&&!(t.flags&128))ec(),pn(),t.flags|=98560,i=!1;else if(i=Or(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(S(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(S(317));i[Ae]=t}else pn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ie(t),i=!1}else De!==null&&(vo(De),De=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||A.current&1?G===0&&(G=3):fa())),t.updateQueue!==null&&(t.flags|=4),ie(t),null);case 4:return mn(),so(e,t),e===null&&er(t.stateNode.containerInfo),ie(t),null;case 10:return Xo(t.type._context),ie(t),null;case 17:return me(t.type)&&fl(),ie(t),null;case 19:if($(A),i=t.memoizedState,i===null)return ie(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)Ln(i,!1);else{if(G!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=yl(e),o!==null){for(t.flags|=128,Ln(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return M(A,A.current&1|2),t.child}e=e.sibling}i.tail!==null&&K()>vn&&(t.flags|=128,r=!0,Ln(i,!1),t.lanes=4194304)}else{if(!r)if(e=yl(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ln(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!U)return ie(t),null}else 2*K()-i.renderingStartTime>vn&&n!==1073741824&&(t.flags|=128,r=!0,Ln(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=K(),t.sibling=null,n=A.current,M(A,r?n&1|2:n&1),t):(ie(t),null);case 22:case 23:return ca(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ve&1073741824&&(ie(t),t.subtreeFlags&6&&(t.flags|=8192)):ie(t),null;case 24:return null;case 25:return null}throw Error(S(156,t.tag))}function Ip(e,t){switch(Ho(t),t.tag){case 1:return me(t.type)&&fl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return mn(),$(he),$(ae),qo(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Jo(t),null;case 13:if($(A),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));pn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $(A),null;case 4:return mn(),null;case 10:return Xo(t.type._context),null;case 22:case 23:return ca(),null;case 24:return null;default:return null}}var Mr=!1,oe=!1,Mp=typeof WeakSet=="function"?WeakSet:Set,N=null;function nn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){V(e,t,r)}else n.current=null}function uo(e,t,n){try{n()}catch(r){V(e,t,r)}}var ks=!1;function Fp(e,t){if(Ki=al,e=Bu(),Wo(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,s=-1,u=0,d=0,f=e,m=null;t:for(;;){for(var y;f!==n||l!==0&&f.nodeType!==3||(a=o+l),f!==i||r!==0&&f.nodeType!==3||(s=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(y=f.firstChild)!==null;)m=f,f=y;for(;;){if(f===e)break t;if(m===n&&++u===l&&(a=o),m===i&&++d===r&&(s=o),(y=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=y}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Yi={focusedElem:e,selectionRange:n},al=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var k=v.memoizedProps,E=v.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?k:Re(t.type,k),E);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(S(163))}}catch(x){V(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return v=ks,ks=!1,v}function Vn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&uo(t,n,i)}l=l.next}while(l!==r)}}function Ml(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function co(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Fc(e){var t=e.alternate;t!==null&&(e.alternate=null,Fc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ae],delete t[nr],delete t[Gi],delete t[xp],delete t[wp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function $c(e){return e.tag===5||e.tag===3||e.tag===4}function Ss(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$c(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function fo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=cl));else if(r!==4&&(e=e.child,e!==null))for(fo(e,t,n),e=e.sibling;e!==null;)fo(e,t,n),e=e.sibling}function po(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(po(e,t,n),e=e.sibling;e!==null;)po(e,t,n),e=e.sibling}var te=null,Oe=!1;function nt(e,t,n){for(n=n.child;n!==null;)Uc(e,t,n),n=n.sibling}function Uc(e,t,n){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(_l,n)}catch{}switch(n.tag){case 5:oe||nn(n,t);case 6:var r=te,l=Oe;te=null,nt(e,t,n),te=r,Oe=l,te!==null&&(Oe?(e=te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):te.removeChild(n.stateNode));break;case 18:te!==null&&(Oe?(e=te,n=n.stateNode,e.nodeType===8?fi(e.parentNode,n):e.nodeType===1&&fi(e,n),Zn(e)):fi(te,n.stateNode));break;case 4:r=te,l=Oe,te=n.stateNode.containerInfo,Oe=!0,nt(e,t,n),te=r,Oe=l;break;case 0:case 11:case 14:case 15:if(!oe&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&uo(n,t,o),l=l.next}while(l!==r)}nt(e,t,n);break;case 1:if(!oe&&(nn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){V(n,t,a)}nt(e,t,n);break;case 21:nt(e,t,n);break;case 22:n.mode&1?(oe=(r=oe)||n.memoizedState!==null,nt(e,t,n),oe=r):nt(e,t,n);break;default:nt(e,t,n)}}function Es(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Mp),t.forEach(function(r){var l=Kp.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Le(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:te=a.stateNode,Oe=!1;break e;case 3:te=a.stateNode.containerInfo,Oe=!0;break e;case 4:te=a.stateNode.containerInfo,Oe=!0;break e}a=a.return}if(te===null)throw Error(S(160));Uc(i,o,l),te=null,Oe=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(u){V(l,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Ac(t,e),t=t.sibling}function Ac(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Le(t,e),$e(e),r&4){try{Vn(3,e,e.return),Ml(3,e)}catch(k){V(e,e.return,k)}try{Vn(5,e,e.return)}catch(k){V(e,e.return,k)}}break;case 1:Le(t,e),$e(e),r&512&&n!==null&&nn(n,n.return);break;case 5:if(Le(t,e),$e(e),r&512&&n!==null&&nn(n,n.return),e.flags&32){var l=e.stateNode;try{Yn(l,"")}catch(k){V(e,e.return,k)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&su(l,i),Mi(a,o);var u=Mi(a,i);for(o=0;o<s.length;o+=2){var d=s[o],f=s[o+1];d==="style"?pu(l,f):d==="dangerouslySetInnerHTML"?fu(l,f):d==="children"?Yn(l,f):zo(l,d,f,u)}switch(a){case"input":Li(l,i);break;case"textarea":uu(l,i);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?ln(l,!!i.multiple,y,!1):m!==!!i.multiple&&(i.defaultValue!=null?ln(l,!!i.multiple,i.defaultValue,!0):ln(l,!!i.multiple,i.multiple?[]:"",!1))}l[nr]=i}catch(k){V(e,e.return,k)}}break;case 6:if(Le(t,e),$e(e),r&4){if(e.stateNode===null)throw Error(S(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(k){V(e,e.return,k)}}break;case 3:if(Le(t,e),$e(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Zn(t.containerInfo)}catch(k){V(e,e.return,k)}break;case 4:Le(t,e),$e(e);break;case 13:Le(t,e),$e(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(sa=K())),r&4&&Es(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(oe=(u=oe)||d,Le(t,e),oe=u):Le(t,e),$e(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(N=e,d=e.child;d!==null;){for(f=N=d;N!==null;){switch(m=N,y=m.child,m.tag){case 0:case 11:case 14:case 15:Vn(4,m,m.return);break;case 1:nn(m,m.return);var v=m.stateNode;if(typeof v.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(k){V(r,n,k)}}break;case 5:nn(m,m.return);break;case 22:if(m.memoizedState!==null){Ns(f);continue}}y!==null?(y.return=m,N=y):Ns(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{l=f.stateNode,u?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,s=f.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=du("display",o))}catch(k){V(e,e.return,k)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(k){V(e,e.return,k)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Le(t,e),$e(e),r&4&&Es(e);break;case 21:break;default:Le(t,e),$e(e)}}function $e(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if($c(n)){var r=n;break e}n=n.return}throw Error(S(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Yn(l,""),r.flags&=-33);var i=Ss(e);po(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ss(e);fo(e,a,o);break;default:throw Error(S(161))}}catch(s){V(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function $p(e,t,n){N=e,Bc(e)}function Bc(e,t,n){for(var r=(e.mode&1)!==0;N!==null;){var l=N,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||Mr;if(!o){var a=l.alternate,s=a!==null&&a.memoizedState!==null||oe;a=Mr;var u=oe;if(Mr=o,(oe=s)&&!u)for(N=l;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?Ps(l):s!==null?(s.return=o,N=s):Ps(l);for(;i!==null;)N=i,Bc(i),i=i.sibling;N=l,Mr=a,oe=u}Cs(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,N=i):Cs(e)}}function Cs(e){for(;N!==null;){var t=N;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:oe||Ml(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!oe)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Re(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ss(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ss(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&Zn(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(S(163))}oe||t.flags&512&&co(t)}catch(m){V(t,t.return,m)}}if(t===e){N=null;break}if(n=t.sibling,n!==null){n.return=t.return,N=n;break}N=t.return}}function Ns(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var n=t.sibling;if(n!==null){n.return=t.return,N=n;break}N=t.return}}function Ps(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ml(4,t)}catch(s){V(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){V(t,l,s)}}var i=t.return;try{co(t)}catch(s){V(t,i,s)}break;case 5:var o=t.return;try{co(t)}catch(s){V(t,o,s)}}}catch(s){V(t,t.return,s)}if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}var Up=Math.ceil,kl=tt.ReactCurrentDispatcher,oa=tt.ReactCurrentOwner,je=tt.ReactCurrentBatchConfig,D=0,ee=null,Y=null,ne=0,ve=0,rn=St(0),G=0,sr=null,At=0,Fl=0,aa=0,Hn=null,de=null,sa=0,vn=1/0,Qe=null,Sl=!1,ho=null,gt=null,Fr=!1,ut=null,El=0,Qn=0,mo=null,Gr=-1,Zr=0;function ue(){return D&6?K():Gr!==-1?Gr:Gr=K()}function vt(e){return e.mode&1?D&2&&ne!==0?ne&-ne:Sp.transition!==null?(Zr===0&&(Zr=Nu()),Zr):(e=I,e!==0||(e=window.event,e=e===void 0?16:Ru(e.type)),e):1}function Me(e,t,n,r){if(50<Qn)throw Qn=0,mo=null,Error(S(185));pr(e,n,r),(!(D&2)||e!==ee)&&(e===ee&&(!(D&2)&&(Fl|=n),G===4&&ot(e,ne)),ge(e,r),n===1&&D===0&&!(t.mode&1)&&(vn=K()+500,Ol&&Et()))}function ge(e,t){var n=e.callbackNode;Sd(e,t);var r=ol(e,e===ee?ne:0);if(r===0)n!==null&&Ia(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ia(n),t===1)e.tag===0?kp(js.bind(null,e)):Zu(js.bind(null,e)),vp(function(){!(D&6)&&Et()}),n=null;else{switch(Pu(r)){case 1:n=Do;break;case 4:n=Eu;break;case 16:n=il;break;case 536870912:n=Cu;break;default:n=il}n=bc(n,Wc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Wc(e,t){if(Gr=-1,Zr=0,D&6)throw Error(S(327));var n=e.callbackNode;if(cn()&&e.callbackNode!==n)return null;var r=ol(e,e===ee?ne:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Cl(e,r);else{t=r;var l=D;D|=2;var i=Hc();(ee!==e||ne!==t)&&(Qe=null,vn=K()+500,Dt(e,t));do try{Wp();break}catch(a){Vc(e,a)}while(!0);Yo(),kl.current=i,D=l,Y!==null?t=0:(ee=null,ne=0,t=G)}if(t!==0){if(t===2&&(l=Bi(e),l!==0&&(r=l,t=go(e,l))),t===1)throw n=sr,Dt(e,0),ot(e,r),ge(e,K()),n;if(t===6)ot(e,r);else{if(l=e.current.alternate,!(r&30)&&!Ap(l)&&(t=Cl(e,r),t===2&&(i=Bi(e),i!==0&&(r=i,t=go(e,i))),t===1))throw n=sr,Dt(e,0),ot(e,r),ge(e,K()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(S(345));case 2:zt(e,de,Qe);break;case 3:if(ot(e,r),(r&130023424)===r&&(t=sa+500-K(),10<t)){if(ol(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ue(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=bi(zt.bind(null,e,de,Qe),t);break}zt(e,de,Qe);break;case 4:if(ot(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Ie(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=K()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Up(r/1960))-r,10<r){e.timeoutHandle=bi(zt.bind(null,e,de,Qe),r);break}zt(e,de,Qe);break;case 5:zt(e,de,Qe);break;default:throw Error(S(329))}}}return ge(e,K()),e.callbackNode===n?Wc.bind(null,e):null}function go(e,t){var n=Hn;return e.current.memoizedState.isDehydrated&&(Dt(e,t).flags|=256),e=Cl(e,t),e!==2&&(t=de,de=n,t!==null&&vo(t)),e}function vo(e){de===null?de=e:de.push.apply(de,e)}function Ap(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!Fe(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ot(e,t){for(t&=~aa,t&=~Fl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ie(t),r=1<<n;e[n]=-1,t&=~r}}function js(e){if(D&6)throw Error(S(327));cn();var t=ol(e,0);if(!(t&1))return ge(e,K()),null;var n=Cl(e,t);if(e.tag!==0&&n===2){var r=Bi(e);r!==0&&(t=r,n=go(e,r))}if(n===1)throw n=sr,Dt(e,0),ot(e,t),ge(e,K()),n;if(n===6)throw Error(S(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,zt(e,de,Qe),ge(e,K()),null}function ua(e,t){var n=D;D|=1;try{return e(t)}finally{D=n,D===0&&(vn=K()+500,Ol&&Et())}}function Bt(e){ut!==null&&ut.tag===0&&!(D&6)&&cn();var t=D;D|=1;var n=je.transition,r=I;try{if(je.transition=null,I=1,e)return e()}finally{I=r,je.transition=n,D=t,!(D&6)&&Et()}}function ca(){ve=rn.current,$(rn)}function Dt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,gp(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(Ho(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&fl();break;case 3:mn(),$(he),$(ae),qo();break;case 5:Jo(r);break;case 4:mn();break;case 13:$(A);break;case 19:$(A);break;case 10:Xo(r.type._context);break;case 22:case 23:ca()}n=n.return}if(ee=e,Y=e=yt(e.current,null),ne=ve=t,G=0,sr=null,aa=Fl=At=0,de=Hn=null,Lt!==null){for(t=0;t<Lt.length;t++)if(n=Lt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}Lt=null}return e}function Vc(e,t){do{var n=Y;try{if(Yo(),Yr.current=wl,xl){for(var r=B.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}xl=!1}if(Ut=0,J=b=B=null,Wn=!1,ir=0,oa.current=null,n===null||n.return===null){G=1,sr=t,Y=null;break}e:{var i=e,o=n.return,a=n,s=t;if(t=ne,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=s,d=a,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var m=d.alternate;m?(d.updateQueue=m.updateQueue,d.memoizedState=m.memoizedState,d.lanes=m.lanes):(d.updateQueue=null,d.memoizedState=null)}var y=hs(o);if(y!==null){y.flags&=-257,ms(y,o,a,i,t),y.mode&1&&ps(i,u,t),t=y,s=u;var v=t.updateQueue;if(v===null){var k=new Set;k.add(s),t.updateQueue=k}else v.add(s);break e}else{if(!(t&1)){ps(i,u,t),fa();break e}s=Error(S(426))}}else if(U&&a.mode&1){var E=hs(o);if(E!==null){!(E.flags&65536)&&(E.flags|=256),ms(E,o,a,i,t),Qo(gn(s,a));break e}}i=s=gn(s,a),G!==4&&(G=2),Hn===null?Hn=[i]:Hn.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=Pc(i,s,t);as(i,p);break e;case 1:a=s;var c=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(gt===null||!gt.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var x=jc(i,a,t);as(i,x);break e}}i=i.return}while(i!==null)}Kc(n)}catch(C){t=C,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function Hc(){var e=kl.current;return kl.current=wl,e===null?wl:e}function fa(){(G===0||G===3||G===2)&&(G=4),ee===null||!(At&268435455)&&!(Fl&268435455)||ot(ee,ne)}function Cl(e,t){var n=D;D|=2;var r=Hc();(ee!==e||ne!==t)&&(Qe=null,Dt(e,t));do try{Bp();break}catch(l){Vc(e,l)}while(!0);if(Yo(),D=n,kl.current=r,Y!==null)throw Error(S(261));return ee=null,ne=0,G}function Bp(){for(;Y!==null;)Qc(Y)}function Wp(){for(;Y!==null&&!pd();)Qc(Y)}function Qc(e){var t=Xc(e.alternate,e,ve);e.memoizedProps=e.pendingProps,t===null?Kc(e):Y=t,oa.current=null}function Kc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Ip(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{G=6,Y=null;return}}else if(n=Dp(n,t,ve),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);G===0&&(G=5)}function zt(e,t,n){var r=I,l=je.transition;try{je.transition=null,I=1,Vp(e,t,n,r)}finally{je.transition=l,I=r}return null}function Vp(e,t,n,r){do cn();while(ut!==null);if(D&6)throw Error(S(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(S(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(Ed(e,i),e===ee&&(Y=ee=null,ne=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Fr||(Fr=!0,bc(il,function(){return cn(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=je.transition,je.transition=null;var o=I;I=1;var a=D;D|=4,oa.current=null,Fp(e,n),Ac(n,e),up(Yi),al=!!Ki,Yi=Ki=null,e.current=n,$p(n),hd(),D=a,I=o,je.transition=i}else e.current=n;if(Fr&&(Fr=!1,ut=e,El=l),i=e.pendingLanes,i===0&&(gt=null),vd(n.stateNode),ge(e,K()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Sl)throw Sl=!1,e=ho,ho=null,e;return El&1&&e.tag!==0&&cn(),i=e.pendingLanes,i&1?e===mo?Qn++:(Qn=0,mo=e):Qn=0,Et(),null}function cn(){if(ut!==null){var e=Pu(El),t=je.transition,n=I;try{if(je.transition=null,I=16>e?16:e,ut===null)var r=!1;else{if(e=ut,ut=null,El=0,D&6)throw Error(S(331));var l=D;for(D|=4,N=e.current;N!==null;){var i=N,o=i.child;if(N.flags&16){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var u=a[s];for(N=u;N!==null;){var d=N;switch(d.tag){case 0:case 11:case 15:Vn(8,d,i)}var f=d.child;if(f!==null)f.return=d,N=f;else for(;N!==null;){d=N;var m=d.sibling,y=d.return;if(Fc(d),d===u){N=null;break}if(m!==null){m.return=y,N=m;break}N=y}}}var v=i.alternate;if(v!==null){var k=v.child;if(k!==null){v.child=null;do{var E=k.sibling;k.sibling=null,k=E}while(k!==null)}}N=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,N=o;else e:for(;N!==null;){if(i=N,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Vn(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,N=p;break e}N=i.return}}var c=e.current;for(N=c;N!==null;){o=N;var h=o.child;if(o.subtreeFlags&2064&&h!==null)h.return=o,N=h;else e:for(o=c;N!==null;){if(a=N,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ml(9,a)}}catch(C){V(a,a.return,C)}if(a===o){N=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,N=x;break e}N=a.return}}if(D=l,Et(),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(_l,e)}catch{}r=!0}return r}finally{I=n,je.transition=t}}return!1}function _s(e,t,n){t=gn(n,t),t=Pc(e,t,1),e=mt(e,t,1),t=ue(),e!==null&&(pr(e,1,t),ge(e,t))}function V(e,t,n){if(e.tag===3)_s(e,e,n);else for(;t!==null;){if(t.tag===3){_s(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(gt===null||!gt.has(r))){e=gn(n,e),e=jc(t,e,1),t=mt(t,e,1),e=ue(),t!==null&&(pr(t,1,e),ge(t,e));break}}t=t.return}}function Hp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ue(),e.pingedLanes|=e.suspendedLanes&n,ee===e&&(ne&n)===n&&(G===4||G===3&&(ne&130023424)===ne&&500>K()-sa?Dt(e,0):aa|=n),ge(e,t)}function Yc(e,t){t===0&&(e.mode&1?(t=jr,jr<<=1,!(jr&130023424)&&(jr=4194304)):t=1);var n=ue();e=Je(e,t),e!==null&&(pr(e,t,n),ge(e,n))}function Qp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Yc(e,n)}function Kp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(S(314))}r!==null&&r.delete(t),Yc(e,n)}var Xc;Xc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||he.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,Op(e,t,n);pe=!!(e.flags&131072)}else pe=!1,U&&t.flags&1048576&&Ju(t,hl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;br(e,t),e=t.pendingProps;var l=dn(t,ae.current);un(t,n),l=ta(null,t,r,e,l,n);var i=na();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,me(r)?(i=!0,dl(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Go(t),l.updater=Il,t.stateNode=l,l._reactInternals=t,no(t,r,e,n),t=io(null,t,r,!0,i,n)):(t.tag=0,U&&i&&Vo(t),se(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(br(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Xp(r),e=Re(r,e),l){case 0:t=lo(null,t,r,e,n);break e;case 1:t=ys(null,t,r,e,n);break e;case 11:t=gs(null,t,r,e,n);break e;case 14:t=vs(null,t,r,Re(r.type,e),n);break e}throw Error(S(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),lo(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),ys(e,t,r,l,n);case 3:e:{if(Lc(t),e===null)throw Error(S(387));r=t.pendingProps,i=t.memoizedState,l=i.element,lc(e,t),vl(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=gn(Error(S(423)),t),t=xs(e,t,r,n,l);break e}else if(r!==l){l=gn(Error(S(424)),t),t=xs(e,t,r,n,l);break e}else for(ye=ht(t.stateNode.containerInfo.firstChild),xe=t,U=!0,De=null,n=nc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(pn(),r===l){t=qe(e,t,n);break e}se(e,t,r,n)}t=t.child}return t;case 5:return ic(t),e===null&&qi(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,Xi(r,l)?o=null:i!==null&&Xi(r,i)&&(t.flags|=32),Tc(e,t),se(e,t,o,n),t.child;case 6:return e===null&&qi(t),null;case 13:return Rc(e,t,n);case 4:return Zo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=hn(t,null,r,n):se(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),gs(e,t,r,l,n);case 7:return se(e,t,t.pendingProps,n),t.child;case 8:return se(e,t,t.pendingProps.children,n),t.child;case 12:return se(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,M(ml,r._currentValue),r._currentValue=o,i!==null)if(Fe(i.value,o)){if(i.children===l.children&&!he.current){t=qe(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=be(-1,n&-n),s.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?s.next=s:(s.next=d.next,d.next=s),u.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),eo(i.return,n,t),a.lanes|=n;break}s=s.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(S(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),eo(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}se(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,un(t,n),l=_e(l),r=r(l),t.flags|=1,se(e,t,r,n),t.child;case 14:return r=t.type,l=Re(r,t.pendingProps),l=Re(r.type,l),vs(e,t,r,l,n);case 15:return _c(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Re(r,l),br(e,t),t.tag=1,me(r)?(e=!0,dl(t)):e=!1,un(t,n),Nc(t,r,l),no(t,r,l,n),io(null,t,r,!0,e,n);case 19:return Oc(e,t,n);case 22:return zc(e,t,n)}throw Error(S(156,t.tag))};function bc(e,t){return Su(e,t)}function Yp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pe(e,t,n,r){return new Yp(e,t,n,r)}function da(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xp(e){if(typeof e=="function")return da(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Lo)return 11;if(e===Ro)return 14}return 2}function yt(e,t){var n=e.alternate;return n===null?(n=Pe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Jr(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")da(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Yt:return It(n.children,l,i,t);case To:o=8,l|=8;break;case Pi:return e=Pe(12,n,t,l|2),e.elementType=Pi,e.lanes=i,e;case ji:return e=Pe(13,n,t,l),e.elementType=ji,e.lanes=i,e;case _i:return e=Pe(19,n,t,l),e.elementType=_i,e.lanes=i,e;case iu:return $l(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ru:o=10;break e;case lu:o=9;break e;case Lo:o=11;break e;case Ro:o=14;break e;case rt:o=16,r=null;break e}throw Error(S(130,e==null?e:typeof e,""))}return t=Pe(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function It(e,t,n,r){return e=Pe(7,e,r,t),e.lanes=n,e}function $l(e,t,n,r){return e=Pe(22,e,r,t),e.elementType=iu,e.lanes=n,e.stateNode={isHidden:!1},e}function xi(e,t,n){return e=Pe(6,e,null,t),e.lanes=n,e}function wi(e,t,n){return t=Pe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function bp(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function pa(e,t,n,r,l,i,o,a,s){return e=new bp(e,t,n,a,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Pe(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Go(i),e}function Gp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Gc(e){if(!e)return wt;e=e._reactInternals;e:{if(Vt(e)!==e||e.tag!==1)throw Error(S(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(S(171))}if(e.tag===1){var n=e.type;if(me(n))return Gu(e,n,t)}return t}function Zc(e,t,n,r,l,i,o,a,s){return e=pa(n,r,!0,e,l,i,o,a,s),e.context=Gc(null),n=e.current,r=ue(),l=vt(n),i=be(r,l),i.callback=t??null,mt(n,i,l),e.current.lanes=l,pr(e,l,r),ge(e,r),e}function Ul(e,t,n,r){var l=t.current,i=ue(),o=vt(l);return n=Gc(n),t.context===null?t.context=n:t.pendingContext=n,t=be(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=mt(l,t,o),e!==null&&(Me(e,l,o,i),Kr(e,l,o)),o}function Nl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function zs(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ha(e,t){zs(e,t),(e=e.alternate)&&zs(e,t)}function Zp(){return null}var Jc=typeof reportError=="function"?reportError:function(e){console.error(e)};function ma(e){this._internalRoot=e}Al.prototype.render=ma.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));Ul(e,t,null,null)};Al.prototype.unmount=ma.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Bt(function(){Ul(null,e,null,null)}),t[Ze]=null}};function Al(e){this._internalRoot=e}Al.prototype.unstable_scheduleHydration=function(e){if(e){var t=zu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<it.length&&t!==0&&t<it[n].priority;n++);it.splice(n,0,e),n===0&&Lu(e)}};function ga(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Bl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ts(){}function Jp(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var u=Nl(o);i.call(u)}}var o=Zc(t,r,e,0,null,!1,!1,"",Ts);return e._reactRootContainer=o,e[Ze]=o.current,er(e.nodeType===8?e.parentNode:e),Bt(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var u=Nl(s);a.call(u)}}var s=pa(e,0,!1,null,null,!1,!1,"",Ts);return e._reactRootContainer=s,e[Ze]=s.current,er(e.nodeType===8?e.parentNode:e),Bt(function(){Ul(t,s,n,r)}),s}function Wl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var a=l;l=function(){var s=Nl(o);a.call(s)}}Ul(t,o,e,l)}else o=Jp(n,t,e,l,r);return Nl(o)}ju=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=In(t.pendingLanes);n!==0&&(Io(t,n|1),ge(t,K()),!(D&6)&&(vn=K()+500,Et()))}break;case 13:Bt(function(){var r=Je(e,1);if(r!==null){var l=ue();Me(r,e,1,l)}}),ha(e,1)}};Mo=function(e){if(e.tag===13){var t=Je(e,134217728);if(t!==null){var n=ue();Me(t,e,134217728,n)}ha(e,134217728)}};_u=function(e){if(e.tag===13){var t=vt(e),n=Je(e,t);if(n!==null){var r=ue();Me(n,e,t,r)}ha(e,t)}};zu=function(){return I};Tu=function(e,t){var n=I;try{return I=e,t()}finally{I=n}};$i=function(e,t,n){switch(t){case"input":if(Li(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Rl(r);if(!l)throw Error(S(90));au(r),Li(r,l)}}}break;case"textarea":uu(e,n);break;case"select":t=n.value,t!=null&&ln(e,!!n.multiple,t,!1)}};gu=ua;vu=Bt;var qp={usingClientEntryPoint:!1,Events:[mr,Zt,Rl,hu,mu,ua]},Rn={findFiberByHostInstance:Tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},eh={bundleType:Rn.bundleType,version:Rn.version,rendererPackageName:Rn.rendererPackageName,rendererConfig:Rn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:tt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=wu(e),e===null?null:e.stateNode},findFiberByHostInstance:Rn.findFiberByHostInstance||Zp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $r=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$r.isDisabled&&$r.supportsFiber)try{_l=$r.inject(eh),We=$r}catch{}}ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qp;ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ga(t))throw Error(S(200));return Gp(e,t,null,n)};ke.createRoot=function(e,t){if(!ga(e))throw Error(S(299));var n=!1,r="",l=Jc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=pa(e,1,!1,null,null,n,!1,r,l),e[Ze]=t.current,er(e.nodeType===8?e.parentNode:e),new ma(t)};ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=wu(t),e=e===null?null:e.stateNode,e};ke.flushSync=function(e){return Bt(e)};ke.hydrate=function(e,t,n){if(!Bl(t))throw Error(S(200));return Wl(null,e,t,!0,n)};ke.hydrateRoot=function(e,t,n){if(!ga(e))throw Error(S(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=Jc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=Zc(t,null,e,1,n??null,l,!1,i,o),e[Ze]=t.current,er(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Al(t)};ke.render=function(e,t,n){if(!Bl(t))throw Error(S(200));return Wl(null,e,t,!1,n)};ke.unmountComponentAtNode=function(e){if(!Bl(e))throw Error(S(40));return e._reactRootContainer?(Bt(function(){Wl(null,null,e,!1,function(){e._reactRootContainer=null,e[Ze]=null})}),!0):!1};ke.unstable_batchedUpdates=ua;ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Bl(n))throw Error(S(200));if(e==null||e._reactInternals===void 0)throw Error(S(38));return Wl(e,t,n,!1,r)};ke.version="18.3.1-next-f1338f8080-20240426";function qc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qc)}catch(e){console.error(e)}}qc(),qs.exports=ke;var th=qs.exports,Ls=th;Ci.createRoot=Ls.createRoot,Ci.hydrateRoot=Ls.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ur(){return ur=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ur.apply(this,arguments)}var ct;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(ct||(ct={}));const Rs="popstate";function nh(e){e===void 0&&(e={});function t(r,l){let{pathname:i,search:o,hash:a}=r.location;return yo("",{pathname:i,search:o,hash:a},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function n(r,l){return typeof l=="string"?l:ef(l)}return lh(t,n,null,e)}function X(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function va(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function rh(){return Math.random().toString(36).substr(2,8)}function Os(e,t){return{usr:e.state,key:e.key,idx:t}}function yo(e,t,n,r){return n===void 0&&(n=null),ur({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Sn(t):t,{state:n,key:t&&t.key||r||rh()})}function ef(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Sn(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function lh(e,t,n,r){r===void 0&&(r={});let{window:l=document.defaultView,v5Compat:i=!1}=r,o=l.history,a=ct.Pop,s=null,u=d();u==null&&(u=0,o.replaceState(ur({},o.state,{idx:u}),""));function d(){return(o.state||{idx:null}).idx}function f(){a=ct.Pop;let E=d(),p=E==null?null:E-u;u=E,s&&s({action:a,location:k.location,delta:p})}function m(E,p){a=ct.Push;let c=yo(k.location,E,p);u=d()+1;let h=Os(c,u),x=k.createHref(c);try{o.pushState(h,"",x)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;l.location.assign(x)}i&&s&&s({action:a,location:k.location,delta:1})}function y(E,p){a=ct.Replace;let c=yo(k.location,E,p);u=d();let h=Os(c,u),x=k.createHref(c);o.replaceState(h,"",x),i&&s&&s({action:a,location:k.location,delta:0})}function v(E){let p=l.location.origin!=="null"?l.location.origin:l.location.href,c=typeof E=="string"?E:ef(E);return c=c.replace(/ $/,"%20"),X(p,"No window.location.(origin|href) available to create URL for href: "+c),new URL(c,p)}let k={get action(){return a},get location(){return e(l,o)},listen(E){if(s)throw new Error("A history only accepts one active listener");return l.addEventListener(Rs,f),s=E,()=>{l.removeEventListener(Rs,f),s=null}},createHref(E){return t(l,E)},createURL:v,encodeLocation(E){let p=v(E);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:m,replace:y,go(E){return o.go(E)}};return k}var Ds;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Ds||(Ds={}));function ih(e,t,n){return n===void 0&&(n="/"),oh(e,t,n)}function oh(e,t,n,r){let l=typeof t=="string"?Sn(t):t,i=rf(l.pathname||"/",n);if(i==null)return null;let o=tf(e);ah(o);let a=null;for(let s=0;a==null&&s<o.length;++s){let u=xh(i);a=gh(o[s],u)}return a}function tf(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let l=(i,o,a)=>{let s={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};s.relativePath.startsWith("/")&&(X(s.relativePath.startsWith(r),'Absolute route path "'+s.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),s.relativePath=s.relativePath.slice(r.length));let u=Mt([r,s.relativePath]),d=n.concat(s);i.children&&i.children.length>0&&(X(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),tf(i.children,t,d,u)),!(i.path==null&&!i.index)&&t.push({path:u,score:hh(u,i.index),routesMeta:d})};return e.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))l(i,o);else for(let s of nf(i.path))l(i,o,s)}),t}function nf(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,l=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return l?[i,""]:[i];let o=nf(r.join("/")),a=[];return a.push(...o.map(s=>s===""?i:[i,s].join("/"))),l&&a.push(...o),a.map(s=>e.startsWith("/")&&s===""?"/":s)}function ah(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:mh(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const sh=/^:[\w-]+$/,uh=3,ch=2,fh=1,dh=10,ph=-2,Is=e=>e==="*";function hh(e,t){let n=e.split("/"),r=n.length;return n.some(Is)&&(r+=ph),t&&(r+=ch),n.filter(l=>!Is(l)).reduce((l,i)=>l+(sh.test(i)?uh:i===""?fh:dh),r)}function mh(e,t){return e.length===t.length&&e.slice(0,-1).every((r,l)=>r===t[l])?e[e.length-1]-t[t.length-1]:0}function gh(e,t,n){let{routesMeta:r}=e,l={},i="/",o=[];for(let a=0;a<r.length;++a){let s=r[a],u=a===r.length-1,d=i==="/"?t:t.slice(i.length)||"/",f=vh({path:s.relativePath,caseSensitive:s.caseSensitive,end:u},d),m=s.route;if(!f)return null;Object.assign(l,f.params),o.push({params:l,pathname:Mt([i,f.pathname]),pathnameBase:Ch(Mt([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=Mt([i,f.pathnameBase]))}return o}function vh(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=yh(e.path,e.caseSensitive,e.end),l=t.match(n);if(!l)return null;let i=l[0],o=i.replace(/(.)\/+$/,"$1"),a=l.slice(1);return{params:r.reduce((u,d,f)=>{let{paramName:m,isOptional:y}=d;if(m==="*"){let k=a[f]||"";o=i.slice(0,i.length-k.length).replace(/(.)\/+$/,"$1")}const v=a[f];return y&&!v?u[m]=void 0:u[m]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:o,pattern:e}}function yh(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),va(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,s)=>(r.push({paramName:a,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,t?void 0:"i"),r]}function xh(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return va(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function rf(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const wh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,kh=e=>wh.test(e);function Sh(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:l=""}=typeof e=="string"?Sn(e):e,i;if(n)if(kh(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),va(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=Ms(n.substring(1),"/"):i=Ms(n,t)}else i=t;return{pathname:i,search:Nh(r),hash:Ph(l)}}function Ms(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?n.length>1&&n.pop():l!=="."&&n.push(l)}),n.length>1?n.join("/"):"/"}function ki(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Eh(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function lf(e,t){let n=Eh(e);return t?n.map((r,l)=>l===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function of(e,t,n,r){r===void 0&&(r=!1);let l;typeof e=="string"?l=Sn(e):(l=ur({},e),X(!l.pathname||!l.pathname.includes("?"),ki("?","pathname","search",l)),X(!l.pathname||!l.pathname.includes("#"),ki("#","pathname","hash",l)),X(!l.search||!l.search.includes("#"),ki("#","search","hash",l)));let i=e===""||l.pathname==="",o=i?"/":l.pathname,a;if(o==null)a=n;else{let f=t.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;l.pathname=m.join("/")}a=f>=0?t[f]:"/"}let s=Sh(l,a),u=o&&o!=="/"&&o.endsWith("/"),d=(i||o===".")&&n.endsWith("/");return!s.pathname.endsWith("/")&&(u||d)&&(s.pathname+="/"),s}const Mt=e=>e.join("/").replace(/\/\/+/g,"/"),Ch=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Nh=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Ph=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function jh(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const af=["post","put","patch","delete"];new Set(af);const _h=["get",...af];new Set(_h);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function cr(){return cr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},cr.apply(this,arguments)}const ya=w.createContext(null),zh=w.createContext(null),vr=w.createContext(null),Vl=w.createContext(null),Ht=w.createContext({outlet:null,matches:[],isDataRoute:!1}),sf=w.createContext(null);function yr(){return w.useContext(Vl)!=null}function xa(){return yr()||X(!1),w.useContext(Vl).location}function uf(e){w.useContext(vr).static||w.useLayoutEffect(e)}function Th(){let{isDataRoute:e}=w.useContext(Ht);return e?Vh():Lh()}function Lh(){yr()||X(!1);let e=w.useContext(ya),{basename:t,future:n,navigator:r}=w.useContext(vr),{matches:l}=w.useContext(Ht),{pathname:i}=xa(),o=JSON.stringify(lf(l,n.v7_relativeSplatPath)),a=w.useRef(!1);return uf(()=>{a.current=!0}),w.useCallback(function(u,d){if(d===void 0&&(d={}),!a.current)return;if(typeof u=="number"){r.go(u);return}let f=of(u,JSON.parse(o),i,d.relative==="path");e==null&&t!=="/"&&(f.pathname=f.pathname==="/"?t:Mt([t,f.pathname])),(d.replace?r.replace:r.push)(f,d.state,d)},[t,r,o,i,e])}function Rh(e,t){return Oh(e,t)}function Oh(e,t,n,r){yr()||X(!1);let{navigator:l}=w.useContext(vr),{matches:i}=w.useContext(Ht),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let s=o?o.pathnameBase:"/";o&&o.route;let u=xa(),d;if(t){var f;let E=typeof t=="string"?Sn(t):t;s==="/"||(f=E.pathname)!=null&&f.startsWith(s)||X(!1),d=E}else d=u;let m=d.pathname||"/",y=m;if(s!=="/"){let E=s.replace(/^\//,"").split("/");y="/"+m.replace(/^\//,"").split("/").slice(E.length).join("/")}let v=ih(e,{pathname:y}),k=$h(v&&v.map(E=>Object.assign({},E,{params:Object.assign({},a,E.params),pathname:Mt([s,l.encodeLocation?l.encodeLocation(E.pathname).pathname:E.pathname]),pathnameBase:E.pathnameBase==="/"?s:Mt([s,l.encodeLocation?l.encodeLocation(E.pathnameBase).pathname:E.pathnameBase])})),i,n,r);return t&&k?w.createElement(Vl.Provider,{value:{location:cr({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:ct.Pop}},k):k}function Dh(){let e=Wh(),t=jh(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},t),n?w.createElement("pre",{style:l},n):null,null)}const Ih=w.createElement(Dh,null);class Mh extends w.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?w.createElement(Ht.Provider,{value:this.props.routeContext},w.createElement(sf.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Fh(e){let{routeContext:t,match:n,children:r}=e,l=w.useContext(ya);return l&&l.static&&l.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=n.route.id),w.createElement(Ht.Provider,{value:t},r)}function $h(e,t,n,r){var l;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let o=e,a=(l=n)==null?void 0:l.errors;if(a!=null){let d=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);d>=0||X(!1),o=o.slice(0,Math.min(o.length,d+1))}let s=!1,u=-1;if(n&&r&&r.v7_partialHydration)for(let d=0;d<o.length;d++){let f=o[d];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=d),f.route.id){let{loaderData:m,errors:y}=n,v=f.route.loader&&m[f.route.id]===void 0&&(!y||y[f.route.id]===void 0);if(f.route.lazy||v){s=!0,u>=0?o=o.slice(0,u+1):o=[o[0]];break}}}return o.reduceRight((d,f,m)=>{let y,v=!1,k=null,E=null;n&&(y=a&&f.route.id?a[f.route.id]:void 0,k=f.route.errorElement||Ih,s&&(u<0&&m===0?(Hh("route-fallback"),v=!0,E=null):u===m&&(v=!0,E=f.route.hydrateFallbackElement||null)));let p=t.concat(o.slice(0,m+1)),c=()=>{let h;return y?h=k:v?h=E:f.route.Component?h=w.createElement(f.route.Component,null):f.route.element?h=f.route.element:h=d,w.createElement(Fh,{match:f,routeContext:{outlet:d,matches:p,isDataRoute:n!=null},children:h})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?w.createElement(Mh,{location:n.location,revalidation:n.revalidation,component:k,error:y,children:c(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):c()},null)}var cf=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(cf||{}),ff=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(ff||{});function Uh(e){let t=w.useContext(ya);return t||X(!1),t}function Ah(e){let t=w.useContext(zh);return t||X(!1),t}function Bh(e){let t=w.useContext(Ht);return t||X(!1),t}function df(e){let t=Bh(),n=t.matches[t.matches.length-1];return n.route.id||X(!1),n.route.id}function Wh(){var e;let t=w.useContext(sf),n=Ah(),r=df();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function Vh(){let{router:e}=Uh(cf.UseNavigateStable),t=df(ff.UseNavigateStable),n=w.useRef(!1);return uf(()=>{n.current=!0}),w.useCallback(function(l,i){i===void 0&&(i={}),n.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,cr({fromRouteId:t},i)))},[e,t])}const Fs={};function Hh(e,t,n){Fs[e]||(Fs[e]=!0)}function Qh(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Kh(e){let{to:t,replace:n,state:r,relative:l}=e;yr()||X(!1);let{future:i,static:o}=w.useContext(vr),{matches:a}=w.useContext(Ht),{pathname:s}=xa(),u=Th(),d=of(t,lf(a,i.v7_relativeSplatPath),s,l==="path"),f=JSON.stringify(d);return w.useEffect(()=>u(JSON.parse(f),{replace:n,state:r,relative:l}),[u,f,l,n,r]),null}function qr(e){X(!1)}function Yh(e){let{basename:t="/",children:n=null,location:r,navigationType:l=ct.Pop,navigator:i,static:o=!1,future:a}=e;yr()&&X(!1);let s=t.replace(/^\/*/,"/"),u=w.useMemo(()=>({basename:s,navigator:i,static:o,future:cr({v7_relativeSplatPath:!1},a)}),[s,a,i,o]);typeof r=="string"&&(r=Sn(r));let{pathname:d="/",search:f="",hash:m="",state:y=null,key:v="default"}=r,k=w.useMemo(()=>{let E=rf(d,s);return E==null?null:{location:{pathname:E,search:f,hash:m,state:y,key:v},navigationType:l}},[s,d,f,m,y,v,l]);return k==null?null:w.createElement(vr.Provider,{value:u},w.createElement(Vl.Provider,{children:n,value:k}))}function Xh(e){let{children:t,location:n}=e;return Rh(xo(t),n)}new Promise(()=>{});function xo(e,t){t===void 0&&(t=[]);let n=[];return w.Children.forEach(e,(r,l)=>{if(!w.isValidElement(r))return;let i=[...t,l];if(r.type===w.Fragment){n.push.apply(n,xo(r.props.children,i));return}r.type!==qr&&X(!1),!r.props.index||!r.props.children||X(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=xo(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const bh="6";try{window.__reactRouterVersion=bh}catch{}const Gh="startTransition",$s=Hf[Gh];function Zh(e){let{basename:t,children:n,future:r,window:l}=e,i=w.useRef();i.current==null&&(i.current=nh({window:l,v5Compat:!0}));let o=i.current,[a,s]=w.useState({action:o.action,location:o.location}),{v7_startTransition:u}=r||{},d=w.useCallback(f=>{u&&$s?$s(()=>s(f)):s(f)},[s,u]);return w.useLayoutEffect(()=>o.listen(d),[o,d]),w.useEffect(()=>Qh(r),[r]),w.createElement(Yh,{basename:t,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}var Us;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Us||(Us={}));var As;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(As||(As={}));var pf=(e=>(e.BASE="base",e.BODY="body",e.HEAD="head",e.HTML="html",e.LINK="link",e.META="meta",e.NOSCRIPT="noscript",e.SCRIPT="script",e.STYLE="style",e.TITLE="title",e.FRAGMENT="Symbol(react.fragment)",e))(pf||{}),Si={link:{rel:["amphtml","canonical","alternate"]},script:{type:["application/ld+json"]},meta:{charset:"",name:["generator","robots","description"],property:["og:type","og:title","og:url","og:image","og:image:alt","og:description","twitter:url","twitter:title","twitter:description","twitter:image","twitter:image:alt","twitter:card","twitter:site"]}};Object.values(pf);var wa={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"};Object.entries(wa).reduce((e,[t,n])=>(e[n]=t,e),{});var fr="data-rh",Jh=e=>Array.isArray(e)?e.join(""):e,qh=(e,t)=>{const n=Object.keys(e);for(let r=0;r<n.length;r+=1)if(t[n[r]]&&t[n[r]].includes(e[n[r]]))return!0;return!1},Ei=(e,t)=>Array.isArray(e)?e.reduce((n,r)=>(qh(r,t)?n.priority.push(r):n.default.push(r),n),{priority:[],default:[]}):{default:e,priority:[]},em=["noscript","script","style"],wo=(e,t=!0)=>t===!1?String(e):String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"),hf=e=>Object.keys(e).reduce((t,n)=>{const r=typeof e[n]<"u"?`${n}="${e[n]}"`:`${n}`;return t?`${t} ${r}`:r},""),tm=(e,t,n,r)=>{const l=hf(n),i=Jh(t);return l?`<${e} ${fr}="true" ${l}>${wo(i,r)}</${e}>`:`<${e} ${fr}="true">${wo(i,r)}</${e}>`},nm=(e,t,n=!0)=>t.reduce((r,l)=>{const i=l,o=Object.keys(i).filter(u=>!(u==="innerHTML"||u==="cssText")).reduce((u,d)=>{const f=typeof i[d]>"u"?d:`${d}="${wo(i[d],n)}"`;return u?`${u} ${f}`:f},""),a=i.innerHTML||i.cssText||"",s=em.indexOf(e)===-1;return`${r}<${e} ${fr}="true" ${o}${s?"/>":`>${a}</${e}>`}`},""),mf=(e,t={})=>Object.keys(e).reduce((n,r)=>{const l=wa[r];return n[l||r]=e[r],n},t),rm=(e,t,n)=>{const r={key:t,[fr]:!0},l=mf(n,r);return[xn.createElement("title",l,t)]},el=(e,t)=>t.map((n,r)=>{const l={key:r,[fr]:!0};return Object.keys(n).forEach(i=>{const a=wa[i]||i;if(a==="innerHTML"||a==="cssText"){const s=n.innerHTML||n.cssText;l.dangerouslySetInnerHTML={__html:s}}else l[a]=n[i]}),xn.createElement(e,l)}),Ee=(e,t,n=!0)=>{switch(e){case"title":return{toComponent:()=>rm(e,t.title,t.titleAttributes),toString:()=>tm(e,t.title,t.titleAttributes,n)};case"bodyAttributes":case"htmlAttributes":return{toComponent:()=>mf(t),toString:()=>hf(t)};default:return{toComponent:()=>el(e,t),toString:()=>nm(e,t,n)}}},lm=({metaTags:e,linkTags:t,scriptTags:n,encode:r})=>{const l=Ei(e,Si.meta),i=Ei(t,Si.link),o=Ei(n,Si.script);return{priorityMethods:{toComponent:()=>[...el("meta",l.priority),...el("link",i.priority),...el("script",o.priority)],toString:()=>`${Ee("meta",l.priority,r)} ${Ee("link",i.priority,r)} ${Ee("script",o.priority,r)}`},metaTags:l.default,linkTags:i.default,scriptTags:o.default}},im=e=>{const{baseTag:t,bodyAttributes:n,encode:r=!0,htmlAttributes:l,noscriptTags:i,styleTags:o,title:a="",titleAttributes:s,prioritizeSeoTags:u}=e;let{linkTags:d,metaTags:f,scriptTags:m}=e,y={toComponent:()=>{},toString:()=>""};return u&&({priorityMethods:y,linkTags:d,metaTags:f,scriptTags:m}=lm(e)),{priority:y,base:Ee("base",t,r),bodyAttributes:Ee("bodyAttributes",n,r),htmlAttributes:Ee("htmlAttributes",l,r),link:Ee("link",d,r),meta:Ee("meta",f,r),noscript:Ee("noscript",i,r),script:Ee("script",m,r),style:Ee("style",o,r),title:Ee("title",{title:a,titleAttributes:s},r)}},om=im,Ur=[],gf=!!(typeof window<"u"&&window.document&&window.document.createElement),am=class{constructor(e,t){jt(this,"instances",[]);jt(this,"canUseDOM",gf);jt(this,"context");jt(this,"value",{setHelmet:e=>{this.context.helmet=e},helmetInstances:{get:()=>this.canUseDOM?Ur:this.instances,add:e=>{(this.canUseDOM?Ur:this.instances).push(e)},remove:e=>{const t=(this.canUseDOM?Ur:this.instances).indexOf(e);(this.canUseDOM?Ur:this.instances).splice(t,1)}}});this.context=e,this.canUseDOM=t||!1,t||(e.helmet=om({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}}))}},sm={},um=xn.createContext(sm),Ot,cm=(Ot=class extends w.Component{constructor(n){super(n);jt(this,"helmetData");this.helmetData=new am(this.props.context||{},Ot.canUseDOM)}render(){return xn.createElement(um.Provider,{value:this.helmetData.value},this.props.children)}},jt(Ot,"canUseDOM",gf),Ot);let fm={data:""},dm=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||fm},pm=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,hm=/\/\*[^]*?\*\/|  +/g,Bs=/\n+/g,at=(e,t)=>{let n="",r="",l="";for(let i in e){let o=e[i];i[0]=="@"?i[1]=="i"?n=i+" "+o+";":r+=i[1]=="f"?at(o,i):i+"{"+at(o,i[1]=="k"?"":t)+"}":typeof o=="object"?r+=at(o,t?t.replace(/([^,])+/g,a=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,s=>/&/.test(s)?s.replace(/&/g,a):a?a+" "+s:s)):i):o!=null&&(i=/^--/.test(i)?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),l+=at.p?at.p(i,o):i+":"+o+";")}return n+(t&&l?t+"{"+l+"}":l)+r},He={},vf=e=>{if(typeof e=="object"){let t="";for(let n in e)t+=n+vf(e[n]);return t}return e},mm=(e,t,n,r,l)=>{let i=vf(e),o=He[i]||(He[i]=(s=>{let u=0,d=11;for(;u<s.length;)d=101*d+s.charCodeAt(u++)>>>0;return"go"+d})(i));if(!He[o]){let s=i!==e?e:(u=>{let d,f,m=[{}];for(;d=pm.exec(u.replace(hm,""));)d[4]?m.shift():d[3]?(f=d[3].replace(Bs," ").trim(),m.unshift(m[0][f]=m[0][f]||{})):m[0][d[1]]=d[2].replace(Bs," ").trim();return m[0]})(e);He[o]=at(l?{["@keyframes "+o]:s}:s,n?"":"."+o)}let a=n&&He.g?He.g:null;return n&&(He.g=He[o]),((s,u,d,f)=>{f?u.data=u.data.replace(f,s):u.data.indexOf(s)===-1&&(u.data=d?s+u.data:u.data+s)})(He[o],t,r,a),o},gm=(e,t,n)=>e.reduce((r,l,i)=>{let o=t[i];if(o&&o.call){let a=o(n),s=a&&a.props&&a.props.className||/^go/.test(a)&&a;o=s?"."+s:a&&typeof a=="object"?a.props?"":at(a,""):a===!1?"":a}return r+l+(o??"")},"");function Hl(e){let t=this||{},n=e.call?e(t.p):e;return mm(n.unshift?n.raw?gm(n,[].slice.call(arguments,1),t.p):n.reduce((r,l)=>Object.assign(r,l&&l.call?l(t.p):l),{}):n,dm(t.target),t.g,t.o,t.k)}let yf,ko,So;Hl.bind({g:1});let et=Hl.bind({k:1});function vm(e,t,n,r){at.p=t,yf=e,ko=n,So=r}function Ct(e,t){let n=this||{};return function(){let r=arguments;function l(i,o){let a=Object.assign({},i),s=a.className||l.className;n.p=Object.assign({theme:ko&&ko()},a),n.o=/ *go\d+/.test(s),a.className=Hl.apply(n,r)+(s?" "+s:"");let u=e;return e[0]&&(u=a.as||e,delete a.as),So&&u[0]&&So(a),yf(u,a)}return l}}var ym=e=>typeof e=="function",Pl=(e,t)=>ym(e)?e(t):e,xm=(()=>{let e=0;return()=>(++e).toString()})(),xf=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),wm=20,ka="default",wf=(e,t)=>{let{toastLimit:n}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,n)};case 1:return{...e,toasts:e.toasts.map(o=>o.id===t.toast.id?{...o,...t.toast}:o)};case 2:let{toast:r}=t;return wf(e,{type:e.toasts.find(o=>o.id===r.id)?1:0,toast:r});case 3:let{toastId:l}=t;return{...e,toasts:e.toasts.map(o=>o.id===l||l===void 0?{...o,dismissed:!0,visible:!1}:o)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(o=>o.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(o=>({...o,pauseDuration:o.pauseDuration+i}))}}},tl=[],kf={toasts:[],pausedAt:void 0,settings:{toastLimit:wm}},Be={},Sf=(e,t=ka)=>{Be[t]=wf(Be[t]||kf,e),tl.forEach(([n,r])=>{n===t&&r(Be[t])})},Ef=e=>Object.keys(Be).forEach(t=>Sf(e,t)),km=e=>Object.keys(Be).find(t=>Be[t].toasts.some(n=>n.id===e)),Ql=(e=ka)=>t=>{Sf(t,e)},Sm={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},Em=(e={},t=ka)=>{let[n,r]=w.useState(Be[t]||kf),l=w.useRef(Be[t]);w.useEffect(()=>(l.current!==Be[t]&&r(Be[t]),tl.push([t,r]),()=>{let o=tl.findIndex(([a])=>a===t);o>-1&&tl.splice(o,1)}),[t]);let i=n.toasts.map(o=>{var a,s,u;return{...e,...e[o.type],...o,removeDelay:o.removeDelay||((a=e[o.type])==null?void 0:a.removeDelay)||(e==null?void 0:e.removeDelay),duration:o.duration||((s=e[o.type])==null?void 0:s.duration)||(e==null?void 0:e.duration)||Sm[o.type],style:{...e.style,...(u=e[o.type])==null?void 0:u.style,...o.style}}});return{...n,toasts:i}},Cm=(e,t="blank",n)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...n,id:(n==null?void 0:n.id)||xm()}),xr=e=>(t,n)=>{let r=Cm(t,e,n);return Ql(r.toasterId||km(r.id))({type:2,toast:r}),r.id},q=(e,t)=>xr("blank")(e,t);q.error=xr("error");q.success=xr("success");q.loading=xr("loading");q.custom=xr("custom");q.dismiss=(e,t)=>{let n={type:3,toastId:e};t?Ql(t)(n):Ef(n)};q.dismissAll=e=>q.dismiss(void 0,e);q.remove=(e,t)=>{let n={type:4,toastId:e};t?Ql(t)(n):Ef(n)};q.removeAll=e=>q.remove(void 0,e);q.promise=(e,t,n)=>{let r=q.loading(t.loading,{...n,...n==null?void 0:n.loading});return typeof e=="function"&&(e=e()),e.then(l=>{let i=t.success?Pl(t.success,l):void 0;return i?q.success(i,{id:r,...n,...n==null?void 0:n.success}):q.dismiss(r),l}).catch(l=>{let i=t.error?Pl(t.error,l):void 0;i?q.error(i,{id:r,...n,...n==null?void 0:n.error}):q.dismiss(r)}),e};var Nm=1e3,Pm=(e,t="default")=>{let{toasts:n,pausedAt:r}=Em(e,t),l=w.useRef(new Map).current,i=w.useCallback((f,m=Nm)=>{if(l.has(f))return;let y=setTimeout(()=>{l.delete(f),o({type:4,toastId:f})},m);l.set(f,y)},[]);w.useEffect(()=>{if(r)return;let f=Date.now(),m=n.map(y=>{if(y.duration===1/0)return;let v=(y.duration||0)+y.pauseDuration-(f-y.createdAt);if(v<0){y.visible&&q.dismiss(y.id);return}return setTimeout(()=>q.dismiss(y.id,t),v)});return()=>{m.forEach(y=>y&&clearTimeout(y))}},[n,r,t]);let o=w.useCallback(Ql(t),[t]),a=w.useCallback(()=>{o({type:5,time:Date.now()})},[o]),s=w.useCallback((f,m)=>{o({type:1,toast:{id:f,height:m}})},[o]),u=w.useCallback(()=>{r&&o({type:6,time:Date.now()})},[r,o]),d=w.useCallback((f,m)=>{let{reverseOrder:y=!1,gutter:v=8,defaultPosition:k}=m||{},E=n.filter(h=>(h.position||k)===(f.position||k)&&h.height),p=E.findIndex(h=>h.id===f.id),c=E.filter((h,x)=>x<p&&h.visible).length;return E.filter(h=>h.visible).slice(...y?[c+1]:[0,c]).reduce((h,x)=>h+(x.height||0)+v,0)},[n]);return w.useEffect(()=>{n.forEach(f=>{if(f.dismissed)i(f.id,f.removeDelay);else{let m=l.get(f.id);m&&(clearTimeout(m),l.delete(f.id))}})},[n,i]),{toasts:n,handlers:{updateHeight:s,startPause:a,endPause:u,calculateOffset:d}}},jm=et`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,_m=et`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,zm=et`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,Tm=Ct("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${jm} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${_m} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${zm} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,Lm=et`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Rm=Ct("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${Lm} 1s linear infinite;
`,Om=et`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Dm=et`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,Im=Ct("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Om} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Dm} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,Mm=Ct("div")`
  position: absolute;
`,Fm=Ct("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,$m=et`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Um=Ct("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${$m} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Am=({toast:e})=>{let{icon:t,type:n,iconTheme:r}=e;return t!==void 0?typeof t=="string"?w.createElement(Um,null,t):t:n==="blank"?null:w.createElement(Fm,null,w.createElement(Rm,{...r}),n!=="loading"&&w.createElement(Mm,null,n==="error"?w.createElement(Tm,{...r}):w.createElement(Im,{...r})))},Bm=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,Wm=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,Vm="0%{opacity:0;} 100%{opacity:1;}",Hm="0%{opacity:1;} 100%{opacity:0;}",Qm=Ct("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Km=Ct("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Ym=(e,t)=>{let n=e.includes("top")?1:-1,[r,l]=xf()?[Vm,Hm]:[Bm(n),Wm(n)];return{animation:t?`${et(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${et(l)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Xm=w.memo(({toast:e,position:t,style:n,children:r})=>{let l=e.height?Ym(e.position||t||"top-center",e.visible):{opacity:0},i=w.createElement(Am,{toast:e}),o=w.createElement(Km,{...e.ariaProps},Pl(e.message,e));return w.createElement(Qm,{className:e.className,style:{...l,...n,...e.style}},typeof r=="function"?r({icon:i,message:o}):w.createElement(w.Fragment,null,i,o))});vm(w.createElement);var bm=({id:e,className:t,style:n,onHeightUpdate:r,children:l})=>{let i=w.useCallback(o=>{if(o){let a=()=>{let s=o.getBoundingClientRect().height;r(e,s)};a(),new MutationObserver(a).observe(o,{subtree:!0,childList:!0,characterData:!0})}},[e,r]);return w.createElement("div",{ref:i,className:t,style:n},l)},Gm=(e,t)=>{let n=e.includes("top"),r=n?{top:0}:{bottom:0},l=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:xf()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(n?1:-1)}px)`,...r,...l}},Zm=Hl`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Ar=16,Jm=({reverseOrder:e,position:t="top-center",toastOptions:n,gutter:r,children:l,toasterId:i,containerStyle:o,containerClassName:a})=>{let{toasts:s,handlers:u}=Pm(n,i);return w.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:Ar,left:Ar,right:Ar,bottom:Ar,pointerEvents:"none",...o},className:a,onMouseEnter:u.startPause,onMouseLeave:u.endPause},s.map(d=>{let f=d.position||t,m=u.calculateOffset(d,{reverseOrder:e,gutter:r,defaultPosition:t}),y=Gm(f,m);return w.createElement(bm,{id:d.id,key:d.id,onHeightUpdate:u.updateHeight,className:d.visible?Zm:"",style:y},d.type==="custom"?Pl(d.message,d):l?l(d):w.createElement(Xm,{toast:d,position:f}))}))};const qm=`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dark: #9A7430;
    --navy: #0D1B2A;
    --cream: #FAF8F3;
    --text: #1a1a2e;
    --muted: #6b7280;
    --border: #E5DDD0;
  }

  /* ── Navbar ── */
  .top-nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 56px;
    background: var(--navy);
    border-bottom: 1px solid rgba(201,168,76,0.15);
  }

  .nav-brand {
    font-family: 'Playfair Display', serif;
    color: var(--gold-light);
    font-size: 16px;
    letter-spacing: 0.04em;
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .nav-link {
    color: rgba(255,255,255,0.65);
    text-decoration: none;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    padding: 6px 14px;
    border-radius: 6px;
    transition: color 0.2s, background 0.2s;
  }

  .nav-link:hover {
    color: #fff;
    background: rgba(255,255,255,0.07);
  }

  .nav-link.active {
    color: var(--gold-light);
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.2);
  }

  .login-root {
    min-height: 100vh;
    background: #ffffff;
    display: flex;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
    padding-top: 56px;
  }

  .login-panel-left {
    width: 42%;
    background: var(--navy);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px 52px;
    position: relative;
    overflow: hidden;
  }

  .login-panel-left::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 30% 60%, rgba(201,168,76,0.18) 0%, transparent 65%),
                radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.10) 0%, transparent 50%);
  }

  .panel-ornament {
    position: absolute;
    bottom: -60px; right: -60px;
    width: 300px; height: 300px;
    border: 1.5px solid rgba(201,168,76,0.2);
    border-radius: 50%;
  }
  .panel-ornament::before {
    content: '';
    position: absolute;
    inset: 30px;
    border: 1.5px solid rgba(201,168,76,0.12);
    border-radius: 50%;
  }
  .panel-ornament::after {
    content: '';
    position: absolute;
    inset: 60px;
    border: 1.5px solid rgba(201,168,76,0.08);
    border-radius: 50%;
  }

  .panel-logo { position: relative; z-index: 1; }

  .panel-logo-badge {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(201,168,76,0.12);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 6px;
    padding: 8px 14px;
    margin-bottom: 48px;
  }

  .panel-logo-dot {
    width: 8px; height: 8px;
    background: var(--gold);
    border-radius: 50%;
  }

  .panel-logo-text {
    font-family: 'Playfair Display', serif;
    color: var(--gold);
    font-size: 13px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .panel-headline { position: relative; z-index: 1; }

  .panel-headline h1 {
    font-family: 'Playfair Display', serif;
    color: #ffffff;
    font-size: 42px;
    line-height: 1.2;
    font-weight: 700;
    margin-bottom: 20px;
  }

  .panel-headline h1 em { font-style: italic; color: var(--gold-light); }

  .panel-headline p {
    color: rgba(255,255,255,0.5);
    font-size: 14px;
    line-height: 1.7;
    max-width: 280px;
  }

  .panel-footer { position: relative; z-index: 1; }

  .panel-footer-tag { display: flex; align-items: center; gap: 12px; }

  .panel-footer-line {
    width: 32px; height: 1px;
    background: var(--gold);
    opacity: 0.6;
  }

  .panel-footer-text {
    color: rgba(255,255,255,0.35);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  .login-panel-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 48px;
    background: #ffffff;
    position: relative;
  }

  .login-panel-right::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 4px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
  }

  .corner-deco {
    position: absolute;
    top: 32px; right: 32px;
    width: 40px; height: 40px;
    border-top: 2px solid var(--gold);
    border-right: 2px solid var(--gold);
    opacity: 0.4;
  }

  .corner-deco-bl {
    position: absolute;
    bottom: 32px; left: 32px;
    width: 40px; height: 40px;
    border-bottom: 2px solid var(--gold);
    border-left: 2px solid var(--gold);
    opacity: 0.4;
  }

  .login-form-container {
    width: 100%;
    max-width: 400px;
    animation: fadeUp 0.6s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .form-header { margin-bottom: 40px; }

  .form-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .eyebrow-line { width: 24px; height: 2px; background: var(--gold); }

  .eyebrow-text {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold-dark);
    font-weight: 500;
  }

  .form-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    color: var(--text);
    line-height: 1.2;
  }

  .form-header p { margin-top: 8px; color: var(--muted); font-size: 14px; }

  .error-box {
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 20px;
    color: #dc2626;
    font-size: 13px;
  }

  .field-group { margin-bottom: 22px; }

  .field-label {
    display: block;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--navy);
    margin-bottom: 8px;
  }

  .field-input-wrap { position: relative; }

  .field-input {
    width: 100%;
    padding: 13px 16px 13px 44px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--text);
    background: var(--cream);
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  }

  .field-input:focus {
    border-color: var(--gold);
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(201,168,76,0.12);
  }

  .field-input::placeholder { color: #bbb; }

  .field-icon {
    position: absolute;
    left: 14px; top: 50%;
    transform: translateY(-50%);
    color: #c0b090;
    font-size: 16px;
    pointer-events: none;
  }

  .sign-in-btn {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, var(--navy) 0%, #1a2e45 100%);
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.08em;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: transform 0.15s, box-shadow 0.15s;
    margin-top: 8px;
  }

  .sign-in-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold) 100%);
    opacity: 0;
    transition: opacity 0.25s;
  }

  .sign-in-btn:hover::before { opacity: 1; }
  .sign-in-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(0,0,0,0.18); }
  .sign-in-btn:active { transform: translateY(0); }
  .sign-in-btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .sign-in-btn span { position: relative; z-index: 1; }

  .divider {
    display: flex;
    align-items: center;
    gap: 16px;
    margin: 28px 0;
  }
  .divider-line { flex: 1; height: 1px; background: var(--border); }
  .divider-text { font-size: 12px; color: #bbb; letter-spacing: 0.06em; }

  .links-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .link-btn {
    background: none;
    border: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: var(--gold-dark);
    cursor: pointer;
    padding: 0;
    text-decoration: none;
    position: relative;
    font-weight: 500;
    transition: color 0.2s;
  }
  .link-btn::after {
    content: '';
    position: absolute;
    bottom: -2px; left: 0;
    width: 0; height: 1px;
    background: var(--gold);
    transition: width 0.2s;
  }
  .link-btn:hover { color: var(--gold); }
  .link-btn:hover::after { width: 100%; }

  @media (max-width: 720px) {
    .login-panel-left { display: none; }
    .top-nav { padding: 0 20px; }
  }
`;function eg(e){let t=null;if(document.cookie&&document.cookie!=="")for(const n of document.cookie.split(";")){const r=n.trim();if(r.startsWith(e+"=")){t=decodeURIComponent(r.slice(e.length+1));break}}return t}function tg(){const[e,t]=w.useState(""),[n,r]=w.useState(""),[l,i]=w.useState(!1),[o,a]=w.useState(""),[s,u]=w.useState(!1),d=async f=>{f.preventDefault(),a(""),u(!0);const m=eg("csrftoken"),y=new FormData;y.append("username",e),y.append("password",n),y.append("csrfmiddlewaretoken",m);try{const v=await fetch("/workshop/login/",{method:"POST",headers:{"X-CSRFToken":m},body:y,redirect:"follow",credentials:"include"});v.ok&&v.url!==window.location.href?window.location.href=v.url:v.url.includes("/login")?a("Invalid username or password. Please try again."):window.location.href="/workshop/"}catch{a("Something went wrong. Please try again.")}finally{u(!1)}};return g.jsxs(g.Fragment,{children:[g.jsx("style",{children:qm}),g.jsxs("nav",{className:"top-nav",children:[g.jsx("a",{href:"/",className:"nav-brand",children:"FOSSEE Workshops"}),g.jsxs("div",{className:"nav-links",children:[g.jsx("a",{href:"/",className:"nav-link",children:"Home"}),g.jsx("a",{href:"/statistics/",className:"nav-link",children:"Statistics"}),g.jsx("a",{href:"/workshop/login/",className:"nav-link active",children:"Sign In"})]})]}),g.jsxs("div",{className:"login-root",children:[g.jsxs("div",{className:"login-panel-left",children:[g.jsx("div",{className:"panel-ornament"}),g.jsx("div",{className:"panel-logo",children:g.jsxs("div",{className:"panel-logo-badge",children:[g.jsx("div",{className:"panel-logo-dot"}),g.jsx("span",{className:"panel-logo-text",children:"FOSSEE Workshops"})]})}),g.jsxs("div",{className:"panel-headline",children:[g.jsxs("h1",{children:["Empowering ",g.jsx("em",{children:"Open-Source"})," Education"]}),g.jsx("p",{children:"A platform for coordinating, managing and tracking hands-on workshops across institutions, built by IIT Bombay."})]}),g.jsx("div",{className:"panel-footer",children:g.jsxs("div",{className:"panel-footer-tag",children:[g.jsx("div",{className:"panel-footer-line"}),g.jsx("span",{className:"panel-footer-text",children:"Developed by FOSSEE Group, IIT Bombay"})]})})]}),g.jsxs("div",{className:"login-panel-right",children:[g.jsx("div",{className:"corner-deco"}),g.jsx("div",{className:"corner-deco-bl"}),g.jsxs("div",{className:"login-form-container",children:[g.jsxs("div",{className:"form-header",children:[g.jsxs("div",{className:"form-eyebrow",children:[g.jsx("div",{className:"eyebrow-line"}),g.jsx("span",{className:"eyebrow-text",children:"Welcome Back"})]}),g.jsx("h2",{children:"Sign in to your account"}),g.jsx("p",{children:"Access your workshop dashboard and statistics."})]}),o&&g.jsx("div",{className:"error-box",children:o}),g.jsxs("form",{onSubmit:d,children:[g.jsxs("div",{className:"field-group",children:[g.jsx("label",{className:"field-label",htmlFor:"username",children:"Username"}),g.jsxs("div",{className:"field-input-wrap",children:[g.jsx("span",{className:"field-icon",children:"👤"}),g.jsx("input",{id:"username",className:"field-input",type:"text",placeholder:"Enter your username",value:e,onChange:f=>t(f.target.value),autoComplete:"username",required:!0})]})]}),g.jsxs("div",{className:"field-group",children:[g.jsx("label",{className:"field-label",htmlFor:"password",children:"Password"}),g.jsxs("div",{className:"field-input-wrap",children:[g.jsx("span",{className:"field-icon",children:"🔒"}),g.jsx("input",{id:"password",className:"field-input",type:l?"text":"password",placeholder:"Enter your password",value:n,onChange:f=>r(f.target.value),autoComplete:"current-password",style:{paddingRight:40},required:!0}),g.jsx("button",{type:"button",onClick:()=>i(!l),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:15,color:"#bbb"},children:l?"🙈":"👁️"})]})]}),g.jsx("button",{type:"submit",className:"sign-in-btn",disabled:s,children:g.jsx("span",{children:s?"Signing in...":"Sign In →"})})]}),g.jsxs("div",{className:"divider",children:[g.jsx("div",{className:"divider-line"}),g.jsx("span",{className:"divider-text",children:"or"}),g.jsx("div",{className:"divider-line"})]}),g.jsxs("div",{className:"links-row",children:[g.jsx("a",{href:"/workshop/register/",className:"link-btn",children:"New here? Sign up"}),g.jsx("a",{href:"/reset/password_reset/",className:"link-btn",children:"Forgot password?"})]})]})]})]})]})}const ng=`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dark: #9A7430;
    --navy: #0D1B2A;
    --cream: #FAF8F3;
    --text: #1a1a2e;
    --muted: #6b7280;
    --border: #E5DDD0;
    --teal: #0E7490;
    --teal-light: #E0F2FE;
    --green: #059669;
    --green-light: #D1FAE5;
  }

  body { background: #ffffff; }

  .stats-root {
    min-height: 100vh;
    background: #ffffff;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }

  /* ── Navbar ── */
  .navbar {
    background: var(--navy);
    padding: 0 48px;
    display: flex;
    align-items: center;
    height: 64px;
    gap: 40px;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 16px rgba(0,0,0,0.18);
  }

  .navbar::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light), transparent);
  }

  .nav-brand {
    font-family: 'Playfair Display', serif;
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.01em;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  .nav-brand-dot {
    width: 8px;
    height: 8px;
    background: var(--gold);
    border-radius: 50%;
    flex-shrink: 0;
  }

  .nav-links {
    display: flex;
    gap: 4px;
    list-style: none;
  }

  .nav-link {
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    color: rgba(255,255,255,0.65);
    cursor: pointer;
    transition: color 0.2s, background 0.2s;
    letter-spacing: 0.02em;
    background: none;
    border: none;
    font-family: 'DM Sans', sans-serif;
  }
  .nav-link:hover { color: #fff; background: rgba(255,255,255,0.07); }
  .nav-link.active { color: var(--gold-light); background: rgba(201,168,76,0.1); }

  /* ── Page layout ── */
  .page-content {
    padding: 40px 48px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .page-header {
    margin-bottom: 32px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 16px;
  }

  .page-header-left {}

  .page-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  .eyebrow-line { width: 24px; height: 2px; background: var(--gold); }
  .eyebrow-text {
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold-dark);
    font-weight: 500;
  }

  .page-title {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: var(--navy);
    line-height: 1.1;
  }

  .page-subtitle {
    font-size: 14px;
    color: var(--muted);
    margin-top: 6px;
  }

  .header-actions {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    border: none;
    transition: transform 0.15s, box-shadow 0.15s, background 0.2s;
    white-space: nowrap;
  }
  .btn:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,0,0,0.13); }
  .btn:active { transform: translateY(0); }

  .btn-state {
    background: linear-gradient(135deg, var(--teal) 0%, #0a5f75 100%);
    color: #fff;
  }

  .btn-workshop {
    background: linear-gradient(135deg, var(--navy) 0%, #1a2e45 100%);
    color: #fff;
  }
  .btn-workshop:hover { box-shadow: 0 6px 20px rgba(13,27,42,0.25); }

  .btn-view {
    background: linear-gradient(135deg, var(--green) 0%, #047857 100%);
    color: #fff;
  }

  .btn-download {
    background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold) 100%);
    color: var(--navy);
    font-weight: 600;
  }

  .btn-clear {
    background: #fff;
    color: #ef4444;
    border: 1.5px solid #fecaca;
    font-size: 12px;
    padding: 7px 14px;
  }
  .btn-clear:hover { background: #fef2f2; box-shadow: none; transform: none; }

  /* ── Main 2-column layout ── */
  .stats-layout {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 28px;
    align-items: start;
  }

  /* ── Filter panel ── */
  .filter-panel {
    background: var(--cream);
    border: 1.5px solid var(--border);
    border-radius: 14px;
    padding: 28px;
    position: sticky;
    top: 88px;
  }

  .filter-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1.5px solid var(--border);
  }

  .filter-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 700;
    color: var(--navy);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .filter-title-icon {
    width: 6px;
    height: 20px;
    background: linear-gradient(to bottom, var(--gold), var(--gold-dark));
    border-radius: 3px;
  }

  .filter-field {
    margin-bottom: 18px;
  }

  .filter-label {
    display: block;
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--navy);
    margin-bottom: 7px;
    opacity: 0.7;
  }

  .filter-input, .filter-select {
    width: 100%;
    padding: 10px 12px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: var(--text);
    background: #ffffff;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    appearance: none;
  }
  .filter-input:focus, .filter-select:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }

  .select-wrap {
    position: relative;
  }
  .select-wrap::after {
    content: '▾';
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--gold-dark);
    pointer-events: none;
    font-size: 12px;
  }

  .filter-actions {
    display: flex;
    gap: 10px;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1.5px solid var(--border);
  }

  /* ── Table panel ── */
  .table-panel {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .table-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .pagination-info {
    font-size: 13px;
    color: var(--muted);
  }

  .pagination-info strong {
    color: var(--navy);
    font-weight: 600;
  }

  .chart-btns {
    display: flex;
    gap: 10px;
  }

  /* ── Table ── */
  .table-wrap {
    background: #ffffff;
    border: 1.5px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.05);
    animation: fadeUp 0.5s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead {
    background: var(--navy);
  }

  thead th {
    padding: 14px 20px;
    text-align: left;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.6);
    border-bottom: 2px solid var(--gold-dark);
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition: color 0.2s;
  }
  thead th:hover { color: var(--gold-light); }

  thead th:first-child {
    width: 60px;
    border-left: 4px solid var(--gold);
  }

  tbody tr {
    border-bottom: 1px solid #f0ebe0;
    transition: background 0.15s;
  }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--cream); }

  tbody td {
    padding: 14px 20px;
    font-size: 13.5px;
    color: var(--text);
    vertical-align: middle;
  }

  tbody td:first-child {
    font-weight: 700;
    color: var(--gold-dark);
    border-left: 4px solid transparent;
    font-size: 13px;
  }

  tbody tr:hover td:first-child {
    border-left-color: var(--gold);
  }

  .td-coordinator { font-weight: 500; }

  .td-institute {
    color: var(--muted);
    font-size: 12.5px;
  }

  .td-instructor { font-weight: 500; }

  .workshop-badge {
    display: inline-block;
    padding: 3px 10px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: 20px;
    font-size: 12px;
    color: var(--gold-dark);
    font-weight: 500;
  }

  .date-badge {
    display: inline-block;
    padding: 4px 10px;
    background: var(--teal-light);
    border-radius: 6px;
    font-size: 12px;
    color: var(--teal);
    font-weight: 500;
    white-space: nowrap;
  }

  /* ── Pagination ── */
  .pagination {
    display: flex;
    align-items: center;
    gap: 6px;
    justify-content: center;
    padding: 20px;
    border-top: 1px solid var(--border);
    background: var(--cream);
  }

  .page-btn {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    border: 1.5px solid var(--border);
    background: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--navy);
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .page-btn:hover { border-color: var(--gold); color: var(--gold-dark); background: rgba(201,168,76,0.05); }
  .page-btn.active { background: var(--navy); color: #fff; border-color: var(--navy); }

  /* ── Empty state ── */
  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: var(--muted);
  }
  .empty-state-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.5; }
  .empty-state h3 {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: var(--navy);
    margin-bottom: 8px;
  }
  .empty-state p { font-size: 14px; }

  @media (max-width: 900px) {
    .stats-layout { grid-template-columns: 1fr; }
    .filter-panel { position: static; }
    .page-content { padding: 24px 20px; }
  }
`,rg=[{id:1,coordinator:"Dr. Priya Nair",institute:"IIT Bombay",instructor:"Prof. Arjun Mehta",workshop:"Python for Science",date:"12 Mar 2025"},{id:2,coordinator:"Ravi Shankar",institute:"NIT Trichy",instructor:"Dr. Sunita Roy",workshop:"Scilab Basics",date:"24 Apr 2025"},{id:3,coordinator:"Anjali Verma",institute:"BITS Pilani",instructor:"Prof. Kiran Das",workshop:"OpenFOAM CFD",date:"08 May 2025"},{id:4,coordinator:"Mohammed Zaid",institute:"IIT Delhi",instructor:"Dr. Nisha Patel",workshop:"R Programming",date:"19 Jun 2025"},{id:5,coordinator:"Sneha Iyer",institute:"VIT Vellore",instructor:"Prof. Arun Kumar",workshop:"DWSIM Process Sim",date:"02 Jul 2025"}],lg=["----------","Python for Science","Scilab Basics","OpenFOAM CFD","R Programming","DWSIM Process Sim"],ig=["----------","Maharashtra","Tamil Nadu","Rajasthan","Delhi","Andhra Pradesh"];function og(){const[e,t]=w.useState(""),[n,r]=w.useState(""),[l,i]=w.useState("----------"),[o,a]=w.useState("----------"),[s,u]=w.useState("Oldest"),[d,f]=w.useState(1),[m]=w.useState(rg),y=()=>{t(""),r(""),i("----------"),a("----------"),u("Oldest"),f(1)};return g.jsxs(g.Fragment,{children:[g.jsx("style",{children:ng}),g.jsxs("div",{className:"stats-root",children:[g.jsxs("nav",{className:"navbar",children:[g.jsxs("div",{className:"nav-brand",children:[g.jsx("div",{className:"nav-brand-dot"}),"FOSSEE Workshops"]}),g.jsxs("ul",{className:"nav-links",children:[g.jsx("li",{children:g.jsx("button",{className:"nav-link",children:"Home"})}),g.jsx("li",{children:g.jsx("button",{className:"nav-link active",children:"Workshop Statistics"})})]})]}),g.jsxs("div",{className:"page-content",children:[g.jsxs("div",{className:"page-header",children:[g.jsxs("div",{className:"page-header-left",children:[g.jsxs("div",{className:"page-eyebrow",children:[g.jsx("div",{className:"eyebrow-line"}),g.jsx("span",{className:"eyebrow-text",children:"Analytics"})]}),g.jsx("h1",{className:"page-title",children:"Workshop Statistics"}),g.jsx("p",{className:"page-subtitle",children:"Browse, filter and export all workshop records."})]}),g.jsxs("div",{className:"header-actions",children:[g.jsx("button",{className:"btn btn-state",children:"📊 State Chart"}),g.jsx("button",{className:"btn btn-workshop",children:"📈 Workshops Chart"})]})]}),g.jsxs("div",{className:"stats-layout",children:[g.jsxs("aside",{className:"filter-panel",children:[g.jsxs("div",{className:"filter-header",children:[g.jsxs("div",{className:"filter-title",children:[g.jsx("div",{className:"filter-title-icon"}),"Filters"]}),g.jsx("button",{className:"btn btn-clear",onClick:y,children:"✕ Clear"})]}),g.jsxs("div",{className:"filter-field",children:[g.jsx("label",{className:"filter-label",children:"From Date"}),g.jsx("input",{className:"filter-input",type:"date",value:e,onChange:v=>t(v.target.value)})]}),g.jsxs("div",{className:"filter-field",children:[g.jsx("label",{className:"filter-label",children:"To Date"}),g.jsx("input",{className:"filter-input",type:"date",value:n,onChange:v=>r(v.target.value)})]}),g.jsxs("div",{className:"filter-field",children:[g.jsx("label",{className:"filter-label",children:"Workshop"}),g.jsx("div",{className:"select-wrap",children:g.jsx("select",{className:"filter-select",value:l,onChange:v=>i(v.target.value),children:lg.map(v=>g.jsx("option",{children:v},v))})})]}),g.jsxs("div",{className:"filter-field",children:[g.jsx("label",{className:"filter-label",children:"State"}),g.jsx("div",{className:"select-wrap",children:g.jsx("select",{className:"filter-select",value:o,onChange:v=>a(v.target.value),children:ig.map(v=>g.jsx("option",{children:v},v))})})]}),g.jsxs("div",{className:"filter-field",children:[g.jsx("label",{className:"filter-label",children:"Sort By"}),g.jsx("div",{className:"select-wrap",children:g.jsxs("select",{className:"filter-select",value:s,onChange:v=>u(v.target.value),children:[g.jsx("option",{children:"Oldest"}),g.jsx("option",{children:"Newest"}),g.jsx("option",{children:"Coordinator"}),g.jsx("option",{children:"Institute"})]})})]}),g.jsxs("div",{className:"filter-actions",children:[g.jsx("button",{className:"btn btn-view",style:{flex:1,justifyContent:"center"},children:"👁 View"}),g.jsx("button",{className:"btn btn-download",style:{flex:1,justifyContent:"center"},children:"⬇ Download"})]})]}),g.jsxs("div",{className:"table-panel",children:[g.jsx("div",{className:"table-toolbar",children:g.jsxs("div",{className:"pagination-info",children:["Showing ",g.jsx("strong",{children:m.length})," of ",g.jsx("strong",{children:m.length})," workshops"]})}),g.jsx("div",{className:"table-wrap",children:m.length>0?g.jsxs(g.Fragment,{children:[g.jsxs("table",{children:[g.jsx("thead",{children:g.jsxs("tr",{children:[g.jsx("th",{children:"Sr. No."}),g.jsx("th",{children:"Coordinator Name ↕"}),g.jsx("th",{children:"Institute Name ↕"}),g.jsx("th",{children:"Instructor Name ↕"}),g.jsx("th",{children:"Workshop Name ↕"}),g.jsx("th",{children:"Workshop Date ↕"})]})}),g.jsx("tbody",{children:m.map(v=>g.jsxs("tr",{children:[g.jsx("td",{children:v.id}),g.jsx("td",{className:"td-coordinator",children:v.coordinator}),g.jsx("td",{className:"td-institute",children:v.institute}),g.jsx("td",{className:"td-instructor",children:v.instructor}),g.jsx("td",{children:g.jsx("span",{className:"workshop-badge",children:v.workshop})}),g.jsx("td",{children:g.jsx("span",{className:"date-badge",children:v.date})})]},v.id))})]}),g.jsxs("div",{className:"pagination",children:[g.jsx("button",{className:"page-btn",children:"‹"}),[1,2,3].map(v=>g.jsx("button",{className:`page-btn${d===v?" active":""}`,onClick:()=>f(v),children:v},v)),g.jsx("button",{className:"page-btn",children:"›"})]})]}):g.jsxs("div",{className:"empty-state",children:[g.jsx("div",{className:"empty-state-icon",children:"📋"}),g.jsx("h3",{children:"No workshops found"}),g.jsx("p",{children:"Try adjusting your filters above."})]})})]})]})]})]})]})}function ag(){return g.jsx("div",{className:"min-h-screen bg-brand-bg font-body text-brand-text",children:g.jsxs(Xh,{children:[g.jsx(qr,{path:"/",element:g.jsx(tg,{})}),g.jsx(qr,{path:"/statistics",element:g.jsx(og,{})}),g.jsx(qr,{path:"*",element:g.jsx(Kh,{to:"/",replace:!0})})]})})}Ci.createRoot(document.getElementById("root")).render(g.jsx(xn.StrictMode,{children:g.jsx(cm,{children:g.jsxs(Zh,{children:[g.jsx(ag,{}),g.jsx(Jm,{position:"top-center",toastOptions:{duration:4e3,style:{fontFamily:"DM Sans, system-ui, sans-serif",fontSize:"0.9375rem",borderRadius:"0.75rem",padding:"12px 16px",boxShadow:"0 8px 24px rgba(26,58,92,0.12)"},success:{iconTheme:{primary:"#10B981",secondary:"#fff"}},error:{iconTheme:{primary:"#EF4444",secondary:"#fff"}}}})]})})}));
